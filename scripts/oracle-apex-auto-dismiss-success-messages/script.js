// ==UserScript==
// @name         Oracle APEX Auto-dismiss Success Messages
// @namespace    https://github.com/lufcmattylad
// @version      26.1.4
// @description  Automatically dismisses Oracle APEX success messages, including Page Designer's own notification region which ignores apex.message.setDismissPreferences().
// @author       Matt Mulvaney - @Matt_Mulvaney
// @match        *://*/ords/*
// @match        *://*/pls/*
// @tag          orclapex
// @downloadURL  https://raw.githubusercontent.com/lufcmattylad/oracle-apex-userscripts/refs/heads/main/scripts/oracle-apex-auto-dismiss-success-messages/script.js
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
    const SETTINGS = {
        DEBUG: false,     // Toggle debug logging
        DISMISS_DELAY: 3000 // How long a success message stays visible before being dismissed (ms)
    };
    /* ========================= */

    /* ---------- helpers ---------- */
    const LOG_PREFIX = '[Oracle APEX Auto-dismiss Success Messages] ';
    const debugLog = msg => SETTINGS.DEBUG && console.log(LOG_PREFIX + msg);

    /* --- skip if running inside an APEX modal dialog / iframe --- */
    if (window.self !== window.top) {
        debugLog('Detected iframe / modal dialog - script will not run');
        return;
    }

    /* ---------- environment validation ---------- */
    /* APEX Builder itself runs as an internal application in the 3000-8999
       ID range (App Builder, Page Designer, SQL Workshop, etc.), so this
       stays scoped to Builder pages rather than every end-user app. */
    function isApexEnvironmentValid() {
        return typeof apex !== 'undefined' &&
               +apex.env.APP_ID >= 3000 &&
               +apex.env.APP_ID <= 8999;
    }

    function waitForApex(callback, maxAttempts = 50) {
        let attempts = 0;
        (function poll() {
            attempts++;
            if (typeof apex !== 'undefined' && apex.env) {
                if (isApexEnvironmentValid()) {
                    debugLog('APEX environment validated');
                    callback();
                } else {
                    debugLog('Validation failed - APP_ID not in allowed range ' +
                             `(current: ${apex.env.APP_ID})`);
                }
            } else if (attempts < maxAttempts) {
                setTimeout(poll, 100);
            } else {
                debugLog('Timed out waiting for APEX to load');
            }
        })();
    }

    /* ---------- main logic ---------- */

    /* Covers success messages rendered through the classic page template flow
       (apex.message.showPageSuccess() / #t_Alert_Success). This is the
       documented, supported way to auto-dismiss them - but it has no effect
       on Page Designer's own notification region below, because that region
       is never shown via showPageSuccess() in the first place. */
    function enableClassicAutoDismiss() {
        apex.message.setDismissPreferences({
            dismissPageSuccess: true,
            dismissPageSuccessDuration: SETTINGS.DISMISS_DELAY
        });
    }

    /* Page Designer (the Redwood-based internal Builder UI) shows its own
       "Page saved" style confirmations through a dedicated notification
       region - <div id="pdNotification" class="a-AlertMessages a-AlertMessages--page">
       - populated with <div class="a-AlertMessages-message is-success"> entries.
       That region is Page Designer's own widget, entirely separate from the
       classic #t_Alert_Success container that setDismissPreferences targets,
       so its messages are never picked up by the API above and can linger
       indefinitely. Watch the DOM directly and dismiss them ourselves.

       Matched generically on the "AlertMessages--page" class rather than the
       "pdNotification" id, in case the same Redwood component is reused
       under a different id elsewhere in the Builder. */
    function watchRedwoodAlertMessages() {
        /* #pdNotification is a single, permanently-present container - its
           style=display:none is there from first paint - and the message
           element inside it is almost certainly reused the same way: a
           single node Page Designer updates in place on every save, only
           ever toggling the CONTAINER's own inline display to show/hide the
           whole thing. Forcing display:none directly on the reused message
           element (an earlier version of this script did this, with
           !important) sticks forever: inline !important beats any stylesheet
           class Page Designer later adds to that same element, so it could
           never be shown again. Only ever touch the container, and only with
           a plain (non-important) assignment, so Page Designer's own next
           "show" call - which must itself assign container.style.display to
           reveal a new message - cleanly overwrites it. */
        const scheduled = new WeakMap();

        function isVisible(el) {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        }

        function hide(container) {
            container.style.display = 'none';
            debugLog('Dismissed Page Designer success message');
        }

        function scan(root) {
            const containers = root.matches?.('.a-AlertMessages--page')
                ? [root]
                : [...root.querySelectorAll('.a-AlertMessages--page')];

            containers.forEach((container) => {
                if (scheduled.has(container)) return;
                if (!isVisible(container)) return;
                /* The container can hold more than one message - never
                   schedule a hide while an error is present, success-only
                   or not: hiding the container would take the error down
                   with it. */
                if (container.querySelector('.a-AlertMessages-message.is-error')) return;
                if (!container.querySelector('.a-AlertMessages-message.is-success')) return;

                debugLog('Detected Page Designer success message - scheduling dismissal');
                const timeoutId = setTimeout(() => {
                    scheduled.delete(container);
                    /* Re-check right before acting: an error may have shown
                       up while this timer was pending and must never be
                       dismissed alongside the success message. */
                    if (!isVisible(container)) return;
                    if (container.querySelector('.a-AlertMessages-message.is-error')) return;
                    hide(container);
                }, SETTINGS.DISMISS_DELAY);
                scheduled.set(container, timeoutId);
            });
        }

        new MutationObserver((mutations) => {
            mutations.forEach((mutation) => scan(mutation.target));
        }).observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });

        /* Catch any success message already present and visible by the time
           this attaches */
        scan(document.body);
    }

    function initialise() {
        enableClassicAutoDismiss();
        watchRedwoodAlertMessages();
        debugLog('Successfully initialised');
    }

    /* ---------- bootstrap ---------- */
    document.readyState !== 'loading'
        ? waitForApex(initialise)
        : document.addEventListener('DOMContentLoaded', () => waitForApex(initialise));

})();
