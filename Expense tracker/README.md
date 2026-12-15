# Monthly Spend Tracker

A dependency-free, no-login monthly category spend tracker designed for static hosting (including GitHub Pages).

## Run locally

Open `index.html` in a modern browser, or serve this folder with a local static web server. Browser storage is origin-specific, so use the same site address each time. HTTPS hosting is recommended for reliable encrypted-backup support.

## Features

- Add one amount for each category/month pair; saving that pair again updates it.
- Decimal INR amounts with up to two decimal places, stored as integer paise.
- Add/remove categories; a category with saved history cannot be removed.
- Month selection, previous-month rupee and percentage comparison, category bars, and a six-month total trend.
- CSV export and AES-GCM encrypted JSON backup/restore. The backup password is not stored; losing it means the backup cannot be restored.
- No backend, sign-in, third-party scripts, network requests, analytics, or external libraries.

## Privacy and storage notes

Spend data is stored in this browser's `localStorage` and is not sent to a server by the app. Anyone who can use this browser profile may be able to view the data. Clearing browser/site data can erase it. CSV exports are plaintext; store them carefully. Encrypted backups use a password-derived AES-256-GCM key.

The page includes a restrictive Content Security Policy with network connections disabled. Keep all app files same-origin when hosting.
