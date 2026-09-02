# Oracle APEX Centered Layout

**Version:** 26.1.3  
**Author:** Matt Mulvaney (@Matt_Mulvaney)  
**Last Updated:** September 2026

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

**Configuration:**

- To make the workspace wider or narrower, change `MAX_WIDTH` near the top of `script.js`. The default is `1600px`.
