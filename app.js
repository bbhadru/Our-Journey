/**
 * OUR JOURNEY — Main Interactive Controller
 */
(function () {
  const defaultData = window.OUR_JOURNEY_DATA;
  const state = {
    data: JSON.parse(JSON.stringify(defaultData)),
    uploadedPhotos: [], // { url, name }
    audioObjectUrl: "",
    isPlaying: false,
    activeVerseIndex: 0,
    cancelSpeechOrTimer: null,
    burstParticles: []
  };

  // DOM References
  const el = {
    introOverlay: document.getElementById("intro-overlay"),
    openEnvelopeBtn: document.getElementById("open-envelope-btn"),
    quickSoundBtn: document.getElementById("quick-sound-btn"),
    quickSoundLabel: document.getElementById("quick-sound-label"),

    statusPill: document.getElementById("anniversary-status-pill"),
    days: document.getElementById("count-days"),
    hours: document.getElementById("count-hours"),
    minutes: document.getElementById("count-minutes"),
    seconds: document.getElementById("count-seconds"),

    customAudio: document.getElementById("custom-audio"),
    audioModeBadge: document.getElementById("audio-mode-badge"),
    vinylEmblem: document.getElementById("vinyl-emblem"),
    visualizer: document.getElementById("visualizer"),
    timeCurrent: document.getElementById("time-current"),
    timeTotal: document.getElementById("time-total"),
    seekSlider: document.getElementById("audio-seek"),
    playPauseBtn: document.getElementById("play-pause-btn"),
    prevVerseBtn: document.getElementById("prev-verse-btn"),
    nextVerseBtn: document.getElementById("next-verse-btn"),
    toggleAmbient: document.getElementById("toggle-ambient-melody"),
    toggleVoice: document.getElementById("toggle-voice-narration"),
    voiceToggleWrap: document.getElementById("voice-toggle-wrap"),
    transcript: document.getElementById("letter-transcript"),

    timelineTrack: document.getElementById("timeline-track"),
    polaroidGrid: document.getElementById("polaroid-grid"),
    reasonsGrid: document.getElementById("reasons-grid"),
    revealAllReasonsBtn: document.getElementById("reveal-all-reasons-btn"),
    celebrateBtn: document.getElementById("celebrate-btn"),

    lightboxDialog: document.getElementById("lightbox-dialog"),
    closeLightboxBtn: document.getElementById("close-lightbox-btn"),
    lightboxSlot: document.getElementById("lightbox-media-slot"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxSubnote: document.getElementById("lightbox-subnote"),

    customizeDialog: document.getElementById("customize-dialog"),
    openCustomizeBtn: document.getElementById("open-customize-btn"),
    galleryAddPicsBtn: document.getElementById("gallery-add-pics-btn"),
    closeCustomizeBtn: document.getElementById("close-customize-btn"),
    inputPartnerName: document.getElementById("input-partner-name"),
    inputSenderName: document.getElementById("input-sender-name"),
    inputStartDate: document.getElementById("input-start-date"),
    inputAudioFile: document.getElementById("input-audio-file"),
    inputPhotoFiles: document.getElementById("input-photo-files"),
    applyCustomizeBtn: document.getElementById("apply-customize-btn"),
    resetCustomizeBtn: document.getElementById("reset-customize-btn"),

    canvas: document.getElementById("ambient-canvas")
  };

  const audioEngine = new window.RomanticAudioEngine(el.customAudio);

  function applyTextBindings() {
    const { couple, audio, finale } = state.data;
    const map = {
      partnerName: couple.partnerName,
      senderName: couple.senderName,
      title: couple.title,
      subtitle: couple.subtitle,
      anniversaryLabel: couple.anniversaryLabel,
      trackTitle: audio.trackTitle,
      trackSubtitle: audio.trackSubtitle,
      finaleHeading: finale.heading,
      finaleMessage: finale.message,
      finaleSignature: finale.signature
    };

    document.querySelectorAll("[data-bind]").forEach((node) => {
      const key = node.getAttribute("data-bind");
      if (key && map[key] !== undefined) {
        node.textContent = map[key];
      }
    });
  }

  /* ------------------------------------------------------------------
     DECEMBER 16 TIMEKEEPER
  ------------------------------------------------------------------ */
  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateTimekeeper() {
    const now = new Date();
    const start = new Date(state.data.couple.startDate);
    const firstAnniv = new Date(state.data.couple.firstAnniversaryDate);

    const diffMs = Math.max(0, now.getTime() - start.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    el.days.textContent = String(days);
    el.hours.textContent = pad2(hours);
    el.minutes.textContent = pad2(minutes);
    el.seconds.textContent = pad2(seconds);

    // Status pill message around Dec 16
    const sameCalendarDay =
      now.getMonth() === firstAnniv.getMonth() &&
      now.getDate() === firstAnniv.getDate() &&
      now.getFullYear() === firstAnniv.getFullYear();

    if (sameCalendarDay) {
      el.statusPill.textContent = "✨ Today is December 16 — Happy 1st Anniversary!";
    } else if (now < firstAnniv) {
      const msUntil = firstAnniv.getTime() - now.getTime();
      const daysUntil = Math.ceil(msUntil / 86400000);
      el.statusPill.textContent = `${daysUntil} day${daysUntil === 1 ? "" : "s"} until our 1st Anniversary on Dec 16 · Our time together:`;
    } else {
      el.statusPill.textContent = "Celebrating our 1st Anniversary (Dec 16) & counting every second";
    }
  }

  /* ------------------------------------------------------------------
     SVG ARTISTIC PLACEHOLDER GENERATOR (when no pic is added yet)
  ------------------------------------------------------------------ */
  const placeholderThemes = [
    { label: "Dec 16 · First Spark", icon: "M12 21s-6.7-4.35-9.2-8.4C.9 9.55 2.4 5.5 6.2 4.7c2.2-.45 4.35.45 5.8 2.2 1.45-1.75 3.6-2.65 5.8-2.2 3.8.8 5.3 4.85 3.4 7.9C18.7 16.65 12 21 12 21z" },
    { label: "Late Night Talks", icon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" },
    { label: "Two Hearts, One Sky", icon: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" },
    { label: "Through Every Season", icon: "M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" },
    { label: "365 Days · Dec 16", icon: "M12 21s-6.7-4.35-9.2-8.4C.9 9.55 2.4 5.5 6.2 4.7c2.2-.45 4.35.45 5.8 2.2 1.45-1.75 3.6-2.65 5.8-2.2 3.8.8 5.3 4.85 3.4 7.9C18.7 16.65 12 21 12 21z" }
  ];

  function createArtPlaceholder(index, customCaption) {
    const theme = placeholderThemes[index % placeholderThemes.length];
    const wrapper = document.createElement("div");
    wrapper.className = "art-placeholder";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", theme.icon);
    svg.appendChild(path);

    const span = document.createElement("span");
    span.textContent = customCaption || theme.label;

    wrapper.appendChild(svg);
    wrapper.appendChild(span);
    return wrapper;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function hasCustomAudio() {
    return Boolean(state.audioObjectUrl || state.data.audio.src);
  }

  function syncAudioSource() {
    const src = state.audioObjectUrl || state.data.audio.src || "";
    if (src) {
      if (el.customAudio.getAttribute("src") !== src) {
        el.customAudio.src = src;
      }
      el.audioModeBadge.textContent = "Personal Audio Track";
      el.voiceToggleWrap.style.display = "none";
    } else {
      el.customAudio.removeAttribute("src");
      el.audioModeBadge.textContent = "Voice + Ambient Piano";
      el.voiceToggleWrap.style.display = "inline-flex";
      const verses = state.data.loveExplanation;
      const estimatedSeconds = verses.length * 15;
      el.timeTotal.textContent = formatTime(estimatedSeconds);
    }
  }

  function renderTranscript() {
    el.transcript.innerHTML = "";
    state.data.loveExplanation.forEach((verse, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `verse-card${idx === state.activeVerseIndex ? " is-active" : ""}`;
      btn.dataset.index = String(idx);

      const ch = document.createElement("span");
      ch.className = "verse-chapter";
      ch.textContent = verse.chapter;

      const p = document.createElement("p");
      p.className = "verse-text";
      p.textContent = verse.text;

      btn.appendChild(ch);
      btn.appendChild(p);
      btn.addEventListener("click", () => jumpToVerse(idx, true));
      el.transcript.appendChild(btn);
    });
  }

  function highlightActiveVerse(index) {
    state.activeVerseIndex = index;
    const cards = el.transcript.querySelectorAll(".verse-card");
    cards.forEach((card, idx) => {
      card.classList.toggle("is-active", idx === index);
    });

    const activeCard = cards[index];
    if (activeCard && state.isPlaying) {
      activeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function updatePlaybackUI() {
    el.playPauseBtn.textContent = state.isPlaying ? "❚❚ Pause" : "▶ Play Love Note";
    el.vinylEmblem.classList.toggle("is-spinning", state.isPlaying);
    el.visualizer.classList.toggle("is-active", state.isPlaying);
  }

  function updateHeaderSoundButton() {
    const active = audioEngine.isMelodyPlaying;
    el.quickSoundBtn.setAttribute("aria-pressed", String(active));
    el.quickSoundLabel.textContent = active ? "Melody On" : "Melody Off";
  }

  function stopNarrativePlayback() {
    if (state.cancelSpeechOrTimer) {
      state.cancelSpeechOrTimer();
      state.cancelSpeechOrTimer = null;
    }
    audioEngine.stopSpeech();
  }

  function playNarrativeFrom(index) {
    const verses = state.data.loveExplanation;
    if (index >= verses.length) {
      state.isPlaying = false;
      highlightActiveVerse(0);
      el.seekSlider.value = "0";
      el.timeCurrent.textContent = "0:00";
      updatePlaybackUI();
      return;
    }

    highlightActiveVerse(index);
    const pct = Math.round(((index + 1) / verses.length) * 100);
    el.seekSlider.value = String(pct);
    el.timeCurrent.textContent = formatTime(index * 15);

    const verse = verses[index];
    if (el.toggleVoice.checked) {
      state.cancelSpeechOrTimer = audioEngine.speakText(
        verse.text,
        {
          rate: state.data.audio.voiceRate,
          pitch: state.data.audio.voicePitch
        },
        () => {
          if (state.isPlaying) {
            playNarrativeFrom(index + 1);
          }
        }
      );
    } else {
      const readMs = Math.max(5500, verse.text.length * 60);
      const timerId = window.setTimeout(() => {
        if (state.isPlaying) {
          playNarrativeFrom(index + 1);
        }
      }, readMs);
      state.cancelSpeechOrTimer = () => window.clearTimeout(timerId);
    }
  }

  function startLovePlayback() {
    state.isPlaying = true;
    updatePlaybackUI();

    if (el.toggleAmbient.checked && !hasCustomAudio()) {
      audioEngine.startMelody();
      updateHeaderSoundButton();
    }

    if (hasCustomAudio()) {
      el.customAudio.play().catch(() => {});
    } else {
      playNarrativeFrom(state.activeVerseIndex);
    }
  }

  function pauseLovePlayback() {
    state.isPlaying = false;
    updatePlaybackUI();
    if (hasCustomAudio()) {
      el.customAudio.pause();
    } else {
      stopNarrativePlayback();
    }
  }

  function jumpToVerse(index, autoPlay) {
    const verses = state.data.loveExplanation;
    const bounded = Math.max(0, Math.min(index, verses.length - 1));
    state.activeVerseIndex = bounded;
    highlightActiveVerse(bounded);

    if (hasCustomAudio()) {
      const targetSec = verses[bounded].time || 0;
      el.customAudio.currentTime = targetSec;
      if (autoPlay && !state.isPlaying) {
        startLovePlayback();
      }
    } else {
      stopNarrativePlayback();
      if (autoPlay || state.isPlaying) {
        startLovePlayback();
      } else {
        const pct = Math.round((bounded / Math.max(1, verses.length - 1)) * 100);
        el.seekSlider.value = String(pct);
        el.timeCurrent.textContent = formatTime(bounded * 15);
      }
    }
  }

  /* ------------------------------------------------------------------
     TIMELINE & POLAROID GALLERY RENDERING
  ------------------------------------------------------------------ */
  function getEffectivePhotos() {
    // Combine timeline images and uploaded preview images cleanly
    return state.uploadedPhotos;
  }

  function openLightbox(imageSrc, caption, subnote, placeholderIndex) {
    el.lightboxSlot.innerHTML = "";
    if (imageSrc) {
      const img = document.createElement("img");
      img.src = imageSrc;
      img.alt = caption;
      el.lightboxSlot.appendChild(img);
    } else {
      el.lightboxSlot.appendChild(createArtPlaceholder(placeholderIndex || 0, caption));
    }
    el.lightboxCaption.textContent = caption;
    el.lightboxSubnote.textContent = subnote || "";
    el.lightboxDialog.showModal();
  }

  function renderTimeline() {
    el.timelineTrack.innerHTML = "";
    const uploaded = getEffectivePhotos();

    state.data.timeline.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "timeline-item";

      const content = document.createElement("div");
      content.className = "timeline-content";

      const meta = document.createElement("div");
      meta.className = "timeline-meta";
      const dateSpan = document.createElement("span");
      dateSpan.className = "timeline-date";
      dateSpan.textContent = item.date;
      const tagSpan = document.createElement("span");
      tagSpan.className = "timeline-tag";
      tagSpan.textContent = item.tag;
      meta.append(dateSpan, tagSpan);

      const h3 = document.createElement("h3");
      h3.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "timeline-desc";
      desc.textContent = item.description;

      const noteBtn = document.createElement("button");
      noteBtn.type = "button";
      noteBtn.className = "memory-note-btn";
      noteBtn.textContent = "Read Secret Note";
      noteBtn.setAttribute("aria-expanded", "false");

      const noteBox = document.createElement("div");
      noteBox.className = "memory-note-reveal";
      noteBox.hidden = true;
      noteBox.textContent = `"${item.note}"`;

      noteBtn.addEventListener("click", () => {
        const nextOpen = noteBox.hidden;
        noteBox.hidden = !nextOpen;
        noteBtn.setAttribute("aria-expanded", String(nextOpen));
        noteBtn.textContent = nextOpen ? "Hide Secret Note" : "Read Secret Note";
      });

      content.append(meta, h3, desc, noteBtn, noteBox);

      const photoSrc = item.image || (uploaded[idx] ? uploaded[idx].url : "");
      const frame = document.createElement("button");
      frame.type = "button";
      frame.className = "timeline-photo-frame";
      frame.setAttribute("aria-label", `View memory photo for ${item.title}`);

      if (photoSrc) {
        const img = document.createElement("img");
        img.src = photoSrc;
        img.alt = item.title;
        img.loading = "lazy";
        frame.appendChild(img);
      } else {
        frame.appendChild(createArtPlaceholder(idx, item.tag));
      }

      frame.addEventListener("click", () => {
        openLightbox(photoSrc, item.title, `${item.date} — ${item.note}`, idx);
      });

      card.append(content, frame);
      el.timelineTrack.appendChild(card);
    });
  }

  function renderGallery() {
    el.polaroidGrid.innerHTML = "";
    const uploaded = getEffectivePhotos();

    // Build gallery items: use uploaded pics if added, otherwise show timeline + curated frames
    const items = uploaded.length > 0
      ? uploaded.map((pic, i) => ({
          image: pic.url,
          caption: state.data.timeline[i]?.title || `Memory #${i + 1}`,
          date: state.data.timeline[i]?.date || "Our First Year"
        }))
      : state.data.timeline.map((m, i) => ({
          image: m.image,
          caption: m.title,
          date: m.date,
          idx: i
        }));

    items.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";

      const photoWrap = document.createElement("div");
      photoWrap.className = "polaroid-photo";

      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.caption;
        img.loading = "lazy";
        photoWrap.appendChild(img);
      } else {
        photoWrap.appendChild(createArtPlaceholder(idx, "Add your pic here"));
      }

      const cap = document.createElement("p");
      cap.className = "polaroid-caption";
      cap.textContent = item.caption;

      const dt = document.createElement("p");
      dt.className = "polaroid-date";
      dt.textContent = item.date;

      card.append(photoWrap, cap, dt);
      card.addEventListener("click", () => {
        openLightbox(item.image, item.caption, item.date, idx);
      });

      el.polaroidGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------
     12 REASONS FLIP DECK
  ------------------------------------------------------------------ */
  function renderReasons() {
    el.reasonsGrid.innerHTML = "";
    state.data.reasons.forEach((reason, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reason-card";
      btn.setAttribute("aria-pressed", "false");

      const inner = document.createElement("div");
      inner.className = "reason-card-inner";

      const front = document.createElement("div");
      front.className = "reason-face reason-front";

      const num = document.createElement("span");
      num.className = "reason-num";
      num.textContent = pad2(idx + 1);

      const title = document.createElement("span");
      title.className = "reason-front-title";
      title.textContent = reason.title;

      const hint = document.createElement("span");
      hint.className = "reason-tap-hint";
      hint.textContent = "Tap to open";

      front.append(num, title, hint);

      const back = document.createElement("div");
      back.className = "reason-face reason-back";
      const p = document.createElement("p");
      p.textContent = reason.text;
      back.appendChild(p);

      inner.append(front, back);
      btn.appendChild(inner);

      btn.addEventListener("click", () => {
        const flipped = btn.classList.toggle("is-flipped");
        btn.setAttribute("aria-pressed", String(flipped));
      });

      el.reasonsGrid.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------
     AMBIENT CANDLELIGHT CANVAS & CELEBRATION BURST
  ------------------------------------------------------------------ */
  function initCanvas() {
    const ctx = el.canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (el.canvas.width = window.innerWidth);
    let height = (el.canvas.height = window.innerHeight);

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.4,
      vy: -(0.15 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.2 + Math.random() * 0.5,
      color: Math.random() > 0.35 ? "233, 196, 140" : "232, 154, 168"
    }));

    window.addEventListener("resize", () => {
      width = el.canvas.width = window.innerWidth;
      height = el.canvas.height = window.innerHeight;
    });

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      embers.forEach((p) => {
        if (!prefersReduced) {
          p.y += p.vy;
          p.x += p.vx;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      });

      // Celebration burst petals/sparkles
      for (let i = state.burstParticles.length - 1; i >= 0; i -= 1) {
        const b = state.burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.08;
        b.life -= 0.014;
        if (b.life <= 0) {
          state.burstParticles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${b.color}, ${b.life})`;
        ctx.fill();
      }

      if (!prefersReduced || state.burstParticles.length > 0) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }

  function triggerCelebrationBurst() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.55;
    for (let i = 0; i < 85; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 6.5;
      state.burstParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 2.2 + Math.random() * 3.4,
        life: 1,
        color: Math.random() > 0.4 ? "248, 223, 181" : "232, 154, 168"
      });
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      initCanvas();
    }
  }

  /* ------------------------------------------------------------------
     SCROLL REVEALS
  ------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll(".section-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => observer.observe(t));
  }

  /* ------------------------------------------------------------------
     EVENT WIRING
  ------------------------------------------------------------------ */
  function bindEvents() {
    document.body.classList.add("intro-locked");

    el.openEnvelopeBtn.addEventListener("click", () => {
      el.introOverlay.classList.add("is-opened");
      document.body.classList.remove("intro-locked");
      if (state.data.audio.enableAmbientMelody) {
        audioEngine.startMelody();
        el.toggleAmbient.checked = true;
        updateHeaderSoundButton();
      }
    });

    el.quickSoundBtn.addEventListener("click", () => {
      if (audioEngine.isMelodyPlaying) {
        audioEngine.stopMelody();
        el.toggleAmbient.checked = false;
      } else {
        audioEngine.startMelody();
        el.toggleAmbient.checked = true;
      }
      updateHeaderSoundButton();
    });

    el.playPauseBtn.addEventListener("click", () => {
      if (state.isPlaying) {
        pauseLovePlayback();
      } else {
        startLovePlayback();
      }
    });

    el.prevVerseBtn.addEventListener("click", () => {
      jumpToVerse(state.activeVerseIndex - 1, state.isPlaying);
    });

    el.nextVerseBtn.addEventListener("click", () => {
      jumpToVerse(state.activeVerseIndex + 1, state.isPlaying);
    });

    el.toggleAmbient.addEventListener("change", () => {
      if (el.toggleAmbient.checked) {
        audioEngine.startMelody();
      } else {
        audioEngine.stopMelody();
      }
      updateHeaderSoundButton();
    });

    el.seekSlider.addEventListener("input", () => {
      const val = Number(el.seekSlider.value);
      if (hasCustomAudio() && el.customAudio.duration) {
        el.customAudio.currentTime = (val / 100) * el.customAudio.duration;
      } else {
        const verses = state.data.loveExplanation;
        const targetIdx = Math.min(
          verses.length - 1,
          Math.floor((val / 100) * verses.length)
        );
        jumpToVerse(targetIdx, state.isPlaying);
      }
    });

    // Custom HTML5 Audio sync
    el.customAudio.addEventListener("loadedmetadata", () => {
      el.timeTotal.textContent = formatTime(el.customAudio.duration || 0);
    });

    el.customAudio.addEventListener("timeupdate", () => {
      const current = el.customAudio.currentTime;
      const total = el.customAudio.duration || 1;
      el.timeCurrent.textContent = formatTime(current);
      el.seekSlider.value = String(Math.round((current / total) * 100));

      const verses = state.data.loveExplanation;
      let matchIdx = 0;
      for (let i = 0; i < verses.length; i += 1) {
        if (current >= (verses[i].time || 0)) {
          matchIdx = i;
        }
      }
      if (matchIdx !== state.activeVerseIndex) {
        highlightActiveVerse(matchIdx);
      }
    });

    el.customAudio.addEventListener("ended", () => {
      state.isPlaying = false;
      updatePlaybackUI();
    });

    // Reveal all 12 reasons toggle
    el.revealAllReasonsBtn.addEventListener("click", () => {
      const cards = el.reasonsGrid.querySelectorAll(".reason-card");
      const anyClosed = Array.from(cards).some((c) => !c.classList.contains("is-flipped"));
      cards.forEach((c) => {
        c.classList.toggle("is-flipped", anyClosed);
        c.setAttribute("aria-pressed", String(anyClosed));
      });
      el.revealAllReasonsBtn.textContent = anyClosed ? "Hide All Cards" : "Reveal All Cards";
    });

    // Celebration burst
    el.celebrateBtn.addEventListener("click", triggerCelebrationBurst);

    // Lightbox dialog close
    el.closeLightboxBtn.addEventListener("click", () => el.lightboxDialog.close());
    el.lightboxDialog.addEventListener("click", (evt) => {
      if (evt.target === el.lightboxDialog) el.lightboxDialog.close();
    });

    // Customize Studio Dialog
    const openStudio = () => {
      el.inputPartnerName.value = state.data.couple.partnerName;
      el.inputSenderName.value = state.data.couple.senderName;
      el.inputStartDate.value = state.data.couple.startDate.slice(0, 10);
      el.customizeDialog.showModal();
    };

    el.openCustomizeBtn.addEventListener("click", openStudio);
    el.galleryAddPicsBtn.addEventListener("click", openStudio);
    el.closeCustomizeBtn.addEventListener("click", () => el.customizeDialog.close());
    el.customizeDialog.addEventListener("click", (evt) => {
      if (evt.target === el.customizeDialog) el.customizeDialog.close();
    });

    el.applyCustomizeBtn.addEventListener("click", () => {
      const pName = el.inputPartnerName.value.trim();
      const sName = el.inputSenderName.value.trim();
      const sDate = el.inputStartDate.value;

      if (pName) state.data.couple.partnerName = pName;
      if (sName) state.data.couple.senderName = sName;
      if (sDate) state.data.couple.startDate = `${sDate}T00:00:00`;

      const audioFile = el.inputAudioFile.files && el.inputAudioFile.files[0];
      if (audioFile) {
        if (state.audioObjectUrl) URL.revokeObjectURL(state.audioObjectUrl);
        state.audioObjectUrl = URL.createObjectURL(audioFile);
        pauseLovePlayback();
        syncAudioSource();
      }

      const photoFiles = el.inputPhotoFiles.files;
      if (photoFiles && photoFiles.length > 0) {
        state.uploadedPhotos.forEach((p) => URL.revokeObjectURL(p.url));
        state.uploadedPhotos = Array.from(photoFiles).map((file) => ({
          url: URL.createObjectURL(file),
          name: file.name
        }));
      }

      applyTextBindings();
      updateTimekeeper();
      renderTimeline();
      renderGallery();
      el.customizeDialog.close();
    });

    el.resetCustomizeBtn.addEventListener("click", () => {
      state.data = JSON.parse(JSON.stringify(defaultData));
      if (state.audioObjectUrl) {
        URL.revokeObjectURL(state.audioObjectUrl);
        state.audioObjectUrl = "";
      }
      state.uploadedPhotos.forEach((p) => URL.revokeObjectURL(p.url));
      state.uploadedPhotos = [];
      el.inputAudioFile.value = "";
      el.inputPhotoFiles.value = "";
      pauseLovePlayback();
      syncAudioSource();
      applyTextBindings();
      updateTimekeeper();
      renderTimeline();
      renderGallery();
      el.customizeDialog.close();
    });
  }

  /* ------------------------------------------------------------------
     BOOT
  ------------------------------------------------------------------ */
  function init() {
    applyTextBindings();
    syncAudioSource();
    renderTranscript();
    renderTimeline();
    renderGallery();
    renderReasons();
    updateTimekeeper();
    window.setInterval(updateTimekeeper, 1000);
    initScrollReveals();
    initCanvas();
    bindEvents();
  }

  init();
})();
