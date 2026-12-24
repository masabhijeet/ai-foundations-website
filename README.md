# The AI Masterclass: Capsule Educational Institute

Landing and registration page for The AI Masterclass in Abu Dhabi.
Plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Where things are

| File | What it holds |
| --- | --- |
| `index.html` | Page structure and most of the text |
| `js/data.js` | Course sessions, packages, prices, tools and corporate trainings |
| `js/main.js` | Menu, curriculum accordion, package and training selection, registration form |
| `js/config.js` | Supabase address and public key for registrations |
| `css/styles.css` | Colours, layout and animations |
| `assets/` | Logo and faculty photo, with the 12 AI tool logos in `assets/tools/` |

The launch price also appears in `index.html` (page description and hero).

## Registrations

There is one form. Course sign-ups save to the `course_registrations` table in Supabase, and corporate
training requests save to `training_enquiries`. The key in
`js/config.js` is a publishable key and safe to expose. Never commit a secret or
`service_role` key.

## Publish with GitHub Pages

In the repository, go to **Settings → Pages**, choose **Deploy from a branch**,
then select `main` and `/ (root)`.
