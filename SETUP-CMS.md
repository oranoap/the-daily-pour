# Setting up the blog CMS

The site uses [Decap CMS](https://decapcms.org/) (free, formerly Netlify CMS) for blog post editing. Once configured, you write posts at `yoursite.com/admin/` and they commit straight to your git repo.

## One-time setup

These steps connect your repo to Netlify and enable the CMS auth.

### 1. Push the site to GitHub

```bash
cd "The Daily Pour"
git init
git add .
git commit -m "Initial commit"

# Create an empty repo on github.com first, then:
git remote add origin git@github.com:YOUR_USERNAME/the-daily-pour.git
git branch -M main
git push -u origin main
```

### 2. Connect to Netlify

- Go to [app.netlify.com](https://app.netlify.com), click **Add new site → Import an existing project**.
- Pick GitHub, authorize Netlify, choose the repo.
- Build settings: leave everything blank (no build step). Publish directory: leave blank.
- Click **Deploy**.

You'll get a URL like `https://relaxed-sundae-12345.netlify.app`. Visit it — site should look identical to local. Rename the site under **Site settings → Change site name** if you want.

### 3. Enable Netlify Identity

Still in the Netlify dashboard for your site:

- **Identity** tab → **Enable Identity**.
- Under **Registration preferences**, set to **Invite only** (otherwise random people on the internet can sign up to edit your blog).
- Scroll down to **Services → Git Gateway** → **Enable Git Gateway**. This lets Decap commit to your repo on your behalf.

### 4. Invite yourself

- **Identity** tab → **Invite users** → enter your email → **Send**.
- Check your inbox for an invitation email. Click the link.
- You'll land back on the live site. **Important:** the URL has `#invite_token=...` in it. Set a password and submit.

### 5. Visit /admin/

Go to `yoursite.netlify.app/admin/`. Log in with the email + password you just set. You'll see the CMS editor.

## Writing a post

- Click **Blog → All Blog Posts**.
- Click the existing posts list, then **+ Add Post** at the bottom.
- Fill in:
  - **Slug**: kebab-case URL part (e.g. `single-origin-vs-blend`).
  - **Title**: any string.
  - **Date**: post will sort by this. Posts published in the future *do* show up immediately; if you want scheduled drafts, leave the date current.
  - **Excerpt**: 1–3 sentences shown on the journal index card.
  - **Body**: write in markdown using the toolbar. `##` for subheads, `>` for pull quotes, `**bold**`, `*italic*`.
- Click **Save**, then **Publish → Publish now**.

The post commits to your repo, Netlify rebuilds (a few seconds), and the post is live.

## Editing or deleting a post

Same place. Click the post in the list, edit any field, save, publish. To delete: open the post, scroll to **Delete**, confirm.

## Local preview without deploying

If you want to test the CMS before pushing to Netlify, in one terminal:

```bash
npx decap-server
```

Then in another:

```bash
python -m http.server 8765
```

Open `http://localhost:8765/admin/`. The local backend kicks in and you can edit posts against your local files.

## What lives where

```
content/posts.json    — the data file Decap edits.
admin/index.html      — loads the Decap UI.
admin/config.yml      — collection schema (the form fields).
images/uploads/       — image uploads land here.
```

## If you ever want to leave Decap

Posts are plain JSON in your repo. Take `content/posts.json` and use it with anything else — write your own UI, switch to a different CMS, or paste the bodies into another platform. No vendor lock-in.
