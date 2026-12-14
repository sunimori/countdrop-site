# countdrop.com

The product site for Countdrop. Static HTML, CSS, and a tiny progressive-
enhancement script; there is no build step or runtime dependency.

```
index.html             landing page  → countdrop.com          (App Store marketing URL)
support/index.html     support + FAQ → countdrop.com/support/ (App Store support URL, required)
privacy/index.html     privacy policy→ countdrop.com/privacy/ (App Store privacy URL, required)
race/index.html        Universal Link fallback for shared Daily Challenge races
assets/site.css        shared visual system and responsive layout
assets/site.js         reveal motion, the theme showcase, and the language switcher
assets/i18n.js         page copy in the 12 Sunimori languages (window.SITE_LANGS)
assets/screens/        current English in-game captures, resized for the web
assets/video/          compressed, muted web version of the App Store preview
assets/og-countdrop.jpg 1200×630 social sharing card built from current gameplay
showcase/              the homepage design (home.js, home.css, cover, icon, fonts),
                       mounted over the static index.html, which stays as the no-JS page
CNAME                  the custom domain GitHub Pages serves this repo at
```

## Deploying

This folder **is** the git repo. Edit, commit, push — GitHub Pages rebuilds in
about a minute.

```bash
git add -A && git commit -m "..." && git push
```

Screenshots and the preview come from the game itself, so regenerate them rather
than editing by hand. Capture English raws on the `Countdrop-Shots` simulator,
then create web-sized exports from the files in the parent game's
`AppStorePreview/` directory. Keep stills around 720 px wide and the muted web
preview around 2–4 MB so the landing page remains fast on mobile connections.

**Done at launch (2026-09-01):** `robots.txt` and the `noindex` meta tag in
`index.html` are gone, so the landing page is open to search. `support/`,
`privacy/` and `race/` keep their `noindex` permanently: they are utility pages
people arrive at by link, and indexing them only competes with the landing page.

**This site is half of the app's race links.** `.well-known/
apple-app-site-association` is what lets iOS open `countdrop.com/race#…`
straight into Countdrop, and `race/index.html` is what everyone without the
app sees instead. `.nojekyll` is not clutter: without it GitHub Pages runs the
site through Jekyll, which silently drops dot-directories — the AASA file
would simply not be published, and every race link would fall back to Safari.
After deploying, confirm Apple's CDN can see it:

```bash
curl -s https://app-site-association.cdn-apple.com/a/v1/countdrop.com
```

**The pages make factual claims about the app** — what is synced, what deleting
the app removes, what we can and cannot read. When save or sync behaviour
changes in the game, these change with it. Both pages were wrong for one release
because that did not happen.

**Languages.** Every page has the shared Sunimori language menu (English, 简体中文,
繁體中文, 日本語, 한국어, Español, Français, Deutsch, Português (Brasil), Italiano,
Русский, العربية). English stays in the HTML, so the site works without JavaScript
and search engines index English; `assets/site.js` swaps in strings from
`assets/i18n.js` through `data-i` (text), `data-i-html` (inline HTML) and
`data-i-attr` (attributes, e.g. `content:home.description`). The language comes
from `?lang=`, then from the visitor's own earlier pick (localStorage), otherwise
English — never from the browser language. When you change English copy, change
the `en` entry and the 11 translations in `i18n.js` too (a factual change to
support or privacy applies to all 12), and bump the `?v=` on the script tags.

`index.html` links `showcase/home.js` and `showcase/home.css` with a hash of
their content (`?v=` + the first 10 hex digits of the file's SHA-256, taken with
LF line endings), as the other Sunimori sites do in their builds: GitHub Pages
lets browsers keep files for 10 minutes, and a new page must not run with an
old cached script. After replacing either file, print the new values and put
them in `index.html`:

```bash
python3 -c "import hashlib;[print(f, hashlib.sha256(open('showcase/'+f,'rb').read().replace(b'\r\n',b'\n')).hexdigest()[:10]) for f in ('home.js','home.css')]"
```

## Why this shape

Apple requires a support URL and a privacy policy URL, and a review will click
both. They have to be live before submission and stay live for as long as the
app is on the store — which is why this is a static site on infrastructure with
no billing attached to it rather than a hosted CMS.

---

# Adding the next product's site

GitHub Pages serves **one custom domain per repository** — the `CNAME` file
holds exactly one hostname. So each product with its own domain needs its own
repo. The pattern:

| Repo | Domain | Lives in |
|---|---|---|
| `countdrop-site` | countdrop.com | `CasualGame4/StoreAssets/website/` |
| `<product>-site` | `<product>.com` | `<that project>/StoreAssets/website/` |
| `sunimori-site` | sunimori.com | a standalone folder (company site, no game) |

Each site's source lives inside its own game project, next to the screenshots
that feed it, and that folder is its own git repo. Nothing is shared at build
time — copy these three pages as the starting template and swap the copy,
colours and images. For a three-page site that is less work than maintaining a
shared toolchain across repos.

**Setting up the next one:**

```bash
cd <new project>/StoreAssets/website
echo "<product>.com" > CNAME
gh repo create <product>-site --public
git init -b main && git add -A && git commit -m "..." 
git remote add origin https://github.com/<user>/<product>-site.git
git push -u origin main
gh api -X POST repos/<user>/<product>-site/pages -f 'source[branch]=main' -f 'source[path]=/'
```

Then point the domain at GitHub with the same DNS records as countdrop.com
(four apex `A` records plus a `www` `CNAME`), and enable HTTPS once the
certificate is issued.

**Company site:** sunimori.com should eventually list every product and link
out to each product site. Each product site already links back to it from the
footer, so the brand accumulates across releases.
