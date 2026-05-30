# Bar Management System
### K. Bichalaha Wine Shop — Ramdurg

A full-stack bar stock management system with persistent data storage.

---

## Features
- **Stock Ledger** — OB, Received, Total, Sale, CB, Rate, Amount columns
- **Receive Load** — Add new deliveries, auto-updates Total
- **Record Sale** — Deducts from CB, calculates Amount
- **Sale History** — All transactions grouped by date
- **Add/Edit Brands** — Full CRUD for brands
- **Export CSV** — Download stock report

## Column Logic
| Column | Formula |
|--------|---------|
| OB | Old stock / Opening Balance |
| Received | New load bottles (0 if no load) |
| Total | OB + Received |
| Sale | Bottles sold |
| CB | Total − Sale (Closing Balance) |
| Rate | Price per bottle (₹) |
| Amount | Sale × Rate |

---

## Deploy to Render (Free)

### Step 1 — Push to GitHub
1. Create a new repository on [github.com](https://github.com)
2. Upload all these files to the repository
3. Make sure the folder structure is:
   ```
   bar-management/
   ├── server.js
   ├── package.json
   ├── render.yaml
   ├── README.md
   └── public/
       └── index.html
   ```

### Step 2 — Deploy on Render
1. Go to [render.com](https://render.com) and sign up (free)
2. Click **New → Web Service**
3. Connect your GitHub repository
4. Render will auto-detect the settings from `render.yaml`
5. Click **Create Web Service**
6. Your app will be live at `https://bar-management.onrender.com` in ~2 minutes

### Important — Persistent Storage on Render
Render free tier resets the filesystem on every deploy. To keep your data:
- In Render dashboard → your service → **Disks**
- Add a disk mounted at `/opt/render/project/src/data`
- This keeps `store.json` safe across deploys

---

## Run Locally
```bash
npm install
npm start
# Open http://localhost:3000
```

---

Built for K. Bichalaha Wine Shop, Ramdurg
