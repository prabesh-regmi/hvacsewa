# HVAC Sewa

Static website for HVAC Sewa, a heating, ventilation, air conditioning and refrigeration company based in Kathmandu, Nepal. Visitors can explore 14 services, browse 18 projects, meet the team and request a quote through WhatsApp.

## Preview locally

Open [index.html](index.html) directly, or run a local server from the repository root with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://127.0.0.1/). Press **Ctrl+C** to stop the server. The HTML, CSS, JavaScript, photos and fonts are included in the repository. Google Maps and WhatsApp require an internet connection.

## Edit the site

| What to change | Where to edit |
| --- | --- |
| Homepage, project walkthrough and airflow demo | [index.html](index.html) |
| Carousel photos, order and timing | [Image instructions](img/hero/README.txt) and [js/hero-images.js](js/hero-images.js) |
| Team profiles and company links | [about.html](about.html) |
| Office map and directions | [index.html](index.html) and [contact.html](contact.html) |
| Service cards and full guides | [services.html](services.html) and [tools/services.mjs](tools/services.mjs) |
| Project cards, photos and planning notes | [projects.html](projects.html), [img/projects/](img/projects/) and [tools/projects.mjs](tools/projects.mjs) |
| Detail page templates and interactive diagrams | [tools/build-details.mjs](tools/build-details.mjs) and [tools/diagrams.mjs](tools/diagrams.mjs) |
| Search titles and descriptions | [tools/search-copy.mjs](tools/search-copy.mjs) |
| Public URLs, business details, structured data and social previews | [tools/seo.mjs](tools/seo.mjs) |
| Shared styling and behaviour | [css/](css/) and [js/](js/) |

### Rebuild the site and check SEO

After editing any page or search copy, run the generator and checks from the repository root. They use only Node.js built-in modules and have been tested with Node.js 22.

```sh
node tools/build-details.mjs
node tools/check-seo.mjs
git status --short
```

The generator updates the marked SEO blocks in the five root HTML files and the service selector in [contact.html](contact.html). It rebuilds the directory pages below, the service and project details, [sitemap.xml](sitemap.xml) and [robots.txt](robots.txt). **Edit the sources above and commit the generated files alongside them.**

The public routes preserve the existing addresses at [hvacsewa.com](https://hvacsewa.com/). The flat HTML files also work for older preview links. Their canonical tags point to the directory URLs.

| Editable source | Public path | Generated file |
| --- | --- | --- |
| `services.html` | `/services/` | `services/index.html` |
| `projects.html` | `/projects/` | `projects/index.html` |
| `about.html` | `/about-us/` | `about-us/index.html` |
| `contact.html` | `/contact-us/` | `contact-us/index.html` |

To add a service or project, copy an existing catalog card and give its `<article>` a unique ID. Use the same ID as the key in the matching `.mjs` file and in the detail link. For example, `maintenance` maps to [services/maintenance.html](services/maintenance.html) and the `services/maintenance` entry in [tools/search-copy.mjs](tools/search-copy.mjs). When removing or renaming an entry, update its search copy and links and remove the obsolete HTML file.

The five top-level HTML pages each contain their own header and footer. Update all five for shared navigation changes, then rebuild. Detail pages inherit their navigation from the corresponding catalog.

### Quote requests

Links such as [a maintenance inquiry](contact-us/?service=maintenance#contactForm) select a service and scroll to the form. [js/main.js](js/main.js) validates the fields and opens WhatsApp with a draft. The visitor reviews the message and presses **Send** in WhatsApp. The site has no server-side inbox or database.

## Publish on GitHub Pages

1. Push the site files, including the generated HTML, to `main`.
2. In the repository, open **Settings → Pages** and choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.

GitHub Pages can serve the checked-in files directly. Keep internal URLs relative so the site also works under a repository subpath such as `/hvacsewa/`. See [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Before publishing

- Follow **Explore maintenance** from the homepage and confirm **Get a Free Quote** selects routine maintenance.
- Open a project through its sector filter and try the photo viewer and detail link.
- Check the mobile menu, animation controls and office maps on Home and Contact.
- Open a nested detail URL directly and verify its images, navigation and related links.

## Launch on hvacsewa.com

The canonical URLs, social images and sitemap use `https://hvacsewa.com/` even when previewing on GitHub Pages. Keep the site's directory structure when replacing the existing website. Configure the host to serve `index.html` for directory requests.

After switching the domain to the new build, test the four original routes above and a detail page. Check that [the sitemap](https://hvacsewa.com/sitemap.xml) and [robots.txt](https://hvacsewa.com/robots.txt) serve the new files. Submit the sitemap in [Google Search Console](https://search.google.com/search-console) and inspect the homepage and a service URL.

## Fonts

Fraunces and Plus Jakarta Sans are bundled under the SIL Open Font License. See the [Fraunces license](fonts/fraunces-OFL.txt) and [Plus Jakarta Sans license](fonts/plusjakartasans-OFL.txt).
