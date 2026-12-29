# Authentication and request flow

## What authentication exists?

There is no application authentication in this project. The repository started empty, and the New Year page is a public, static website. It does not have sign-in or sign-up forms, user accounts, sessions, cookies for identity, an API server, or protected routes.

That is intentional: friends should be able to open the celebration link without creating an account.

## Components

- `index.html`: the entire website, including semantic page sections, styles, and browser-side interactions.
- The CSS: layout, typography, responsive styling, star-field presentation, fireworks and confetti animation.
- The inline JavaScript: canvas star animation, the celebration button, and the wish interaction.
- Google Fonts: the page references DM Sans and Playfair Display from Google Fonts. This is a presentation dependency, not an authentication provider.
- GitHub Pages (when enabled): serves the public files. It does not authenticate individual visitors to this public site.

## Request flow

1. A visitor opens the public GitHub Pages URL.
2. The browser requests the page document and its referenced font stylesheet/font assets from Google Fonts.
3. The browser renders the HTML and CSS and runs the inline JavaScript locally.
4. Clicking **Make a little magic** creates fireworks and confetti in that visitor's browser.
5. Typing a wish and pressing **Send my wish into the stars** displays an on-screen message locally. The wish is not posted to a server, stored in a database, or sent to the repository owner.
6. No application API request is made, and there is no token refresh or logout flow.

## Credentials, secrets and tokens

- No API keys, client secrets, passwords, access tokens, refresh tokens, or private keys are needed by the website.
- No credentials are embedded in `index.html`, CSS, JavaScript, or this repository's static-site configuration.
- A public visitor does not need a GitHub account to open the published page.
- The repository owner needs an authenticated GitHub session and write permission to commit changes or configure Pages. GitHub's own tooling handles that authorization; the website never receives or reads the owner's GitHub token.
- Do not add a GitHub personal access token to frontend code. Anything shipped to a browser is visible to visitors.

## Deployment

To publish the static site using GitHub Pages:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.
4. Wait for the Pages deployment to complete. The public site URL is:
   `https://anureet1606-a11y.github.io/newyear2027/`

The deployment step requires repository-owner permissions; viewing the public site does not.

## Scope and privacy note

The wish box is a decorative, browser-local interaction. It is not a guestbook. If a future version needs accounts, saved wishes, or a shared message wall, it will need a backend/API and a deliberate authentication and data-retention design. Secrets must remain server-side, never in browser JavaScript.
