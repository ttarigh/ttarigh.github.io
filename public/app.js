const PROJECTS = [
  // ===========================
  // WORK (2026 -> 2022)
  // ===========================
  {
    id: 'post-generation',
    title: 'Post-Generation',
    year: '2026',
    side: 'work',
    mosaicOrder: 1,
    workOrder: 1,
    tileClass: 'tile-post-gen',
    artnewsHeader: true,
    image: '/assets/post-generation.webp',
    description:
      'I rescued an inaccessible internal archive of unstable 2024 Google Veo 1 test clips rendered obsolete by newer updates, partnered with San Francisco nonprofit space tiat, and commissioned Hayley Mortin, Karyn Nakamura, and Zelia ZZ Tan to turn dead AI scraps into physical knitwear, kinetic sculpture, and live systems.',
    links: [
      {
        label: '"In Search of the Future, Artists Give New Life to Dead AI Models" — ARTnews',
        url: 'https://www.artnews.com/',
      },
    ],
    exhibition: 'Exhibited at tiat San Francisco · Featured in ARTnews',
  },
  {
    id: 'viberary',
    title: 'Vibe/rary',
    year: '2026',
    side: 'work',
    mosaicOrder: 2,
    workOrder: 2,
    tileClass: 'tile-viberary',
    image: '/assets/viberary.webp',
    description:
      'Interactive vibe-coded app library and touchscreen installation built at Google Creative Lab for Cannes—turning a shelf of generative web experiments into a physical browsing kiosk you can tap off the rack like records.',
    links: [],
    exhibition: null,
  },
  {
    id: 'paris-hilton-x-android',
    title: 'Paris Hilton x Android',
    year: '2026',
    side: 'work',
    mosaicOrder: 7,
    workOrder: 3,
    tileClass: 'tile-paris',
    image: '/assets/paris-vivid.webp?v=6',
    description:
      'When Google invited Paris Hilton to HQ as Android’s first-ever "Icon-in-Residence," I worked alongside Paris as she vibe-coded on camera using Gemini Canvas on Android, building Iconic Ideas—a custom, gamified, ADHD-friendly task organizer in 7 minutes.',
    links: [
      {
        label: 'iconic vibe coding',
        url: 'https://www.youtube.com/watch?v=573nK74VJac',
      },
    ],
    exhibition: null,
  },
  {
    id: 'nails-x-gemini-app',
    title: 'Nails x Gemini App',
    year: '2026',
    side: 'work',
    mosaicOrder: 4,
    workOrder: 4,
    tileClass: 'tile-nails',
    isCutout: true,
    isNails: true,
    image: '/assets/nails-cutout.webp',
    description:
      "A short-form social concept I wrote, directed, and prototyped for the official Gemini social channels. Reimagining intricate 3D nail art as visual inputs for Gemini's multimodal camera features, the video racked up over 30 million views.",
    links: [
      {
        label: 'watch!',
        url: 'https://www.instagram.com/reels/DTIsdIRjsa1/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'shadervj-code-kunst',
    title: 'HandShader + Code Kunst',
    year: '2026',
    side: 'work',
    mosaicOrder: 5,
    workOrder: 5,
    tileClass: 'tile-codekunst',
    image: '/assets/codekunst.webp',
    heroImage: '/assets/codekunst-full.webp',
    listPair: [
      '/assets/codekunst.webp',
      '/assets/work/handshader-demo.webp',
    ],
    description:
      'Built with HandShader—my interactive music-to-code VJ performance instrument pairing real-time MediaPipe hand tracking with Gemini live GLSL shader generation—performed live with Code Kunst at Google Cloud AI Live + Labs Seoul.',
    links: [],
    exhibition: 'Performed live in Seoul & Google Cloud Next Las Vegas',
  },
  {
    id: 'nanobanana-chrome-extension',
    title: 'NanoBanana Chrome Extension',
    year: '2025',
    side: 'work',
    workOrder: 6,
    image: '/assets/work/nanobanana.webp',
    listPair: [
      '/assets/work/nanobanana-katseye.webp',
      '/assets/work/cws-nanobanana.webp',
    ],
    description:
      "A browser extension that lets people seamlessly insert their own likeness into whatever web page they're browsing. Built as an experiment in client-side personalization and Gemini image model pixel adherence, catching over 100k impressions.",
    links: [
      {
        label: 'twitter',
        url: 'https://x.com/wwwtinazone/status/1970839522523873352?s=20&utm_source=gemini',
      },
      {
        label: 'linkedin',
        url: 'https://lnkd.in/p/gkx694S',
      },
    ],
    exhibition: null,
  },
  {
    id: 'starquest-shotlist-manager-for-maya-man',
    title: 'StarQuest Shotlist Manager for Maya Man',
    year: '2025',
    side: 'work',
    workOrder: 7,
    image: '/assets/work/starquest-cropped.webp',
    listPair: [
      '/assets/work/starquest-hero.webp',
      '/assets/work/starquest-cropped.webp',
    ],
    description:
      "Specialized web-based shotlist and prompt management tool built for artist Maya Man during the creation of StarQuest, her generative performance-lecture on youth competitive dance culture—serving as the production backbone ahead of its premiere at Gibney with Triple Canopy and Feral File.",
    links: [],
    exhibition: 'Premiered at Gibney with Triple Canopy & Feral File',
  },
  {
    id: 'veovj',
    title: 'VeoVJ',
    year: '2025',
    side: 'work',
    workOrder: 8,
    image: '/assets/work/veovj-anim.webp',
    description:
      "Conceived and coded VeoVJ, a live audiovisual remixing tool for Veo, Google's generative video model. Setting the model's early 6-second outputs to live music, it opened major keynotes across 7 performances and 3 continents for 30,000+ live and 6M+ online viewers. Logo by Jocelyn Zhao, motion by Tiff Tedy.",
    links: [],
    exhibition: 'Performed live at Google Cloud Next, Google I/O & Google Marketing Live',
  },
  {
    id: 'whats-your-vibe-mainstage-io-talk',
    title: '"What\'s Your Vibe?" — Mainstage I/O Talk',
    year: '2025',
    side: 'work',
    workOrder: 9,
    image: '/assets/work/whatsyourvibe-anim.webp',
    description:
      'For the Google I/O mainstage, Aaron Wade and I co-created and performed a completely live coding game show of Gemini Canvas. Challenged by a randomizer designed by Tania Lili, we built a poetic vintage camera app in minutes and beamed a QR code straight to the audience.',
    links: [],
    exhibition: 'Performed live on Google I/O Mainstage',
  },
  {
    id: '30-days-of-gemini-canvas',
    title: '30 Days of Gemini Canvas',
    year: '2025',
    side: 'work',
    workOrder: 10,
    image: '/assets/work/canvas30-poster.webp',
    heroVideo: '/assets/work/canvas30.mp4',
    description:
      'In partnership with Google Developer Relations, I pioneered the #30DaysOfGeminiCanvas challenge—live "vibe-coding" one new generative toy or tool every day for 30 days to demystify rapid AI prototyping.',
    links: [
      {
        label: 'follow on twitter',
        url: 'https://x.com/tinaz0ne',
      },
    ],
    exhibition: null,
  },
  {
    id: 'countdowns-powered-by-veo2',
    title: 'Countdowns Powered by Veo2 (I/O & Cloud Next 2025)',
    year: '2025',
    side: 'work',
    workOrder: 11,
    isLarge: true,
    image: '/assets/work/countdownclock.webp',
    description:
      'Art-directed and generated the keynote countdown for Google Cloud Next with Veo, and collaborated at Google Creative Lab to produce the seamless Google I/O 2025 opener—seen by over 7 million viewers combined.',
    links: [
      {
        label: 'Cloud Next Keynote',
        url: 'https://www.youtube.com/watch?v=WGtpoRpTAsY',
      },
      {
        label: 'Google I/O Opener',
        url: 'https://www.youtube.com/watch?v=o8NiE3XMPrM',
      },
    ],
    exhibition: null,
  },
  {
    id: 'gemini-2-0-experiments',
    title: 'Gemini 2.0 Experiments @ Google Creative Lab',
    year: '2025',
    side: 'work',
    workOrder: 13,
    image: '/assets/work/wordtocode-black.webp?v=6',
    listPair: [
      '/assets/work/wordtocode-black.webp?v=6',
      '/assets/work/handspew.webp',
    ],
    description:
      'Two experimental Gemini 2.0 prototypes built at Google Creative Lab: Word-to-Code (generating p5.js visual sketches from the semantic meaning of words) and Handspew (a MediaPipe hand-puppet interface delivering live AI commentary on your surroundings).',
    links: [
      {
        label: 'Word-to-Code',
        url: 'https://huggingface.co/spaces/tinazone/word-to-code',
      },
      {
        label: 'Handspew',
        url: 'https://huggingface.co/spaces/tinazone/handspew',
      },
    ],
    exhibition: null,
  },
  {
    id: 'doomers',
    title: 'DOOMERS',
    year: '2025',
    side: 'work',
    workOrder: 14,
    image: '/assets/work/doomers2.webp',
    description:
      "Created the website doomers.fyi and developed Moral License—an AI-generated personalized moral absolution card—for Matthew Gasda's play about OpenAI's Sam Altman, helping sell out runs in NYC and SF.",
    links: [
      {
        label: 'doomers.fyi',
        url: 'https://doomers.fyi',
      },
      {
        label: 'Moral License',
        url: 'https://tina.zone/morallicense',
      },
    ],
    exhibition: 'Featured in The Guardian, Airmail News & The Free Press',
  },
  {
    id: 'mesa',
    title: 'MESA',
    year: '2025',
    side: 'work',
    workOrder: 15,
    image: '/assets/work/mesa.webp',
    description:
      'Invited to MESA as a creative technologist and rapid prototyper, building 4 distinct working AI prototypes in 5 days under NDA for a specialized client board.',
    links: [
      {
        label: 'Visit MESA',
        url: 'https://www.mesa.do/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'google-deepmind-genweather',
    title: 'Google DeepMind: GenWeather',
    year: '2024',
    side: 'work',
    workOrder: 16,
    image: '/assets/work/genweather-anim.webp',
    description:
      'Developed an official Multimodal Live API demo for Gemini 2.0 Flash Experimental that fetches live weather data and delivers forecasts in user-selected creative personas and visual styles.',
    links: [
      {
        label: 'Watch Demo',
        url: 'https://www.youtube.com/watch?v=n8Dz2GA2hDc',
      },
    ],
    exhibition: null,
  },
  {
    id: 'artechouse',
    title: 'ARTECHOUSE',
    year: '2024',
    side: 'work',
    workOrder: 17,
    image: '/assets/work/artechouse.webp',
    description:
      "Featured panelist at ARTECHOUSE's inaugural ART + TECH session in New York, discussing the intersection of art, AI, social media, and emerging creative technology.",
    links: [
      {
        label: 'View on Instagram',
        url: 'https://www.instagram.com/p/DA91-9BPdLQ/',
      },
    ],
    exhibition: 'Inaugural ART + TECH Panel at ARTECHOUSE, New York',
  },
  {
    id: 'visiting-professor-parsons',
    title: 'Visiting Professor: Parsons School of Design',
    year: '2024',
    side: 'work',
    workOrder: 18,
    image: '/assets/work/parsons.gif?v=7',
    description:
      "Served as visiting professor at Parsons School of Design in New York, teaching Introduction to JavaScript for Web Design as part of Simone Cutrí's Core Interaction studio.",
    links: [
      {
        label: 'Selected Slides',
        url: 'https://www.instagram.com/p/DBRsM2RRLK7/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'fcukers-festivals',
    title: 'FCUKERS: Coachella, Govball, SXSW, Portola Fest',
    year: '2024',
    side: 'work',
    workOrder: 19,
    image: '/assets/work/fcukers.webp',
    listPair: [
      '/assets/work/fcukers.webp',
      '/assets/work/fcukers2.webp',
    ],
    description:
      'Original visuals coordinator and creative director for FCUKERS (co-directed with Maria Galebach), building custom live-coded video collage software and AR stage installations across major festival tours.',
    links: [],
    exhibition: 'Performed live at Coachella, Governors Ball, SXSW & Portola Festival',
  },
  {
    id: 'chlomosexual-presents-parties',
    title: 'Chlomosexual Presents Parties',
    year: '2024',
    side: 'work',
    workOrder: 20,
    image: '/assets/work/chlomosexual.webp',
    listPair: [
      '/assets/work/chlomosexual.webp',
      '/assets/work/nyt-chlomosexual.webp',
    ],
    description:
      "Ongoing creative direction and live-coded visual identities for Chlomosexual Presents' multi-thousand attendee nightlife events across New York City.",
    links: [
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/chlomosexual.presents/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'ready-companion',
    title: 'Ready Companion',
    year: '2023',
    side: 'work',
    workOrder: 21,
    isCutout: true,
    image: '/assets/work/ready1-cutout.webp',
    description:
      'Lead iOS developer (RealityKit / geolocation AR) for an augmented reality campus tour guide application acquired by Syracuse University.',
    links: [],
    exhibition: null,
  },
  {
    id: 'aesthetic-computer',
    title: 'Aesthetic.Computer',
    year: '2023',
    side: 'work',
    workOrder: 22,
    image: '/assets/work/aesthetic-computer.webp',
    description:
      'Led development of Jeffrey Alan Scudder\'s "Happy Hands" series on Aesthetic.Computer—three hands-free gesture-controlled web and iOS experiences: Wave, Handtime, and Staka.',
    links: [
      { label: 'Wave', url: 'https://aesthetic.computer/wave' },
      { label: 'Handtime', url: 'https://aesthetic.computer/handtime' },
      { label: 'Staka', url: 'https://aesthetic.computer/staka' },
    ],
    exhibition: null,
  },
  {
    id: 'uye-surana',
    title: 'Uye Surana',
    year: '2023',
    side: 'work',
    workOrder: 23,
    image: '/assets/work/us1.mp4',
    listPair: [
      '/assets/work/us1.mp4',
      '/assets/work/us2.webp',
    ],
    description:
      'Collaborated with Uye Surana to build interactive AR "magic mirrors" celebrating diverse body types and body positivity for New York Fashion Week Fall and Spring 2023.',
    links: [
      {
        label: 'Uye Surana',
        url: 'https://www.uyesurana.com/',
      },
    ],
    exhibition: 'Featured at New York Fashion Week Fall & Spring 2023',
  },
  {
    id: 'iamb-magazine',
    title: 'IAMB Magazine',
    year: '2023',
    side: 'work',
    workOrder: 24,
    image: '/assets/work/iamb-poster.jpg',
    heroVideo: '/assets/work/iamb.mp4',
    description:
      'Built a hands-free gesture fingerpainting web experience for IAMB literary magazine\'s third issue, "NOSTALGIA."',
    links: [
      {
        label: 'Fingerpainting App',
        url: 'https://iamb.tina.zone',
      },
    ],
    exhibition: null,
  },
  {
    id: 'pianos-residency',
    title: 'Pianos Residency',
    year: '2023',
    side: 'work',
    workOrder: 25,
    isFliers: true,
    image: '/assets/work/fliers-2x6.webp',
    description:
      'Artist-in-residence at Pianos NYC on the Lower East Side, writing real-time audio-reactive live-coded visuals for bands and live music showcases.',
    links: [
      {
        label: 'Pianos NYC',
        url: 'https://pianosnyc.com/',
      },
    ],
    exhibition: 'Performance residency at Pianos NYC, New York',
  },
  {
    id: 'cyber-matuta',
    title: 'Cyber Matuta',
    year: '2023',
    side: 'work',
    workOrder: 26,
    image: '/assets/work/cybermatuta-poster.jpg',
    heroVideo: '/assets/work/cybermatuta.mp4',
    description:
      'Collaborated with a Berlin/Dutch footwear design team to create low-poly AR portals for 3D-printed footwear.',
    links: [
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/cybermatuta/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'fit4u-solutions',
    title: 'Fit4U Solutions',
    year: '2022',
    side: 'work',
    workOrder: 27,
    image: '/assets/work/fit4U-anim.webp',
    listPair: [
      '/assets/work/fit4U-anim.webp',
      '/assets/work/fit4u2.webp',
    ],
    description:
      'Created a custom SparkAR + Blender try-on filter helping transgender individuals visualize specialized affirmation garments prior to purchase.',
    links: [
      {
        label: 'Process Reel',
        url: 'https://www.instagram.com/reel/Cn-EHLdp7-8/',
      },
    ],
    exhibition: null,
  },

  // ===========================
  // ART (2026 / ongoing -> 2021)
  // ===========================
  {
    id: 'reel-face',
    title: 'Reel Face',
    year: '2026',
    side: 'art',
    mosaicOrder: 3,
    artOrder: 1,
    tileClass: 'tile-reel-face',
    isReelPair: true,
    image: '/assets/reel-face-grid.webp',
    imageSecondary: '/assets/reel-face-348pm.webp',
    description:
      'I scraped 1,000 of the most-viewed talking-head videos on Instagram Reels and averaged their aligned faces into one synthetic talking head, five-face linen canvas clusters, and a life-size printable mask—exposing the narrow template rewarded by attention algorithms.',
    links: [],
    exhibition: 'Exhibited at Network Terminal (Peckham Digital, London)',
  },
  {
    id: 'talent-pool',
    title: 'TALENT POOL',
    year: '2026',
    side: 'art',
    mosaicOrder: 8,
    artOrder: 2,
    tileClass: 'tile-talent-pool',
    isTalentPool: true,
    image: '/assets/talent-pool-slosh.webp',
    listPair: [
      '/assets/talent-pool-slosh.webp',
      '/assets/art/talent-pool-loupe.webp',
    ],
    description:
      'Literalizing both the corporate phrase "talent pool" and the water used to cool AI data centers, I scraped 8,619 public portraits of US AI founders, engineers, and researchers across Y Combinator, GitHub, Hugging Face, and Wikidata and turned them into raw pigment for an endless real-time ocean wave.',
    links: [],
    exhibition: null,
  },
  {
    id: 'webzempic',
    title: 'Web-zempic',
    year: '2026',
    side: 'art',
    artOrder: 3,
    image: '/assets/art/webzempic-editorial.webp',
    listPair: [
      '/assets/art/webzempic-editorial.webp',
      '/assets/art/webzempic-home.webp',
    ],
    description:
      "The first web-based weight loss solution functioning like GLP-1 drugs by making eating feel impossible. Users launch the app while eating so the webcam monitors intake; once thresholds are met, a countdown triggers a curated feed of destabilizing imagery to kill the user's appetite.",
    links: [
      {
        label: 'webzempic.com',
        url: 'https://webzempic.com',
      },
    ],
    exhibition: 'Exhibited at Matrix Systems (Metalabel x Glo, New York)',
  },
  {
    id: 'everyday',
    title: 'everyday.tina.zone',
    year: '2025–ongoing',
    side: 'art',
    artOrder: 4,
    image: '/assets/art/everyday-clean.webp',
    listGallery: [
      '/assets/art/everyday-clean.webp',
      '/assets/art/everyday-poster.webp',
      '/assets/art/everyday-scroll-anim.webp',
    ],
    description:
      "Launched in August 2025 alongside Google's Nano Banana release, an autonomous daily pipeline ages a digital twin of me one day at a time inside an Instagram UI pastiche—part linguistic exercise in self-description, part meditative self-surveillance.",
    links: [
      {
        label: 'everyday.tina.zone',
        url: 'https://everyday.tina.zone/',
      },
    ],
    exhibition: 'Exhibited at nodes:ii (Artifice x Onassis ONX, New York)',
  },
  {
    id: 'aipuritytest',
    title: 'AI Purity Test',
    year: '2025',
    side: 'art',
    mosaicOrder: 6,
    artOrder: 5,
    tileClass: 'tile-purity',
    isCutout: true,
    image: '/assets/ai-purity-shirt.webp',
    listPair: [
      '/assets/art/aipurity-test-crop.webp',
      '/assets/ai-purity-shirt.webp',
    ],
    description:
      'The Rice Purity Test is a storied freshman ritual… a puritanical scorecard for human hedonism. The AI Purity Test emerged in a climate where AI usage carries the same stigma—surpassing two million users on Twitter alongside custom hand-airbrushed secondhand dress shirts.',
    links: [
      {
        label: 'aipuritytest.org',
        url: 'https://aipuritytest.org',
      },
    ],
    exhibition: null,
  },
  {
    id: '100-deep-breaths',
    title: '100 Deep Breaths',
    year: '2025',
    side: 'art',
    artOrder: 6,
    image: '/assets/art/100-deep-breaths-anim.webp',
    description:
      'One hundred silent video studies generated with Google Veo of AI-synthesized humans doing nothing except inhaling and exhaling—staging the uncanny threshold where simulated breathing becomes visceral.',
    links: [
      {
        label: '100-deep-breaths.com',
        url: 'https://100-deep-breaths.com/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'rithm',
    title: 'Rithm.Love',
    year: '2025',
    side: 'art',
    artOrder: 7,
    image: '/assets/art/rithm.webp',
    description:
      'A live dating app that skips bios and curated prompts in favor of pure digital pheromones: upload screenshots of your Instagram Explore page as an algorithmic self-portrait to match with your scrollmate.',
    links: [
      {
        label: 'rithm.love',
        url: 'https://www.rithm.love',
      },
    ],
    exhibition: 'Exhibited at The Blanc · Presented at New Museum DEMO',
  },
  {
    id: 'whatdoesmyhusbandlooklike',
    title: 'What does my Husband Look Like?',
    year: '2025',
    side: 'art',
    artOrder: 8,
    image: '/assets/art/whatdoesmyhusbandlooklike.webp',
    listGallery: [
      '/assets/art/whatdoesmyhusbandlooklike.webp',
      '/assets/art/husband-2.webp',
      '/assets/art/husband-3.webp',
    ],
    description:
      'Inspired by ImageNet Roulette, this site uses a reasoning model with native image output to dream up what your future husband (or wife, breakfast, or job) looks like based on a selfie—exposing training priors through visual hallucination.',
    links: [
      {
        label: 'whatdoesmyhusbandlooklike.com',
        url: 'https://whatdoesmyhusbandlooklike.com',
      },
      {
        label: 'outputs on are.na',
        url: 'https://www.are.na/tina-tarighian/whatdoesmyhusbandlooklike-com',
      },
    ],
    exhibition: 'Presented at Index Space x AI Residency, New York',
  },
  {
    id: 'fumble-dating',
    title: 'Fumble Dating',
    year: '2025',
    side: 'art',
    artOrder: 9,
    isWide: true,
    image: '/assets/art/fumble.webp',
    description:
      'A response to AI dating concierges promising to go on dates for you so you never have to talk to 600 people—staging a future where autonomous agents flirt, fumble, and optimize human romance away while you watch.',
    links: [
      {
        label: 'fumbledating.com',
        url: 'https://fumbledating.com',
      },
    ],
    exhibition: null,
  },
  {
    id: 'say-one-more-thing',
    title: 'Say One More Thing',
    year: '2024',
    side: 'art',
    artOrder: 10,
    image: '/assets/art/say-one-more-thing.jpg',
    listPair: [
      '/assets/art/sayonemore-site.webp',
      '/assets/art/say-one-more-thing.jpg',
    ],
    description:
      'An email lottery where participants pour out an unsent confession to someone they miss under explicit odds: a 1-in-1,000,000 (0.0001%) chance of actual delivery. Over 5 million views and 10,000+ entries.',
    links: [
      {
        label: 'say-one-more-thing.com',
        url: 'https://say-one-more-thing.com/',
      },
    ],
    exhibition: 'Exhibited at tiat (San Francisco) & Museum of Human Achievement (Austin)',
  },
  {
    id: 'supervitamin',
    title: 'SuperVitamin',
    year: '2024',
    side: 'art',
    artOrder: 11,
    image: '/assets/art/supervitamin.webp',
    description:
      'Inspired by an ex who swallowed 20 supplements at once and late-night manifestation YouTube—select every desire you want at the same time (dream job, new eye color, lottery win) and listen to the cacophony of overlapping subliminals.',
    links: [
      {
        label: 'tina.zone/vitamin',
        url: 'https://tina.zone/vitamin/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'enter-here',
    title: 'Enter Here',
    year: '2024',
    side: 'art',
    artOrder: 12,
    image: '/assets/art/enter.webp',
    description:
      'Hand-sewn soft-sculpture installation for @pixelmouthnyc ("A rose for @Emily7213_lol") encapsulating viewers inside a cycling portal of live global webcams—sea cams, zoo animals, MIT’s cafeteria, UN meetings, bomb watches—while a gallery security camera watches the viewer.',
    links: [
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/p/C8aQekjP9QV/',
      },
    ],
    exhibition: 'Exhibited at Grace Exhibition Space, New York',
  },
  {
    id: 'facebook-marketplace-mirrors',
    title: 'Facebook Marketplace Mirrors',
    year: '2024',
    side: 'art',
    artOrder: 13,
    isPortrait: true,
    image: '/assets/art/fbmirrors-anim.webp',
    description:
      'Collected hundreds of Facebook Marketplace secondhand mirror listings where sellers awkwardly ducked out of frame to hide their reflections, then ran the cropped frames through an AI image expander.',
    links: [
      {
        label: 'Watch the Reel',
        url: 'https://www.instagram.com/reel/C6rLBhHxfjJ/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'engage-with-me',
    title: 'Engage with Me',
    year: '2024',
    side: 'art',
    artOrder: 14,
    isWide: true,
    image: '/assets/art/engagewithme.webp',
    description:
      'Once my Instagram turned into a portfolio, strangers stopped deserving casual selfies for free. Engage with Me is an obstacle course of humiliating interactive tasks you must pass to unlock one old photo of me.',
    links: [
      {
        label: 'tina.zone/engagewithme',
        url: 'https://tina.zone/engagewithme',
      },
    ],
    exhibition: null,
  },
  {
    id: 'happy-test',
    title: 'Happy Test',
    year: '2024',
    side: 'art',
    artOrder: 15,
    image: '/assets/art/happy-hq.webp?v=6',
    description:
      'Inspired by the smile-detection cameras Canon installed in its Chinese offices, I gated tina.zone with webcam emotion tracking and logged via Google Analytics whether visitors were actually enjoying their stay (150k+ visitors).',
    links: [
      {
        label: 'tina.zone/happytest',
        url: 'https://tina.zone/happytest',
      },
    ],
    exhibition: null,
  },
  {
    id: 'scan-artist',
    title: 'Scan Artist',
    year: '2024',
    side: 'art',
    artOrder: 16,
    isLarge: true,
    image: '/assets/art/scanartist-models-opt.webp',
    description:
      'With fast-fashion factories selling rendered images of garments before fabrication, I staged a NYFW SS24 runway show with zero real clothes—outfitting models in oversized AR tracking markers that revealed virtual outfits on audience cameras (200+ attendees).',
    links: [
      {
        label: 'Write up',
        url: 'https://nikimariers.substack.com/p/coding-chaos-unveiling-consumer-culture',
      },
    ],
    exhibition: 'Solo performance & NYFW SS24 intervention, New York',
  },
  {
    id: 'distance-from-source',
    title: 'Distance From Source',
    year: '2024',
    side: 'art',
    artOrder: 17,
    image: '/assets/art/distance-source-anim.webp',
    description:
      '"I want the truth. Don\'t stray from the source." A diary entry that progressively obfuscates and scrambles itself the farther the reader\'s GPS coordinates are from where it was written.',
    links: [
      {
        label: 'tina.zone/distancefromsource',
        url: 'https://tina.zone/distancefromsource/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'ru-and-ashe-an-html-play-about-love',
    title: 'Ru and Ashe: an HTML Play about Love',
    year: '2024',
    side: 'art',
    artOrder: 18,
    isWide: true,
    image: '/assets/art/couch.webp',
    description:
      'An HTML play in which two characters in love speak to each other across separate browser popup windows.',
    links: [
      {
        label: 'tina.zone/asheandru',
        url: 'https://tina.zone/asheandru',
      },
    ],
    exhibition: null,
  },
  {
    id: 'worship-me-a-shareable-digital-shrine',
    title: 'Worship Me: A Shareable Digital Shrine',
    year: '2023',
    side: 'art',
    artOrder: 19,
    isPortrait: true,
    image: '/assets/art/worship.webp',
    description:
      'My first Node.js web app, made after a friend with COVID told me to "worship her through the screen." Upload a photo, generate a shareable candlelit shrine link, and let friends click to worship you harder and harder.',
    links: [
      {
        label: 'worshipme.tina.zone',
        url: 'https://worshipme.tina.zone',
      },
    ],
    exhibition: null,
  },
  {
    id: 'love-meter',
    title: 'Love Meter',
    year: '2023',
    side: 'art',
    artOrder: 20,
    image: '/assets/art/lovemeter.webp',
    description:
      'A birthday web gift made for a friend navigating a breakup, reminding them that all the love they put out into the universe still exists inside them.',
    links: [
      {
        label: 'tina.zone/lovemeter',
        url: 'https://tina.zone/lovemeter',
      },
    ],
    exhibition: null,
  },

  // ===========================
  // HOARDER'S DEN (hidden chest)
  // ===========================
  {
    id: 'resurrection',
    title: 'Resurrection',
    year: '2025',
    side: 'den',
    denOrder: 1,
    image: '/assets/art/resurrection.webp',
    description:
      'A time-based website built for a cabaret performer at The BOX NYC whose visual atmosphere shifts dynamically with the time of day.',
    links: [
      {
        label: 'resurrection.theemmasofia.com',
        url: 'https://resurrection.theemmasofia.com/',
      },
    ],
    exhibition: 'Commissioned for The BOX, New York',
  },
  {
    id: 'source-consume',
    title: 'Source Consume',
    year: '2024',
    side: 'den',
    denOrder: 2,
    image: '/assets/art/source-consume.webp',
    description:
      'An interactive QR code installation for an anti-consumption fashion show redirecting viewers to live feeds of manufacturing sites, waste dumps, and environments impacted by overconsumption.',
    links: [],
    exhibition: null,
  },
  {
    id: 'infinite-podcast',
    title: 'Infinite Podcast',
    year: '2024',
    side: 'den',
    denOrder: 3,
    image: '/assets/art/infinite-podcast.webp',
    description:
      'A generative audio work created for Artists Quarters\' Rusty Utopia group show that infinitely chops and screws true crime podcasts into an unsettling, endless stream of fragmented narration.',
    links: [
      {
        label: 'Listen to Infinite Podcast',
        url: 'https://ttarigh.github.io/infinite-podcast/',
      },
    ],
    exhibition: 'Exhibited at Rusty Utopia (Artists Quarters)',
  },
  {
    id: 'musical-tie',
    title: 'Musical Tie',
    year: '2024',
    side: 'den',
    denOrder: 4,
    image: '/assets/art/musictie.webp',
    description:
      'A wearable hybrid hacked together from a thrifted children’s musical toy and a formal necktie, examining the friction between office uniformity and play.',
    links: [
      {
        label: 'See the Tie in Action',
        url: 'https://www.instagram.com/p/C5PIpHCRMBo/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'ml-demo',
    title: 'Machine Learning Demo with Book Covers',
    year: '2024',
    side: 'den',
    denOrder: 5,
    isWide: true,
    image: '/assets/art/ml.webp',
    description:
      'An experimental computer-vision study using COCO-SSD object detection to read and classify physical book covers in real time.',
    links: [],
    exhibition: null,
  },
  {
    id: 'testing-vision',
    title: "Testing Tina's Vision",
    year: '2023',
    side: 'den',
    denOrder: 6,
    image: '/assets/art/testingTinasVision.webp',
    description:
      'Built overnight after a CEO in a job interview commented on how the left and right lenses of my glasses are visibly different sizes.',
    links: [
      {
        label: 'tina.zone/RIGHTEYELEFTEYE',
        url: 'https://tina.zone/RIGHTEYELEFTEYE/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'elf-barighian',
    title: 'Elf Barighian',
    year: '2023',
    side: 'den',
    denOrder: 7,
    isPortrait: true,
    image: '/assets/art/barighian.webp',
    description:
      'A playful WebAR 3D asset placement prototype made as a speculative mockup for cannabis delivery company Doobie.',
    links: [
      {
        label: 'tina.zone/barighian',
        url: 'https://tina.zone/barighian',
      },
    ],
    exhibition: null,
  },
  {
    id: 'en-route',
    title: 'En Route Super Sized Necklace',
    year: '2023',
    side: 'den',
    denOrder: 8,
    image: '/assets/art/enroute.webp',
    description:
      'Monumental-scale 3D jewelry AR placement studies modeled in Blender and staged with Meta Spark.',
    links: [],
    exhibition: null,
  },
  {
    id: 'popup-experiments',
    title: 'Pop-up Experiments',
    year: '2023',
    side: 'den',
    denOrder: 9,
    image: '/assets/art/popup.webp',
    description:
      'An experimental browser popup and webcam piece about how we appear composed on paper even when the truth is unravelling across windows.',
    links: [
      {
        label: 'tina.zone/abouttina',
        url: 'https://tina.zone/abouttina',
      },
    ],
    exhibition: null,
  },
  {
    id: 'columbia-adp',
    title: "Columbia ADP's Art Exhibit",
    year: '2023',
    side: 'den',
    denOrder: 10,
    image: '/assets/art/adp.webp',
    description:
      'HTML/JS animation and live-coded performance visuals commissioned for a Columbia University play based on archived alumni love letters.',
    links: [
      {
        label: 'tina.zone/adp',
        url: 'https://tina.zone/adp',
      },
    ],
    exhibition: 'Performed at Columbia University, New York',
  },
  {
    id: 'magic-8-ball',
    title: 'Magic 8 Ball',
    year: '2023',
    side: 'den',
    denOrder: 11,
    image: '/assets/art/magic8.webp',
    description:
      'A primitive animated Magic 8-Ball web oracle built out of my own head—still consulted whenever I am undecided.',
    links: [
      {
        label: 'tina.zone/magic8',
        url: 'https://tina.zone/magic8',
      },
    ],
    exhibition: null,
  },
  {
    id: 'ar-portfolio-enhancer',
    title: 'AR Portfolio Enhancer',
    year: '2023',
    side: 'den',
    denOrder: 12,
    image: '/assets/art/arhelper.webp',
    description:
      'An A-Frame AR portfolio experiment that replaced written project descriptions with casual floating videos of me explaining each piece.',
    links: [
      {
        label: 'See it in action',
        url: 'https://www.instagram.com/reel/C3tbtJ2PYTb/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'emotions-detector',
    title: 'Emotions Detector',
    year: '2023',
    side: 'den',
    denOrder: 13,
    image: '/assets/art/happy.webp',
    description:
      'Inspired by the dystopian smile detector Canon installed in their Chinese offices (2021), I temporarily implemented browser-based emotion tracking on my personal website.',
    links: [
      {
        label: 'tina.zone/happytest',
        url: 'https://tina.zone/happytest/',
      },
    ],
    exhibition: null,
  },
  {
    id: 'audio-reactive-visualizer',
    title: 'Audio-Reactive Visualizer Projects',
    year: '2022',
    side: 'den',
    denOrder: 14,
    image: '/assets/art/pic.webp',
    description:
      'Early live-coded audio-reactive visual sets performed for independent New York bands.',
    links: [
      {
        label: 'tina.zone/visuals',
        url: 'https://tina.zone/visuals',
      },
    ],
    exhibition: null,
  },
  {
    id: 'stop-buying-things',
    title: 'Chrome Extension: Stop Buying Things!',
    year: '2022',
    side: 'den',
    denOrder: 15,
    isWide: true,
    image: '/assets/art/SBTex.webp',
    description:
      'An anti-consumerist Chrome extension that detects online checkout and shopping cart pages, floods the browser window red, and yells STOP BUYING THINGS!',
    links: [],
    exhibition: null,
  },
  {
    id: 'mathy',
    title: 'Mathy, the Math Cat!',
    year: '2022',
    side: 'den',
    denOrder: 16,
    image: '/assets/art/mathy.webp',
    description:
      'An arithmetic practice game built for 2nd graders where streak answers unlock expressive cat emotions and new worlds.',
    links: [],
    exhibition: null,
  },
  {
    id: 'interactive-fish-tank',
    title: 'Interactive Fish Tank',
    year: '2021',
    side: 'den',
    denOrder: 17,
    image: '/assets/art/fish.webp',
    description:
      'A Three.js and WebGL interactive 3D aquarium built for Introduction to Computer Graphics at Wellesley College.',
    links: [
      {
        label: 'Play Aquarium',
        url: 'https://ttarigh.github.io/interactiveaquarium/',
      },
    ],
    exhibition: null,
  },
];

const FACE_EMOJIS = ['😂', '🩷', '😘', '😢', '🙈', '😈', '😺', '🐰', '🌈', '🫪'];

const ARTNEWS_HEADER_HTML = `
  <div class="artnews-bar" aria-hidden="true">
    <svg class="artnews-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
    <span class="artnews-wordmark">ARTnews</span>
    <svg class="artnews-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="7"></circle>
      <line x1="16.5" y1="16.5" x2="21" y2="21"></line>
    </svg>
  </div>
`;

let currentMode = 'main';

const mosaicView = document.getElementById('mosaicView');
const mosaicRow1 = document.getElementById('mosaicRow1');
const mosaicRow2 = document.getElementById('mosaicRow2');
const listView = document.getElementById('listView');
const denBanner = document.getElementById('denBanner');
const denBtn = document.getElementById('denBtn');
const workBtn = document.getElementById('workBtn');
const artBtn = document.getElementById('artBtn');
const resetHomeBtn = document.getElementById('resetHomeBtn');
const emailBtn = document.getElementById('emailBtn');
const statementModal = document.getElementById('statementModal');
const openStatementBtn = document.getElementById('openStatementBtn');
const headshotFrame = document.getElementById('headshotFrame');
const headshotEmoji = document.getElementById('headshotEmoji');

const MOBILE_MQ = window.matchMedia ? window.matchMedia('(max-width: 760px)') : { matches: false };
const MOBILE_AGREEMENT_KEY = 'mobileAgreementAccepted';
const mobileAgreement = document.getElementById('mobileAgreement');
const agreementCheckbox = document.getElementById('agreementCheckbox');
const enterSiteLink = document.getElementById('enterSiteLink');
const agreementZoneLink = document.getElementById('agreementZoneLink');
const warningMessage = document.getElementById('warningMessage');
const mobileSplash = document.getElementById('mobileSplash');
const mobileSubbar = document.getElementById('mobileSubbar');
const mobileBackBtn = document.getElementById('mobileBackBtn');
const mobilePageTitle = document.getElementById('mobilePageTitle');
const mobileAbt = document.getElementById('mobileAbt');
const mobileAbtCopy = document.getElementById('mobileAbtCopy');
const mobileHeadshotFrame = document.getElementById('mobileHeadshotFrame');
const mobileHeadshotEmoji = document.getElementById('mobileHeadshotEmoji');
const mobileEmailBtn = document.getElementById('mobileEmailBtn');

const ABOUT_LOVE_CHUNK =
  'i ❤️ my job, i ❤️ the computer, i ❤️ my friends, i ❤️ internet art, i ❤️ my website, i ❤️ #FFFF00, i ❤️ emojis, i ❤️ u, ';

function resetAboutLove() {
  if (!mobileAbtCopy) return;
  mobileAbtCopy.textContent = ABOUT_LOVE_CHUNK.repeat(5);
}

function appendAboutLoveIfNeeded() {
  if (!mobileAbtCopy || currentMode !== 'about' || !isMobileViewport()) return;
  while (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 700) {
    mobileAbtCopy.appendChild(document.createTextNode(ABOUT_LOVE_CHUNK.repeat(3)));
  }
}

const isMobileViewport = () => Boolean(MOBILE_MQ.matches);

function renderMediaEl(src, alt, forList, extraClass = '') {
  const cls = extraClass ? ` class="${extraClass}"` : '';
  if (/\.mp4(\?|$)/i.test(src)) {
    const posterSrc = /us1\.mp4/i.test(src) ? '/assets/work/us1-poster.webp' : '';
    const posterAttr = posterSrc ? ` poster="${posterSrc}"` : '';
    return `<video${cls} src="${src}"${posterAttr} autoplay loop muted playsinline preload="metadata" aria-label="${alt}"></video>`;
  }
  const dec = forList ? 'sync' : 'async';
  const prio = forList ? '' : ' fetchpriority="high"';
  return `<img${cls} src="${src}" alt="${alt}" decoding="${dec}"${prio} />`;
}

function renderTileMedia(p, forList = false) {
  if (forList && p.listPair && p.listPair.length === 2) {
    return `${renderMediaEl(p.listPair[0], p.title, true)}${renderMediaEl(p.listPair[1], `${p.title} detail`, true)}`;
  }
  if (forList && p.listGallery && p.listGallery.length) {
    return p.listGallery
      .map((src, i) => renderMediaEl(src, `${p.title} ${i + 1}`, true))
      .join('');
  }
  if (forList && p.heroVideo) {
    const posterAttr = p.image ? ` poster="${p.image}"` : '';
    return `<video src="${p.heroVideo}"${posterAttr} autoplay loop muted playsinline preload="metadata" aria-label="${p.title}"></video>`;
  }
  const imgSrc = forList && p.heroImage ? p.heroImage : p.image;
  if (p.artnewsHeader) {
    return `${ARTNEWS_HEADER_HTML}<div class="photo-wrap">${renderMediaEl(imgSrc, p.title, forList)}</div>`;
  }
  if (p.isReelPair) {
    return `${renderMediaEl(p.image, `${p.title} composite grid`, forList)}${renderMediaEl(p.imageSecondary, `${p.title} study`, forList, 'reel-right')}`;
  }
  return renderMediaEl(imgSrc, p.title, forList);
}

const MOSAIC_EXT_ROWS = [
  [
    { id: 'whats-your-vibe-mainstage-io-talk', media: ['/assets/work/whatsyourvibe-anim.webp'], ars: [1.582] },
    { id: 'rithm', media: ['/assets/art/rithm.webp'], ars: [1.493] },
    { id: 'scan-artist', media: ['/assets/art/scanartist-models-opt.webp'], ars: [1.508] },
    { id: 'love-meter', media: ['/assets/art/lovemeter.webp'], ars: [0.9], cutout: '/assets/art/lovemeter.webp', padding: 0 },
    { id: 'fcukers-festivals', media: ['/assets/work/fcukers.webp'], ars: [1.018] },
  ],
  [
    { id: 'everyday', media: ['/assets/art/everyday-clean.webp', '/assets/art/everyday-poster.webp', '/assets/art/everyday-scroll-anim.webp'], ars: [0.747, 0.665, 0.574] },
    { id: 'supervitamin', media: ['/assets/cutouts/supervitamin.webp'], ars: [1.7], cutout: '/assets/cutouts/supervitamin.webp', padding: 2.1 },
    { id: 'webzempic', media: ['/assets/art/webzempic-editorial.webp'], ars: [0.747] },
  ],
  [
    { id: 'starquest-shotlist-manager-for-maya-man', media: ['/assets/work/starquest-hero.webp'], ars: [1.226] },
    { id: 'worship-me-a-shareable-digital-shrine', media: ['/assets/art/worship.webp'], ars: [0.9], cutout: '/assets/art/worship.webp', padding: 1.8 },
    { id: 'whatdoesmyhusbandlooklike', media: ['/assets/art/whatdoesmyhusbandlooklike.webp', '/assets/art/husband-2.webp', '/assets/art/husband-3.webp'], ars: [0.628, 0.63, 0.629] },
    { id: 'fumble-dating', media: ['/assets/art/fumble.webp'], ars: [3.385] },
  ],
  [
    { id: 'veovj', media: ['/assets/work/veovj-anim.webp'], ars: [1.778] },
    { id: 'pianos-residency', media: ['/assets/work/fliers-2x6.webp'], ars: [2.605] },
    { id: 'chlomosexual-presents-parties', media: ['/assets/work/chlomosexual.webp', '/assets/work/nyt-chlomosexual.webp'], ars: [0.998, 1.232] },
  ],
  [
    { id: 'happy-test', media: ['/assets/cutouts/happy-test.webp'], ars: [3], cutout: '/assets/cutouts/happy-test.webp', padding: 2.1 },
    { id: 'facebook-marketplace-mirrors', media: ['/assets/art/fbmirrors-anim.webp'], ars: [0.599] },
    { id: 'enter-here', media: ['/assets/art/enter.webp'], ars: [1.177] },
  ],
  [
    { id: 'say-one-more-thing', media: ['/assets/art/sayonemore-site.webp', '/assets/art/say-one-more-thing.jpg'], ars: [1.347, 0.75] },
    { id: 'gemini-2-0-experiments', media: ['/assets/work/wordtocode-black.webp?v=6'], ars: [1] },
    { id: 'cyber-matuta', media: ['/assets/work/cybermatuta.mp4'], ars: [1.132] },
  ],
  [
    { id: 'doomers', media: ['/assets/work/doomers2.webp'], ars: [1.513] },
    { id: '100-deep-breaths', media: ['/assets/art/100-deep-breaths-anim.webp'], ars: [1.25] },
    { id: 'countdowns-powered-by-veo2', media: ['/assets/work/countdownclock.webp'], ars: [1.499] },
    { id: 'ready-companion', media: ['/assets/work/ready1-cutout.webp'], ars: [1.85], cutout: '/assets/work/ready1-cutout.webp', padding: 2.1 },
    { id: 'mesa', media: ['/assets/work/mesa.webp'], ars: [1.498] },
  ],
  [
    { id: 'engage-with-me', media: ['/assets/cutouts/engage-with-me.webp'], ars: [3], cutout: '/assets/cutouts/engage-with-me.webp', padding: 2.1 },
    { id: 'artechouse', media: ['/assets/work/artechouse.webp'], ars: [1.682] },
    { id: 'nanobanana-chrome-extension', media: ['/assets/work/nanobanana-katseye.webp'], ars: [0.671] },
    { id: 'aesthetic-computer', media: ['/assets/work/aesthetic-computer.webp'], ars: [1.303] },
  ],
  [
    { id: 'distance-from-source', media: ['/assets/art/distance-source-anim.webp'], ars: [1.143] },
    { id: 'iamb-magazine', media: ['/assets/work/iamb.mp4'], ars: [1.862] },
    { id: 'visiting-professor-parsons', media: ['/assets/work/parsons.gif?v=7'], ars: [1.212] },
    { id: 'ru-and-ashe-an-html-play-about-love', media: ['/assets/art/couch.webp'], ars: [3], cutout: '/assets/art/couch.webp', padding: 1.1 },
  ],
];

function renderExtTileMedia(p, item) {
  if (item.cutout) {
    return `<img src="${item.cutout}" alt="${p.title}" loading="lazy" decoding="async" />`;
  }
  const ars = item.ars;
  const sumAr = ars.reduce((a, b) => a + b, 0);
  const sources = item.media && item.media.length
    ? item.media
    : p.listPair && p.listPair.length === 2
      ? p.listPair
      : p.listGallery && p.listGallery.length
        ? p.listGallery
        : null;

  if (sources && sources.length > 1) {
    return sources
      .map((src, i) => {
        const wPct = ((ars[i] / sumAr) * 100).toFixed(4);
        return /\.mp4(\?|$)/i.test(src)
          ? `<video src="${src}" autoplay loop muted playsinline preload="metadata" style="width:${wPct}%" aria-label="${p.title} ${i + 1}"></video>`
          : `<img src="${src}" alt="${p.title} ${i + 1}" style="width:${wPct}%" loading="lazy" decoding="async" />`;
      })
      .join('');
  }
  const single = (sources && sources[0]) || (p.heroVideo ? p.heroVideo : p.heroImage || p.image);
  if (/\.mp4(\?|$)/i.test(single)) {
    const posterAttr = p.image ? ` poster="${p.image}"` : '';
    return `<video src="${single}"${posterAttr} autoplay loop muted playsinline preload="metadata" aria-label="${p.title}"></video>`;
  }
  return `<img src="${single}" alt="${p.title}" loading="lazy" decoding="async" />`;
}

const desktopAbout = document.getElementById('desktopAbout');
const aboutBtn = document.getElementById('aboutBtn');

function renderMosaic() {
  const mosaicItems = PROJECTS.filter((p) => typeof p.mosaicOrder === 'number').sort(
    (a, b) => a.mosaicOrder - b.mosaicOrder
  );
  const row1Projects = mosaicItems.slice(0, 4);
  const row2Projects = mosaicItems.slice(4, 8);

  mosaicRow1.innerHTML = '';
  mosaicRow2.innerHTML = '';
  mosaicView.querySelectorAll('.mosaic-row-ext').forEach((el) => el.remove());

  const buildTile = (p) => {
    const tile = document.createElement('div');
    tile.className = `tile ${p.tileClass}`;
    tile.dataset.side = p.side;
    tile.dataset.id = p.id;
    tile.dataset.title = p.title;
    tile.dataset.year = p.year;
    tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', `View ${p.title} (${p.year}) in ${p.side}`);
    tile.innerHTML = renderTileMedia(p, false);
    return tile;
  };

  row1Projects.forEach((p) => mosaicRow1.appendChild(buildTile(p)));
  row2Projects.forEach((p) => mosaicRow2.appendChild(buildTile(p)));

  const byId = new Map(PROJECTS.map((p) => [p.id, p]));
  MOSAIC_EXT_ROWS.forEach((rowSpec, idx) => {
    const rowSumAr = rowSpec.reduce(
      (sum, item) => sum + item.ars.reduce((a, b) => a + b, 0),
      0
    );
    const rowEl = document.createElement('div');
    rowEl.className = `mosaic-row mosaic-row-ext mosaic-row-${idx + 3}`;
    rowEl.style.aspectRatio = rowSumAr.toFixed(4);

    rowSpec.forEach((item) => {
      const p = byId.get(item.id);
      if (!p) return;
      const tileAr = item.ars.reduce((a, b) => a + b, 0);
      const tile = document.createElement('div');
      const isCutout = Boolean(item.cutout);
      const mediaCount = item.media ? item.media.length : ((p.listPair && p.listPair.length) || (p.listGallery && p.listGallery.length) || 1);
      const isMulti = !isCutout && mediaCount > 1;
      tile.className = `tile tile-ext${isCutout ? ' tile-cutout' : ''}${isMulti ? ' tile-ext-multi' : ''}`;
      tile.dataset.side = p.side;
      tile.dataset.id = p.id;
      tile.dataset.title = p.title;
      tile.dataset.year = p.year;
      tile.tabIndex = 0;
      tile.setAttribute('role', 'button');
      tile.setAttribute('aria-label', `View ${p.title} (${p.year}) in ${p.side}`);
      tile.style.width = `${((tileAr / rowSumAr) * 100).toFixed(4)}%`;
      tile.style.setProperty('--tile-ar', tileAr.toFixed(4));
      if (isCutout && typeof item.padding === 'number') {
        tile.style.setProperty('--cut-pad', String(item.padding));
      }
      tile.innerHTML = renderExtTileMedia(p, item);
      rowEl.appendChild(tile);
    });

    mosaicView.appendChild(rowEl);
  });
}

const CV_URL =
  'https://docs.google.com/document/d/e/2PACX-1vTROXtut07j8Su4ytr73K4_LrTfEW3gzSferyMS-4k90jvvusLA8QvTc614J2FW_N-SH2M9HgH_C63k/pub';
const IG_URL = 'https://www.instagram.com/wwwtinazone/';
const X_URL = 'https://x.com/wwwtinazone';
const ARENA_URL = 'https://www.are.na/tina-tarighian/daily-read-b5xa7nbkgyg';

const ABOUT_LIVE_URLS = [
  ['aipuritytest.org', 'https://aipuritytest.org'],
  ['webzempic.com', 'https://webzempic.com'],
  ['everyday.tina.zone', 'https://everyday.tina.zone/'],
  ['rithm.love', 'https://www.rithm.love/'],
  ['say-one-more-thing.com', 'https://www.say-one-more-thing.com/'],
  ['worshipme.tina.zone', 'https://worshipme.tina.zone'],
  ['tina.zone/happytest', 'https://tina.zone/happytest'],
  ['tina.zone/distancefromsource', 'https://tina.zone/distancefromsource/'],
  ['tina.zone/asheandru', 'https://tina.zone/asheandru'],
];

function renderDesktopAbout() {
  if (!desktopAbout) return;
  const linksHtml = `
    <a href="${CV_URL}" target="_blank" rel="noopener noreferrer">full cv ↗</a>
    <a href="${IG_URL}" target="_blank" rel="noopener noreferrer">instagram (@wwwtinazone) ↗</a>
    <a href="${X_URL}" target="_blank" rel="noopener noreferrer">twitter / x ↗</a>
    <a href="${ARENA_URL}" target="_blank" rel="noopener noreferrer">are.na daily readings ↗</a>
    <button type="button" class="about-copy-email">copy email (tinatarighianwork@gmail.com)</button>
  `;

  desktopAbout.innerHTML = `
    <div class="about-spec-wrap">
      <div class="about-spec-table">
        <div class="about-spec-row">
          <div class="about-spec-key">CURRENT_ROLE</div>
          <div class="about-spec-val">
            <strong>Senior Creative Technologist, Google Creative Lab (NYC)</strong>
            <span>Building experiments at the intersection of emerging technology and culture.</span>
          </div>
        </div>
        <div class="about-spec-row" data-spec="bio">
          <div class="about-spec-key">ARTIST_BIO</div>
          <div class="about-spec-val">
            <span>Tina Tarighian is an artist whose practice moves between demo and spectacle, repurposing the formats of contemporary technology to examine what they do and what they reveal. Working in software, installation, and internet infrastructure, she builds inside the systems she examines, producing work that functions at scale and has reached millions.</span>
            <button type="button" class="about-bio-more-btn" id="bioLongerBtn">longer?</button>
            <span class="about-bio-more" id="bioExtendedText" hidden>Her work has been exhibited at TIAT Place, San Francisco; Grace Exhibition Space, New York; Onassis ONX, New York; Peckham Digital, London; and in <em>Scan Artist</em> (2024), a solo performance in New York. She developed custom video collage software that debuted at Coachella, Governors Ball, Portola Festival, and SXSW, held a performance residency at Pianos NY, and has spoken at the New Museum’s DEMO, The Do Lectures Wales, and ARTECHOUSE.</span>
          </div>
        </div>
        <div class="about-spec-row" data-spec="statement">
          <div class="about-spec-key"><span class="statement-mark">ARTIST_STATEMENT</span></div>
          <div class="about-spec-val">
            <p><span class="statement-mark">My day job is making <em>demos</em>: what can this technology do? My art practice is making <em>spectacles</em>: what can this technology say? Like a hand and a shadow puppet, they inform and motivate each other.</span></p>
            <p><span class="statement-mark">My medium for critique is system mimicry: a purity test that measures AI-promiscuity, an email to your ex with a 0.0001% chance of sending, a dating app that only lets you match via Instagram algorithms. With each work inheriting the trust of a well-acquainted format, I onboard an unsuspicious audience to my position—offering critique not at a distance, but through participation.</span></p>
          </div>
        </div>
      </div>
      <aside class="about-spec-side">
        <div class="about-contact-box">
          <div class="about-contact-head">CONTACT_LINKS</div>
          <div class="about-contact-links">${linksHtml}</div>
        </div>
        <div class="about-url-index">
          <strong>// live_urls.txt (selected net works)</strong>
          ${ABOUT_LIVE_URLS.map(([lbl, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${lbl} ↗</a>`).join('')}
        </div>
      </aside>
    </div>
  `;

  const bioLongerBtn = document.getElementById('bioLongerBtn');
  const bioExtendedText = document.getElementById('bioExtendedText');
  if (bioLongerBtn && bioExtendedText) {
    bioLongerBtn.addEventListener('click', () => {
      bioExtendedText.hidden = false;
      bioLongerBtn.remove();
    });
  }

  desktopAbout.querySelectorAll('.about-copy-email').forEach((b) => bindEmailCopy(b, 'copy email (tinatarighianwork@gmail.com)'));
}

function renderList(side) {
  const orderKey = side === 'work' ? 'workOrder' : side === 'den' ? 'denOrder' : 'artOrder';
  const filtered = PROJECTS.filter((p) => p.side === side).sort(
    (a, b) => (a[orderKey] || 999) - (b[orderKey] || 999)
  );

  listView.innerHTML = '';

  filtered.forEach((p) => {
    const row = document.createElement('article');
    row.className = 'list-row';
    row.id = `row-${p.id}`;

    let mediaClass = 'list-media';
    if (p.artnewsHeader) mediaClass += ' media-has-bar';
    else if (p.isReelPair) mediaClass += ' media-reel';
    else if (p.listPair) mediaClass += ' media-pair';
    else if (p.listGallery) mediaClass += ' media-gallery';
    else if (p.isFliers) mediaClass += ' media-fliers';
    else if (p.isLarge) mediaClass += ' media-large';
    else if (p.isTalentPool) mediaClass += ' media-talent';
    else if (p.isCutout) mediaClass += ' media-cutout';
    else if (p.isWide) mediaClass += ' media-wide';
    else if (p.isPortrait) mediaClass += ' media-portrait';
    if (p.isNails) mediaClass += ' media-nails';

    const linkItems = Array.isArray(p.links) ? p.links : p.link ? [p.link] : [];
    const linkHtml = linkItems.length
      ? `<div class="list-links">${linkItems
          .map(
            (l) =>
              `<a class="list-link" href="${l.url}" target="_blank" rel="noopener noreferrer"><span class="snap-mark">${l.label} ↗</span></a>`
          )
          .join('')}</div>`
      : '';

    const exhibitHtml = p.exhibition
      ? `<div class="exhibition-note"><span class="red-dot" aria-hidden="true"></span><span class="snap-mark">${p.exhibition}</span></div>`
      : '';

    row.innerHTML = `
      <div class="${mediaClass}">
        ${renderTileMedia(p, true)}
      </div>
      <div class="list-info">
        <div>
          <h2 class="list-title"><span class="snap-mark">${p.title}, ${p.year}</span></h2>
          <p class="list-desc"><span class="snap-mark">${p.description}</span></p>
        </div>
        <div class="list-bottom">
          ${linkHtml}
          ${exhibitHtml}
        </div>
      </div>
    `;

    listView.appendChild(row);
  });
}

function syncMobileState(nextMode) {
  const mobile = isMobileViewport();
  if (!mobile) {
    document.body.dataset.mobileGate = '';
    if (mobileAgreement) mobileAgreement.hidden = true;
    if (mobileSplash) mobileSplash.hidden = true;
    if (mobileSubbar) mobileSubbar.hidden = true;
    if (mobileAbt) mobileAbt.hidden = true;
    return false;
  }

  const accepted = sessionStorage.getItem(MOBILE_AGREEMENT_KEY) === 'true';
  if (nextMode === 'main' && !accepted) {
    document.body.dataset.mobileGate = 'agreement';
    if (mobileAgreement) mobileAgreement.hidden = false;
    if (mobileSplash) mobileSplash.hidden = true;
    if (mobileSubbar) mobileSubbar.hidden = true;
    if (mobileAbt) mobileAbt.hidden = true;
    mosaicView.hidden = true;
    listView.hidden = true;
    if (denBanner) denBanner.hidden = true;
    return true;
  }

  if (mobileAgreement) mobileAgreement.hidden = true;
  if (nextMode === 'main') {
    document.body.dataset.mobileGate = 'splash';
    if (mobileSplash) mobileSplash.hidden = false;
    if (mobileSubbar) mobileSubbar.hidden = true;
    if (mobileAbt) mobileAbt.hidden = true;
    mosaicView.hidden = true;
    listView.hidden = true;
    if (denBanner) denBanner.hidden = true;
    return true;
  }

  document.body.dataset.mobileGate = 'page';
  if (mobileSplash) mobileSplash.hidden = true;
  if (mobileSubbar) mobileSubbar.hidden = false;
  if (mobilePageTitle) mobilePageTitle.textContent = nextMode;
  if (nextMode === 'about') {
    resetAboutLove();
    if (mobileAbt) mobileAbt.hidden = false;
    mosaicView.hidden = true;
    listView.hidden = true;
    if (denBanner) denBanner.hidden = true;
    requestAnimationFrame(appendAboutLoveIfNeeded);
    return true;
  }

  if (mobileAbt) mobileAbt.hidden = true;
  return false;
}

let statementHighlightTimer = null;
let snapHighlightTimer = null;

function setMode(nextMode, options = {}) {
  const { anchorTile = null, updateHistory = true, highlightStatement = false } = options;
  if (nextMode === 'abt') nextMode = 'about';
  const mobile = isMobileViewport();

  clearTimeout(statementHighlightTimer);
  statementHighlightTimer = null;
  clearTimeout(snapHighlightTimer);
  snapHighlightTimer = null;

  const anchorRect = anchorTile ? anchorTile.getBoundingClientRect() : null;
  const anchorId = anchorTile ? anchorTile.dataset.id : null;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  currentMode = nextMode;
  document.body.dataset.mode = nextMode;
  document.body.dataset.hover = '';

  workBtn.setAttribute('aria-pressed', String(nextMode === 'work'));
  artBtn.setAttribute('aria-pressed', String(nextMode === 'art'));
  if (aboutBtn) aboutBtn.setAttribute('aria-pressed', String(nextMode === 'about'));
  if (denBtn) denBtn.setAttribute('aria-pressed', String(nextMode === 'den'));

  if (updateHistory) {
    const nextUrl = nextMode === 'main' ? window.location.pathname + window.location.search : `#${nextMode}`;
    try {
      history.replaceState(null, '', nextUrl);
    } catch {}
  }

  listView.classList.remove('is-snap-enter');

  if (syncMobileState(nextMode)) {
    if (desktopAbout) desktopAbout.hidden = true;
    window.scrollTo(0, 0);
    return;
  }

  if (nextMode === 'about') {
    renderDesktopAbout();
    if (desktopAbout) desktopAbout.hidden = false;
    mosaicView.hidden = true;
    listView.hidden = true;
    if (denBanner) denBanner.hidden = true;
    window.scrollTo(0, 0);
    if (highlightStatement && desktopAbout) {
      const stmtRow = desktopAbout.querySelector('.about-spec-row[data-spec="statement"]');
      if (stmtRow) {
        stmtRow.classList.add('is-statement-highlighted');
        stmtRow.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        statementHighlightTimer = setTimeout(() => {
          stmtRow.classList.remove('is-statement-highlighted');
          statementHighlightTimer = null;
        }, 1500);
      }
    }
    return;
  }

  if (desktopAbout) desktopAbout.hidden = true;

  if (nextMode === 'main') {
    mosaicView.hidden = false;
    listView.hidden = true;
    if (denBanner) denBanner.hidden = true;
    return;
  }

  {
    renderList(nextMode);
    mosaicView.hidden = true;
    listView.hidden = false;
    if (denBanner) denBanner.hidden = nextMode !== 'den';

    if (!mobile && anchorRect && anchorId) {
      const targetRow = document.getElementById(`row-${anchorId}`);
      if (targetRow) {
        targetRow.classList.add('is-anchor-row');
        targetRow.classList.add('is-snap-highlighted');
        snapHighlightTimer = setTimeout(() => {
          targetRow.classList.remove('is-snap-highlighted');
          snapHighlightTimer = null;
        }, 1500);
        const anchorCenterY = anchorRect.top + anchorRect.height / 2;
        const pinToAnchor = () => {
          if (currentMode !== nextMode) return;
          const rowRect = targetRow.getBoundingClientRect();
          const rowCenterY = rowRect.top + rowRect.height / 2;
          const nextY = Math.max(0, window.scrollY + (rowCenterY - anchorCenterY));
          if (Math.abs(nextY - window.scrollY) > 0.5) {
            window.scrollTo({ top: nextY, behavior: 'instant' });
          }
        };
        pinToAnchor();
        void listView.offsetWidth;
        if (!reduceMotion) {
          listView.classList.add('is-snap-enter');
        }

        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(pinToAnchor);
          ro.observe(listView);
          const stopPin = () => {
            ro.disconnect();
            window.removeEventListener('wheel', stopPin);
            window.removeEventListener('touchstart', stopPin);
            window.removeEventListener('keydown', stopPin);
          };
          window.addEventListener('wheel', stopPin, { passive: true, once: true });
          window.addEventListener('touchstart', stopPin, { passive: true, once: true });
          window.addEventListener('keydown', stopPin, { once: true });
          setTimeout(stopPin, 380);
        }
        return;
      }
    }
    window.scrollTo(0, 0);
  }
}

// Gently warm list images in small idle batches so row switches paint synchronously without choking initial load
window.addEventListener('load', () => {
  const urls = new Set();
  PROJECTS.filter((p) => p.side === 'work' || p.side === 'art').forEach((p) => {
    [p.heroImage, ...(p.listPair || []), ...(p.listGallery || []), p.image].forEach((u) => {
      if (!u) return;
      if (/us1\.mp4/i.test(u)) urls.add('/assets/work/us1-poster.webp');
      else if (!/\.mp4(\?|$)/i.test(u)) urls.add(u);
    });
  });
  const queue = [...urls];
  const startWarm = () => {
    const worker = () => {
      const src = queue.shift();
      if (!src) return;
      const im = new Image();
      im.onload = worker;
      im.onerror = worker;
      im.src = src;
    };
    for (let i = 0; i < 4; i++) worker();
  };
  if ('requestIdleCallback' in window) {
    requestIdleCallback(startWarm, { timeout: 1500 });
  } else {
    setTimeout(startWarm, 400);
  }
});

mosaicView.addEventListener('click', (e) => {
  const tile = e.target.closest('.tile[data-id][data-side]');
  if (!tile || currentMode !== 'main') return;
  const side = tile.dataset.side;
  if (side !== 'work' && side !== 'art') return;
  setMode(side, { anchorTile: tile });
});

mosaicView.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const tile = e.target.closest('.tile[data-id][data-side]');
  if (!tile || currentMode !== 'main') return;
  e.preventDefault();
  const side = tile.dataset.side;
  if (side !== 'work' && side !== 'art') return;
  setMode(side, { anchorTile: tile });
});

mosaicView.addEventListener('mouseover', (e) => {
  if (isMobileViewport() || currentMode !== 'main') return;
  document.body.dataset.hover = '';
  const tile = e.target.closest('.tile[data-id]');
  if (!tile) return;
  mosaicView.querySelectorAll('.tile.is-hovered').forEach((el) => {
    if (el !== tile) el.classList.remove('is-hovered');
  });
  tile.classList.add('is-hovered');
});

mosaicView.addEventListener('mouseleave', () => {
  mosaicView.querySelectorAll('.tile.is-hovered').forEach((el) => el.classList.remove('is-hovered'));
});

function setHover(side) {
  if (currentMode !== 'main') return;
  document.body.dataset.hover = side || '';
}

// Headshot Hover Huge Rotating Face Emoji
function bindEmojiRotation(frameEl, emojiEl) {
  if (!frameEl || !emojiEl) return;
  let emojiIndex = 0;
  let emojiTimer = null;

  const showNextEmoji = () => {
    emojiEl.textContent = FACE_EMOJIS[emojiIndex];
    emojiIndex = (emojiIndex + 1) % FACE_EMOJIS.length;
  };

  const startEmojiRotation = () => {
    frameEl.classList.add('is-emoji-active');
    showNextEmoji();
    clearInterval(emojiTimer);
    emojiTimer = setInterval(showNextEmoji, 380);
  };

  const stopEmojiRotation = () => {
    frameEl.classList.remove('is-emoji-active');
    clearInterval(emojiTimer);
    emojiTimer = null;
  };

  frameEl.addEventListener('mouseenter', startEmojiRotation);
  frameEl.addEventListener('mouseleave', stopEmojiRotation);
  frameEl.addEventListener('focus', startEmojiRotation);
  frameEl.addEventListener('blur', stopEmojiRotation);
}

bindEmojiRotation(headshotFrame, headshotEmoji);
bindEmojiRotation(mobileHeadshotFrame, mobileHeadshotEmoji);

// Hand/Shadow Hover + Click Events
workBtn.addEventListener('mouseenter', () => setHover('work'));
workBtn.addEventListener('mouseleave', () => setHover(''));
artBtn.addEventListener('mouseenter', () => setHover('art'));
artBtn.addEventListener('mouseleave', () => setHover(''));

workBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setMode(currentMode === 'work' ? 'main' : 'work');
});

artBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  setMode(currentMode === 'art' ? 'main' : 'art');
});

resetHomeBtn.addEventListener('click', () => setMode('main'));

if (denBtn) {
  denBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMode(currentMode === 'den' ? 'main' : 'den');
  });
}

document.querySelectorAll('[data-switch-mode]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMode(btn.dataset.switchMode);
  });
});

if (openStatementBtn) {
  openStatementBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMode('about', { highlightStatement: true });
  });
}

if (aboutBtn) {
  aboutBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMode(currentMode === 'about' ? 'main' : 'about');
  });
}

function bindEmailCopy(btn, defaultLabel = 'email') {
  if (!btn || btn.dataset.emailBound) return;
  btn.dataset.emailBound = '1';
  btn.addEventListener('click', () => {
    const addr = 'tinatarighianwork@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(addr)
        .then(() => {
          btn.textContent = 'copied!';
          setTimeout(() => {
            btn.textContent = defaultLabel;
          }, 1800);
        })
        .catch(() => {
          window.location.href = `mailto:${addr}`;
        });
    } else {
      window.location.href = `mailto:${addr}`;
    }
  });
}

bindEmailCopy(emailBtn);
bindEmailCopy(mobileEmailBtn);

// Mobile agreement gate, splash navigation & back button
if (enterSiteLink && agreementCheckbox && warningMessage) {
  const warnings = [
    'click the checkbox. or else',
    'CLICK IT.',
    'ur not getting away!',
    'not so fast buster',
    'hey!!',
    'click. the box.',
    "you're not escaping!",
    'hold on there, buddy-o',
  ];
  let warningIdx = 0;
  const enterMobile = (e) => {
    e.preventDefault();
    if (agreementCheckbox.checked) {
      sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
      warningMessage.style.display = 'none';
      setMode('main');
    } else {
      warningMessage.textContent = warnings[warningIdx];
      warningMessage.style.display = 'block';
      warningIdx = (warningIdx + 1) % warnings.length;
    }
  };
  enterSiteLink.addEventListener('click', enterMobile);
  if (agreementZoneLink) agreementZoneLink.addEventListener('click', enterMobile);
}

document.querySelectorAll('[data-mobile-nav]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
    setMode(el.getAttribute('data-mobile-nav'));
  });
});

