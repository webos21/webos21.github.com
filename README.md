# webos21 — CRT, CRT-CLI & crt-vscode

The GitHub Pages homepage for [CRT](https://github.com/webos21/crt), a native
C/C++ application runtime, [CRT-CLI](https://github.com/webos21/crt-cli),
its development-environment manager, and [crt-vscode](https://github.com/webos21/crt-vscode),
the CRT extension for VS Code. The page presents their official 0.5.0 releases.

Release links cover signed Dev SDK and CLI packages for Linux/x86_64,
Linux/aarch64, macOS/arm64, Windows/x64 and Windows/arm64, plus the signed
VSIX. The editor workflow is verified on Linux/x86_64, macOS/arm64 and Windows/x64.
Dev SDK 0.5.0 ships the C/C++ `dev` profile (`02-cxx`); upper runtime SDK stages
are separate. VSIX installation, clangd integration and signature guidance
link to the official project documentation.

The homepage is a responsive Korean/English landing page. Existing blog posts
and their permalinks are preserved, with the post index at `/archive/`.

## Local preview

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1
```

Open <http://127.0.0.1:4000>. To validate the production output:

```sh
bundle exec jekyll build --strict_front_matter
```

## Editing

- `index.html`: page content, English defaults, metadata, and project links.
- `assets/css/landing.css`: standalone responsive homepage styles.
- `assets/js/landing.js`: Korean translations, language preference, and command copying.
- `_config.yml`: GitHub Pages URL and shared Jekyll configuration.
- `_layouts/`, `_includes/`, `_sass/`: the preserved blog/archive theme.

The landing page has no package-manager, CDN, or JavaScript-framework dependency.
Its content and navigation work without JavaScript; language switching and
clipboard copying are progressive enhancements. English is the default language
when no language preference is saved; an explicit Korean or English choice is retained.

Publishing follows this repository's GitHub Pages configuration. No separate
Sites hosting or backend is required. Keep release scope and prerequisites
aligned with the linked project READMEs and installation guides.
