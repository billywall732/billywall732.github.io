# Deploy config — offthewall.dev

- Repo: billywall732/billywall732.github.io
- Build command: none — plain HTML/CSS/JS, no build step
- Deploy command: git push (GitHub Pages, CNAME = offthewall.dev)
- Live URL: https://offthewall.dev
- Local preview: `py -m http.server 8080`, then http://localhost:8080/home/
- Checks after deploy: home page loads, no console errors, desktop + 390px layout, header/footer match /home/
- Cache note: Cloudflare keeps files for 4 hours — allow for stale edge copies
- Rollback: revert the commit / redeploy the previous build
