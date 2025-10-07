### Zoom Parallax WordPress Theme

This theme embeds a React parallax demo (Framer Motion + Lenis) built with Vite.

#### Install
- Copy the `zoom-parallax` folder into your WordPress `wp-content/themes` directory.
- Activate the theme in wp-admin.

#### Build
- From the theme folder, run:
```bash
npm install
npm run build
```
This generates `dist/` with `assets` and `.vite/manifest.json` that WordPress uses to enqueue.

#### Dev (optional)
You can run the dev server for local static preview:
```bash
npm run dev
```
This is not integrated with WordPress HMR. Use `build` for production.

#### Notes
- Next.js-specific code was removed. Images are regular `<img>` tags bundled by Vite.
- If you change entry: update `functions.php` to read the corresponding manifest key.
