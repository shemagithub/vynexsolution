#!/usr/bin/env node
/**
 * Package backend for cPanel Node.js hosting.
 * Output: deploy/embedixe-backend-cpanel.zip
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..');
const backendDir = path.join(root, 'backend');
const stagingDir = path.join(root, 'deploy/cpanel-backend');
const zipPath = path.join(root, 'deploy/embedixe-backend-cpanel.zip');

const BACKEND_URL = 'https://backend.peniel-quetravels.com';
const FRONTEND_URL = 'https://embedixe.vercel.app';

const excludeNames = new Set(['node_modules', '.env', '.git', '.DS_Store']);

function shouldSkip(name) {
  return excludeNames.has(name) || name.endsWith('.log');
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (shouldSkip(entry)) continue;
      if (entry === 'uploads') {
        fs.mkdirSync(path.join(dest, 'uploads'), { recursive: true });
        fs.writeFileSync(path.join(dest, 'uploads', '.gitkeep'), '');
        continue;
      }
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }
  fs.copyFileSync(src, dest);
}

if (fs.existsSync(stagingDir)) {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}
fs.mkdirSync(stagingDir, { recursive: true });

copyRecursive(backendDir, stagingDir);

if (!fs.existsSync(path.join(stagingDir, 'package-lock.json'))) {
  console.warn('Warning: package-lock.json missing — run npm install in backend/ first.');
}

fs.writeFileSync(
  path.join(stagingDir, '.env.example'),
  `# =============================================================================
# EMBEDIXE Backend — cPanel production (backend.peniel-quetravels.com)
# Copy this file to .env and fill in DB + mail passwords.
# =============================================================================

NODE_ENV=production
PORT=4000

# MySQL (cPanel → MySQL Databases — use the FULL prefixed names)
DB_HOST=localhost
DB_PORT=3306
# If localhost fails, uncomment and set socket from cPanel MySQL connections:
# DB_SOCKET=/var/lib/mysql/mysql.sock
DB_USER=YOURCPANEL_embedixe
DB_PASSWORD=YOUR_DATABASE_PASSWORD
DB_NAME=YOURCPANEL_embedixe

# Security — change these before going live
JWT_SECRET=replace-with-a-long-random-string
ADMIN_EMAIL=embedixe@korasmart.com
ADMIN_PASSWORD=replace-with-a-strong-password

# Frontend allowed origins (Vercel + custom domain if any)
CORS_ORIGIN=${FRONTEND_URL}
CORS_ORIGINS=${FRONTEND_URL},https://embedixe.vercel.app,http://localhost:7777

# Mail — same cPanel server → use localhost (recommended)
MAIL_IMAP_HOST=localhost
MAIL_IMAP_PORT=993
MAIL_SMTP_HOST=localhost
MAIL_SMTP_PORT=465
MAIL_USER=embedixe@korasmart.com
MAIL_PASS=YOUR_MAIL_PASSWORD
MAIL_FROM_NAME=EMBEDIXE
MAIL_NOTIFY_TO=embedixe@korasmart.com
SITE_EMAIL=embedixe@korasmart.com
SITE_URL=${FRONTEND_URL}
MAIL_TLS_REJECT_UNAUTHORIZED=false
`
);

fs.writeFileSync(
  path.join(stagingDir, 'CPANEL-SETUP.txt'),
  `EMBEDIXE — Backend cPanel / Node.js setup
========================================

Host: ${BACKEND_URL}

ZIP CONTENTS
------------
Extract this zip into the Node app folder, for example:
  /home/YOURUSER/backend.peniel-quetravels.com

Do NOT put this inside public_html unless you know how to protect it.


STEP 1 — Create MySQL database
------------------------------
1. cPanel → MySQL Databases
2. Create database (example name: embedixe)
3. Create a MySQL user with a strong password
4. Add the user to the database with ALL PRIVILEGES
5. Note the FULL names cPanel shows, e.g.:
     Database: youruser_embedixe
     User:     youruser_embedixe

Tables are created AUTOMATICALLY when the Node app starts
(as long as DB_* env vars are correct).


STEP 2 — Create Node.js app
---------------------------
1. cPanel → Setup Node.js App → Create Application
2. Settings:
   - Node.js version: 18.x or 20.x (recommended)
   - Application mode: Production
   - Application root: path to the extracted backend folder
       Example: backend.peniel-quetravels.com
   - Application URL: backend.peniel-quetravels.com
   - Application startup file: server.cjs
3. Click Create


STEP 3 — Environment variables
------------------------------
In the Node.js app page, set Environment variables (or create .env).

  NODE_ENV=production
  PORT=4000

  DB_HOST=localhost
  DB_PORT=3306
  DB_USER=youruser_embedixe
  DB_PASSWORD=your-db-password
  DB_NAME=youruser_embedixe

  JWT_SECRET=long-random-secret
  ADMIN_EMAIL=embedixe@korasmart.com
  ADMIN_PASSWORD=choose-a-strong-password

  CORS_ORIGIN=${FRONTEND_URL}
  CORS_ORIGINS=${FRONTEND_URL},https://embedixe.vercel.app

  MAIL_IMAP_HOST=localhost
  MAIL_IMAP_PORT=993
  MAIL_SMTP_HOST=localhost
  MAIL_SMTP_PORT=465
  MAIL_USER=embedixe@korasmart.com
  MAIL_PASS=your-mailbox-password
  MAIL_FROM_NAME=EMBEDIXE
  MAIL_NOTIFY_TO=embedixe@korasmart.com
  SITE_EMAIL=embedixe@korasmart.com
  SITE_URL=${FRONTEND_URL}
  MAIL_TLS_REJECT_UNAUTHORIZED=false

After you know the final Vercel domain, add it to CORS_ORIGINS.


STEP 4 — Install dependencies (REQUIRED)
----------------------------------------
In the Node.js App page, click "Run NPM Install"
  OR via Terminal / SSH:

  cd ~/backend.peniel-quetravels.com
  source ~/nodevenv/backend.peniel-quetravels.com/*/bin/activate
  npm install --production

Then Restart the app.


STEP 5 — Start / Restart
------------------------
cPanel → Setup Node.js App → Restart.

On first start the app will create tables and seed EMBEDIXE content.

Test:
  ${BACKEND_URL}/health
  ${BACKEND_URL}/api/config

You should see JSON. Check Logs if not.


STEP 6 — Frontend (Vercel)
--------------------------
Frontend API_URL must be:
  ${BACKEND_URL}

CORS_ORIGINS must include your Vercel domain.


ADMIN LOGIN
-----------
https://YOUR-VERCEL-DOMAIN/admin/login
Use ADMIN_EMAIL + ADMIN_PASSWORD from the environment.

Startup file must stay: server.cjs
`
);

if (fs.existsSync(zipPath)) {
  fs.rmSync(zipPath);
}

// Also keep a legacy-compatible name for older docs
const legacyZip = path.join(root, 'deploy/vynex-backend-cpanel.zip');

execSync(`cd "${stagingDir}" && zip -r "${zipPath}" . -x "*.DS_Store"`, {
  stdio: 'inherit',
});
fs.copyFileSync(zipPath, legacyZip);

const sizeMb = (fs.statSync(zipPath).size / (1024 * 1024)).toFixed(2);
console.log(`cPanel backend package ready: deploy/cpanel-backend/`);
console.log(`Zip archive ready: deploy/embedixe-backend-cpanel.zip (${sizeMb} MB)`);
console.log(`Also copied: deploy/vynex-backend-cpanel.zip`);
console.log(`Upload to cPanel for ${BACKEND_URL}, extract, follow CPANEL-SETUP.txt`);
