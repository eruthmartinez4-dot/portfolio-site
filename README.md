# Emma Martinez: Artist Portfolio

My final project: an artist portfolio featuring **Woven Memory**, an AI-assisted art project, published with Firebase Hosting.

- **Live site:** https://coding-for-the-web----emart.web.app
- **Instagram:** [@artby_._em](https://www.instagram.com/artby_._em/)

## What's here

| Page | File |
| --- | --- |
| Home: hero weave, gallery of 15 pieces filterable by medium, About | `public/index.html` |
| Woven Memory project page: idea, context stuffing, process, failures, reflection | `public/woven-memory/index.html` |
| The loom: interactive tool that weaves an image with a pour of color | `public/woven-memory/studio/index.html` |
| Artwork titles and descriptions (edit these to rename pieces) | `public/works.js` |

Plain HTML, CSS, and JavaScript, no build step. Fonts (Bricolage Grotesque and Newsreader, SIL Open Font License) are self-hosted in `public/fonts/`.

## Publish

Following the course's Firebase Hosting steps:

```bash
npm install -g firebase-tools
firebase login
firebase use --add                     # pick the Firebase project (already set in .firebaserc)
firebase emulators:start --only hosting   # test at http://localhost:5000
firebase hosting:channel:deploy demo      # public preview link
firebase deploy --only hosting            # live site
```

`firebase.json` publishes the `public` folder only.

## How it was built

Built with Claude (claude.ai) as a collaborator. The site grew out of the Woven Memory assignment in my ContextCuration repository, where I gave the AI a style pack (my palette, moods, subjects, and photos of my artwork) and it built the loom from that context.

The commands above assume Firebase is installed globally. On a Mac without admin rights, put `npx firebase-tools` in place of `firebase` (for example `npx firebase-tools deploy --only hosting`).
