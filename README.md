# NEXORA Storefront

A React + Vite + Tailwind CSS e-commerce storefront featuring product catalog browsing, category filtering, search, per-product detail views, a shopping cart and checkout flow, local user/admin authentication (`src/data/accounts.js`), an Admin Dashboard for listing management, and a customer Profile Dashboard with a mock transport locator.

---

## Deploying to Vercel (Step-by-Step)

This project is preconfigured for Vercel via `vercel.json` (Vite framework preset, `dist` output directory, and SPA rewrite rules so direct URLs and page refreshes work properly).

### Prerequisites

- **Node.js 20+** and **npm**
- A **GitHub** (or GitLab / Bitbucket) account, or the **Vercel CLI**
- A free **Vercel** account ([vercel.com](https://vercel.com))

---

### Step 1: Verify the Production Build Locally (Optional)

Run these commands in your project folder to confirm everything installs and builds cleanly before deploying:

```bash
npm install
npm run lint
npm run build
```

You can preview the production bundle locally with:

```bash
npm run preview
```

---

### Step 2: Deploy Using GitHub + Vercel Dashboard (Recommended)

1. **Create a new repository on GitHub** (e.g., `nexora-store`).
2. **Initialize Git and push your code** from the project root:

   ```bash
   git init
   git add .
   git commit -m "Initial NEXORA storefront commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/nexora-store.git
   git push -u origin main
   ```

3. **Import into Vercel**:
   - Log in to [vercel.com](https://vercel.com) and click **Add New... → Project**.
   - Select your `nexora-store` GitHub repository and click **Import**.
4. **Confirm Build Settings** (automatically detected from `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. **Environment Variables**:
   - No external database or API keys are required for the storefront to run on Vercel. You do not need to add any environment variables.
6. Click **Deploy**.
   - Wait ~30–60 seconds for Vercel to install dependencies and build `dist/`.
   - Once finished, click **Visit** to open your live `https://<your-project>.vercel.app` URL.

Every future `git push` to `main` will automatically trigger a fresh Vercel deployment.

---

### Step 3: Alternative — Deploy Directly with Vercel CLI

If you prefer deploying straight from your terminal without GitHub:

1. **Install the Vercel CLI globally**:

   ```bash
   npm install -g vercel
   ```

2. **Log in to your Vercel account**:

   ```bash
   vercel login
   ```

3. **Run a preview deployment** from the project root:

   ```bash
   vercel
   ```

   - Accept the detected defaults (`Vite`, build command `npm run build`, output directory `dist`).
4. **Deploy to production**:

   ```bash
   vercel --prod
   ```

---

## Demo Accounts & Local Persistence

User and admin credentials are stored locally in `src/data/accounts.js` (no external database):

- **Customer Account**: `user@nexora.com` / `user1234` (auto-fill button available on the Login page)
- **Admin Account**: `admin@nexora.com` / `admin1234` (auto-fill button available on the Login page)

Because this app runs as a static client-side site on Vercel, sign-ups, password resets, cart items, purchased orders, transport tracking updates, and admin product changes are saved in each visitor's browser `localStorage`.
