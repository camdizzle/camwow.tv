# camwow.tv

The home page of https://camwow.tv: a directory of CamWOW's AI projects and Twitch projects.

Plain HTML, CSS and JavaScript. There is nothing to install or build. The files in this repository are the files the server sends.

- `index.html`: the page. Each project is one `<li class="project">`.
- `style.css`, `script.js`: the look, and the screen that changes as you point at a project.
- `img/`: a 1120 by 840 picture for each project, and a 224 by 168 `-small` copy for phones. Steam games use 1280 by 720 and 224 by 126.
- `fonts/`: Bowlby One and Hanken Grotesk, both under the SIL Open Font License.

To look at it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Add a project

Copy a `<li class="project">` block in `index.html`. Change the link, name, text and picture, and add both picture sizes to `img/`.

## Publishing

Plesk copies `main` to the site's `httpdocs` folder. Once the webhook below is set up, **every push to `main` goes live**.

### Plesk setup, once

1. Download a copy of the current `httpdocs` folder, so the old site can be put back.
2. In Plesk, open Websites & Domains > camwow.tv > Git > Add Repository. Choose the remote repository option and enter `https://github.com/camdizzle/camwow.tv.git`.
3. Set the branch to `main`, deployment to automatic, and the server path to `/httpdocs`.
4. Copy the webhook URL from the repository's settings in Plesk. Keep it private: anyone who has it can start a deploy.
5. On GitHub, open Settings > Webhooks > Add webhook. Paste the URL as the payload URL and send just the push event.

To undo a change, `git revert` it and push.
