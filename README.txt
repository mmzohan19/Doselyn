DOSELYN WEBSITE — QUICK SETUP

This folder contains a ready-to-publish static website:
- index.html
- style.css
- script.js

ADD YOUR APK DOWNLOAD LINK
1. In Google Drive, open the Doselyn APK file.
2. Choose Share / Manage access.
3. Set General access to "Anyone with the link" and role to Viewer.
4. Copy the sharing link.
5. Open index.html in a text editor.
6. Find: YOUR_GOOGLE_DRIVE_DOWNLOAD_LINK
7. Replace that text (keep the quotation marks) with your copied Google Drive link.
8. Save index.html.

PUBLISH WITH GITHUB PAGES
1. Open your Doselyn repository on GitHub.
2. Tap Add file > Upload files.
3. Upload index.html, style.css and script.js (not the containing folder).
4. Commit the changes to the main branch.
5. Open repository Settings > Pages.
6. Under Build and deployment, choose Deploy from a branch.
7. Choose branch: main; folder: /(root), then Save.
8. Wait a few minutes. GitHub will show your website address in Settings > Pages.

IMPORTANT
- Do not try to upload the 90 MB APK into the normal repository file list.
- Keep the APK in Google Drive or attach it to a GitHub Release; the website button can link to it.
- Anyone with the Google Drive link can access the APK if you set access to Anyone with the link.
- This is a download website, not the Android app running inside a browser.
