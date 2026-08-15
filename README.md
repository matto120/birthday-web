# Happy Birthday, Elizabeth

A personal birthday website for Elizabeth Robbinson — elegant, warm, and interactive.

## Features

- Tap-to-open envelope with confetti
- Photo gallery (6 slots)
- Family message cards
- Soft instrumental hymn background music
- Cake-cutting finale with a surprise YouTube video reveal

## Adding Your Photos

Place your images in `assets/images/` with these filenames:

- `photo-1.jpg`
- `photo-2.jpg`
- `photo-3.jpg`
- `photo-4.jpg`
- `photo-5.jpg`
- `photo-6.jpg`

Supported formats: JPG, PNG, WebP. Edit captions directly in `index.html` or in the browser (some fields are editable).

## Adding Voice Messages

Mark and Amachi's messages are **audio notes**. Record on your phone, then add the files here:

- `assets/audio/mark-message.mp3`
- `assets/audio/amachi-message.mp3`

MP3, M4A, WAV, and OGG all work. If using M4A from an iPhone, either rename to `.m4a` and update the `data-src` in `index.html`, or convert to MP3.

## Adding Hymn Music (Optional)

For **As the Deer** and a personal **Amazing Grace** recording, add MP3 files here:

- `assets/audio/as-the-deer.mp3`
- `assets/audio/amazing-grace.mp3`

If these files are missing, the site falls back to royalty-free instrumental tracks (Kevin MacLeod, CC BY 4.0).

## Editing Messages

Open `index.html` and edit the placeholder message cards for Dad, Ruby, and the four extra slots. Mark and Amachi use voice notes (see above). The main message from you is already written — trim it as you like.

## Local Preview

Open `index.html` in a browser, or run a local server:

```bash
npx serve .
```

Then visit `http://localhost:3000`.

## Deploy to GitHub Pages

### 1. Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it something like `mum-birthday` (or any name you prefer)
3. Keep it **Public** (required for free GitHub Pages) or Private with GitHub Pro
4. Do **not** initialise with a README (this project already has one)
5. Click **Create repository**

### 2. Push this project

In PowerShell, from this folder:

```powershell
git init
git add .
git commit -m "Add Elizabeth's birthday website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your details.

### 3. Enable GitHub Pages

1. Open your repo on GitHub
2. Go to **Settings** → **Pages**
3. Under **Build and deployment**, set Source to **Deploy from a branch**
4. Branch: **main**, folder: **/ (root)**
5. Click **Save**
6. After a minute or two, your site will be live at:

   `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

### 4. Generate a QR code

Once the site is live, create a QR code pointing to your Pages URL:

- [qr-code-generator.com](https://www.qr-code-generator.com/)
- Or search "free QR code generator"

Print the QR code on a small card or gift tag so Mum can scan it on her phone.

## Cake-Cutting Video

The original YouTube link you chose has **embedding disabled** by its owner, so it cannot play inside the website. The site now uses an embeddable Happy Birthday video instead.

**Optional — use your own video file:**  
Save an MP4 as `assets/videos/happy-birthday.mp4` and it will play on the site instead of YouTube. This is the most reliable option if you want a specific recording.

At the bottom of the site, Mum will see **"Something is missing...."** When she taps it:

1. The text changes to **"Time to cut the cake!!"**
2. Confetti bursts
3. The Happy Birthday YouTube video appears and can be played

The video cannot be accessed before that button is pressed.

## Music Attribution

Fallback background music: [Kevin MacLeod](https://incompetech.com/) — Licensed under Creative Commons: By Attribution 4.0.
