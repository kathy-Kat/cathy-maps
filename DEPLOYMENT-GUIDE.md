# Deployment Guide — Portfolio Website (GitHub + Netlify + Admin)

**Author:** Catherine Maponya · **Created:** December 2026
**Live site:** https://cathymaps.co.za · **Admin:** https://cathymaps.co.za/admin
**Repository:** https://github.com/kathy-Kat/cathy-maps

A step-by-step memo of how this portfolio was put online, from local files to a live site with an admin editor. Use it to repeat the process for a new site or to troubleshoot this one.

---

## Contents

1. [How it all fits together](#1-how-it-all-fits-together)
2. [The website files](#2-the-website-files)
3. [Upload the files to GitHub](#3-upload-the-files-to-github)
4. [Deploy the site on Netlify](#4-deploy-the-site-on-netlify)
5. [Set up admin access (GitHub login)](#5-set-up-admin-access-github-login)
6. [Using the admin page](#6-using-the-admin-page)
7. [Contact form (Netlify Forms)](#7-contact-form-netlify-forms)
8. [Editing on GitHub](#8-editing-on-github)
9. [Changing the colour scheme](#9-changing-the-colour-scheme)
10. [Custom domain (cathymaps.co.za)](#10-custom-domain-cathymapscoza)
11. [Troubleshooting](#11-troubleshooting)
12. [Quick reference](#12-quick-reference)

---

## 1. How it all fits together

```
Your files  ──upload──▶  GitHub (stores the files)  ──auto-deploy──▶  Netlify (live website)
                              ▲
                              └──── Admin page (/admin) saves edits here
```

- **GitHub** is the main copy of the website files.
- **Netlify** watches the GitHub repository and republishes the site automatically, about a minute after every change.
- **Admin (Decap CMS)** is an editor at `/admin`. It saves your changes to GitHub, which triggers Netlify to update the site.

> **Golden rule:** after the first upload, make changes on GitHub or in the admin page, **not** in the folder on your computer. Re-uploading old local files can overwrite newer changes.

---

## 2. The website files

The site is plain HTML, CSS and JavaScript. Nothing needs to be installed or built.

```
cathy-maps/
├── admin/
│   ├── config.yml       Admin settings (which repo, which fields can be edited)
│   └── index.html       Loads the admin editor
├── css/
│   └── style.css        All colours, fonts and layout
├── data/
│   ├── projects.json    Projects (edited in admin)
│   └── skills.json      Tech stack + roadmap (edited in admin)
├── js/
│   └── main.js          Builds project cards, filters and skills from /data
├── index.html           Home page
├── projects.html        All projects + filters
├── project.html         Single project page (project.html?p=project-slug)
├── skills.html          Tech stack + 2026 roadmap
├── about.html           About me
├── contact.html         Contact form + contact details
└── README.md            Repository description
```

**Viewing locally:** double-clicking `index.html` will **not** show the projects. The browser blocks loading the `/data` files that way. Use the **Live Server** extension in VS Code instead: right-click `index.html` → **Open with Live Server**.

---

## 3. Upload the files to GitHub

### 3.1 Create the repository

1. Go to **github.com** → click **+** (top right) → **New repository**.
2. **Repository name:** `cathy-maps`. The admin settings in `admin/config.yml` use this exact name.
3. **Description:** `Personal data & BI analytics portfolio`.
4. Choose **Public**.
5. Leave **Add a README** **unticked**, because you'll upload your own.
6. Leave the licence as **None**. With no licence, you keep all rights to your work.
7. Click **Create repository**.

### 3.2 Upload the files

1. On the new (empty) repository page, click **"uploading an existing file"**.
2. In File Explorer, open the website folder and select **everything inside it**:
   - Folders: `admin`, `css`, `data`, `js`
   - Files: the 6 `.html` files and `README.md`
   - **Don't** select the outer folder itself, or any unrelated folders (e.g. "Claude outputs").
3. **Drag all of them together** into the upload box. Drag the **folders themselves**, not the files from inside them. Tip: click the first item, then hold **Ctrl** and click the rest.
4. Check the upload list. Files inside folders appear with a path, which is correct:

   ```
   README.md          /admin/config.yml
   about.html         /admin/index.html
   contact.html       /css/style.css
   index.html         /data/projects.json
   project.html       /data/skills.json
   projects.html      /js/main.js
   skills.html
   ```

   **13 files in total.** If anything is missing (often `/js/main.js`), drag that folder in again.
5. Commit message: `First version of portfolio site` → **Commit changes**.

### 3.3 Check the result

The repository's main page should show the **folders at the top** (`admin`, `css`, `data`, `js`), then the files, with the README displayed underneath.

❌ If you see a single `cathy-maps` folder, you uploaded the outer folder. Delete the repository and upload again.

---

## 4. Deploy the site on Netlify

### 4.1 Connect Netlify to GitHub

1. Go to **app.netlify.com** and sign up / log in **with GitHub**.
2. Your account's **Connected accounts** should show **GitHub: kathy-Kat**. This only links your accounts; it doesn't publish anything yet.

### 4.2 Import the repository

1. Click **Add new project** (or **Add new site**) → **Import an existing project** → **GitHub**.
2. If GitHub shows **"Netlify by Netlify wants access to your GitHub account"**, click **Authorize**. This is Netlify's official app and redirects to `api.netlify.com`.
3. If asked to install the Netlify app on GitHub, choose **Only select repositories** → `cathy-maps` → **Install**.
4. Pick **cathy-maps** from the repository list.
   - Can't see it? Click **Configure the Netlify app on GitHub** and give it access to the repository.

### 4.3 Configure and deploy

| Setting | Value |
|---|---|
| Project name | `cathy-maps` (becomes `cathy-maps.netlify.app`, the backup address) |
| Branch to deploy | `main` |
| Base directory | *leave empty* |
| Build command | *leave empty* |
| Publish directory | *leave empty* (or `.`) |
| Functions directory | *leave the default* |
| Environment variables | *none needed: skip* |

Click **Deploy**. After about a minute the project overview shows **Published** and the live link.

To rename the link later: **Project configuration → Change project name**.

---

## 5. Set up admin access (GitHub login)

The admin page needs permission to save to your GitHub repository. You create a "login key" (OAuth App) on GitHub and give it to Netlify.

> ⚠️ **Common mix-up:** Netlify also has an "OAuth applications" page in your **user settings**. That's the wrong one: it's for building apps on Netlify's API. The OAuth App is created on **GitHub**.

### 5.1 Create the OAuth App on GitHub

1. Go to **https://github.com/settings/applications/new**
   (or: profile picture → **Settings** → **Developer settings** → **OAuth Apps** → **New OAuth App**).
2. Fill in:

   | Field | Value |
   |---|---|
   | Application name | `Cathy Maps Admin` |
   | Homepage URL | `https://cathymaps.co.za` |
   | Redirect URI (callback URL) | `https://api.netlify.com/auth/done` |
   | Allow wildcard matching | ☐ unticked |
   | Enable Device Flow | ☐ unticked |
   | Expire user access tokens | ☐ **untick this**. Otherwise you'll keep getting logged out of the admin. |

3. Click **Register application**.
4. Copy the **Client ID**: a shorter code (often starting `Ov23…`), always visible.
5. Click **Generate a new client secret** and copy it **immediately**. It's a longer code and is shown **only once**.
   - Lost it? Just generate a new one.

> 🔒 Never share the Client Secret with anyone or commit it to GitHub.

### 5.2 Add the keys to Netlify

1. In Netlify, open your **project** (not your user settings): **Projects → cathy-maps → Project configuration → Access & security → OAuth**.
2. Click **Install provider** → choose **GitHub**.
   - If GitHub **isn't in the dropdown**, it's already installed. Close the popup, click the arrow (⌄) next to **GitHub** in the list, and check its keys.
3. Paste:
   - **Key** ← Client ID
   - **Secret** ← Client Secret
4. Click **Install** / **Save**.

### 5.3 Check the admin config

`admin/config.yml` must point to the right repository:

```yaml
backend:
  name: github
  repo: kathy-Kat/cathy-maps        # your-username/your-repo-name
  branch: main
  base_url: https://api.netlify.com
```

If you rename the repository, update the `repo:` line.

### 5.4 Test it

1. Go to **https://cathymaps.co.za/admin/** (with the slash at the end).
2. You'll see the **Decap** logo and **Login with GitHub** → click it.
3. A pop-up opens. Approve it. (If nothing happens, allow pop-ups for the site via the icon in the address bar.)
4. You should see **Collections → Website content → Projects / Skills & Roadmap**. ✅

---

## 6. Using the admin page

**Where:** https://cathymaps.co.za/admin (bookmark it with **Ctrl + D**), or the **Admin** link in the footer of every page.

| You can… | Where in admin |
|---|---|
| Add / edit / remove projects | Website content → **Projects** |
| Upload a dashboard screenshot | Project → *Dashboard screenshot* |
| Change tools, descriptions, highlights, GitHub link | Project fields |
| Choose which projects show on the home page | Project → *Show on home page* |
| Update tech stack | Website content → **Skills & Roadmap** |
| Move the **NOW** badge to the next roadmap phase | Roadmap → *Current phase* |

After editing: **Publish → Publish now**. The live site updates in about a minute.

---

## 7. Contact form (Netlify Forms)

The Contact page has a form (name, email, topic, message). Netlify collects the messages and emails them to you. No extra service is needed.

### 7.1 How the form is built (`contact.html`)

The form needs these parts for Netlify to recognise it:

```html
<form id="contact-form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="contact">
  <p class="hidden-field"><label>Leave this empty: <input name="bot-field"></label></p>
  ...name, email, topic, message fields...
</form>
```

- `data-netlify="true"` tells Netlify to handle the form.
- `name="contact"` and the hidden `form-name` must match.
- `bot-field` is a hidden spam trap. Real visitors never see it.
- `js/main.js` sends the form in the background and shows **"✓ Thanks! Your message was sent"** without leaving the page.

**Topic options** are the `<option>` lines in `contact.html`: Job opportunity / interview, Internship or graduate programme, Freelance dashboard or data project, Feedback on my projects, Mentorship or networking, Something else.

### 7.2 Turn on form detection

1. Netlify → **Projects → cathy-maps**. In the project's **left-hand menu** (not Project configuration), click **Forms**.
2. Click **Enable form detection**.
3. Redeploy so Netlify finds the form. The easiest way is any small commit on GitHub (e.g. edit `README.md` → **Commit changes**). Every commit triggers a new deploy.
   - Or: **Deploys → Trigger deploy → Deploy project**, if that button is shown.

> Netlify only registers forms during a deploy that happens **after** detection is enabled.

### 7.3 Get messages by email

1. **Project configuration → Notifications** tab → **Form submission notifications** → **Add notification → Email notification**.
2. Fill in:

   | Field | Value |
   |---|---|
   | Event to listen for | New form submission |
   | Email to notify | your email address |
   | Custom email subject line | e.g. `New message from your portfolio website`. This is a subject, **not** an email address. |
   | Form | Any form (or `contact`) |

3. **Save**.

### 7.4 Test it

1. Open the live Contact page (press **Ctrl + F5** first).
2. Send a short test message and check for the green **"Thanks!"** confirmation.
3. Check it appears in Netlify under **Forms → contact**, and arrives in your inbox (check spam too).
4. Delete the test message in **Forms → contact**.

### 7.5 Optional: hide the "Powered by Netlify" badge

The badge sits at the bottom right and can cover the footer **Admin** link. To switch it off: **Project configuration → General → Powered by Netlify badge**.

---

## 8. Editing on GitHub

Use GitHub for everything the admin can't change: page text, contact details, colours, layout.

| What to change | File |
|---|---|
| Colours, fonts, spacing | `css/style.css` |
| Home page intro, stats | `index.html` |
| About text | `about.html` |
| Contact details, form topics | `contact.html` (and the contact box in `index.html`) |
| Navigation / footer | every `.html` file |

### Option A: Single file (pencil)

1. Open the file on GitHub → click the **pencil icon** (Edit).
2. Make the change (**Ctrl + F** to find text).
3. **Commit changes**.

### Option B: Several files at once (browser editor)

Use this when the same change is needed in many files, e.g. the footer (it's on every page).

1. Open **https://github.dev/kathy-Kat/cathy-maps**
   (or press **`.`** on the repository page, without clicking into a text box first).
2. **Ctrl + Shift + H** → *Replace in files*. Type the text to find, and the replacement (leave empty to delete).
3. Check the result count (e.g. "6 results in 6 files") → click the **Replace All** icon → confirm.
4. **Source Control** icon (left, branch symbol) → type a message → **Commit & Push** (click **Yes/Always** if asked to stage changes).

---

## 9. Changing the colour scheme

All colours are labelled at the top of `css/style.css`:

```css
:root{
  /* ===== COLOUR SCHEME — change these to recolour the whole site ===== */
  --paper:#f6f5f0;      /* page background */
  --ink:#17122b;        /* headings, dark buttons */
  --blue:#5b2cff;       /* main accent: italic words, links, NOW badge */
  --orange:#ffd23f;     /* second accent: sticker, circle, group labels */
  --dark:#17122b;       /* dark sections: tech stack, code box */
  --cta:#5b2cff;        /* contact box background */
  ...
}
```

Edit the colour codes after the colons → commit. Current scheme: **Violet & Lemon**.

To replace the whole file: open the new `style.css` locally → **Ctrl + A**, **Ctrl + C** → on GitHub, pencil on `css/style.css` → **Ctrl + A**, **Ctrl + V** → **Commit changes**.

Changes not showing? Press **Ctrl + F5** to clear the browser's old version.

---

## 10. Custom domain (cathymaps.co.za)

The site's own address is **https://cathymaps.co.za**, bought from **eStart Hosting** (renews 8 Dec each year, auto-renew on). `cathy-maps.netlify.app` still works as a backup address.

### 10.1 Buy the domain

- At checkout, **leave the nameserver boxes empty** (or default) unless you've set up another DNS service. Ignore offers to buy SSL: Netlify's HTTPS is free.

### 10.2 Add it in Netlify

1. **Netlify → cathy-maps → Domain management → Add a domain** → `cathymaps.co.za` → **Verify → Add domain**.
2. Netlify adds both `cathymaps.co.za` (primary) and `www.cathymaps.co.za` (redirects to primary).

### 10.3 Point the domain to Netlify (Netlify DNS)

1. In Netlify: **Options** next to `cathymaps.co.za` → **Set up Netlify DNS** → click through. Netlify shows **4 nameservers**:

   ```
   dns1.p09.nsone.net
   dns2.p09.nsone.net
   dns3.p09.nsone.net
   dns4.p09.nsone.net
   ```

2. In eStart's client area → **Domains**: **tick the box** next to the domain (otherwise you get "Please select at least one domain") → **Manage Nameservers** → enter the 4 nameservers → save.
3. Wait. Netlify shows **"Netlify DNS propagating…"**, then **green ticks**. This took a few hours. HTTPS is added automatically.

### 10.4 After the domain works

- Replace `https://cathy-maps.netlify.app` with `https://cathymaps.co.za` in all `.html` files (link previews) and the README. Use github.dev → **Ctrl + Shift + H**.
- Admin → **Websites (slideshow)** → update the Cathy Maps live link.
- GitHub OAuth App → **Homepage URL** → `https://cathymaps.co.za` (optional; the admin login works either way).
- Add the address to LinkedIn and your GitHub profile.
- LinkedIn caches link previews: refresh at **linkedin.com/post-inspector**.

---

## 11. Troubleshooting

| Problem | Cause / fix |
|---|---|
| A `.zip` opens as text in VS Code | Never open a zip in VS Code. Right-click → **Extract All**, then **File → Open Folder**. |
| Projects don't show when opening `index.html` | Opened by double-click. Use **Live Server**, or view the live site. |
| Repository shows one `cathy-maps` folder | Outer folder was uploaded. Upload the **contents** instead. |
| Site has no styling / no projects | `css`, `js` or `data` folder missing from GitHub. Upload the folder. |
| `/admin` shows "Page not found" | Check the address: `cathymaps.co.za/admin/`. |
| GitHub missing from Netlify's provider dropdown | Already installed. Edit it in the OAuth list instead. |
| "Login with GitHub" does nothing | Pop-up blocked. Allow pop-ups for the site. |
| Keep getting logged out of admin | "Expire user access tokens" is ticked in the GitHub OAuth App. Untick it. |
| Pressing `.` on GitHub does nothing | Go to `github.dev/kathy-Kat/cathy-maps` directly. |
| Live site didn't update | Wait ~1 min, then **Ctrl + F5**. Check Netlify → **Deploys** for errors. |
| "Powered by Netlify" badge covers the footer Admin link | Turn it off: Project configuration → General → Powered by Netlify badge. |
| Contact form says "Something went wrong" | Form detection is off, or there's been no deploy since enabling it. Enable it under **Forms**, then make any small commit to redeploy. |
| No "Trigger deploy" button | Make any small commit on GitHub instead. It redeploys automatically. |
| Form message not in inbox | Check spam; check the email notification under Project configuration → Notifications. |

---

## 12. Quick reference

| What | Link |
|---|---|
| Live site | https://cathymaps.co.za (backup: https://cathy-maps.netlify.app) |
| Admin | https://cathymaps.co.za/admin |
| Repository | https://github.com/kathy-Kat/cathy-maps |
| Browser editor | https://github.dev/kathy-Kat/cathy-maps |
| Netlify dashboard | https://app.netlify.com |
| GitHub OAuth Apps | https://github.com/settings/developers |
| OAuth callback URL | `https://api.netlify.com/auth/done` |
| Domain account | https://estarthosting.com/clientarea.php |

**Where to make changes**

- Projects, skills, roadmap → **Admin**
- Contact form messages → **Netlify → Forms** and your inbox
- Text, colours, layout → **GitHub** (pencil or github.dev)
- The folder on your computer → backup only; don't re-upload it over newer changes
