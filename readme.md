# Oracle APEX Userscripts

> **Experimental Use Only**  
> These scripts are provided for experimental use only. Use at your own risk.  
> Not supported by Oracle or my employer.

A collection of userscripts to enhance the Oracle APEX development experience. Each script targets specific productivity or usability improvements for Oracle APEX developers and administrators.

---

## Table of Contents

1. [Overview](#overview)
2. [Script Previews](#script-previews)
3. [Script Details](#script-details)
4. [Using These Userscripts with Tampermonkey](#using-these-userscripts-with-tampermonkey)
5. [License](#license)

---

## Overview

This repository contains the following userscripts for Oracle APEX:

| Script Name | Version   | Description |
|-------------|-----------|-------------|
| [Auto-hide Header](scripts/oracle-apex-auto-hide-header/readme.md) | 24.2.2 | Collapses the Oracle APEX header and expands it on hover, with user-configurable settings. Provides more screen for small displays.  |
| [Monaco Theme](scripts/oracle-apex-monaco-theme/readme.md) | 24.2.1 | Applies custom themes (e.g., Dracula) to the Monaco Editor in Oracle APEX. |
| [Page Designer Shortcuts](scripts/oracle-apex-page-designer-shortcuts/readme.md) | 24.2.5 | Adds global keyboard shortcuts for common actions in Oracle APEX Page Designer, such as saving and running pages. |
| [Session Auto-Extender](scripts/oracle-apex-session-auto-extender/readme.md) | 24.2.2 | Automatically extends your APEX session to prevent idle timeouts, with customizable intervals. |
| [Toggle Comment Out](scripts/oracle-apex-toggle-comment-out/readme.md) | 26.1.1 | Adds a keyboard shortcut to toggle the "Comment Out" build option for selected components in the Page Designer. Compatible with APEX 24.2 and 26.1+. |
| [Page Designer Undo/Redo Counters](scripts/oracle-apex-page-designer-undo-redo-counters/readme.md) | 26.1.1 | Shows live undo and redo counts next to Page Designer toolbar buttons using native badge styling. |
| [No Border Attributes](scripts/oracle-apex-no-border-attributes/readme.md) | 26.1.2 | Removes the visible borders added to property editor fields in APEX 26.1, restoring the subtle appearance from 24.2. Requires APEX 26.1+. |
| [Top Level Navigation](scripts/oracle-apex-top-level-navigation/readme.md) | 26.1.5 | Relocates the left-side black navigation menu in the APEX 26.1 builder to a slim horizontal bar across the top of the page. Requires APEX 26.1+. |
| [Builder Click Menus](scripts/oracle-apex-builder-click-menus/readme.md) | 26.1.1 | Converts the hover menus on App Builder and SQL Workshop in the APEX 26.1 builder navigation into click-to-open menus, with the original links kept as the first menu item. Requires APEX 26.1+. |
| [Object Browser in Page Designer](scripts/oracle-apex-obj-browser-in-pd/readme.md) | 26.1.1 | Adds an "Object Browser" tab to the right of the Layout tab in the APEX 26.1 Page Designer, so you can browse schema objects without leaving the page you are editing. Requires APEX 26.1+. |
| [Shared Components Menu](scripts/oracle-apex-shared-components-menu/readme.md) | 26.1.2 | Converts the Shared Components toolbar button into a drop-down menu with headings and submenus (or a flat list, configurable) linking to every Shared Components section, available from anywhere in the builder. Requires APEX 26.1+. |
| [Pets](scripts/oracle-apex-pets/readme.md) | 26.1.2 | Adds roaming vscode-pets animals to the top navigation bar: 21 pet types, click-to-swipe, and a Throw Ball chase game, configured from an Account menu submenu. Requires the Top Level Navigation userscript and APEX 26.1+. |
| [Layout View Colors](scripts/oracle-apex-layout-view-colors/readme.md) | 26.2.1 | Ports APEX 24.2's Page Designer Layout view drag-and-drop colors onto APEX 26.1, replacing 26.1's single flat amber wash with 24.2's four distinct colors for valid drop targets, the drop placeholder, and the hovered slot. Requires APEX 26.1+. |
| [Centered Layout](scripts/oracle-apex-centered-layout/readme.md) | 26.1.7 | Keeps APEX Builder in a centered workspace up to `1600px` wide, with Theme 42's `texture-10.png` filling the space on either side. Selected Builder pages can be kept at full width. |
| [Auto-dismiss Success Messages](scripts/oracle-apex-auto-dismiss-success-messages/readme.md) | 26.1.4 | Automatically dismisses Oracle APEX Builder success messages, including Page Designer's own notification region which ignores `apex.message.setDismissPreferences()`. |
| [Custom Accent Color](scripts/oracle-apex-custom-accent-color/readme.md) | 26.1.6 | Replaces the APEX 26.1 builder's teal accent color (buttons, checkboxes, focus rings, tree-view selection, etc.) with a custom color of your choice. Requires APEX 26.1+. |

---

## Script Previews

### Auto-hide Header
![Preview](scripts/oracle-apex-auto-hide-header/img/preview.gif)

### Monaco Theme
![Preview](scripts/oracle-apex-monaco-theme/img/preview.gif)

### Page Designer Shortcuts
![Preview](scripts/oracle-apex-page-designer-shortcuts/img/preview.gif)

### Session Auto-Extender
![Preview](scripts/oracle-apex-session-auto-extender/img/preview.gif)

### Toggle Comment Out
![Preview](scripts/oracle-apex-toggle-comment-out/img/preview.gif)

### Page Designer Undo/Redo Counters
![Preview](scripts/oracle-apex-page-designer-undo-redo-counters/img/preview.gif)

### No Border Attributes
![Preview](scripts/oracle-apex-no-border-attributes/img/preview.png)

### Top Level Navigation
![Preview](scripts/oracle-apex-top-level-navigation/img/preview.png)

### Builder Click Menus
![Preview](scripts/oracle-apex-builder-click-menus/img/preview.png)

### Object Browser in Page Designer
![Preview](scripts/oracle-apex-obj-browser-in-pd/img/preview.png)

### Shared Components Menu
![Preview](scripts/oracle-apex-shared-components-menu/img/preview.gif)

### Pets
![Preview](scripts/oracle-apex-pets/img/preview.gif)

### Layout View Colors
![Preview](scripts\oracle-apex-layout-view-colors\img\preview.gif)

### Centered Layout
![Preview](scripts/oracle-apex-centered-layout/img/preview.gif)

### Auto-dismiss Success Messages
![Preview](scripts/oracle-apex-auto-dismiss-success-messages/img/preview.gif)

### Custom Accent Color
![Preview](scripts/oracle-apex-custom-accent-color/img/preview.png)

---

## Script Details

### 1. Auto-hide Header
- **Location:** [`scripts/oracle-apex-auto-hide-header/readme.md`](scripts/oracle-apex-auto-hide-header/readme.md)
- **Description:** Automatically collapses the Oracle APEX header and expands it on hover. User-configurable trigger bar, delay, and transition.

### 2. Monaco Theme
- **Location:** [`scripts/oracle-apex-monaco-theme/readme.md`](scripts/oracle-apex-monaco-theme/readme.md)
- **Description:** Applies custom themes (e.g., Dracula) to the Monaco Editor in Oracle APEX. Easily switch themes by editing the script.

### 3. Page Designer Shortcuts
- **Location:** [`scripts/oracle-apex-page-designer-shortcuts/readme.md`](scripts/oracle-apex-page-designer-shortcuts/readme.md)
- **Description:** Adds global keyboard shortcuts for common actions in Oracle APEX Page Designer, such as saving and running pages.

### 4. Session Auto-Extender
- **Location:** [`scripts/oracle-apex-session-auto-extender/readme.md`](scripts/oracle-apex-session-auto-extender/readme.md)
- **Description:** Automatically extends your APEX session to prevent idle timeouts, with customizable intervals.

### 5. Toggle Comment Out
- **Location:** [`scripts/oracle-apex-toggle-comment-out/readme.md`](scripts/oracle-apex-toggle-comment-out/readme.md)
- **Description:** Adds a keyboard shortcut to toggle the "Comment Out" build option for selected components in the Page Designer.

### 6. Page Designer Undo/Redo Counters
- **Location:** [`scripts/oracle-apex-page-designer-undo-redo-counters/readme.md`](scripts/oracle-apex-page-designer-undo-redo-counters/readme.md)
- **Description:** Shows live undo and redo counts beside the Page Designer toolbar Undo/Redo buttons. Uses native `a-Button-badge` styling and theme utility classes; configurable to hide zero counts.

### 7. No Border Attributes
- **Location:** [`scripts/oracle-apex-no-border-attributes/readme.md`](scripts/oracle-apex-no-border-attributes/readme.md)
- **Description:** Removes the visible borders added to property editor fields in APEX 26.1, restoring the subtle appearance from 24.2. Requires APEX 26.1+.

### 8. Top Level Navigation
- **Location:** [`scripts/oracle-apex-top-level-navigation/readme.md`](scripts/oracle-apex-top-level-navigation/readme.md)
- **Description:** Relocates the left-side black navigation menu in the APEX 26.1 builder to a slim horizontal bar across the top of the page, reclaiming horizontal space. Requires APEX 26.1+.

### 9. Builder Click Menus
- **Location:** [`scripts/oracle-apex-builder-click-menus/readme.md`](scripts/oracle-apex-builder-click-menus/readme.md)
- **Description:** Converts the hover menus on App Builder and SQL Workshop in the APEX 26.1 builder navigation into click-to-open menus (like Administration). The original links stay available as the first item of each menu, or via Ctrl+click / middle-click. Requires APEX 26.1+.

### 10. Object Browser in Page Designer
- **Location:** [`scripts/oracle-apex-obj-browser-in-pd/readme.md`](scripts/oracle-apex-obj-browser-in-pd/readme.md)
- **Description:** Adds an "Object Browser" tab to the right of the Layout tab in the APEX 26.1 Page Designer, so you can browse schema objects without leaving the page you are editing. Requires APEX 26.1+.

### 11. Shared Components Menu
- **Location:** [`scripts/oracle-apex-shared-components-menu/readme.md`](scripts/oracle-apex-shared-components-menu/readme.md)
- **Description:** Converts the Shared Components toolbar button in the APEX 26.1 builder into a drop-down menu with headings and submenus for every Shared Components section (Application Logic, Security, Other Components, Navigation and Search, User Interface, Files and Reports, Data Sources, Workflows and Automations, Globalization, Generative AI); a `USE_SUBMENUS` flag in the script switches back to a single flat list. Works from Page Designer, the page listing, and all other builder pages. Requires APEX 26.1+.

### 12. Pets
- **Location:** [`scripts/oracle-apex-pets/readme.md`](scripts/oracle-apex-pets/readme.md)
- **Description:** Adds roaming pets from the [vscode-pets](https://github.com/tonybaloney/vscode-pets) project to the APEX builder's top navigation bar. 21 animals with authentic movement speeds, click-to-swipe interaction, and a Throw Ball chase game. Pet quantities (0-10 of each) are configured from a Pets submenu in the Account menu and persist in localStorage. Requires the Top Level Navigation userscript and APEX 26.1+.

### 13. Layout View Colors
- **Location:** [`scripts/oracle-apex-layout-view-colors/readme.md`](scripts/oracle-apex-layout-view-colors/readme.md)
- **Description:** Ports APEX 24.2's Page Designer Layout view drag-and-drop colors onto APEX 26.1. APEX 26.1 fills every valid drop target, the drop placeholder, and the hovered slot with near-identical shades of the same saturated amber; this script replaces all of it with 24.2's own four visually distinct colors for those states, read directly from each version's live CSSOM. Requires APEX 26.1+.

### 14. Centered Layout

- **Location:** [`scripts/oracle-apex-centered-layout/readme.md`](scripts/oracle-apex-centered-layout/readme.md)
- **Description:** Keeps App Builder, Page Designer, SQL Workshop and other APEX Builder pages in a centered workspace on wide monitors. Full-width sticky bars stay aligned with the workspace, while Theme 42's `texture-10.png` fills the side margins. Modal dialogs, runtime applications and the full-width sign-in layout are not squeezed into the centered column. A configurable `EXCLUDED_PAGES` list keeps selected Builder pages at full width.

### 15. Auto-dismiss Success Messages
- **Location:** [`scripts/oracle-apex-auto-dismiss-success-messages/readme.md`](scripts/oracle-apex-auto-dismiss-success-messages/readme.md)
- **Description:** Automatically dismisses Oracle APEX Builder success messages after a configurable delay.

### 16. Custom Accent Color
- **Location:** [`scripts/oracle-apex-custom-accent-color/readme.md`](scripts/oracle-apex-custom-accent-color/readme.md)
- **Description:** Replaces the APEX 26.1 builder's teal accent color (buttons, checkboxes, focus rings, tree-view selection, etc.) with a custom color of your choice - defaults to APEX 24.2 colors. Requires APEX 26.1+.

---

## Using These Userscripts with Tampermonkey

To use these userscripts in your browser with [Tampermonkey](https://www.tampermonkey.net/):

1. **Install Tampermonkey:**  
   Download and install the Tampermonkey extension for your browser.

2. **Add a Script:**  
   - Click the Tampermonkey icon in your browser toolbar.
   - Choose "Create a new script..." from the menu.

3. **Copy Script Code:**  
   - Open the desired userscript file from this repository (e.g., in the `scripts/` folder).
   - Copy the entire script code.

4. **Paste and Save:**  
   - Paste the code into the Tampermonkey editor.
   - Click **File > Save** (or press `Ctrl+S`).

5. **Reload Oracle APEX:**  
   - Refresh your Oracle APEX page to activate the userscript.

You can enable, disable, or remove scripts at any time from the Tampermonkey dashboard.

---

## License

See [LICENSE](LICENSE) for license details.
