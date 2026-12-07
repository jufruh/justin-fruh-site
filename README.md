# justin-fruh-site

Personal site of Justin Früh: product strategy, product marketing, and AI built into the work.
Plain HTML, CSS and JS. No build step, no dependencies.

```
index.html            the whole page (one long page with anchored sections)
assets/css/style.css  palette, layout, components
assets/js/main.js     filters, case expand, methods gallery, lightbox, menu
assets/img/           photos, Core flow, Master Deck slides (webp)
```

## Preview locally

```bash
python3 -m http.server 8417
```

Then open http://localhost:8417.

## Edit the content

- **Case studies:** one `<article class="card">` per case in `#work`. `data-d` sets which filters show it (`ci`, `adv`, `strat`, `pmm`, `ai`).
- **Method slides:** the `SLIDES` list at the top of `assets/js/main.js`. Add a webp to `assets/img/` and a line to the list.
- **Depth map:** the `data-l` values (0–3) in the table in `#approach`; `data-old` adds the "before 2021" mark.
- **CV download:** put the PDF at `assets/Justin-Fruh-CV.pdf` and uncomment the link in `#contact`.
- After editing CSS or JS, bump `?v=` in the two links in `index.html` so browsers fetch the new file.

Public-content rule: only "Safe summary" wording from the Track Record. No customer names, codenames, M&A or unreleased roadmap.

## Publish on GitHub Pages

1. Create a repository on GitHub (it must be **public** for free GitHub Pages), then push:
   ```bash
   git remote add origin https://github.com/<your-user>/justin-fruh-site.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. The site goes live at `https://<your-user>.github.io/justin-fruh-site/` after a minute or two.

## Custom domain with Cloudflare

1. Buy or move the domain to Cloudflare (for example `justinfruh.com`).
2. In GitHub **Settings → Pages → Custom domain**, enter `www.justinfruh.com`. GitHub adds a `CNAME` file to the repo.
3. In Cloudflare **DNS**:
   - `CNAME` `www` → `<your-user>.github.io`
   - For the bare domain, either a `CNAME` `@` → `<your-user>.github.io` (Cloudflare flattens it) or four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - Start with the records set to **DNS only** (grey cloud) until GitHub has issued the certificate, then you can switch the proxy on.
4. Cloudflare **SSL/TLS → Full**. Then tick **Enforce HTTPS** in GitHub Pages.
