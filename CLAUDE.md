# CLAUDE.md: Software guide

Instructions for any assistant (or person) editing this repository.

## Standing rules from the owner

1. **The last page is always the references page.** `sources.md` stays the final entry of `_data/nav.yml`. It is
   generated from `_data/sources.yml`; add a source there and its id to the `src` list of the page that uses it.
2. **The appearance selector is a paint-palette icon, icon only.** Never a label, never "Aa".
3. **Content comes first.** Every chapter has at least one figure or live lab that explains something, a
   "Check yourself", a summary for a ten-year-old with something to try, and its sources.
4. **Nothing appears out of nowhere.** The Big Picture comes first. New terms go in `_data/glossary.yml`.
5. **Numbers are honest.** A number is computed by `assets/js/core.js`, printed by a snippet that ran, measured (say on
   what), or cited. Vendors' figures are called reports.
6. **Plain words.** Short sentences, no hype, no emoji, no small capital labels over headings.
7. **A tool needs a reason.** Say when to reach for it and when not to.

## Build and check

```bash
bundle exec jekyll build --baseurl /software       # LC_ALL=C.UTF-8
node tools/test_core.js                            # lab arithmetic, the Tool Wall, numbers quoted in chapters
python3 tools/check_site.py                        # structure, ids, links, sources-last, palette icon
python3 tools/run_snippets.py --check              # Python and shell examples print what the page shows
node tools/shoot.js http://localhost:4000/software # render every page at two widths (Playwright)
python3 tools/versions.py                          # read tool versions from PyPI again
```

`run_snippets.py` runs a `python` or `bash` block that is followed at once by a `text` block. It needs the packages in
`tools/requirements.txt`. A computed number in a chapter is followed by a hidden check, `<!--n:expression=value-->`,
which `test_core.js` evaluates (`C` is `core.js`).

## Layout

- Pages are Markdown with front matter: `title, tease, dek, hero, quiz, ten, try, src`. The layout adds everything else.
- One nine-line program, `umbrella.py`, runs through the home page, the Big Picture and every chapter.
- `_data/tools.yml` is the Tool Wall: `id, n` name, `r` rack, `i` drawing (in `wall.js`), `s` stage 1 to 4 (0 = only when
  needed), `old`, `q` what it does, `w` when, `a` others, `c` first step, `u` chapter, `pk` PyPI name.
- `assets/js/figs.js`: figures (`V.fig`) and labs (`V.lab`); `bigpic.js` the Big Picture; `wall.js` the Tool Wall;
  `home.js` the slider on the home page. `labs.md` lists every lab; add a new one there too.
- `assets/js/viz.js`, `kit.js`, `assets/css/kit.css` are shared with sibling guides; `site.css` is this guide's identity:
  a workshop manual, red steel and pegboard, Barlow and Zilla Slab. `warmth.js` is shared byte for byte.
- File names are URLs. Keep the old numbered names even where the chapter number differs.

## Footer bar and search tags

- `assets/js/footbar.js` adds Star, Bookmark, Share, Cite and the visitor count after the feedback link. The file is the same
  in every guide: change it everywhere at once.
- `_includes/seo.html` writes the canonical address, preview card and citation tags. The preview picture is
  `assets/social.png` (1200 × 630, a screenshot of the home page): retake it after a redesign.
