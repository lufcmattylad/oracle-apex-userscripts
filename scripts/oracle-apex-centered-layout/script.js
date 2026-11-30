// ==UserScript==
// @name         Oracle APEX Centered Layout
// @run-at       document-start
// @namespace    https://github.com/lufcmattylad
// @version      26.1.7
// @description  Constrains APEX Builder pages (App Builder, Page Designer, SQL Workshop, etc.) to a centered, fixed max-width column, cutting down on side-to-side mouse travel on wide monitors.
// @author       Matt Mulvaney - @Matt_Mulvaney
// @match        *://*/ords/*
// @match        *://*/pls/*
// @tag          orclapex
// @grant        GM_addStyle
// @grant        unsafeWindow
// @downloadURL  https://raw.githubusercontent.com/lufcmattylad/oracle-apex-userscripts/refs/heads/main/scripts/oracle-apex-centered-layout/script.js
// ==/UserScript==

(function () {
    'use strict';

    /**
     * DISCLAIMER:
     * This code is unofficial and is not supported by Oracle APEX.
     * It is provided "as is" without warranty of any kind, either express or implied.
     * Use of this code is at your own risk. The authors and distributors accept no responsibility
     * for any consequences arising from its use.
     */

    /* ===== USER SETTINGS ===== */
    const MAX_WIDTH = '1600px'; // Overall width of the centered column. Adjust to taste.
    /* ========================= */

    /* Skip inside modal dialog iframes - they're already sized by the parent
       page, so centering their own #wwvFlowForm would just add odd margins */
    if (window.self !== window.top) return;

    /* APEX Builder itself runs as an internal application in the 4000-4999
       ID range (App Builder, Page Designer, SQL Workshop, etc.), tagged on
       <html class="... app-XXXX ...">. CSS can't range-match that
       numerically, so we read it in JS and skip custom-built runtime apps. */
    const BUILDER_APP_ID_MIN = 3000;
    const BUILDER_APP_ID_MAX = 8999;

    /* Specific Builder pages to leave full-width, keyed by app ID */
    const EXCLUDED_PAGES = {
        4000: [19, 36, 413, 514, 516, 527, 939, 959]
    };

    /* The page's own window - the userscript sandbox (@grant) hides the
       page's globals like `apex` from the plain `window`. */
    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    /* Handles kept so the layout can be torn down again if apex.env later
       reveals this is an excluded page. */
    let styleElement = null;
    let fixedObserver = null;
    let resizeHandler = null;
    let watchedForm = null;

    /* apex.env (APP_ID / APP_PAGE_ID) isn't populated at document-start, so
       the layout is applied up-front (no full-width flash on normal pages)
       and removed here once apex.env confirms an excluded page. */
    function isExcludedPage() {
        const env = pageWindow.apex && pageWindow.apex.env;
        if (!env) return false;
        const pages = EXCLUDED_PAGES[parseInt(env.APP_ID, 10)];
        return !!pages && pages.includes(parseInt(env.APP_PAGE_ID, 10));
    }

    function removeCenteredLayout() {
        if (styleElement) styleElement.remove();
        if (fixedObserver) fixedObserver.disconnect();
        if (resizeHandler) window.removeEventListener('resize', resizeHandler);
        if (watchedForm) {
            watchedForm.querySelectorAll('[data-centered-layout-managed]').forEach((el) => {
                ['left', 'right', 'width', 'transform'].forEach((prop) => releaseIfSet(el, prop));
                delete el.dataset.centeredLayoutManaged;
            });
        }
    }

    function checkExclusionWhenApexReady() {
        const check = () => {
            if (isExcludedPage()) removeCenteredLayout();
        };
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', check, { once: true });
        } else {
            check();
        }
        /* Safety net in case apex.env is filled in by a late script */
        window.addEventListener('load', check, { once: true });
    }

    function applyCenteredLayout() {
        /* Injected at document-start so the page never flashes full-width
           before centering. #wwvFlowForm is the form that wraps every APEX
           page across all APEX versions and themes. */
        styleElement = GM_addStyle(`
            #wwvFlowForm {
                max-width: ${MAX_WIDTH};
                margin-inline: auto !important;
                box-shadow: 0 0 24px rgba(0, 0, 0, 0.35);
                border-inline: 1px solid rgba(0, 0, 0, 0.25);
                /* Opaque so the html/body texture below only ever shows
                   through in the side margins, never bleeding into the app */
                background-color: Canvas;
            }

            /* The sign-in page is its own full-bleed, two-pane design (dark
               panel + form panel) - squeezing it into the centered column
               splits that layout apart, so leave it full-width untouched. */
            body.b-Page--login #wwvFlowForm {
                max-width: none;
                margin-inline: 0;
                box-shadow: none;
                border-inline: none;
                background-color: transparent;
            }

            /* Tile Theme 42's own subtle texture in the side margins instead
               of leaving the browser's default blank background there */
            html, body {
                background-image: url('/i/themes/theme_42/1.6/images/rw/textures/texture-10.png') !important;
                background-repeat: repeat !important;
            }
        `);
        whenFormReady(watchFixedDescendants);
        checkExclusionWhenApexReady();
    }

    /* #wwvFlowForm doesn't exist yet at document-start either - wait for it
       the same way we waited for <html>'s class attribute above. */
    function whenFormReady(callback) {
        const form = document.getElementById('wwvFlowForm');
        if (form) {
            callback(form);
            return;
        }
        new MutationObserver((mutations, observer) => {
            const form = document.getElementById('wwvFlowForm');
            if (!form) return;
            observer.disconnect();
            callback(form);
        }).observe(document.documentElement, { childList: true, subtree: true });
    }

    /* Several region templates (the Control Bar breadcrumb, an Edit Screen's
       sticky title/action bar, etc.) switch themselves to position: fixed
       once scrolled past their normal position, sized to the full browser
       viewport - that's the "goes full width" jump. Rather than chase each
       template's own class name, watch every descendant of #wwvFlowForm for
       style/class changes and, whenever one becomes position: fixed, clamp
       its left/width to #wwvFlowForm's own (already centered) box - which
       is exactly where it visually sat a moment before going fixed. */
    function ensureImportant(el, prop, value) {
        if (el.style.getPropertyValue(prop) !== value || el.style.getPropertyPriority(prop) !== 'important') {
            el.style.setProperty(prop, value, 'important');
        }
    }

    function releaseIfSet(el, prop) {
        if (el.style.getPropertyValue(prop)) el.style.removeProperty(prop);
    }

    /* Page Designer's splitter panes (layout tree, canvas, property editor)
       also use position: fixed, but for legitimate JS-computed layout math
       with their own specific widths - not a full-bleed breakout. Only treat
       an element as a breakout candidate the first time we see it fixed, and
       only if it actually extends past #wwvFlowForm's own (centered) box on
       either side; splitter panes are deliberately sized/positioned to stay
       inside that box, so they're left alone forever.

       This can't be a simple "spans ~90%+ of the viewport" check: templates
       like the Edit Screen header (.a-EditScreen-header.is-fixed) inset
       themselves from a left rail and a right-side offset, so their fixed
       width comes in comfortably under that threshold while still poking out
       past the centered form on both sides - which is the actual symptom. */
    function isFullBleedCandidate(el, form) {
        const rect = el.getBoundingClientRect();
        const formRect = form.getBoundingClientRect();
        const TOLERANCE = 2; // px slack for sub-pixel rounding
        return rect.left < formRect.left - TOLERANCE || rect.right > formRect.right + TOLERANCE;
    }

    function syncFixedElement(el, form) {
        const isFixed = getComputedStyle(el).position === 'fixed';

        if (el.dataset.centeredLayoutManaged === undefined) {
            if (!isFixed) return;
            el.dataset.centeredLayoutManaged = isFullBleedCandidate(el, form) ? 'true' : 'false';
        }
        if (el.dataset.centeredLayoutManaged === 'false') return;

        if (isFixed) {
            const formRect = form.getBoundingClientRect();
            /* getBoundingClientRect includes #wwvFlowForm's own 1px
               border-inline (the outer edge of the box). The fixed element
               has no border of its own, so matching that outer edge makes
               it poke out past the border line by a pixel or two on each
               side - inset by the border width to align with the border's
               inner edge instead. */
            const formStyle = getComputedStyle(form);
            const borderLeft = parseFloat(formStyle.borderLeftWidth) || 0;
            const borderRight = parseFloat(formStyle.borderRightWidth) || 0;
            ensureImportant(el, 'left', `${formRect.left + borderLeft}px`);
            ensureImportant(el, 'right', 'auto');
            ensureImportant(el, 'width', `${formRect.width - borderLeft - borderRight}px`);
            ensureImportant(el, 'transform', 'none');
        } else {
            ['left', 'right', 'width', 'transform'].forEach((prop) => releaseIfSet(el, prop));
        }
    }

    function resyncAllFixed(form) {
        form.querySelectorAll('*').forEach((el) => {
            if (getComputedStyle(el).position === 'fixed') syncFixedElement(el, form);
        });
    }

    function watchFixedDescendants(form) {
        /* Excluded page already detected before the form existed */
        if (isExcludedPage()) return;

        watchedForm = form;
        fixedObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => syncFixedElement(mutation.target, form));
        });
        fixedObserver.observe(form, { attributes: true, attributeFilter: ['style', 'class'], subtree: true });

        /* Catch anything that's already fixed by the time this attaches */
        resyncAllFixed(form);

        /* Resizing the window changes #wwvFlowForm's centered left/width but
           doesn't touch any already-fixed element's style/class attributes,
           so the MutationObserver above stays silent - re-measure on resize */
        resizeHandler = () => resyncAllFixed(form);
        window.addEventListener('resize', resizeHandler);
    }

    /* Returns true once a verdict has been reached (matched or not), false
       if the class attribute isn't parsed yet and the caller should keep
       waiting. */
    function checkAndApply() {
        const appIdMatch = document.documentElement.className.match(/(?:^|\s)app-(\d+)(?:\s|$)/);
        if (!appIdMatch) return false;
        const appId = parseInt(appIdMatch[1], 10);
        if (appId >= BUILDER_APP_ID_MIN && appId <= BUILDER_APP_ID_MAX) applyCenteredLayout();
        return true;
    }

    /* At document-start the HTML parser may not have reached the <html>
       tag's own attributes yet, so document.documentElement.className can
       still be empty. Check immediately, and if that's inconclusive, watch
       for the class attribute to land. */
    if (!checkAndApply()) {
        const observer = new MutationObserver(() => {
            if (checkAndApply()) observer.disconnect();
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
})();
