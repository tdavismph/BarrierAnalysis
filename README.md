# BarrierAnalysis.org

Source files for [BarrierAnalysis.org](https://barrieranalysis.org), the reference site for Barrier Analysis.

Barrier Analysis is a rapid assessment method for behavior change programs. It compares people who practice a behavior (Doers) with people who do not (Non-Doers) to identify the determinants that most influence the behavior, so that messages and activities can be designed around them. Tom Davis, MPH, developed the method in 1990 in the Dominican Republic. It is used in health, nutrition, WASH, agriculture and other sectors.

For a general description of the method, see the [Wikipedia article on Barrier Analysis](https://en.wikipedia.org/wiki/Barrier_analysis).

## What the site offers

- An explanation of the method, its steps, its 12 determinants and its history
- Training manuals, guides and a video
- A searchable list of studies, reports, theses and guides that apply Barrier Analysis
- Planning, questionnaire, data collection and reporting tools
- An online tabulation tool that codes open-ended answers and analyzes Doer and Non-Doer responses in the browser
- The Barrier Analysis Field Challenge, a scored training simulation in English, French and Spanish
- Contact details for training and consulting requests

## Files

| File | Contents |
| --- | --- |
| `index.html` | Home page |
| `about.html` | The method, the process, the 12 determinants and the history |
| `training.html` | Manuals, guides, video and workshop descriptions |
| `research.html` | Publication list with search and filters |
| `tools.html` | Implementation tools and checklist |
| `tabulation.html` | Online tabulation tool |
| `ba-field-challenge.html` | Barrier Analysis Field Challenge simulation |
| `faq.html` | Frequently asked questions |
| `contact.html` | Contact form and training and consulting information |
| `assets/base.css` | Shared fonts, colors, header, menu and footer, used by every page |
| `assets/site.css` | Shared page styles (buttons, sections, cards, home page) |
| `assets/site.js` | Share links and the citation date in the footer |
| `assets/fonts/` | EB Garamond and Source Sans 3 font files, with their open licenses |
| `assets/drawings/` | Drawings from the 2004 Facilitator's Guide |
| `assets/favicon.svg`, `assets/apple-touch-icon.png` | Browser-tab and home-screen icons |
| `assets/preview.jpg` | Image shown when a link to the site is shared |
| `BA_Cover.png` | Cover photo from the 2004 Facilitator's Guide (photo: Rodney Rascona / Food for the Hungry) |
| `sitemap.xml` | Page list for search engines |
| `google724f89caf089c845.html` | Google Search Console ownership check (do not delete) |
| `CNAME` | Custom domain setting for GitHub Pages (do not delete) |

There are no build steps. The look of the site (fonts, colors, header, footer, buttons) is set in `assets/base.css` and `assets/site.css`, so a change there applies to every page. Each page keeps only the styles and scripts for its own content. The Field Challenge has its own design and does not use the shared styles.

## Outside services the pages load

The fonts are served from this site, not from Google Fonts.

- Google Analytics (visitor statistics), on every page except the tabulation tool
- Google Translate (the language selector in the header), on every page except the Field Challenge, which has its own English, French and Spanish versions
- SheetJS, loaded from cdnjs, which lets the tabulation tool read Excel and CSV files

## Making changes

1. Clone the repository: `git clone https://github.com/tdavismph/BarrierAnalysis.git`
2. Create a branch and edit the HTML files.
3. Open the files in a browser to check them.
4. Push the branch and open a pull request.

The site is hosted on GitHub Pages. Merging into `main` publishes the change to barrieranalysis.org, usually within a few minutes.

## Contact

Tom Davis, MPH: [tdavismph@gmail.com](mailto:tdavismph@gmail.com)

To report a problem with the site, [open an issue](https://github.com/tdavismph/BarrierAnalysis/issues).
