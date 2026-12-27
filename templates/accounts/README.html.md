# Vesper, HTML

Four designs for signing in, each with six screens, and two account pages. Built with Tailwind CSS 4 and UI Kit, as plain HTML, CSS and JavaScript.

## Start

Open `index.html`. There is nothing to install.

## Keep one design

The files start with the name of the design: `ticket-`, `window-`, `poster-` or `stations-`. Delete the other three and `index.html`. Links to deleted pages are in `account.html`, `account-security.html` and `expired.html`.

## Make it yours

- Text: change it in the `.html` files.
- First theme: `data-theme` on `<html>`: wine, royal, emerald, amethyst, peacock or onyx.
- Password rules: `judge` in `assets/app.js`.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, run `npm install` once, then `npm run css`. Colors are in `src/ui-kit/theme.css`.

## Try it

There is no server, so the pages accept one password, `moonlight train`, and one code, `204816`.

## Before you publish

- Nobody is really signed in yet. Search for "Your turn" in `assets/app.js` and call your server there.
- Check every rule again on your server: passwords, codes and the number of tries.
- Remove the "Trying it out?" lines, and the demo password and code.
- Google asks you to follow its rules for the look of its button.
- The name, the trips, the devices and the backup codes are made up.

Marcellus and Geist are included under the SIL Open Font License, in `assets/fonts/`.
