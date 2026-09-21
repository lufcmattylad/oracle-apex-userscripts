# Oracle APEX Custom Accent Color

**Version:** 26.1.6
**Author:** Matt Mulvaney (@Matt_Mulvaney)
**Last Updated:** September 2026

> **Experimental Use Only**
> This script is provided for experimental use only. Use at your own risk.
> Not supported by Oracle or my employer.

**[View script.js](script.js)**

This userscript replaces the APEX 26.1 builder's teal accent color with a custom color of your choice. The teal isn't one color, it's a whole `--f-brand-10` (near white) through `--f-brand-190` (near black) tint/shade ramp - focus rings, primary/CTA buttons, checked checkboxes/switches, links and the spinner each read a different step of it - so this script regenerates the entire ramp from a single accent color with `color-mix()`, plus a separate, much less visible `--u-brand-*` trio used by a handful of other widget internals (focused menu items, the spotlight search highlight, star ratings).

Page Designer builds its own block of these same custom properties at runtime, on a selector this script can't predict the specificity of ahead of time - a plain stylesheet override, even with `!important`, isn't guaranteed to win against that. So on top of an early CSS pass (to avoid a flash of teal on first paint), this script also sets the properties as inline styles directly on `<html>` once the builder chrome is confirmed present: an inline `!important` declaration always beats an external stylesheet's `!important`, regardless of that stylesheet's own specificity, so there's no cascade fight left to lose.

**Features:**
- Defaults the colors to the APEX 24.2 palette
- Recolors the builder's accent color via a single `ACCENT` setting (defaults to a pink, `rgb(219, 39, 119)`).
- Optional `FOREGROUND` setting for the text/icon color drawn on top of `ACCENT` - CTA button labels, and the builder header's own text/icons (which don't otherwise trace back to the brand ramp at all, they're hardcoded to white further upstream). Useful if you pick a light/pale accent. Leave it `null` (the default) to leave APEX's own default untouched.
- Regenerates the full `--f-brand-10`...`--f-brand-190` tint/shade ramp from `ACCENT` using `color-mix()`, so every component - whichever step it happens to read - gets a consistent color.
- Applies the color as an inline `!important` style on `<html>`, guaranteeing it wins over Page Designer's own runtime-generated theme CSS.
- Injects a best-effort CSS pass at `document-start` too, so there's minimal flash of the native teal before the inline styles land.
- Only affects the builder chrome (waits for `.b-Header` to exist before doing anything), so regular end-user apps are untouched.

**APEX Version Compatibility:**
- Targets the APEX 26.1+ builder UI. The CSS is scoped to pages containing the 26.1 builder header (`.b-Header`), so it has no effect on earlier versions or regular applications.
