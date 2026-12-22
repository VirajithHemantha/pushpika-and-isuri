# Google Sheet setup (RSVP + Wishes)

Sheet: https://docs.google.com/spreadsheets/d/1D1iSxycEf7g-HuWkfdCotiXfzkpKL4AuG2hzQhriW_Q/edit

1. Open the sheet > **Extensions > Apps Script**.
2. Delete the default code and paste everything from `google-apps-script/code.gs`. Save.
3. (Optional) Select `setupSheets` in the function dropdown and click **Run** – this creates the
   `RSVP` and `Wishes` tabs with headers right away (approve the permission prompt).
   If you skip this, the tabs are created automatically on the first submission.
4. **Deploy > New deployment** > type **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web App URL (ends with `/exec`).
6. The Web App URL is hard-coded in `src/config.ts` (`APPS_SCRIPT_URL`). If you create a NEW deployment,
   update it there. (Editing an existing deployment with a new version keeps the same URL.)

Sheet columns
- **RSVP**: Timestamp | Name | Phone | Attendance | Guests | Invited As
- **Wishes**: Timestamp | Name | Message | Invited As

Wishes are stored in the sheet only; they are not shown on the invitation website.

If you change `code.gs` later: **Deploy > Manage deployments > Edit > Version: New version > Deploy**.
