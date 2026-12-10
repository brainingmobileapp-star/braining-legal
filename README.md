# BrainING — privacy and support

Static English (default) and Ukrainian pages for GitHub Pages. No build step, package
installation, external fonts, website analytics, or account registration.

Developer: **Borys Zinkovych**  
Support: **braining.mobile.app@gmail.com**

## Pages

Primary production addresses (English is the default):

| Page | English (default) | Ukrainian |
| --- | --- | --- |
| Home | https://brainingmobileapp-star.github.io/braining-legal/ | https://brainingmobileapp-star.github.io/braining-legal/uk/ |
| Privacy | https://brainingmobileapp-star.github.io/braining-legal/privacy/ | https://brainingmobileapp-star.github.io/braining-legal/uk/privacy/ |
| Support | https://brainingmobileapp-star.github.io/braining-legal/support/ | https://brainingmobileapp-star.github.io/braining-legal/uk/support/ |

The previously published `/en/`, `/en/privacy/`, and `/en/support/` addresses
remain working English aliases. Their canonical links point to the primary
English URLs. The language switch keeps visitors on the corresponding page;
English appears first. No browser-language detection or language cookies are used.

Source changes appear online after committing, pushing, and a successful Pages
deployment.

## Publish on GitHub Pages

1. Commit these files and push the `main` branch to
   `https://github.com/brainingmobileapp-star/braining-legal`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select **main** and **/(root)**, then **Save**.
5. Wait for the Pages deployment and open each URL above without signing in.

Keep `.nojekyll` at the root. Files use relative links and work under the
`/braining-legal/` project prefix. If the owner or repository name changes,
update canonical/alternate/Open Graph URLs in the HTML and `sitemap.xml`.

GitHub's instructions:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Use in the app and App Store Connect

- Add a visible link to the privacy page in the app's settings.
- Feedback may open `mailto:braining.mobile.app@gmail.com`; also provide the
  support page or a visible address for users without a configured mail app.
- Set **Privacy Policy URL** to the privacy page in App Store Connect.
- Set **Support URL** to the support page, with the appropriate localization.
- Keep App Privacy declarations consistent with the app's actual collection.

## Policy facts checked on December 8, 2026

The policy was drafted against the current BrainING iOS source and read-only
PostHog project settings. No analytics settings were changed.

- Local hints only; the cloud hint fallback has been removed.
- Five explicit gameplay event types; no Session Replay, screen recordings,
  UI interaction autocapture, or automatically captured screen views.
- Random identifiers and technical SDK metadata are included in analytics.
- The configured PostHog region is US; project IP anonymization is disabled.
- The effective configured event retention window is **24 months**, inherited
  from the current default, with deletion enabled for that default.
- PostHog performs scheduled deletion and retains backups. The policy does
  not promise deletion exactly at the 24-month boundary.
- There is no in-app analytics switch. The policy does not claim one exists,
  that email automatically opts a device out, or that uninstalling deletes
  previously collected cloud data.
- Support is handled at the supplied Gmail address.
- GitHub Pages logs visitor IP addresses for security. This website itself
  has no analytics scripts, form backend, cookies, or browser storage.

Provider references:

- https://posthog.com/privacy
- https://posthog.com/docs/data/events-retention
- https://posthog.com/docs/privacy/data-storage
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- https://policies.google.com/privacy

Recheck both language versions whenever the app, providers, retention settings,
or contact details change. Publishing a policy does not implement a consent
flow or other app functionality.

## Editing

The six primary `index.html` files are directly editable. Keep the three legacy
English aliases under `en/` synchronized when changing English content. Shared styles and the optional
copy-email button are in `assets/styles.css` and `assets/site.js`. All text and
navigation remain available without JavaScript. The copy button appears only
when the browser supports the Clipboard API in a secure context.

The original BrainING app icon is in `assets/app-icon.png`. The locally hosted
Rubik Bubbles heading font and its OFL license are in `assets/fonts/`.
