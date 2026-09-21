# Oracle APEX Auto-dismiss Success Messages

**Version:** 26.1.4
**Author:** Matt Mulvaney (@Matt_Mulvaney)
**Last Updated:** September 2026

> **Experimental Use Only**
> This script is provided for experimental use only. Use at your own risk.
> Not supported by Oracle or my employer.

![Preview](img/preview.gif)

**[View script.js](script.js)**

This userscript automatically dismisses Oracle APEX Builder success messages after a configurable delay.

`apex.message.setDismissPreferences()` only auto-dismisses success messages shown through the classic page template flow (`#t_Alert_Success`). Page Designer shows its own "Page saved" style confirmations through a separate Redwood notification region (`#pdNotification`, `.a-AlertMessages--page`) that isn't wired up to that API at all, so those messages are left on screen indefinitely. This script calls the official API for classic messages *and* watches the DOM directly to dismiss Page Designer's own notification region, so both are cleared automatically.

**Features:**
- Dismisses classic Builder success messages via the supported `apex.message.setDismissPreferences()` API.
- Dismisses Page Designer's own success notifications, which ignore that API.
- Leaves error messages alone, even when they share Page Designer's notification region with a dismissable success message.
- Configurable dismiss delay (`DISMISS_DELAY`, default 3000ms).
- Only runs in the main window (not in modals/iframes), and only inside Builder apps (APP_ID 3000-8999).
