/**
 * ============================================================================
 *  CUSTOMIZATION CONFIG — EDIT YOUR TEXT, DATES & MEMORIES HERE!
 * ============================================================================
 *  You do NOT need to touch HTML or complex JavaScript to personalize most
 *  of the website. Simply edit the text inside quotes ("..." or `...`) below.
 *
 *  To replace photos: drop your own images into `assets/images/` using the
 *  exact same filenames listed in README.md.
 * ============================================================================
 */

window.BIRTHDAY_CONFIG = {
  // Basic Details
  personName: "Midhun",
  petName: "Darling",
  nickname: "Appu",
  birthdayDateISO: "2027-02-09T00:00:00+05:30", // 9 February 2027 (Asia/Kolkata)
  birthdayDisplay: "9 February 2027",
  relationshipDuration: "2 years and 5 months (as of December 2026)",

  // Music Player ("Lover – Taylor Swift")
  music: {
    title: "Lover",
    artist: "Taylor Swift",
    // Place your own authorized audio file at assets/audio/lover.mp3
    localAudioSrc: "assets/audio/lover.mp3",
    spotifyUrl: "https://open.spotify.com/track/1dGr1c8CrMLDpV6mPbImSI",
    youtubeUrl: "https://www.youtube.com/watch?v=-BjZmE2gtdo"
  },

  // Personal Voice Message
  voiceMessage: {
    // Record your voice note and save it as assets/audio/voice-message.mp3
    localAudioSrc: "assets/audio/voice-message.mp3",
    placeholderNote:
      "I haven't uploaded my voice recording yet — drop your audio file at assets/audio/voice-message.mp3 and it will play right here! ♡"
  },

  // 12 Chronological Scrapbook Photo Slots
  // Replace the files in assets/images/ without changing any code!
  scrapbookPhotos: [
    {
      image: "assets/images/couple-memory-1.png",
      date: "Memory 01 • [Add Date]",
      caption: "Where an ordinary day quietly turned into my favourite memory. (Edit caption!)",
      rotation: -2.5
    },
    {
      image: "assets/images/maruti-memory-demo.png",
      date: "Memory 02 • Thiruvananthapuram",
      caption: "Just an ordinary ride in a Maruti 800... little did we know. ♡",
      rotation: 2
    },
    {
      image: "assets/images/couple-memory-2.png",
      date: "Memory 03 • [Add Date]",
      caption: "Somewhere between conversations and quiet smiles. (Edit caption!)",
      rotation: -1.5
    },
    {
      image: "assets/images/couple-memory-3.png",
      date: "18 September 2024 • Early Morning",
      caption: "The morning I realised I had fallen completely in love with you. ♡",
      rotation: 3
    },
    {
      image: "assets/images/couple-memory-4.png",
      date: "Memory 05 • [Add Date]",
      caption: "My favourite view is still your smile. (Edit caption!)",
      rotation: -2
    },
    {
      image: "assets/images/couple-memory-5.png",
      date: "Memory 06 • [Add Date]",
      caption: "Appu being his cutest, most innocent self. (Edit caption!)",
      rotation: 1.8
    },
    {
      image: "assets/images/couple-memory-6.png",
      date: "Memory 07 • [Add Date]",
      caption: "You always find a way to make my little wishes come true. (Edit caption!)",
      rotation: -3
    },
    {
      image: "assets/images/couple-memory-7.png",
      date: "Memory 08 • [Add Date]",
      caption: "A moment I never want to forget. (Edit caption!)",
      rotation: 2.2
    },
    {
      image: "assets/images/couple-memory-8.png",
      date: "Memory 09 • [Add Date]",
      caption: "Laughing together until my cheeks hurt. (Edit caption!)",
      rotation: -1.2
    },
    {
      image: "assets/images/couple-memory-9.png",
      date: "Memory 10 • [Add Date]",
      caption: "Your safe, gentle presence means everything to me. (Edit caption!)",
      rotation: 2.6
    },
    {
      image: "assets/images/couple-memory-10.png",
      date: "Memory 11 • [Add Date]",
      caption: "2 years and 5 months of choosing each other. (Edit caption!)",
      rotation: -2.4
    },
    {
      image: "assets/images/couple-memory-11.png",
      date: "Memory 12 • 9 February 2027",
      caption: "Happy Birthday, My Darling Midhun! Here's to many more memories. ♡",
      rotation: 1.5
    },
    {
      image: "assets/images/couple-memory-13.png",
      date: "Memory 13 • [Add Date]",
      caption: "Another sweet moment I want to keep forever. (Edit caption!)",
      rotation: -2.1
    },
    {
      image: "assets/images/couple-memory-14.png",
      date: "Memory 14 • [Add Date]",
      caption: "With you, even ordinary evenings feel magical. (Edit caption!)",
      rotation: 2.3
    },
    {
      image: "assets/images/couple-memory-15.png",
      date: "Memory 15 • [Add Date]",
      caption: "Forever grateful for us, Appu. (Edit caption!)",
      rotation: -1.6
    }
  ],

  // Memory Flipbook Pages (editable)
  flipbookPages: [
    {
      title: "Chapter 1: An Ordinary Ride",
      date: "Thiruvananthapuram",
      image: "assets/images/maruti-memory-demo.png",
      text: "It started with a simple ride in a Maruti 800. Not a planned date, nothing fancy — just an ordinary moment that quietly became the start of us."
    },
    {
      title: "Chapter 2: Slowly Falling",
      date: "Along the Way",
      image: "assets/images/flipbook-demo-1.png",
      text: "Day by day, through the way you cared for me and treated me, my heart found its safest place with you."
    },
    {
      title: "Chapter 3: 18 September 2024",
      date: "Early Morning",
      image: "assets/images/flipbook-demo-2.png",
      text: "On the early morning of 18 September 2024, I realised I had fallen in love with you. Everything felt clear, warm, and real."
    },
    {
      title: "Chapter 4: Healing & Home",
      date: "2 Years & 5 Months",
      image: "assets/images/couple-memory-1.png",
      text: "You helped me heal from difficult times, stood by me, and made my wishes come true. You became part of who I am today."
    },
    {
      title: "Chapter 5: Happy Birthday, Darling",
      date: "9 February 2027",
      image: "assets/images/birthday-finale-demo.png",
      text: "Today is all about celebrating you, Midhun — my Appu, my Darling, my favourite person in the world. ♡"
    }
  ],

  // Reasons Why I Love You (Cards + Virtual Jar)
  reasonsILoveYou: [
    { title: "Your Smile", text: "Your smile instantly softens my worst days and makes everything feel lighter." },
    { title: "Your Eyes", text: "The warmth and honesty in your eyes make me feel completely seen and safe." },
    { title: "Your Little Scar", text: "The scar on your face from your accident is one of the things I adore most — it's part of you, and I love every bit of you." },
    { title: "Your Innocence", text: "Your pure, genuine innocence makes me fall for you all over again every single day." },
    { title: "Your Caring Heart", text: "You notice the smallest details and care for me in ways I never even knew I needed." },
    { title: "The Way You Treat Me", text: "You treat me with so much patience, respect, and gentleness. That's what made me fall in love with you." },
    { title: "Your Support", text: "You stood beside me and helped me heal from painful emotional experiences and trauma." },
    { title: "How Loved You Make Me Feel", text: "You make my wishes come true and remind me every day that I am deeply loved." },
    { title: "Our Ordinary Beginnings", text: "You turned an ordinary Maruti 800 drop in Thiruvananthapuram into my favourite story." },
    { title: "Just Being Appu", text: "Your cute, playful Appu side brings so much joy and laughter into my life. (Add more reasons here!)" }
  ],

  // Open When... Letters
  openWhenLetters: [
    {
      id: "miss-me",
      label: "Open when you miss me",
      icon: "💌",
      title: "Whenever You Miss Me, Darling...",
      body: "Close your eyes for a second and remember that no matter where I am, a piece of my heart is always right there with you. Think of our favourite moments together, and know I'm probably thinking of you too. Enikkum ninne orupadu miss cheyyunnundu, Appu. ♡"
    },
    {
      id: "sad",
      label: "Open when you're sad",
      icon: "🌷",
      title: "For Heavy Days, My Love...",
      body: "You have been my strength and my safe place through so many difficult times. Please let me be yours today. You don't have to carry everything alone. Whatever is hurting you, we will get through it together — one breath, one hug at a time. (Edit this letter to add your personal note!)"
    },
    {
      id: "hug",
      label: "Open when you need a hug",
      icon: "🤍",
      title: "Sending You the Warmest Hug...",
      body: "Imagine me wrapping my arms around you right now and not letting go until you feel better. Until I can give you a real one, hold onto this little reminder: you are my home, Appu. ♡"
    },
    {
      id: "smile",
      label: "Open when you want to smile",
      icon: "✨",
      title: "Hey Handsome, Smile for Me!",
      body: "Remember how I adore your smile, your eyes, and even that little scar on your face? You are the cutest person in my universe, Appu. Now give me one of those big smiles! ♡"
    },
    {
      id: "tired",
      label: "Open when you feel tired",
      icon: "☁️",
      title: "Rest a Little, Darling...",
      body: "You work so hard and care so much. Take a break, drink some water, and be gentle with yourself today. I'm so proud of you, Midhun, always. ♡"
    },
    {
      id: "loved",
      label: "Open when you need to remember how much I love you",
      icon: "💖",
      title: "Never Doubt This, Midhun...",
      body: "Since that early morning on 18 September 2024, my love for you has only grown deeper. You helped me heal, you make my wishes come true, and you are one of the best things that ever happened to me. Njan ninne orupadu snehikkunnu, Darling. ♡"
    }
  ],

  // Scratch-to-Reveal Cards
  scratchCards: [
    {
      label: "Scratch Card #1",
      type: "text",
      title: "A Secret Compliment",
      message: "Your smile + your eyes + your little scar = my absolute favourite view in the world. ♡"
    },
    {
      label: "Scratch Card #2",
      type: "text",
      title: "Remember This?",
      message: "An ordinary Maruti 800 drop in Thiruvananthapuram quietly changed my whole life. Thank you for being you."
    },
    {
      label: "Scratch Card #3",
      type: "image",
      title: "A Little Memory!",
      image: "assets/images/couple-memory-12.png",
      message: "Replace couple-memory-12.png with a surprise photo of us! ♡"
    },
    {
      label: "Scratch Card #4",
      type: "text",
      title: "Just For Appu",
      message: "You are loved more than words in English or Malayalam could ever explain, Appu! ♡"
    },
    {
      label: "Scratch Card #5",
      type: "text",
      title: "One More Secret ♡",
      message: "Every road feels like home as long as I'm sitting next to you, Darling. 🌹"
    }
  ],

  // Three Mystery Gifts
  mysteryGifts: [
    {
      id: 1,
      title: "Gift One: A Romantic Note",
      type: "message",
      content: "My Darling Midhun, thank you for loving me gently, supporting me endlessly, and healing parts of my heart you didn't even break. You mean everything to me. (Edit this gift message!)"
    },
    {
      id: 2,
      title: "Gift Two: A Special Photograph",
      type: "photo",
      image: "assets/images/gift-2-demo.png",
      content: "A little surprise photo just for you! (Replace assets/images/gift-2-demo.png with your favourite photo!)"
    },
    {
      id: 3,
      title: "Gift Three: A Special Surprise",
      type: "secret",
      content: "Redeemable anytime: One long drive, your favourite food, and endless hugs from me! Happy Birthday, Appu! ♡ (Edit this surprise!)"
    }
  ],

  // How Well Do You Know Us? Quiz
  quizQuestions: [
    {
      question: "Where did our story quietly begin?",
      options: [
        "At a fancy rooftop restaurant",
        "An ordinary ride/drop in a Maruti 800 in Thiruvananthapuram",
        "At a movie theatre",
        "On a train journey"
      ],
      correctIndex: 1,
      note: "It wasn't even a planned date — just an ordinary Maruti 800 ride that meant everything later. ♡"
    },
    {
      question: "On which date did I realise I had fallen in love with you?",
      options: [
        "14 February 2024",
        "18 September 2024 (early morning)",
        "9 February 2025",
        "1 January 2025"
      ],
      correctIndex: 1,
      note: "Early morning, 18 September 2024 — a moment etched in my heart forever."
    },
    {
      question: "What is my special cute nickname for you?",
      options: ["Kannan", "Appu", "Chinnu", "Monu"],
      correctIndex: 1,
      note: "Appu! My favourite little nickname for my favourite person. ♡"
    },
    {
      question: "Which Taylor Swift song is our special favourite?",
      options: ["Love Story", "Enchanted", "Lover", "You Belong With Me"],
      correctIndex: 2,
      note: "Lover – Taylor Swift! ♡"
    },
    {
      question: "What is one of the things I love most about your face?",
      options: [
        "Your smile, your eyes, and your little scar",
        "Only your hairstyle",
        "Your sunglasses",
        "Your serious face"
      ],
      correctIndex: 0,
      note: "Your smile, your eyes, your innocence, and your little scar — I adore all of them."
    },
    {
      question: "[Editable Question] What is our favourite thing to do together?",
      options: [
        "[Edit Option A — Correct Answer]",
        "[Edit Option B]",
        "[Edit Option C]",
        "[Edit Option D]"
      ],
      correctIndex: 0,
      note: "You can customise this question and its options in js/config.js!"
    }
  ],

  // Special Dates Calendar ("Our Little Timeline ♡")
  specialDates: [
    {
      date: "Early Days",
      title: "The Maruti 800 Ride",
      description: "An ordinary drop in Thiruvananthapuram in a Maruti 800. Not a planned date, just the quiet beginning of our story.",
      image: "assets/images/maruti-memory-demo.png"
    },
    {
      date: "18 September 2024",
      title: "The Morning I Fell in Love",
      description: "Early in the morning, I realised I had fallen in love with you — especially because of how gently and kindly you treated me.",
      image: "assets/images/couple-memory-3.png"
    },
    {
      date: "December 2026",
      title: "2 Years & 5 Months Together",
      description: "2 years and 5 months of love, healing, laughter, and making each other's wishes come true.",
      image: "assets/images/couple-memory-10.png"
    },
    {
      date: "9 February 2027",
      title: "Midhun's Birthday! ♡",
      description: "The day my Darling Appu was born. Happy Birthday to the most important part of my life!",
      image: "assets/images/birthday-finale-demo.png"
    },
    {
      date: "[Add Your Date]",
      title: "[Add Special Milestone]",
      description: "You can add more special dates, anniversaries, or funny memories in js/config.js!",
      image: ""
    }
  ],

  // Hidden Surprises (floating hearts / stars / explorer unlock)
  hiddenMessages: [
    "Psst! You found a hidden heart — I love your innocent smile, Appu! ♡",
    "Secret star note: Thank you for making my wishes come true. ✨",
    "Hidden love note: Njan ninne orupadu snehikkunnu, Darling! 💖",
    "Little secret: You are my safest place in this whole world. 🌸"
  ]
};
