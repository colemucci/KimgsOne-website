# KingsOne website

The public site for kingsone.ca: three static pages (`index.html`, `greenhouse.html`, `story.html`), shared styles in `site.css`, and photos in `images/`. No build step.

## Deploy on Vercel
1. Vercel → Add New → Project → import this repository.
2. Framework Preset **Other**, leave everything else as is, then Deploy.
3. Project → Settings → Domains → add `kingsone.ca` and `www.kingsone.ca`, then add the DNS records Vercel shows in GoDaddy (My Products → kingsone.ca → DNS). Leave MX (email) records alone.
