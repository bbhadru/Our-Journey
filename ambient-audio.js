/**
 * Ambient Audio & Love Narrative Engine
 * Supports:
 * 1. Custom MP3/WAV/M4A voice recording or song via HTML5 <audio>
 * 2. Built-in gentle Web Audio API romantic chord progression
 * 3. Spoken-word verse narration via Web Speech API (when no custom audio is set)
 */

(function () {
  class RomanticAudioEngine {
    constructor(audioElement) {
      this.audioEl = audioElement;
      this.ctx = null;
      this.masterGain = null;
      this.melodyTimer = null;
      this.isMelodyPlaying = false;
      this.chordStep = 0;

      // Warm Fmaj7 -> Dm9 -> Bbmaj7 -> C6 chord voicings (Hz)
      this.chords = [
        [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
        [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
        [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
        [130.81, 196.0, 220.0, 261.63, 329.63]  // C6
      ];
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.14;

        // Warm low-pass filter to keep tones soft and intimate
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1100;

        this.masterGain.connect(filter);
        filter.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playSoftNote(freq, delaySeconds, durationSeconds, peakGain) {
      if (!this.ctx || !this.masterGain) return;
      const start = this.ctx.currentTime + delaySeconds;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.exponentialRampToValueAtTime(peakGain, start + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, start + durationSeconds);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(start);
      osc.stop(start + durationSeconds + 0.05);
    }

    triggerChord() {
      const chord = this.chords[this.chordStep % this.chords.length];
      this.chordStep += 1;

      chord.forEach((freq, idx) => {
        // Gentle staggered harp/piano arpeggio feel
        this.playSoftNote(freq, idx * 0.24, 3.8, idx === 0 ? 0.26 : 0.14);
      });
    }

    startMelody() {
      const ctx = this.ensureContext();
      if (!ctx || this.isMelodyPlaying) return;

      this.isMelodyPlaying = true;
      this.triggerChord();
      this.melodyTimer = window.setInterval(() => {
        if (this.isMelodyPlaying) {
          this.triggerChord();
        }
      }, 4000);
    }

    stopMelody() {
      this.isMelodyPlaying = false;
      if (this.melodyTimer) {
        window.clearInterval(this.melodyTimer);
        this.melodyTimer = null;
      }
    }

    speakText(text, options, onEnd) {
      if (!("speechSynthesis" in window)) {
        // Fallback timer if browser has no SpeechSynthesis
        const approxMs = Math.max(4500, text.length * 65);
        const fallbackId = window.setTimeout(onEnd, approxMs);
        return () => window.clearTimeout(fallbackId);
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 0.94;
      utterance.pitch = options.pitch || 1.02;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find((v) => /en/i.test(v.lang) && /natural|aria|jenny|samantha|google/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      let finished = false;
      const handleDone = () => {
        if (finished) return;
        finished = true;
        onEnd();
      };

      utterance.onend = handleDone;
      utterance.onerror = handleDone;

      window.speechSynthesis.speak(utterance);

      return () => {
        finished = true;
        window.speechSynthesis.cancel();
      };
    }

    stopSpeech() {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
  }

  window.RomanticAudioEngine = RomanticAudioEngine;
})();
