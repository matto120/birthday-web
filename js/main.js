(function () {
  'use strict';

  const CAKE_VIDEO_LOCAL = 'assets/videos/happy-birthday.mp4';
  const YOUTUBE_EMBED_ID = '7Z5o_ejpMOk';
  const YOUTUBE_WATCH_URL = 'https://www.youtube.com/watch?v=7Z5o_ejpMOk';

  const MUSIC_PLAYLIST = [
    {
      title: 'Amazing Grace',
      src: 'assets/audio/amazing-grace.mp3',
      fallback: 'https://incompetech.com/music/royalty-free/mp3-royalty-free-music/Amazing%20Grace%202011.mp3',
    },
    {
      title: 'As the Deer',
      src: 'assets/audio/as-the-deer.mp3',
      fallback: '',
    },
  ];

  /* ── Envelope ── */
  const envelopeScreen = document.getElementById('envelope-screen');
  const envelopeBtn = document.getElementById('envelope-btn');
  const mainSite = document.getElementById('main-site');
  let siteOpened = false;

  function fireConfetti() {
    if (typeof confetti !== 'function') return;

    const duration = 2800;
    const end = Date.now() + duration;
    const colors = ['#f0d4d0', '#e4b8b2', '#c9a86c', '#fffaf5', '#c9898a'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.55 },
        colors,
      });
    }, 400);
  }

  function openEnvelope() {
    if (siteOpened) return;
    siteOpened = true;

    envelopeBtn.classList.add('opening');
    envelopeBtn.disabled = true;

    setTimeout(fireConfetti, 600);

    setTimeout(() => {
      envelopeScreen.classList.add('closing');
      envelopeScreen.setAttribute('aria-hidden', 'true');
      mainSite.classList.remove('hidden');
      mainSite.setAttribute('aria-hidden', 'false');
      initScrollReveal();
    }, 1600);
  }

  envelopeBtn.addEventListener('click', openEnvelope);

  /* ── Background music ── */
  const musicToggle = document.getElementById('music-toggle');
  let audio = null;
  let currentTrack = 0;
  let musicReady = false;
  let musicPlaying = false;

  function resolveTrackSrc(track) {
    return new Promise((resolve) => {
      const test = new Audio();
      test.addEventListener('canplaythrough', () => resolve(track.src), { once: true });
      test.addEventListener('error', () => resolve(track.fallback), { once: true });
      test.src = track.src;
      test.load();
    });
  }

  async function initMusic() {
    const track = MUSIC_PLAYLIST[currentTrack];
    const src = await resolveTrackSrc(track);

    audio = new Audio(src);
    audio.loop = false;
    audio.volume = 0.35;

    audio.addEventListener('ended', () => {
      currentTrack = (currentTrack + 1) % MUSIC_PLAYLIST.length;
      loadTrack(currentTrack, true);
    });

    musicReady = true;
  }

  async function loadTrack(index, autoplay) {
    const track = MUSIC_PLAYLIST[index];
    const src = await resolveTrackSrc(track);

    if (!audio) {
      audio = new Audio(src);
      audio.volume = 0.35;
      audio.addEventListener('ended', () => {
        currentTrack = (currentTrack + 1) % MUSIC_PLAYLIST.length;
        loadTrack(currentTrack, true);
      });
    } else {
      audio.src = src;
    }

    if (autoplay && musicPlaying) {
      audio.play().catch(() => {});
    }
  }

  async function toggleMusic() {
    if (!musicReady) await initMusic();

    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
      musicToggle.classList.add('is-muted');
    } else {
      try {
        await audio.play();
        musicPlaying = true;
        musicToggle.classList.remove('is-muted');
      } catch {
        musicToggle.classList.add('is-muted');
      }
    }
  }

  musicToggle.addEventListener('click', toggleMusic);

  /* ── Scroll reveal ── */
  function initScrollReveal() {
    const targets = document.querySelectorAll(
      '.gallery-item, .message-card, .cake-section .section-title'
    );

    targets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ── Cake reveal ── */
  const cakeBtn = document.getElementById('cake-btn');
  const cakeAnnouncement = document.getElementById('cake-announcement');
  const cakeVideoWrap = document.getElementById('cake-video-wrap');
  const cakePlayer = document.getElementById('cake-player');
  const cakeVideoFallback = document.getElementById('cake-video-fallback');
  const cakeYoutubeLink = document.getElementById('cake-youtube-link');
  let cakeRevealed = false;

  function showYoutubeFallback() {
    cakePlayer.innerHTML = '';
    cakeVideoFallback.classList.remove('hidden');
    cakeYoutubeLink.href = YOUTUBE_WATCH_URL;
  }

  function loadYoutubeEmbed() {
    cakeVideoFallback.classList.add('hidden');
    cakePlayer.innerHTML = '';

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_EMBED_ID}?rel=0&modestbranding=1`;
    iframe.title = 'Happy Birthday song';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;

    iframe.addEventListener('error', showYoutubeFallback);
    cakePlayer.appendChild(iframe);

    // YouTube blocks some embeds silently — show fallback link underneath as backup
    const backup = document.createElement('p');
    backup.className = 'cake-video-backup';
    backup.innerHTML =
      'Video not playing? <a href="' +
      YOUTUBE_WATCH_URL +
      '" target="_blank" rel="noopener noreferrer">Open on YouTube</a>';
    cakePlayer.after(backup);
  }

  function loadLocalVideo() {
    const video = document.createElement('video');
    video.src = CAKE_VIDEO_LOCAL;
    video.controls = true;
    video.playsInline = true;
    video.setAttribute('preload', 'metadata');
    video.title = 'Happy Birthday song';

    video.addEventListener('error', loadYoutubeEmbed);
    cakePlayer.appendChild(video);
  }

  async function fileExists(url) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok;
    } catch {
      return false;
    }
  }

  async function revealCakeVideo() {
    if (await fileExists(CAKE_VIDEO_LOCAL)) {
      loadLocalVideo();
    } else {
      loadYoutubeEmbed();
    }
  }

  function revealCake() {
    if (cakeRevealed) return;
    cakeRevealed = true;

    cakeBtn.classList.add('revealed');

    cakeAnnouncement.textContent = 'Time to cut the cake!!';
    cakeAnnouncement.classList.remove('hidden');

    if (typeof confetti === 'function') {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#f0d4d0', '#c9a86c', '#e4b8b2', '#fffaf5'],
      });
    }

    cakeVideoWrap.classList.remove('hidden');
    cakeVideoWrap.setAttribute('aria-hidden', 'false');

    revealCakeVideo();

    setTimeout(() => {
      cakeVideoWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 400);
  }

  cakeBtn.addEventListener('click', revealCake);

  /* ── Voice note players ── */
  let activeVoiceNote = null;

  function formatTime(seconds) {
    if (!seconds || !isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function pauseBackgroundMusic() {
    if (audio && musicPlaying) {
      audio.pause();
    }
  }

  function stopVoiceNote(note) {
    if (!note || !note.audio) return;
    note.audio.pause();
    note.audio.currentTime = 0;
    note.el.classList.remove('is-playing');
    note.progressBar.style.width = '0%';
    note.timeEl.textContent = '0:00';
  }

  document.querySelectorAll('.audio-note').forEach((noteEl) => {
    const src = noteEl.dataset.src;
    const btn = noteEl.querySelector('.audio-note-btn');
    const progressBar = noteEl.querySelector('.audio-note-progress-bar');
    const timeEl = noteEl.querySelector('.audio-note-time');
    const labelEl = noteEl.querySelector('.audio-note-label');
    const voiceAudio = new Audio();

    const note = { el: noteEl, audio: voiceAudio, btn, progressBar, timeEl, labelEl };

    voiceAudio.preload = 'metadata';
    voiceAudio.src = src;

    voiceAudio.addEventListener('loadedmetadata', () => {
      timeEl.textContent = formatTime(voiceAudio.duration);
    });

    voiceAudio.addEventListener('error', () => {
      noteEl.classList.add('is-missing');
      labelEl.textContent = 'Audio not found';
      btn.disabled = true;
    });

    voiceAudio.addEventListener('timeupdate', () => {
      if (!voiceAudio.duration) return;
      const pct = (voiceAudio.currentTime / voiceAudio.duration) * 100;
      progressBar.style.width = `${pct}%`;
      timeEl.textContent = formatTime(voiceAudio.currentTime);
    });

    voiceAudio.addEventListener('ended', () => {
      stopVoiceNote(note);
      activeVoiceNote = null;
      if (voiceAudio.duration) {
        timeEl.textContent = formatTime(voiceAudio.duration);
      }
    });

    btn.addEventListener('click', async () => {
      if (noteEl.classList.contains('is-missing')) return;

      if (activeVoiceNote && activeVoiceNote !== note) {
        stopVoiceNote(activeVoiceNote);
      }

      if (noteEl.classList.contains('is-playing')) {
        voiceAudio.pause();
        noteEl.classList.remove('is-playing');
        activeVoiceNote = null;
        return;
      }

      pauseBackgroundMusic();

      try {
        await voiceAudio.play();
        noteEl.classList.add('is-playing');
        activeVoiceNote = note;
      } catch {
        noteEl.classList.add('is-missing');
        labelEl.textContent = 'Could not play audio';
      }
    });
  });

  /* ── Gallery placeholder detection ── */
  document.querySelectorAll('.gallery-frame img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', () => {
        img.parentElement.classList.remove('placeholder');
      });
    } else if (img.naturalWidth === 0) {
      img.parentElement.classList.add('placeholder');
    }
  });
})();
