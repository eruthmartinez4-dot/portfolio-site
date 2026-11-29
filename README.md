# Emma Martinez: Artist Portfolio and Woven Memory

**Live site:** https://coding-for-the-web----emart.web.app
**Presentation:** [`docs/presentation.pdf`](docs/presentation.pdf)
**Earlier course work:** [ContextCuration repository](https://github.com/eruthmartinez4-dot/ContextCuration)
**Instagram:** [@artby_._em](https://www.instagram.com/artby_._em/)

![Woven Memory: my red wagon painting woven over and under with strips of color in my palette](public/images/woven/pour-412-over-under.jpg)

## What this is

This is my final project: a website that shows my artwork (paintings, prints, charcoal drawings, and loom weavings) and features **Woven Memory**, an AI-assisted art project I made earlier in the course. It's published live with Firebase Hosting.

The site has four parts:

| Part | What it does |
| --- | --- |
| **Home** | Opens with two of my pieces (my red wagon painting and an ink wash) cut into strips and woven together, the way I weave photographs on tree bark. |
| **Gallery** | 15 pieces. Visitors can filter by painting, prints, drawing, or weaving, and click any piece to see it large. |
| **Woven Memory** | A project page: the idea, how I gave an AI my style, my process, what went wrong, and my reflection. |
| **The loom** | The Woven Memory tool itself, running live. Anyone can weave an image with a pour of color in my palette and save the result. |

| Home | Gallery |
| --- | --- |
| ![Home page](docs/screenshots/home.jpg) | ![Gallery](docs/screenshots/gallery.jpg) |
| **Woven Memory page** | **The loom** |
| ![Woven Memory project page](docs/screenshots/project.jpg) | ![The loom tool](docs/screenshots/studio.jpg) |

## Why I built it

This course was about making AI tools personal: giving them the right context so they work from *my* information instead of generic guesses. I first did that with notes and a vector database, then with my art. By the end, Woven Memory was my favorite thing I'd made, but it only lived as a file in a repository that no one would open.

I chose a portfolio for the final because it brings everything together in one place people can actually visit. It shows my art and the AI project side by side, so the AI work reads as part of my practice and not a separate experiment. A portfolio is also something I'll keep using after the class. And it's exactly the kind of site the Firebase Hosting slides describe as a good fit: everything runs in the browser, with no server.

## The intent

Two things I wanted the site to do:

1. **Look like my work, not like a template.** I started from a generic "UI/UX designer" template that still said "Your Name." I replaced all of it: the colors are my palette (burgundy, mauve, periwinkle, deep green, chartreuse), and the home page opens with a weave, because weaving and grids run through my work.
2. **Answer my own critique of Woven Memory.** In my build notes, I said I wished the AI had made a finished piece of art rather than a tool. On this site, the tool sits inside a gallery of finished pieces and a story about how they were made, so it reads as art with a process behind it.

## How I got here: the course, step by step

### 1. Context curation: local model vs Gemini, with and without a vector DB

In the [ContextCuration repository](https://github.com/eruthmartinez4-dot/ContextCuration), I built a curated context folder: 14 dated, one-topic Markdown files about a synthetic persona (synthetic so that nothing private went into a public repo or Google's free tier). I wrote 12 fixed test questions with expected answers, including facts, preferences, contradictions between old and new notes, missing information, and relationships between people. Then I ran each question four ways:

| Setup | Correct | Median time | Prompt size |
| --- | --- | --- | --- |
| Phi-4 Mini (local), all notes in the prompt | 5 of 12 | 77 seconds | 23,355 characters |
| Phi-4 Mini (local), vector DB, top 3 chunks | 7 of 12 | 21 seconds | 1,953 characters |
| Gemini Flash, all notes in the prompt | 11 of 11 that ran | 5 seconds | 23,355 characters |
| Gemini Flash, vector DB, top 3 chunks | 4 of 9 that ran | 4 seconds | 1,953 characters |

What I learned:

- **The local model's context window was the bottleneck.** My notes were about 5,700 tokens, but Phi-4 Mini had room for 4,096. With everything pasted in, part of every prompt was cut off. In one answer, it lost my instructions entirely and replied like a generic chatbot.
- **The vector DB made the local model usable but missed things.** It shrank prompts 12 times and made Phi-4 Mini 3.6 times faster, but the search found the right files only about half the time (52%).
- **For a small corpus, Gemini with everything was best.** It was the only setup that noticed newer notes replaced older ones. With only 3 retrieved chunks, both models confidently repeated outdated facts, which is the most dangerous kind of mistake because it looks sure of itself.
- **Curation matters as much as the model.** A dated journal entry wasn't enough to override an older file. When a fact changes, the original note has to change too.

Evidence: the comparison write-up, results, logs, and screenshots are in the ContextCuration repository (`COMPARISON.md`, `RESULTS_SUMMARY.md`).

### 2. Stretch: knowledge graphs and MCP

I wrote an analysis of when a knowledge graph helps and when it wastes compute (`STRETCH_GRAPHDB.md` in ContextCuration). Graphs should help with relationship questions, like "everyone connected to my capstone," which the vector DB kept getting wrong, but they cost extra Gemini calls and go stale when notes change.

I started building the graph to connect my notes to the Claude desktop app through MCP. **This part is unfinished:** the graph build saved 3 of its 5 batches, then Gemini's servers kept returning "overloaded" errors (503 and 504).

### 3. AI-assisted art: Woven Memory

The assignment was to use context stuffing to make AI-assisted art. I gave an AI a style pack all at once: my answers about colors, mood, subjects, and inspiration, plus photos of 15 of my pieces. From that, it noticed the threads in my work (weaving and grids, family photos painted like old film, fluid ink against careful rendering) and built a digital version of my photo-weaving technique.

### 4. The final: this portfolio, published with Firebase Hosting

I turned the unused template into this site, brought in my artwork and the loom, and published it following the course's Firebase steps: a preview link first, then the live deploy.

## How it works

It's plain HTML, CSS, and JavaScript, with no framework and no build step.

```
public/                      Everything Firebase publishes
  index.html                 Home, gallery, Woven Memory feature, About
  works.js                   Artwork titles, descriptions, and mediums (edit here to rename pieces)
  script.js                  Hero weave, gallery filters, and the large-view lightbox
  styles.css                 Colors, type, and layout for the whole site
  woven-memory/index.html    The project page
  woven-memory/studio/       The loom
  images/                    My artwork (web-sized) and Woven Memory outputs
  fonts/                     Bricolage Grotesque and Newsreader, hosted with the site
  404.html                   Page shown for a broken link
firebase.json                Tells Firebase to publish only public/
.firebaserc                  Links this folder to my Firebase project
docs/                        Presentation PDF and screenshots for this README
```

- **The hero weave** cuts two images into strips with JavaScript: it lays down horizontal strips of the ink wash, then vertical strips of the wagon painting, then puts the ink wash back on top at every other crossing. That's an over-under weave. Small shadows make the strips look like paper.
- **The gallery** is built from the list in `works.js`, so adding or renaming a piece means editing one file, not the page.
- **The loom** draws on an HTML canvas. The color pour comes from layered noise that is bent back into itself so it flows like liquid, then mapped onto my palette. A film effect softens the color and adds grain and a light leak. If you choose a photo, it stays in your browser and is never uploaded.

### Publishing

```bash
npx firebase-tools login
npx firebase-tools hosting:channel:deploy demo   # preview link, checked first
npx firebase-tools deploy --only hosting         # live site
```

I used `npx firebase-tools` instead of installing Firebase globally because my Mac blocked the global install (see below).

## Successes

- A live, public site that looks like my work, with real titles, my palette, and my Instagram.
- A real comparison of local and cloud AI, with numbers, rather than a gut feeling about which is better.
- Woven Memory picked up my color palette even though most of the samples I gave it were black and white.
- I went from never having opened Terminal to running local AI models, building a vector database, and deploying a website.

## Failures and how I got past them

| Problem | What happened | Fix |
| --- | --- | --- |
| Python too old | My Mac's built-in Python was 3.9. | Installed Python 3.12 alongside it. |
| A package wouldn't install | `cryptography` tried to build from source and failed. | Upgraded pip and told it to prefer ready-made packages. |
| pip broke itself | An interrupted upgrade left pip half-installed. | Deleted the broken pieces and reinstalled pip. |
| Terminal stuck at `dquote>` | A quotation mark went missing when I pasted my API key. | Cancelled with Control + C and set the key without quotes. |
| Evidence ignored by Git | The class `.gitignore` hid my context folder and all `.log` files. | Changed the `.gitignore` and saved logs as `.txt`. |
| Gemini limits | The free tier allowed 20 requests a day, and the servers were often overloaded. | Recorded the failed runs honestly and planned retries around the limit. |
| Wrong photo, wrong look | Woven Memory first used my sneaker study and made an "oil slick" instead of an ink pour. | Checked each output and iterated. |
| HEIC photos | My iPhone photos couldn't be read until they were converted. | Converted them to JPG. |
| Zips on GitHub | I uploaded zip files, which GitHub doesn't open. | Unzipped first and uploaded the folders. |
| Firebase permission error | `npm install -g` failed with EACCES. | Used `npx firebase-tools` for every command. |
| Fonts from Google | The site depended on Google's font servers. | Hosted the two typefaces with the site. |
| A stretched image | One CSS rule was missing `height: auto`. | Caught it by checking screenshots at desktop and phone sizes. |
| Hidden files | GitHub's drag-and-drop skipped `.firebaserc`. | Added it by hand. |

## What I'd do next

- Finish the knowledge graph and MCP connection once Gemini's servers cooperate.
- Add more Woven Memory pieces made from my own family photos.
- Make the color pour from my real ink washes instead of generated noise, so every strip carries my own marks.

## How AI was part of this

I worked with Claude (claude.ai) throughout the course. It wrote much of the code and helped me debug each setup problem; I made the creative and design decisions, ran every test and deployment myself, and judged the results. The local model (Phi-4 Mini through Ollama), the embeddings (all-minilm), the vector database (ChromaDB), and Gemini Flash were the models I compared in the context curation work.

## Credits

All artwork © Emma Martinez. Fonts: Bricolage Grotesque and Newsreader, under the SIL Open Font License (licenses in `public/fonts/`).
