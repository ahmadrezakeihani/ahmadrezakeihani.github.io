# Ahmadreza Keihani — academic website

Plain HTML. No build step, no frameworks, nothing to install. All of your words live in one
folder called `content`. All of the design lives in one file called `assets/style.css`. The
two never mix.

To look at the site on your own computer, double-click **index.html**. Everything works,
including the videos.

---

## The folder structure, in plain language

```
index.html          the home page
projects.html       key research projects
publications.html   publications
news.html           news
cv.html             academic CV
life.html           on life and experience
contact.html        contact

content/            >>> ALL YOUR TEXT IS HERE. This is the folder you edit. <<<
   site.js          your name, titles, links, and the navigation bar
   home.js          research interests, brief bio
   projects.js      the research projects
   publications.js  the publication lists
   news.js          news items
   cv.js            the CV summary
   life.js          the questions and answers on the life page
   contact.js       contact details

images/             every photograph, figure and video still
videos/             the project videos
documents/          your CV as a PDF

assets/
   style.css        the design: colours, type, spacing
   render.js        the machinery that puts your text on the page. Leave it alone.
```

**The seven `.html` files contain no text of yours.** They are empty frames. You never need to
open them. If you want to change a word, the word is in `content`.

---

## Which file changes which section

| To change | Open |
| --- | --- |
| Your name, job title, the links under your photo | `content/site.js` |
| The items in the top navigation bar | `content/site.js` |
| Research interests, brief bio | `content/home.js` |
| A research project, its figures or videos | `content/projects.js` |
| A publication | `content/publications.js` |
| A news item | `content/news.js` |
| Education, honours, grants, teaching | `content/cv.js` |
| The questions and answers about life | `content/life.js` |
| Email, phone, address | `content/contact.js` |
| Text size, column width, the blue of the links | `assets/style.css`, top block only |

---

## How to edit a content file

Open it in any text editor — Notepad, TextEdit, or straight in GitHub in your browser. You will
see blocks that look like this:

```js
{
  date: "Dec 2026",
  text: `Our noise-masking paper is out in <i>Brain Stimulation</i>.`
},
```

Change what is between the quotation marks `"…"` or the backticks `` `…` ``. Leave the commas,
the braces `{ }` and the square brackets `[ ]` where they are. That is the whole skill.

Inside the backticks you can write normally, including apostrophes and line breaks. A blank
line starts a new paragraph. Three small pieces of mark-up are available:

| To get | Type |
| --- | --- |
| A link | `<a href="https://address">the words you see</a>` |
| *Italics* | `<i>NeuroImage</i>` |
| **Bold** | `<b>Keihani A</b>` |

---

## Adding a publication

Open `content/publications.js`, find the right group, copy one line between backticks, paste it
at the top of that group, and edit it. Keep the comma at the end. The numbers down the left
side are generated automatically — never type them.

## Adding a news item

Open `content/news.js`, copy one `{ … },` block, paste it at the top, change the date and the
text. The five newest appear on the home page automatically; all of them appear on the news
page.

## Adding a research project

Open `content/projects.js`, copy one whole block from `{` to `},`, paste it in the position you
want, and edit the six fields: `years`, `title`, `side`, `summary`, `media`, `links`. Keep the
summary to two or three sentences — that is what makes the page read well.

---

## Adding or replacing images and videos

**An image.** Drop the file into the `images/` folder. Use a plain lowercase name with hyphens
instead of spaces: `fig-my-new-result.jpg`. Then point to it from `content/projects.js`:

```js
{ image: "images/fig-my-new-result.jpg",
  alt: "A plain description, for people using a screen reader.",
  caption: "What the reader should notice." },
```

**A video you host yourself.** Put the `.mp4` in `videos/` and a still frame in `images/`:

```js
{ video: "videos/my-video.mp4",
  poster: "images/my-still.jpg",
  caption: "What the video shows." },
```

Keep these under about 20 MB. GitHub refuses any single file over 100 MB.

**A large video.** Upload it to YouTube and use the code from the end of its address:

```js
{ youtube: "m2YGgWcyKaQ",
  caption: "What the video shows." },
```

**Your photograph.** Save it over `images/portrait.jpg`, same file name. A vertical crop of
roughly 800 × 1000 pixels, head and shoulders, plain background.

**Your CV.** Export a new PDF and save it over `documents/Ahmadreza-Keihani-CV.pdf`, same file
name. The download button then points at the new one with no further change.

---

## Publishing on GitHub

### The first time

1. **Create a free account** at <https://github.com>. Your username becomes your web address,
   so choose it carefully. `ahmadrezakeihani` gives you `https://ahmadrezakeihani.github.io`.

2. **Create the repository.** Click **+** at the top right, then **New repository**. Name it
   your username followed by `.github.io`, exactly: `ahmadrezakeihani.github.io`. Set it to
   **Public**. Do not tick "Add a README file". Click **Create repository**.

3. **Upload the files.** On the empty repository page click **uploading an existing file**.
   Open this folder on your computer, select **everything inside it** — the HTML files and the
   `content`, `images`, `videos`, `documents` and `assets` folders — and drag it all into the
   browser window.

   > Drag the *contents* of the folder, not the folder itself. If you drag the folder, every
   > address gains an extra level and the links break.

4. Scroll down, click **Commit changes**, and wait for the videos to finish uploading.

5. **Turn on GitHub Pages.** Open **Settings**, then **Pages** in the left sidebar. Under
   *Build and deployment* set *Source* to **Deploy from a branch**, branch **main**, folder
   **/ (root)**. Click **Save**.

6. Wait one to three minutes, then open `https://yourusername.github.io`.

### Every time after that

1. Open your repository on GitHub.
2. Click into the `content` folder and then the file you want to change, for example `news.js`.
3. Click the pencil icon at the top right.
4. Make your edit.
5. Scroll down and click **Commit changes**.

The live site updates within a minute. If you still see the old version, force a reload with
Ctrl+Shift+R, or Cmd+Shift+R on a Mac.

To upload a new image or video, open the `images` or `videos` folder on GitHub, click
**Add file → Upload files**, and drag it in.

---

## If something goes wrong

| What you see | What it usually is |
| --- | --- |
| The page is blank below the navigation bar | A missing comma, quotation mark or backtick in the content file you last edited |
| An image is missing | The file name in `content/projects.js` does not match the file in `images/` — check capital letters |
| The site looks like unstyled text | `assets/style.css` was moved or renamed |
| The old version is showing | Force-reload with Ctrl+Shift+R or Cmd+Shift+R |
| A video will not upload | It is over 100 MB. Compress it, or put it on YouTube |

Every file on GitHub keeps its full **History**. If an edit breaks something, open the file's
History, pick the version from before your change, and restore it. You cannot permanently break
this site.