if (mobileBackBtn) {
  mobileBackBtn.addEventListener('click', () => setMode('main'));
}

if (MOBILE_MQ.addEventListener) {
  MOBILE_MQ.addEventListener('change', () => {
    if (currentMode !== 'main' && isMobileViewport()) {
      sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
    }
    setMode(currentMode, { updateHistory: false });
  });
}

window.addEventListener('scroll', appendAboutLoveIfNeeded, { passive: true });

window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  const target = h === 'abt' ? 'about' : h;
  if (target === 'work' || target === 'art' || target === 'den' || target === 'about') {
    if (isMobileViewport()) sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
    setMode(target, { updateHistory: false });
  } else if (!target) {
    setMode('main', { updateHistory: false });
  }
});

renderMosaic();

const initParams = new URLSearchParams(window.location.search);
const rawHash = window.location.hash.replace('#', '');
const initHash = rawHash === 'abt' ? 'about' : rawHash;
const queryMode = initParams.get('mode') === 'abt' ? 'about' : initParams.get('mode');
const initialMode =
  initHash === 'work' || initHash === 'art' || initHash === 'den' || initHash === 'about'
    ? initHash
    : queryMode === 'work' || queryMode === 'art' || queryMode === 'den' || queryMode === 'about'
      ? queryMode
      : 'main';

if (initialMode !== 'main' && isMobileViewport()) {
  sessionStorage.setItem(MOBILE_AGREEMENT_KEY, 'true');
}
setMode(initialMode, { updateHistory: false });
if (initParams.get('hover') === 'work' || initParams.get('hover') === 'art') {
  setHover(initParams.get('hover'));
}
