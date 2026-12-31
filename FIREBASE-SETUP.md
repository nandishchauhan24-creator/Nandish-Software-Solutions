# Nandish Softwares Solutions — Support dashboard setup

The site is hosted on static GitHub Pages. Firebase Authentication + Cloud Firestore provide secure ticket storage and admin access.

## 1. Firebase project
1. Open https://console.firebase.google.com/ and create a dedicated project (suggested ID: `nandish-website-support`).
2. Add a Web app in Project settings.
3. Copy its web configuration into `firebase-config.js`, replacing all `PASTE_...` values.
4. Build → Firestore Database → Create database.
5. Build → Authentication → Sign-in method → enable Email/Password.

## 2. Admin account
1. Authentication → Users → Add user; create the admin email/password.
2. Copy the user's UID.
3. Firestore → create collection `admins`.
4. Create a document with document ID exactly equal to that UID. Add field `role` (string) = `admin`.
5. Keep the password private. Never add admin credentials to website code.

## 3. Security rules
Open Firestore → Rules, paste the contents of `firestore.rules`, then Publish.
Visitors can create tickets. Only signed-in users with an `admins/{uid}` document can read/update tickets.

## 4. Publish
Upload all files in this folder to the ROOT of your GitHub Pages repository (not inside a nested folder).
Customer form: https://nandishsoftwares.live/support.html
Admin dashboard: https://nandishsoftwares.live/admin.html

## Limitations / next phase
Ticket submissions and admin status/reply updates are stored in Firestore after setup. This version does not yet send email/SMS notifications or provide customers a public ticket-status lookup. The WhatsApp support link remains available as a fallback.
