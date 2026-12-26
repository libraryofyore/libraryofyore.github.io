# Library of Yore website

The website for [Library of Yore](https://github.com/NurAbir/Library-of-Yore), a free app for Windows and Linux that keeps your place in every web novel and manga you follow.

**Visit it:** https://libraryofyore.github.io/

![The Library of Yore app with a shelf of web novels](assets/app.webp)

Looking for the app itself? Get it from the [latest release](https://github.com/NurAbir/Library-of-Yore/releases/latest).

## What's on the page

- A small demo: turn a chapter and watch the library card keep up
- A look at the real app
- The built-in reader, with a picture, its themes and shortcuts, and how it loads the next chapter ahead
- What it does, and which reading sites it supports
- Setup steps for the app and the browser extension
- Answers to common questions

## Files

```
index.html    the page and all its text
style.css     colours, type and layout
script.js     the demo and the download buttons
assets/       screenshots, cover, logo and icons
fonts/        the two typefaces and their licences
```

It's plain HTML, CSS and JavaScript. There is nothing to install and no build step.

## Run it on your PC

Open `index.html` in a browser. To run it from a local server instead:

```
python -m http.server 8000
```

Then go to http://localhost:8000.

## Update it

- **New app version:** the download buttons always follow the newest release, so they need no change. The version number updates itself when GitHub answers. It's still worth editing the `3.1.0` in `index.html`, which shows when GitHub doesn't.
- **Release file names:** keep them as `LibraryOfYore.exe`, `LibraryOfYore_Setup.exe` and `Library.of.Yore.Browser.Extension.zip`. If they change, update the download links in `index.html`.
- **New screenshot:** replace `app.webp`, `app-small.webp` and `app-phone.webp` in `assets/`, keeping the same names and sizes. The reader's pictures are `reader.webp`, `reader-small.webp` and `reader-phone.webp`.
- **New web address:** change the three `libraryofyore.github.io` links at the top of `index.html`.

Changes pushed to `main` go live by themselves, usually within a few minutes.

## Found a problem?

For the website, open an issue here. For the app or the extension, use the [app's issue page](https://github.com/NurAbir/Library-of-Yore/issues).

## Credits

- Typefaces: [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) and [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans), both under the SIL Open Font License. The licence texts are in `fonts/`.
- The demo and the reader's pictures use *The Hound of the Baskervilles* by Arthur Conan Doyle, with the 1902 first edition cover by Alfred Garth Jones. Both are in the public domain.
- Covers in the app screenshot belong to their authors and publishers.

## Licence

The website's code is under the [MIT licence](LICENSE). The fonts and book covers aren't part of it and keep their own terms, listed above.

This project isn't connected with the reading sites, authors or publishers named on the page.
