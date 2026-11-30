# Oracle APEX Centered Layout

**Version:** 26.1.7  
**Author:** Matt Mulvaney (@Matt_Mulvaney)  
**Last Updated:** November 2026

> **Experimental Use Only**  
> This script is provided for experimental use only. Use at your own risk.  
> Not supported by Oracle or my employer.

![Preview](img/preview.gif)

**[View script.js](script.js)**

Keeps Oracle APEX Builder in a centered column on wide monitors. This makes tools such as App Builder, Page Designer and SQL Workshop more comfortable to use by reducing side-to-side mouse kilometers.

**Features:**

- Limits the Builder workspace to a maximum width of `1600px` and centers it on the screen.
- Keeps full-width sticky headers and action bars lined up with the centered workspace as you scroll or resize the browser.
- Tiles APEX Theme 42's `texture-10.png` in the space on either side.
- Leaves modal dialogs and your own runtime applications unchanged, and does not squeeze sign-in pages into the centered layout.
- Applies early while the page loads, avoiding a distracting jump from full width to centered.
- Leaves selected Builder pages at full width. By default these are App Builder (app 4000) pages 19, 36, 413, 514, 516, 527, 939 and 959. These pages may appear centered for a moment before switching back to full width once the page has loaded.

**Configuration:**

- To make the workspace wider or narrower, change `MAX_WIDTH` near the top of `script.js`. The default is `1600px`.
- To keep more pages at full width, add their page numbers to `EXCLUDED_PAGES` in `script.js`. The list is grouped by application ID, for example `{ 4000: [19, 36] }`. Pages are identified using `apex.env.APP_ID` and `apex.env.APP_PAGE_ID`.

**Changelog:**

- **26.1.7** - Added App Builder pages 413, 514, 516, 527, 939 and 959 to the default full-width list.
- **26.1.6** - Added `EXCLUDED_PAGES` so selected Builder pages stay full width, starting with app 4000 pages 19 and 36. Pages are identified using `apex.env`, which requires the new `@grant unsafeWindow`.
