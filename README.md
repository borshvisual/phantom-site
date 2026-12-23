# Phantom Client site

Static, dependency-free landing page for Phantom Client 3.1.3 / Minecraft Java 1.21.4.

## Preview locally

Run `python -m http.server 4173` from this folder, then open `http://localhost:4173`.

## Deploy to Cloudflare Pages

Create a Pages project with **Upload assets** and upload the contents of this folder. This is a static site: no build command and no build output directory are needed. Cloudflare serves `index.html` from the uploaded root.

The download button points to the bundled JAR in `assets/`. Replace that file when you publish a newer release.
