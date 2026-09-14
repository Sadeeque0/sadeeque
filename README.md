# Young Sadeeque — Official Website

The official personal identity website of **Abubakar S Abdullahi**, publicly known as **Young Sadeeque** (`@young_sadeeque`).

Static site. No build step, no backend, no database. Every file sits flat in one folder — no subfolders — so uploading to GitHub is just: upload every file here into your repo's root.

## Files

```
index.html        Home page (hero, about, contact sections)
404.html           Custom not-found page
style.css          All styling
main.js            Sidebar drawer + chat panel + smooth scroll behavior
robots.txt
sitemap.xml
manifest.webmanifest
favicon.ico
favicon.svg
apple-touch-icon.png
icon-192.png
icon-512.png
hoto.jpg           Profile photo — shown in the circle on the homepage.
                    To change your photo later, just upload a new file
                    named exactly "hoto.jpg" to overwrite this one —
                    no code changes needed.
og-cover.jpg        Preview image shown when the link is shared on
                    WhatsApp / Facebook / X etc.
```

## Deploying to GitHub Pages

1. Create a GitHub repository (e.g. `YoungSadeeque`).
2. Go to **Add file → Upload files**, then drag in *every file* listed above (all at once, flat — do not put them in folders).
3. Commit the upload.
4. In the repo, go to **Settings → Pages**, and under "Build and deployment" choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Wait a minute or two — GitHub will give you a live URL, something like `https://sirdique0.github.io/YoungSadeeque/`.
6. **If your actual URL is different** from `https://sirdique0.github.io/YoungSadeeque/`, update that exact address in these files (find-and-replace):
   - `index.html` — the `<link rel="canonical">` tag, all `og:*` / `twitter:*` meta tags, and the JSON-LD `<script type="application/ld+json">` block
   - `robots.txt` — the `Sitemap:` line
   - `sitemap.xml` — the `<loc>` value

## Adding your chatbot

Open `index.html`, find `<div class="chat-panel-body" id="chatPanelBody">` near the bottom, and replace the placeholder `<div class="chat-placeholder" id="chatPlaceholder">...</div>` inside it with your bot provider's iframe code, for example:

```html
<iframe src="https://your-bot-provider.com/embed/your-id" title="Young Sadeeque chatbot"></iframe>
```

The floating button (bottom-right) and the "Chat with bot" sidebar link both already open this same panel. The trash icon in the panel header clears the conversation by reloading the iframe — this resets the session for most embeddable bot providers (Tawk.to, Landbot, Voiceflow, Chatbase, and similar), since their chat history lives inside that iframe's own page.

**Making the bot "remember" who it's talking to:** that memory is controlled by whichever bot provider you use, not by this wrapper page. Most providers let you pass identity details as query parameters or a data attribute in the embed snippet they give you (e.g. `?name=Young%20Sadeeque&site=youngsadeeque`) — check your bot provider's embed documentation for the exact parameter names it accepts, and add them to the iframe `src` when you paste it in.

## After deployment

- Submit `sitemap.xml` to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) so search engines discover the site.
- If you later move to a custom domain, update every URL from step 6 above, and add a `CNAME` file at the repo root containing just the domain name.

## Editing content later

- **Bio / About text** — edit inside `index.html`, in `<section class="section" id="about">`.
- **Social links** — edit the `href` values in the hero buttons and in `<section class="section" id="contact">`. Keep `target="_blank" rel="noopener noreferrer"` on external links.
- **Photo** — just re-upload a file named `hoto.jpg` to overwrite the old one.
