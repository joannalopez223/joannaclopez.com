# joannaclopez.com

The personal website of Joanna Lopez. It is plain HTML, CSS and JavaScript, put together by [Jekyll](https://jekyllrb.com), which GitHub Pages runs on its own.

## Changing the site

| To change | Edit |
| --- | --- |
| Words on a page | The page's `.html` file, such as `about.html` |
| The menu, footer or anything on every page | `_layouts/default.html` |
| Colors and fonts | The `:root` block at the top of `assets/css/site.css` |
| Your email or the site's address | `_config.yml` |
| The visitor counter (remove the line to turn it off) | `goatcounter` in `_config.yml` |
| A demo or the slide viewer | `assets/js/` |

The lines between `---` at the top of each page set its browser tab title and its description in search results.

Images are WebP files in `assets/img/`. Before adding a photo, remove its location data and make it no wider than about 1,800 pixels.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `real-or-ai.html` | Real or AI? Follow the gaze |
| `ai-images-and-emotion.html` | Can AI pictures move us? |
| `road-citizen-inspector.html` | Road Citizen Inspector |
| `wavebrigade.html` | WaveBrigade |
| `ticktrax.html` | TickTrax |
| `budgetfit.html` | BudgetFit |
| `shatterblade.html` | Shatterblade |
| `hands-of-the-damned.html` | Hands of the Damned |
| `mentoring.html` | Mentoring |
| `about.html` | About me |

## Previewing on your computer

With [Ruby](https://www.ruby-lang.org) installed:

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Credits

The fonts are [Inter](https://github.com/rsms/inter) and [Playfair Display](https://github.com/clauseggers/Playfair-Display), under the SIL Open Font License. The licenses are in `assets/fonts/`.
