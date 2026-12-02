# EZ Capital Nest · Guest Guidebook

A static, single-page guidebook site for the EZ Capital Nest suite in south Ottawa.
Plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

| File | What it is |
|---|---|
| `index.html` | Page layout: hero, your stay, reviews, Hard Rock, eat, explore, essentials, floor plan |
| `data.js` | **Edit this** to change restaurants, places to visit and photo credits |
| `styles.css` | The minimal "Paper & Stone" look (colours and fonts are at the top under `:root`) |
| `script.js` | Renders the cards, filters, nav highlight and floor-plan zoom |
| `images/` | All photos (Wikimedia Commons) plus the floor plan from the original guidebook |
| `netlify.toml` | Netlify settings (no build, caching for images) |

## Publish with GitHub + Netlify

1. Create a new GitHub repo and upload everything in this folder (keep the `images` folder).
2. In Netlify: **Add new site → Import an existing project → GitHub**, pick the repo.
3. Leave the build command empty and set the publish directory to `.` (netlify.toml already does this).
4. Deploy. Every push to GitHub redeploys the site automatically.

## Updating content

- **Add or edit a restaurant/place:** copy an entry in `data.js`, change the text, and drop a photo in `images/`.
  Set `img: ""` for a text-only card.
- **Filters:** the `tags` on each entry decide which filter it appears under
  (eat: `top`, `near`, `casual`, `downtown`; visit: `nature`, `city`, `family`, `events`).
- **Your own photos:** real photos of the suite (bedroom, kitchenette, entrance) would make the
  site even better. Add them to `images/` and swap them into `index.html`.

## Photo licensing

Photos come from Wikimedia Commons under Creative Commons or public-domain licences.
CC BY / CC BY-SA licences require credit, which the site shows under **Photo credits** in the footer.
Keep that list when you change photos. Restaurant photos show the type of dish rather than the
restaurant itself (the fajita photo is from a Lone Star Texas Grill, in Windsor).
