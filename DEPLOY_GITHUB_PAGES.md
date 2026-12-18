# Hosting Free on GitHub Pages with Google Sign-In

Your app is already configured to auto-deploy to **GitHub Pages** (`https://reachnaveen.github.io/vedic-maths/`) via [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).

## Step 1: Enable GitHub Pages (1 Minute)
1. Open your repository on GitHub: `https://github.com/reachnaveen/vedic-maths/settings/pages`
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Merge this branch to `main` (or trigger **Actions → Deploy Speed Math Adventure to GitHub Pages → Run workflow**).
4. Your site will be live at **`https://reachnaveen.github.io/vedic-maths/`**!

## Step 2: Create a Free Google OAuth Web Client ID (2 Minutes)
1. Go to [Google Cloud Console → APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials).
2. Create (or pick) any free Google Cloud project.
3. If prompted, configure the **OAuth consent screen** (choose **External**, app name `Speed Math Adventure`, your email, and **Publish** or add test users).
4. Click **+ Create Credentials → OAuth client ID → Web application**.
5. Under **Authorized JavaScript origins**, add:
   - `https://reachnaveen.github.io`
   - `http://localhost:5173` *(optional, for local dev)*
   - `http://127.0.0.1:5173` *(optional, for local dev)*
6. Click **Create** and copy the **Client ID** (`xxxx.apps.googleusercontent.com`).

## Step 3: Connect the Client ID
- **For GitHub Pages (automatic on every deploy)**:
  1. Go to `https://github.com/reachnaveen/vedic-maths/settings/variables/actions`
  2. Click **New repository variable**
  3. Name: `VITE_GOOGLE_CLIENT_ID`
  4. Value: paste your `xxxx.apps.googleusercontent.com` Client ID
  5. Re-run the GitHub Pages workflow (or push to `main`).
- **For local testing (instant)**:
  - Either create `.env.local` with `VITE_GOOGLE_CLIENT_ID=your-id.apps.googleusercontent.com`, **or** click **Sign in** inside the app and paste your Client ID directly into the setup card!

## Notes on Privacy & Progress
- Google Sign-In runs 100% client-side using **Google Identity Services** (no backend server needed, completely free).
- Kids can always play as **Guest** without signing in.
- When signed in with Google, each Google profile gets its own Star Backpack, Buddy Avatar, Voice, and Background World in browser storage, and any stars earned as a guest merge automatically on sign-in.
