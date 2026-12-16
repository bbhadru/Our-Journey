/**
 * OUR JOURNEY — 1ST ANNIVERSARY (16 DECEMBER)
 * ------------------------------------------------------------------
 * Edit this file to personalize names, dates, your "Explanation of Love"
 * verses, timeline memories, photos, and voice/music audio files.
 *
 * Tip: To use your own recorded voice or song, place the file inside the
 * `assets/` folder (e.g. `assets/our-love-message.mp3`) and set `audio.src`
 * below to `"assets/our-love-message.mp3"`.
 */

window.OUR_JOURNEY_DATA = {
  couple: {
    partnerName: "My Love",
    senderName: "Forever Yours",
    title: "Our Journey",
    subtitle: "An Explanation of Love to Hear",
    anniversaryLabel: "1st Anniversary · 16 December",
    // The day your story began (YYYY-MM-DDTHH:mm:ss in local time)
    startDate: "2025-12-16T00:00:00",
    // Your 1st anniversary celebration date
    firstAnniversaryDate: "2026-12-16T00:00:00",
    // Featured portrait shown in the Hero section
    heroPhoto: "assets/photo-4.jpg"
  },

  audio: {
    // Optional: path to your own voice recording or song, e.g. "assets/love-letter.mp3"
    // When empty (""), the page uses the built-in gentle ambient melody + spoken voice narration.
    src: "",
    trackTitle: "Why My Heart Chose You (December 16)",
    trackSubtitle: "Press play to hear my explanation of love",
    // Play subtle Web Audio piano-like chords alongside spoken voice or silently when MP3 plays
    enableAmbientMelody: true,
    // Read each verse aloud using browser voice synthesis when no custom MP3 is provided
    enableVoiceNarration: true,
    voiceRate: 0.94,
    voicePitch: 1.02
  },

  /**
   * "Explanation of Love to Hear"
   * `time` = seconds into a custom MP3 where this verse highlights.
   * When using the built-in narrator, verses advance automatically as each one is spoken.
   */
  loveExplanation: [
    {
      time: 0,
      chapter: "I · The Beginning",
      text: "On December 16th, a quiet moment turned into the most meaningful chapter of my life. I did not know then how completely one person could become my favorite place to return to."
    },
    {
      time: 14,
      chapter: "II · What Love Feels Like",
      text: "People try to explain love in grand poems, yet with you I learned love lives in the way my breath slows down when I hear your voice, and how even ordinary days glow simply because you are in them."
    },
    {
      time: 29,
      chapter: "III · Every Small Detail",
      text: "I love the warmth in your laugh, the patience in your heart, the quiet strength you carry, and the way you make me want to be gentler, braver, and better every single day."
    },
    {
      time: 44,
      chapter: "IV · Through 365 Days",
      text: "Across every season of this first year — every smile, late-night talk, little misunderstanding we solved together, and unspoken reassurance — my certainty in you only grew deeper."
    },
    {
      time: 59,
      chapter: "V · My Promise on December 16",
      text: "If you ever wonder what you mean to me, listen closely: you are my peace, my favorite story, and the hand I want to keep holding for every December yet to come. Happy 1st Anniversary."
    }
  ],

  timeline: [
    {
      date: "December 16, 2025",
      tag: "Day One",
      title: "The Day Our Story Began",
      description: "The moment two paths crossed and December 16th forever became our special date on the calendar.",
      note: "I still remember how effortless it felt talking to you for the very first time.",
      image: "assets/photo-1.jpg"
    },
    {
      date: "Sacred Mornings",
      tag: "Grace & Joy",
      title: "That Unforgettable Smile",
      description: "Seeing you glow with jasmine flowers and that bright smile made time stand still for a second.",
      note: "Every time I look at this photo, my heart softens all over again.",
      image: "assets/photo-2.jpg"
    },
    {
      date: "Quiet Dawn Together",
      tag: "Side by Side",
      title: "Cozy Mornings & Simple Joy",
      description: "Hoodies, cool morning air, and standing side by side — proving the simplest moments with you are my favorites.",
      note: "You don't need a grand occasion to make a day feel magical.",
      image: "assets/photo-3.jpg"
    },
    {
      date: "Under the Night Lights",
      tag: "Glowing Hearts",
      title: "Smiling Under the Evening Sky",
      description: "Festival lights, crimson silk, crisp white, and two smiles that say everything words can barely capture.",
      note: "Right here is where I realized how lucky I am to walk beside you.",
      image: "assets/photo-4.jpg"
    },
    {
      date: "December 16, 2026",
      tag: "365 Days",
      title: "Happy 1st Anniversary",
      description: "One full year of memories written together — and this is still only the opening chapter of our journey.",
      note: "Thank you for being mine for a whole unforgettable year.",
      image: "assets/photo-6.jpg"
    }
  ],

  gallery: [
    {
      image: "assets/photo-1.jpg",
      caption: "Hand in Hand, Always",
      date: "Blessed Together"
    },
    {
      image: "assets/photo-2.jpg",
      caption: "My Favorite Smile",
      date: "Jasmine & Sunlight"
    },
    {
      image: "assets/photo-3.jpg",
      caption: "Side by Side in Every Season",
      date: "Morning Peace"
    },
    {
      image: "assets/photo-4.jpg",
      caption: "Glowing Under the Stars",
      date: "Festive Night"
    },
    {
      image: "assets/photo-5.jpg",
      caption: "Smiling Because of You",
      date: "Just Us"
    },
    {
      image: "assets/photo-6.jpg",
      caption: "The One Who Holds My Heart",
      date: "Forever My Person"
    }
  ],

  reasons: [
    { title: "Your Voice", text: "Just hearing you say hello can turn my heaviest day completely around." },
    { title: "Your Kindness", text: "You care so gently and deeply for the people lucky enough to be loved by you." },
    { title: "Your Smile", text: "It is still the warmest sight in any room, every single time." },
    { title: "Our Comfort", text: "Even silence with you feels safe, peaceful, and full of understanding." },
    { title: "Your Strength", text: "The quiet grace with which you face challenges inspires me endlessly." },
    { title: "Little Moments", text: "Ordinary walks, shared snacks, and inside jokes feel unforgettable with you." },
    { title: "How You Listen", text: "You remember the small details I barely realize I mentioned." },
    { title: "Your Laughter", text: "Making you laugh is still my favorite achievement of any day." },
    { title: "Honesty & Trust", text: "With you, I never have to pretend — I can simply be myself." },
    { title: "Growing Together", text: "You encourage my dreams while building something beautiful beside me." },
    { title: "December 16", text: "Because one date became a memory I will celebrate for the rest of my life." },
    { title: "Our Tomorrow", text: "As much as I treasure this first year, my favorite part is everything still ahead of us." }
  ],

  finale: {
    heading: "Here's to Year Two, and Every Year After",
    message: "One year down, a lifetime of stories left to tell. Thank you for letting me love you, learn you, and walk beside you since December 16th.",
    signature: "With all my love, always"
  }
};
