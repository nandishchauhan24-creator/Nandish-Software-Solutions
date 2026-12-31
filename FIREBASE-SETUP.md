# Nandish Softwares Solutions — complete website + support setup

## Upload the website
Upload **all files and folders inside this ZIP** to the ROOT of the GitHub Pages repository on the published branch (normally `main`). Do not upload the outer ZIP folder. Keep `index.html`, `support.html`, `admin.html`, `firebase-config.js`, `support.js`, `admin.js`, `script.js`, `styles.css`, `firestore.rules`, and `assets/` at repository root / directly under root as shown. Commit the changes.

After GitHub Pages deploys, test:
- Main website: https://nandishsoftwares.live/
- Customer support: https://nandishsoftwares.live/support.html
- Admin dashboard: https://nandishsoftwares.live/admin.html

## Firebase project already configured in this package
The `firebase-config.js` file contains the web app config for project `nandish-website-support`. Do not replace it with the npm SDK version or rename `firebaseConfig`, `db`, or `auth` exports. The support and admin scripts import the same module.

## Enable authentication
Firebase Console → Build → Authentication → Sign-in method → Email/Password → Enable → Save.

## Create the admin login
1. Authentication → Users → Add user. Create the admin email and password.
2. Copy the UID shown for that new user (do not share the password).
3. Open Firestore Database → Data → Start collection. Collection ID: `admins`.
4. Document ID: paste the exact Authentication UID. Add field `role`, type `string`, value `admin`. Save.
5. The admin dashboard checks for this document; creating an Authentication user alone is not enough.

## Publish Firestore rules
Firestore Database → Rules. Replace the rules with the complete contents of `firestore.rules` in this ZIP and click **Publish**. These rules allow public ticket creation with validated fields; only authenticated users whose UID has a matching `admins/{uid}` document can read or update tickets. Do not make the collection publicly readable.

## Quick test
1. Open `/support.html`, submit one test ticket.
2. Open `/admin.html`, sign in with the admin email/password.
3. Confirm the ticket appears; change status or add a reply and save.

## Troubleshooting
- If a page is 404 / does not load, confirm `support.html` is at repository root and GitHub Pages deployment completed successfully (Actions → Pages build and deployment).
- If the page opens but ticket submission fails, open browser DevTools → Console and check Firebase project, Firestore database and published rules.
- If admin sign-in works but tickets do not load, check the `admins` document ID matches the Auth UID exactly.
- `feature_collector.js` deprecation warning is unrelated to this site's Firebase code.

No email/SMS notification or public ticket lookup is included. WhatsApp support remains available as fallback.
