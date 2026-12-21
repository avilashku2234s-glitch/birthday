/*
 * ============================================================
 *  BIRTHDAY WEBSITE — EASY CUSTOMIZATION FILE
 * ============================================================
 *  Bas neeche di gayi values change karo aur save kar do!
 *  Website me naam, message, memories, scratch gift aur notes
 *  apne aap update ho jayenge. Koi coding zaroori nahi hai.
 * ============================================================
 */

window.BIRTHDAY_CONFIG = {
  // Browser tab title
  pageTitle: "Happy Birthday ✨ A Little Universe for You",

  // --- BASIC DETAILS ---
  friendName: "my best friend",          // Apni dost ka naam yahan likho (e.g., "Ananya")
  senderName: "Rohit Kumar",       // Apna naam yahan likho (e.g., "Aarav")
  birthdayLabel: "IT'S YOUR SPECIAL DAY",

  // --- 1. OPENING ENVELOPE CURTAIN ---
  intro: {
    eyebrow: "A little something made just for you",
    title: "For",
    subtitle:
      "Turn your volume up a tiny bit, take a cozy breath, and tap the wax seal to unwrap your surprise.",
    buttonText: "Tap to Open",
  },

  // --- 2. HERO SECTION ---
  hero: {
    eyebrow: "Celebrating you today & always",
    greetingPrefix: "Happy Birthday,",
    subtitle:
      "Here’s to the kindest heart, the brightest laugh in the room, and the friend who somehow turns even ordinary days into golden hour.",
    primaryCta: "Unwrap Your Moments",
    confettiBtn: "Sparkles",
    bouquetImage: "assets/hero-bouquet.jpg",
    bouquetCaption: "Tap the flowers for a tiny surprise",
    stickers: ["make a wish", "golden hour", "so loved"],
  },

  // --- SCROLLING EDITORIAL RIBBON ---
  marqueeItems: [
    "Happy Birthday",
    "Stay Golden",
    "So Deeply Appreciated",
    "Keep Shining",
    "Best Year Ahead",
    "Always Rooting For You",
  ],

  // --- FRIENDSHIP STATS RIBBON ---
  stats: [
    { value: "∞", label: "Inside jokes only we get" },
    { value: "100%", label: "Effortlessly iconic energy" },
    { value: "24/7", label: "Safe space & hype support" },
    { value: "1", label: "Truly irreplaceable you" },
  ],

  // --- 3. "THINGS THAT MAKE YOU, YOU" FLIP CARDS ---
  complimentsSection: {
    eyebrow: "Little reminders",
    title: "Things That Make You, You",
    subtitle: "Tap each keepsake card to flip it and read a note I genuinely mean.",
    allDoneMessage: "You opened all six! Still not even close to the full list, honestly.",
  },
  compliments: [
    {
      title: "Your Laugh",
      hint: "Tap to flip",
      icon: "sparkles",
      tint: "blush",
      note: "The kind of laugh that instantly resets the mood of the whole room. Impossible to stay down around you.",
    },
    {
      title: "Your Warmth",
      hint: "Tap to flip",
      icon: "heart",
      tint: "peach",
      note: "You notice the quiet details — when someone’s tired or trying too hard — and always say the gentlest thing.",
    },
    {
      title: "Your Taste",
      hint: "Tap to flip",
      icon: "flower",
      tint: "lavender",
      note: "Playlists, outfits, cafés, aesthetic finds — you have the best eye for making simple moments feel pretty.",
    },
    {
      title: "Your Honesty",
      hint: "Tap to flip",
      icon: "moon",
      tint: "sage",
      note: "You keep it real without ever being unkind. A friend who tells the truth with love is genuinely rare.",
    },
    {
      title: "Your Chaos",
      hint: "Tap to flip",
      icon: "star",
      tint: "butter",
      note: "Half your best stories start with “okay don’t judge me” — and those end up being my favorite memories.",
    },
    {
      title: "Your Light",
      hint: "Tap to flip",
      icon: "sun",
      tint: "rose",
      note: "You carry yourself with grace even on heavy days. May this year return every ounce of kindness you give.",
    },
  ],

  // --- 4. MEMORY LANE POLAROIDS (Swipeable on phones!) ---
  // Apni real photos lagane ke liye photo ko `assets/` folder me save karo
  // aur neeche `image: "assets/apni-photo.jpg"` likh do!
  memoriesSection: {
    eyebrow: "Scrapbook corner",
    title: "Favorite Little Moments",
    subtitle: "Swipe through the Polaroids and tap any card to read the story tucked behind it.",
    swipeHint: "Swipe left & right →",
  },
  memories: [
    {
      image: "assets/memory-cafe.jpg",
      alt: "Cozy sunlit cafe table with iced lattes, pastry, and pink tulips",
      caption: "Long chats & iced coffee",
      date: "Memory 01",
      tilt: "-2.4deg",
      tape: "blush",
      story:
        "How do we plan to catch up for twenty minutes and somehow talk for three straight hours? Still my favorite kind of therapy session.",
    },
    {
      image: "assets/memory-sunset.jpg",
      alt: "Golden hour pastel sky with pink clouds and warm fairy lights",
      caption: "Golden hour skies",
      date: "Memory 02",
      tilt: "2.1deg",
      tape: "sage",
      story:
        "Here’s to chasing pretty sunsets, sending random sky photos, and celebrating the small wins that actually matter the most.",
    },
    {
      image: "assets/memory-picnic.jpg",
      alt: "Peaceful spring picnic blanket under blooming cherry blossom trees",
      caption: "Soft days & sweet laughs",
      date: "Memory 03",
      tilt: "-1.5deg",
      tape: "lavender",
      story:
        "May your whole year feel just like this afternoon — calm, sunlit, unhurried, full of your favorite snacks, good books, and zero stress.",
    },
    {
      image: "assets/memory-stargaze.jpg",
      alt: "Dreamy twilight picnic blanket under twinkling stars and glowing fairy light jars",
      caption: "Late talks & starlight",
      date: "Memory 04",
      tilt: "1.9deg",
      tape: "blush",
      story:
        "From random 2 AM thoughts to dreaming big about everything ahead — thank you for making even quiet nights feel unforgettable.",
    },
  ],

  // --- 5. WAX-SEALED BIRTHDAY LETTER ---
  letterSection: {
    eyebrow: "Sealed with affection",
    title: "A Little Letter for You",
    subtitle: "Break the wax seal to read the note I tucked inside.",
    sealHint: "Tap the wax seal",
    showAllLabel: "Show full letter instantly",
  },
  letter: {
    salutation: "Dear",
    paragraphs: [
      "Happy Birthday! I wanted to make something a little different than a regular text message this year — something you can open on your phone, revisit on quiet days, and smile at whenever you forget how deeply appreciated you are.",
      "Thank you for being effortlessly yourself. Thank you for the random voice notes, the unexpected check-ins, the unfiltered honesty, and the way you make everyone around you feel a little more seen and lighter.",
      "I hope this new chapter surprises you in the softest, happiest ways. May your mornings start gently, may your dreams feel closer than ever, and may you always find reasons to dress up, laugh too loudly, and take the photo.",
      "No matter how busy life gets, you will always have someone in your corner cheering the loudest for you. Have the most magical birthday!",
    ],
    closing: "With all my warmest wishes,",
  },

  // --- 6. MAKE A WISH & BLOW OUT THE CANDLES ---
  cakeSection: {
    eyebrow: "Midnight candlelight ritual",
    title: "Close Your Eyes & Make a Wish",
    subtitle: "Tap each candle flame — or use your mic to actually blow them out!",
    candleCount: 5,
    blowAllLabel: "Blow Out All Candles",
    micLabel: "Blow with Mic",
    relightLabel: "Light Candles Again",
    wishUnlockedEyebrow: "Wish sent to the stars",
    wishUnlockedTitle: "Happy Birthday, Beautiful Soul ✨",
    wishUnlockedText:
      "Every single candle is out — which officially means your wish is locked in. May every hope you held close find its way to you this year.",
  },

  // --- 7. GLASS WISHING JAR ---
  jarSection: {
    eyebrow: "For whenever you need a smile",
    title: "The Little Wish Jar",
    subtitle: "Tap the glowing jar to pull out a folded note — sweet reminders & birthday coupons.",
    buttonLabel: "Pull a Note",
    notes: [
      { tag: "Coupon", text: "One coffee, matcha, or dessert date on me — anywhere you pick, zero arguments." },
      { tag: "Reminder", text: "You are doing so much better than you give yourself credit for. Always." },
      { tag: "Coupon", text: "Unlimited late-night rant listener pass — tea & advice included (only when asked)." },
      { tag: "Wish", text: "May your favorite song always play right when you step into the sunshine." },
      { tag: "Reminder", text: "Your presence genuinely makes people feel calmer and happier just by being there." },
      { tag: "Coupon", text: "A dedicated photographer session until we get THE perfect Instagram photo." },
      { tag: "Wish", text: "May every door meant for you open gently, and every wrong turn protect your peace." },
      { tag: "Reminder", text: "Never shrink your laugh, your excitement, or your softness for anyone." },
      { tag: "Coupon", text: "Emergency birthday treat delivery pass — valid whenever a day feels extra heavy." },
      { tag: "Wish", text: "Here’s to unforgettable trips, golden sunsets, glowing skin, and a full, happy heart." },
    ],
  },

  // --- 8. SECRET SCRATCH-TO-REVEAL GOLDEN TICKET ---
  scratchSection: {
    eyebrow: "One last secret gift",
    title: "Scratch Your Golden Ticket",
    subtitle: "Rub your finger across the rose-gold foil below to uncover a secret birthday pass.",
    foilPrompt: "Scratch with your finger ✨",
    revealBtn: "Tap to reveal instantly",
    badge: "VIP Birthday Pass",
    giftTitle: "One Full Spoil-My-Bestie Day",
    giftText:
      "Your choice of café, dinner, dessert, or a sunset drive — my treat, zero excuses, plus unlimited photos until you love every single shot!",
    giftFoot: "Screenshot this ticket & send it to redeem anytime",
  },

  // --- FOOTER ---
  footer: {
    closingQuote: "You deserve the softest, happiest year ahead.",
    madeWithPrefix: "Crafted with lots of warmth for",
    replayText: "Replay the Surprise",
    heartsText: "Send Hearts",
  },
};
