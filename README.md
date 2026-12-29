# TIMANOV website prototype

Static responsive prototype featuring the friendly NEX mascot and a simple demo assistant.

## Preview
Open `index.html` in a browser.

## Publish with Cloudflare Pages (free tier)
1. Create a separate GitHub repository named `timanov-site`.
2. Upload all files and folders from this package (keep `index.html` at the repository root).
3. In Cloudflare: Workers & Pages -> Create -> Pages -> Connect to Git.
4. Select `timanov-site`; framework preset: None; build command: leave empty; output directory: `/` (or `.` if the dashboard requests a relative path).
5. Deploy.

This is a front-end demo only. The NEX chat currently uses prepared local answers; it does not call an AI model and does not send data anywhere.
The existing NEXORA site/repository is intentionally not modified.
