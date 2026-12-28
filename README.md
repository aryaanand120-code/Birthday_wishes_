# Happy Birthday, My Darling Midhun ♡

A dreamy, pastel-pink, interactive birthday website, digital love letter, and memory scrapbook created for **Midhun (Darling / Appu)**.

---

## 1. Project Structure

```text
midhun-birthday/
│
├── index.html                  # Main webpage structure (all 20+ sections)
├── README.md                   # This guide (image replacement, running & hosting)
│
├── assets/
│   ├── images/                 # All demo photos (replace with your real photos!)
│   └── audio/                  # Optional audio files (lover.mp3, voice-message.mp3)
│
├── css/
│   └── style.css               # Cute Dreamy Pink theme, animations & responsive design
│
└── js/
    ├── config.js               # EASIEST FILE TO EDIT: captions, letters, quiz, dates
    ├── main.js                 # Opening envelope, floating hearts/stars, confetti
    ├── countdown.js            # Live Asia/Kolkata countdown to 9 February 2027
    ├── memories.js             # Scrapbook Polaroids, Lightbox, Flipbook & Timeline
    ├── letters.js              # Main sealed letter, Open-When letters & Time Capsule
    ├── surprises.js            # Reasons, Appu Corner, Scratch Cards, Jar, Gifts, Quiz, Cake
    └── media.js                # Music player & Voice Message player
```

---

## 2. Image Replacement Guide (No Code Edits Needed!)

To replace any demo image with your own photograph, simply save your photo into `assets/images/` **with the exact same filename** listed below:

| Filename in `assets/images/` | Where It Appears on the Website |
| :--- | :--- |
| `hero-demo.png` | **Hero Section** (top birthday introduction photo) |
| `maruti-memory-demo.png` | **Our Love Story** (Maruti 800 memory frame, Scrapbook #2, Flipbook Ch.1, Timeline) |
| `appu-demo.png` | **The Appu Corner** (Appu's photo frame) |
| `couple-memory-1.png` | **Scrapbook Slot 1** + Flipbook Ch.4 |
| `couple-memory-2.png` | **Scrapbook Slot 3** |
| `couple-memory-3.png` | **Scrapbook Slot 4** + 18 Sep 2024 Timeline |
| `couple-memory-4.png` | **Scrapbook Slot 5** |
| `couple-memory-5.png` | **Scrapbook Slot 6** |
| `couple-memory-6.png` | **Scrapbook Slot 7** |
| `couple-memory-7.png` | **Scrapbook Slot 8** |
| `couple-memory-8.png` | **Scrapbook Slot 9** |
| `couple-memory-9.png` | **Scrapbook Slot 10** |
| `couple-memory-10.png` | **Scrapbook Slot 11** + Dec 2026 Timeline |
| `couple-memory-11.png` | **Scrapbook Slot 12** |
| `couple-memory-12.png` | **Scratch Card #3** (hidden photo surprise) |
| `flipbook-demo-1.png` | **Memory Flipbook Chapter 2** |
| `flipbook-demo-2.png` | **Memory Flipbook Chapter 3** |
| `gift-2-demo.png` | **Mystery Gift #2** (surprise photograph) |
| `birthday-finale-demo.png` | **Grand Finale** (revealed after blowing out the cake candles) |

> **Tip:** If your real photos are `.jpg` instead of `.png`, either convert/save them as `.png` with the same name, or update the `.png` extension in `js/config.js` / `index.html`.

---

## 3. Audio Replacement Guide

- **Personal Voice Message:** Record your voice note (`.mp3`), name it `voice-message.mp3`, and place it inside `assets/audio/voice-message.mp3`.
- **Background Song ("Lover – Taylor Swift"):** If you have an authorised local `.mp3` copy, place it at `assets/audio/lover.mp3`. Otherwise, the player already provides direct links to Spotify and YouTube without any broken errors.

---

## 4. Customising Text, Captions, Letters & Quiz

Open `js/config.js` in any text editor (Notepad, VS Code, etc.) to edit:
- Scrapbook captions and dates
- Flipbook chapters
- "Reasons Why I Love You" cards and Jar notes
- "Open When..." letters
- Scratch card messages
- Three Mystery Gifts
- Quiz questions and answers
- Special Dates Calendar milestones

To edit the main sealed letter ("To My Favourite Person...") or the 5-Year Time Capsule letter, open `index.html` and search for `main-letter-paper` or `capsule-content`.

---

## 5. How to Run Locally

1. **Quickest way:** Open the `midhun-birthday` folder and double-click `index.html` to open it in Chrome, Edge, or Safari.
2. **Recommended local server (best for audio/canvas):** Open a terminal inside `midhun-birthday` and run:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

---

## 6. How to Host Online for Free & Share With Midhun

### Option A: Netlify Drop (Easiest — No Coding Tools Needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and create a free account.
2. Drag and drop the entire `midhun-birthday` folder onto the page.
3. Netlify gives you a live `https://...netlify.app` link in seconds that you can send to Midhun!
4. To update photos later, just re-drag the updated folder in Netlify's Deploys tab.

### Option B: GitHub Pages (Free)
1. Create a free GitHub account and a new repository.
2. Upload all files from `midhun-birthday/`.
3. Go to **Settings → Pages → Deploy from branch (`main`)**.

---

## 7. Privacy & Password Protection

- **Important:** An unlisted link on Netlify, GitHub Pages, or Vercel is **public on the internet** — anyone who guesses or receives the URL can view it, and search engines might index it unless blocked.
- **Free Password Protection Options:**
  1. **Cloudflare Pages + Cloudflare Zero Trust Access (Free):** Host on Cloudflare Pages and enable Access in front of your site so only Midhun's email address can receive a one-time login code to view it.
  2. **StatiCrypt (Free & Open-Source):** Before uploading, run your `index.html` through [StatiCrypt](https://robinmoisson.github.io/staticrypt/) to wrap the page in AES-256 password encryption — Midhun will see a clean password prompt before the opening envelope loads!
