// ==UserScript==
// @name         Oracle APEX Custom Accent Color
// @run-at       document-start
// @namespace    https://github.com/lufcmattylad
// @version      26.1.6
// @description  Replaces the APEX 26.1 builder's teal accent color (focus rings, primary buttons, checked checkboxes/switches, links, spinners, etc.) with a custom color.
// @author       Matt Mulvaney - @Matt_Mulvaney
// @match        *://*/ords/*
// @match        *://*/pls/*
// @tag          orclapex
// @grant        GM_addStyle
// @downloadURL  https://raw.githubusercontent.com/lufcmattylad/oracle-apex-userscripts/refs/heads/main/scripts/oracle-apex-custom-accent-color/script.js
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
    const ACCENT = '#377d54'; // The builder's whole accent color - focus rings, primary/CTA buttons, checked checkboxes/switches, links, the spinner, and more all derive from this one color.
    const FOREGROUND = '#fcfbfa'; // Optional: text/icon color drawn on top of ACCENT - CTA button labels, the header's own text/icons, etc. Leave null to leave APEX's own default (white) untouched.
    /* ========================= */

    /* The pervasive teal isn't a single color, it's a whole tint/shade ramp:
       --f-brand-10 (near white) through --f-brand-190 (near black), with
       --f-brand-100 as the pure brand hue. Different components pick
       different steps - --u-border-focus (used 50+ times: property editor
       focus, checkboxes, filedrop, splitter...), --u-button-cta-surface/
       -border (primary buttons, and via --a-switch-checked-background-color,
       checked switches/checkboxes too) use --f-brand-100 itself, --u-text-link
       uses -110, --u-button-emphasis-surface uses -50, --u-border-selected
       uses -170, etc. A separate --u-brand-* trio feeds a handful of other
       widget internals (focused menu items, the spotlight search highlight,
       star ratings). Regenerate both from ACCENT so every consumer, at
       whatever step it reads, gets a consistent color. */
    const TINT_PERCENT = { 10: 5, 20: 12, 30: 20, 40: 32, 50: 45, 60: 60, 70: 72, 80: 85, 90: 93 };
    const SHADE_PERCENT = { 110: 92, 120: 85, 130: 78, 140: 70, 150: 62, 160: 54, 170: 46, 180: 35, 190: 25 };
    const STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190];

    function rampColor(step) {
        if (step === 100) return ACCENT;
        if (step in TINT_PERCENT) return `color-mix(in srgb, ${ACCENT} ${TINT_PERCENT[step]}%, white)`;
        return `color-mix(in srgb, ${ACCENT} ${SHADE_PERCENT[step]}%, black)`;
    }

    /* Best-effort CSS injected at document-start, so the new color is
       already in place for the very first paint rather than flashing teal
       first. Not relied on alone - see applyAccentColor() below for why. */
    /* FOREGROUND doesn't feed through --u-brand-0 like the accent's own
       shade/contrast do: --u-brand-0 only reaches --a-palette-primary-contrast,
       which barely anything visible reads. The text/icon color you actually
       see on accent surfaces - CTA button labels, the header's own text and
       icons - comes from two separate tokens (--u-button-cta-text and
       --u-text-on-primary) that are hardcoded to white further upstream,
       with no connection to the brand ramp at all. Override those directly. */
    GM_addStyle(`
        body:has(.b-Header) {
            ${STEPS.map((step) => `--f-brand-${step}: ${rampColor(step)} !important;`).join('\n            ')}
            --u-brand-100: ${ACCENT} !important;
            --u-brand-20: color-mix(in srgb, ${ACCENT} 20%, white) !important;
            ${FOREGROUND ? `
            --u-brand-0: ${FOREGROUND} !important;
            --u-button-cta-text: ${FOREGROUND} !important;
            --u-text-on-primary: ${FOREGROUND} !important;
            ` : ''}
        }
    `);

    /* Belt and suspenders: Page Designer builds its own big block of these
       same custom properties at runtime, on a selector/specificity this
       script can't see or predict ahead of time - so the stylesheet
       override above isn't guaranteed to win, even with !important, if that
       block turns out to be more specific. Setting the properties as inline
       styles on <html> instead sidesteps that entirely: per the CSS
       cascade, an inline !important declaration always beats an external
       stylesheet's !important, regardless of that stylesheet's own
       specificity - there's no cascade fight left to lose. */
    function applyAccentColor() {
        const root = document.documentElement.style;
        STEPS.forEach((step) => root.setProperty(`--f-brand-${step}`, rampColor(step), 'important'));
        root.setProperty('--u-brand-100', ACCENT, 'important');
        root.setProperty('--u-brand-20', `color-mix(in srgb, ${ACCENT} 20%, white)`, 'important');
        if (FOREGROUND) {
            root.setProperty('--u-brand-0', FOREGROUND, 'important');
            root.setProperty('--u-button-cta-text', FOREGROUND, 'important');
            root.setProperty('--u-text-on-primary', FOREGROUND, 'important');
        }
    }

    /* .b-Header doesn't exist yet at document-start - wait for it, the same
       way oracle-apex-top-level-navigation waits before measuring it. This
       also confirms we're actually in the Builder chrome before touching
       these variables at all, since the @match patterns above also cover
       regular end-user apps. */
    function whenBuilderReady(callback) {
        if (document.querySelector('.b-Header')) {
            callback();
            return;
        }
        new MutationObserver((mutations, observer) => {
            if (!document.querySelector('.b-Header')) return;
            observer.disconnect();
            callback();
        }).observe(document.documentElement, { childList: true, subtree: true });
    }

    whenBuilderReady(applyAccentColor);
})();
