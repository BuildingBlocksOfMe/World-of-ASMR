export type Category =
  | "Food & Mukbang"
  | "Roleplay & Whisper"
  | "Satisfying & Triggers"
  | "Cinematic & Ambient";

export interface Artist {
  id: string;
  name: string;
  country: string;
  subscribers: string;
  category: Category;
  niche: string;
  description: string;
  youtubeUrl: string;
  youtubeHandle: string;
  featuredVideo: string;
  videoId: string;
  imageColor: string;
}

export const categories: Category[] = [
  "Food & Mukbang",
  "Roleplay & Whisper",
  "Satisfying & Triggers",
  "Cinematic & Ambient",
];

export const artists: Artist[] = [
  // ===== FOOD & MUKBANG (9) =====
  {
    id: "bayashi-tv",
    name: "Bayashi TV",
    country: "Japan",
    subscribers: "33M",
    category: "Food & Mukbang",
    niche: "Cooking, Food, Mukbang",
    description:
      "Japanese ASMR sensation known for mixing cooking, eating, and satisfying sounds. Bayashi's quick-cut cooking style with crisp audio has captivated millions worldwide, making him one of the most subscribed ASMR creators on YouTube.",
    youtubeUrl: "https://www.youtube.com/@BayashiTV",
    youtubeHandle: "@BayashiTV",
    featuredVideo: "All Bayashi's videos in 2023 | MUKBANG | COOKING | ASMR",
    videoId: "PTUilb4nITk",
    imageColor: "#e74c3c",
  },
  {
    id: "zach-choi-asmr",
    name: "Zach Choi ASMR",
    country: "USA",
    subscribers: "33M",
    category: "Food & Mukbang",
    niche: "Mukbang, Eating Sounds",
    description:
      "One of YouTube's biggest ASMR creators, Zach Choi is famous for his silent mukbangs featuring large food spreads. His bold eating style highlights satisfying chewing, crunching, and slurping sounds that have earned him over 33 million subscribers.",
    youtubeUrl: "https://www.youtube.com/@ZachChoi",
    youtubeHandle: "@ZachChoi",
    featuredVideo: "MOST POPULAR FOOD FOR ASMR with STEPHANIE SOO",
    videoId: "fQjBZ46b_j0",
    imageColor: "#e67e22",
  },
  {
    id: "dona",
    name: "DONA",
    country: "South Korea",
    subscribers: "33M",
    category: "Food & Mukbang",
    niche: "Food, Dessert, Mukbang",
    description:
      "South Korean ASMR powerhouse DONA creates mesmerizing food content featuring colorful desserts and creative culinary creations. Her visually stunning videos paired with crystal-clear audio have amassed a massive global following.",
    youtubeUrl: "https://www.youtube.com/@DONA_dona",
    youtubeHandle: "@DONA_dona",
    featuredVideo: "ASMR RAINBOW FOOD PARTY",
    videoId: "sdQGq0iMYwY",
    imageColor: "#ff6b9d",
  },
  {
    id: "jane-asmr",
    name: "Jane ASMR",
    country: "South Korea",
    subscribers: "18.4M",
    category: "Food & Mukbang",
    niche: "Mukbang, Candy, Desserts",
    description:
      "Jane ASMR stands out with her attention to visual triggers, featuring vibrant treats like desserts, candies, and cakes. Her high-quality audio captures every crunch, bite, and slurp for maximum relaxation.",
    youtubeUrl: "https://www.youtube.com/@JaneASMR",
    youtubeHandle: "@JaneASMR",
    featuredVideo:
      "ASMR RAINBOW CREPE CAKE, EDIBLE SPOON, MACARON, NERDS ROPE JELLY",
    videoId: "FAJfzwpRthk",
    imageColor: "#ff85a2",
  },
  {
    id: "hongyu-asmr",
    name: "Hongyu ASMR",
    country: "South Korea",
    subscribers: "16.6M",
    category: "Food & Mukbang",
    niche: "Mukbang, Colorful Food, Spicy",
    description:
      "Hongyu ASMR has achieved staggering view counts with her faceless mukbang style featuring bright candies and spicy dishes. One of her videos alone has surpassed 507 million views, making her one of the most-watched ASMR creators.",
    youtubeUrl: "https://www.youtube.com/@HongyuASMR",
    youtubeHandle: "@HongyuASMR",
    featuredVideo: "MOST POPULAR FOOD FOR ASMR RAINBOW PARTY POPPING BOBA",
    videoId: "Pkq-cUcbvU0",
    imageColor: "#f39c12",
  },
  {
    id: "sio-asmr",
    name: "SIO ASMR",
    country: "South Korea",
    subscribers: "10M",
    category: "Food & Mukbang",
    niche: "Mukbang, Color-Themed Food",
    description:
      "SIO ASMR creates visually striking color-themed mukbang content, matching food and set design by a single color palette. His creative approach to eating sounds features unique items like Galaxy Honey Jelly Candy and fire noodles.",
    youtubeUrl: "https://www.youtube.com/@SIOASMR",
    youtubeHandle: "@SIOASMR",
    featuredVideo:
      "ASMR MUKBANG | GALAXY HONEY JELLY CANDY RECIPE Desserts",
    videoId: "RG5kCFIRoCs",
    imageColor: "#9b59b6",
  },
  {
    id: "hunnibee-asmr",
    name: "HunniBee ASMR",
    country: "Canada",
    subscribers: "9.4M",
    category: "Food & Mukbang",
    niche: "Candy, Edible Objects, Food",
    description:
      "HunniBee ASMR pushes creative boundaries by eating unconventional edible objects like champagne bottles, spoons, and hairbrushes. She is one of the few female mukbang creators who shows her face, and her unique approach has earned over 100 million views on a single video.",
    youtubeUrl: "https://www.youtube.com/@HunniBeeASMR",
    youtubeHandle: "@HunniBeeASMR",
    featuredVideo:
      "ASMR EDIBLE CHAMPAGNE BOTTLE, SPOONS, HAIR BRUSH, POPPING BOBA",
    videoId: "iclVFYvZiEY",
    imageColor: "#f1c40f",
  },
  {
    id: "sas-asmr",
    name: "SAS-ASMR",
    country: "Canada",
    subscribers: "9.4M",
    category: "Food & Mukbang",
    niche: "Mukbang, Seafood, Eating",
    description:
      "SAS-ASMR is a standout creator in the ASMR community, known for her wide variety of food content ranging from fresh seafood to exotic dishes. Her videos offer a rich tapestry of aural triggers that keep viewers coming back.",
    youtubeUrl: "https://www.youtube.com/@SASASMR",
    youtubeHandle: "@SASASMR",
    featuredVideo:
      "ASMR HONEYCOMB (Extremely STICKY Satisfying EATING SOUNDS)",
    videoId: "6mfOHbXbhTY",
    imageColor: "#e74c3c",
  },
  {
    id: "kim-and-liz-asmr",
    name: "Kim&Liz ASMR",
    country: "USA",
    subscribers: "7.8M",
    category: "Food & Mukbang",
    niche: "Chocolate, Candy, Duo Mukbang",
    description:
      "This dynamic duo blends visually appealing chocolate treats with satisfying eating sounds. Kim and Liz prove that ASMR can be a shared experience, with their dessert race videos attracting tens of millions of views.",
    youtubeUrl: "https://www.youtube.com/@KimAndLizASMR",
    youtubeHandle: "@KimAndLizASMR",
    featuredVideo:
      "ASMR FAVORITE CHOCOLATE DESSERT RACE! GIANT CHOCOLATE MARSHMALLOWS",
    videoId: "uLH4A0aUbEE",
    imageColor: "#8b4513",
  },

  // ===== SATISFYING & TRIGGERS (6) =====
  {
    id: "rhia-official",
    name: "Rhia Official",
    country: "India",
    subscribers: "14M",
    category: "Satisfying & Triggers",
    niche: "Satisfying, Slime, Oddly Satisfying",
    description:
      "India's top ASMR creator, Rhia Official produces incredibly satisfying content that has captured audiences worldwide. Her oddly satisfying videos featuring slime, cutting, and sensory experiences have earned her 14 million subscribers.",
    youtubeUrl: "https://www.youtube.com/@RhiaOfficial",
    youtubeHandle: "@RhiaOfficial",
    featuredVideo: "Most Satisfying Video Ever",
    videoId: "",
    imageColor: "#1abc9c",
  },
  {
    id: "ice-cream-rolls",
    name: "Ice Cream Rolls",
    country: "Germany",
    subscribers: "12M",
    category: "Satisfying & Triggers",
    niche: "Ice Cream Making, Satisfying",
    description:
      "This German channel transforms ice cream making into an art form. Watch as colorful ingredients are chopped, mixed, and rolled into perfect ice cream rolls, with every scrape and chop captured in crisp ASMR audio.",
    youtubeUrl: "https://www.youtube.com/@IceCreamRolls",
    youtubeHandle: "@IceCreamRolls",
    featuredVideo: "Ice Cream Rolls Compilation",
    videoId: "MmSJpEF2PX4",
    imageColor: "#3498db",
  },
  {
    id: "sand-tagious",
    name: "Sand Tagious",
    country: "Unknown",
    subscribers: "7.5M",
    category: "Satisfying & Triggers",
    niche: "Kinetic Sand, Cutting, Scooping",
    description:
      "Sand Tagious proves that simplicity can be mesmerizing. Using colorful kinetic sand, this creator cuts, scoops, and shapes with no dialogue or props — just pure, satisfying sensory content that has attracted 7.5 million subscribers.",
    youtubeUrl: "https://www.youtube.com/@SandTagious",
    youtubeHandle: "@SandTagious",
    featuredVideo: "Very Satisfying Kinetic Sand Cutting and Scooping Video",
    videoId: "Zg6-K5bl50E",
    imageColor: "#2ecc71",
  },
  {
    id: "vito-asmr",
    name: "Vito ASMR",
    country: "Unknown",
    subscribers: "2.2M",
    category: "Satisfying & Triggers",
    niche: "Object Triggers, Keyboard, Soap",
    description:
      "Vito ASMR creates extended relaxation sessions featuring everything from keyboard typing to soap cutting and marshmallow pops. His two-hour sessions are perfect for deep relaxation and stress reduction.",
    youtubeUrl: "https://www.youtube.com/@VitoASMR",
    youtubeHandle: "@VitoASMR",
    featuredVideo: "ASMR 99.99% of You Will SLEEP",
    videoId: "jIBgB7JCVR0",
    imageColor: "#2980b9",
  },
  {
    id: "asmr-bakery",
    name: "ASMR Bakery",
    country: "Unknown",
    subscribers: "2M",
    category: "Satisfying & Triggers",
    niche: "Tapping, No Talking, Object Triggers",
    description:
      "ASMR Bakery excels at creating long-form tapping sessions with beautiful visuals. Their simple setup lets viewers focus entirely on the sounds and the artist's hands, offering some of the most impressive trigger compilations in the community.",
    youtubeUrl: "https://www.youtube.com/@ASMRBakery",
    youtubeHandle: "@ASMRBakery",
    featuredVideo: "The Ultimate Tapping ASMR 3 Hours (No Talking)",
    videoId: "IlJYaR2D7GU",
    imageColor: "#16a085",
  },
  {
    id: "asmrsurge",
    name: "ASMRSurge",
    country: "Unknown",
    subscribers: "760K",
    category: "Satisfying & Triggers",
    niche: "Soap Carving, Floral Foam, No Talking",
    description:
      "ASMRSurge is a unique no-talk channel that uses unusual objects like soaps, floral foams, and needle felt. With close-up views and simple lighting, the channel allows viewers to focus entirely on trigger-inducing actions.",
    youtubeUrl: "https://www.youtube.com/@ASMRSurge",
    youtubeHandle: "@ASMRSurge",
    featuredVideo: "ASMR Soap Carving",
    videoId: "",
    imageColor: "#27ae60",
  },

  // ===== ROLEPLAY & WHISPER (25) =====
  {
    id: "gibi-asmr",
    name: "Gibi ASMR",
    country: "USA",
    subscribers: "5.2M",
    category: "Roleplay & Whisper",
    niche: "Roleplay, Characters, Triggers",
    description:
      "Gibi ASMR is one of the most recognizable names in traditional ASMR. Known for her creativity, she plays various characters — each with a unique personality — providing personal attention that makes viewers feel truly cared for. Her diverse trigger repertoire spans from roleplays to tapping compilations.",
    youtubeUrl: "https://www.youtube.com/@GibiASMR",
    youtubeHandle: "@GibiASMR",
    featuredVideo:
      "Fastest ASMR | Dentist, Eye, Cranial Nerve, Sleep Clinic",
    videoId: "EEF0pg9hSpQ",
    imageColor: "#8e44ad",
  },
  {
    id: "jojos-asmr",
    name: "Jojo's ASMR",
    country: "USA",
    subscribers: "4.9M",
    category: "Roleplay & Whisper",
    niche: "Personal Attention, Collaborations, Triggers",
    description:
      "Jojo's ASMR stands out by mixing classic ASMR with unusual triggers and creative collaborations. Often considered a pioneer, he expands ASMR content beyond simple whispering into elaborate soundscapes designed for sleep and relaxation.",
    youtubeUrl: "https://www.youtube.com/@JojosASMR",
    youtubeHandle: "@JojosASMR",
    featuredVideo: "1,000 TRIGGERS WITH FRIENDS! (The Epic Collab!)",
    videoId: "zCt8yUVu38A",
    imageColor: "#9b59b6",
  },
  {
    id: "asmr-zeitgeist",
    name: "ASMR Zeitgeist",
    country: "Germany",
    subscribers: "3.1M",
    category: "Roleplay & Whisper",
    niche: "Object Triggers, Neon Aesthetics",
    description:
      "This German creator raises the bar with a clean, minimalist aesthetic. ASMR Zeitgeist creates a relaxing mood with neon lights and a dark studio background, changing colors for each sound. His captivating production quality sets him apart from the crowd.",
    youtubeUrl: "https://www.youtube.com/@ASMRZeitgeist",
    youtubeHandle: "@ASMRZeitgeist",
    featuredVideo: "MEN OF ASMR – 29 Male ASMRtists",
    videoId: "PeKYB4z6U2s",
    imageColor: "#6c3483",
  },
  {
    id: "coromo-sara-asmr",
    name: "Coromo Sara ASMR",
    country: "Japan",
    subscribers: "2.9M",
    category: "Roleplay & Whisper",
    niche: "Object-Focused, Whispering, Tapping",
    description:
      "Japanese creator Coromo Sara focuses on slow, deliberate sounds with expert timing. Her whispering, tapping, and scratching create deep relaxation experiences that draw in viewers seeking anxiety relief and a sense of calm.",
    youtubeUrl: "https://www.youtube.com/@CoromoSara",
    youtubeHandle: "@CoromoSara",
    featuredVideo: "ASMR for Those Who Want to Sleep Soundly Now",
    videoId: "vxo2o92Zc3o",
    imageColor: "#c39bd3",
  },
  {
    id: "jocie-b-asmr",
    name: "Jocie B ASMR",
    country: "USA",
    subscribers: "2.8M",
    category: "Roleplay & Whisper",
    niche: "Makeup Roleplay, Personal Attention",
    description:
      "Jocie B ASMR combines the worlds of beauty and ASMR, creating calming roleplay videos centered around makeup and skincare. Her personal attention style and soft whispers have helped her amass over 2.8 million subscribers.",
    youtubeUrl: "https://www.youtube.com/@JocieBASMR",
    youtubeHandle: "@JocieBASMR",
    featuredVideo: "ASMR Friend Pampers You | Tingly Spa & Makeup",
    videoId: "4b7jmxTKRZA",
    imageColor: "#a569bd",
  },
  {
    id: "ppomo-asmr",
    name: "Ppomo ASMR",
    country: "South Korea",
    subscribers: "2.7M",
    category: "Roleplay & Whisper",
    niche: "Ear Triggers, Whispering, Tapping",
    description:
      "Korean creator Ppomo ASMR is beloved for her inaudible whispering, ear triggers, and gentle tapping. She uses a 3Dio FS Pro II Binaural Microphone for exceptional audio quality that enhances the viewer experience.",
    youtubeUrl: "https://www.youtube.com/@PpomoASMR",
    youtubeHandle: "@PpomoASMR",
    featuredVideo: "ASMR 15 Keyboards with Fast Typing for Studying & Work",
    videoId: "UFg8QAN-yY8",
    imageColor: "#bb8fce",
  },
  {
    id: "tingting-asmr",
    name: "Tingting ASMR",
    country: "China",
    subscribers: "2.6M",
    category: "Roleplay & Whisper",
    niche: "Cultural Roleplay, Hair Treatment",
    description:
      "Tingting ASMR brings cultural diversity to the ASMR world, drawing inspiration from Chinese, Korean, and Japanese traditions. Rather than following food trends, she carves her own niche with creative roleplay experiences.",
    youtubeUrl: "https://www.youtube.com/@TingtingASMR",
    youtubeHandle: "@TingtingASMR",
    featuredVideo: "Sleep Recovery ~ 3 Hours of Hair Treatments",
    videoId: "LOSuxsWu0ck",
    imageColor: "#7d3c98",
  },
  {
    id: "asmr-darling",
    name: "ASMR Darling",
    country: "USA",
    subscribers: "2.5M",
    category: "Roleplay & Whisper",
    niche: "Triggers, Roleplay, Gaming",
    description:
      "A legendary figure in the ASMR community, ASMR Darling creates themed trigger collections using specific colors and materials. Her channel features ear-to-ear whispers, tapping, scratching, and personal attention alongside gaming content.",
    youtubeUrl: "https://www.youtube.com/@ASMRDarling",
    youtubeHandle: "@ASMRDarling",
    featuredVideo: "ASMR 20 Triggers To Help You Sleep",
    videoId: "",
    imageColor: "#d2b4de",
  },
  {
    id: "gentle-whispering-asmr",
    name: "Gentle Whispering ASMR",
    country: "Russia",
    subscribers: "2.4M",
    category: "Roleplay & Whisper",
    niche: "Voice-Focused, Whispering, Multilingual",
    description:
      "One of the longest-running top ASMR artists, Gentle Whispering ASMR (Maria) is a pioneer of the genre. Starting with simple Russian and English whispers, she has continuously evolved her craft and remains a beloved figure in the community.",
    youtubeUrl: "https://www.youtube.com/@GentleWhisperingASMR",
    youtubeHandle: "@GentleWhisperingASMR",
    featuredVideo:
      "Sleep-inducing Haircut ASMR | Shampoo | Page Flipping | Scissors",
    videoId: "LuV7lEo2U48",
    imageColor: "#af7ac5",
  },
  {
    id: "asmr-anil-cakmak",
    name: "ASMR Anil Cakmak",
    country: "Turkey",
    subscribers: "2.3M",
    category: "Roleplay & Whisper",
    niche: "Barber, Real Haircuts, Relaxation",
    description:
      "Unlike many ASMR creators, Anil Cakmak is a real barber with 11 years of experience. His videos are filmed in actual barber shops, capturing the gentle sounds of clippers and towels for an authentic, immersive ASMR experience.",
    youtubeUrl: "https://www.youtube.com/@AnilCakmakASMR",
    youtubeHandle: "@AnilCakmakASMR",
    featuredVideo:
      "AMAZING TRANSFORMATION | His First Haircut After Years",
    videoId: "ArPMznSl_S4",
    imageColor: "#6c3483",
  },
  {
    id: "asmr-kittyklaw",
    name: "ASMR KittyKlaw",
    country: "Russia",
    subscribers: "2.2M",
    category: "Roleplay & Whisper",
    niche: "Cosplay, Roleplay, Mouth Sounds",
    description:
      "ASMR KittyKlaw uniquely blends ASMR with cosplay, creating roleplay content with costumes and props. Her diverse videos include mouth sounds, eating ASMR, and epic trigger compilations like '1000 Triggers in 40 Minutes.'",
    youtubeUrl: "https://www.youtube.com/@KittyKlawASMR",
    youtubeHandle: "@KittyKlawASMR",
    featuredVideo: "ASMR 100 TRIGGERS in 8 minutes",
    videoId: "d9eGp27jSRs",
    imageColor: "#e91e63",
  },
  {
    id: "chynaunique-asmr",
    name: "Chynaunique ASMR",
    country: "USA",
    subscribers: "2.1M",
    category: "Roleplay & Whisper",
    niche: "Beauty, Personal Attention, Sleep Aid",
    description:
      "Chynaunique ASMR specializes in beauty-focused personal attention content. Her videos feature makeup application, nail extensions, and skincare routines, all designed to provide calming, tingle-inducing relaxation for sleep.",
    youtubeUrl: "https://www.youtube.com/@ChynauniqueASMR",
    youtubeHandle: "@ChynauniqueASMR",
    featuredVideo: "ASMR | Putting You To Sleep",
    videoId: "",
    imageColor: "#ff69b4",
  },
  {
    id: "latte-asmr",
    name: "Latte ASMR",
    country: "South Korea",
    subscribers: "2.1M",
    category: "Roleplay & Whisper",
    niche: "Medical Roleplay, Nurse, Relaxation",
    description:
      "Latte ASMR is known for incredibly soothing medical exam roleplays including nurse checks, cranial nerve exams, and skin treatments. Her low-contrast videos paired with a subtly desaturated aesthetic create a uniquely calming atmosphere.",
    youtubeUrl: "https://www.youtube.com/@LatteASMR",
    youtubeHandle: "@LatteASMR",
    featuredVideo: "School Nurse Lice Check ASMR",
    videoId: "qM0TSldk5Ew",
    imageColor: "#d4a574",
  },
  {
    id: "frivolousfox-asmr",
    name: "FrivolousFox ASMR",
    country: "USA",
    subscribers: "2.1M",
    category: "Roleplay & Whisper",
    niche: "Binaural, Mouth Sounds, Personal Attention",
    description:
      "FrivolousFox built her following on mouth sounds using 3Dio microphones. Over the years, she has expanded into personal attention videos and ASMR singing, all presented with her signature dim lighting style.",
    youtubeUrl: "https://www.youtube.com/@FrivolousFox",
    youtubeHandle: "@FrivolousFox",
    featuredVideo: "Kissing Your Screen [ASMR] ~ Glass Kisses Effect",
    videoId: "jsEZgOxZZmY",
    imageColor: "#c0392b",
  },
  {
    id: "fredsvoice-asmr",
    name: "FredsVoice ASMR",
    country: "USA",
    subscribers: "2M",
    category: "Roleplay & Whisper",
    niche: "Barber Roleplay, Shaving, Medical Exam",
    description:
      "FredsVoice ASMR is famous for his creative barber roleplays, using fuzzy material on microphones and shaving cream to mimic realistic barbershop sounds. His medical exam videos are equally popular with viewers.",
    youtubeUrl: "https://www.youtube.com/@FredsVoiceASMR",
    youtubeHandle: "@FredsVoiceASMR",
    featuredVideo: "Ultra Fast RAW Barbershop Razor Shave Sounds ASMR",
    videoId: "WsHTkS9V1eU",
    imageColor: "#34495e",
  },
  {
    id: "asmr-glow",
    name: "ASMR Glow",
    country: "USA",
    subscribers: "1.9M",
    category: "Roleplay & Whisper",
    niche: "Roleplay, Historical Characters, Triggers",
    description:
      "ASMR Glow takes roleplay to another level by portraying historical and fictional characters like Roman goddesses, vampires, and Viking queens, alongside real-life roles such as nurses and barbers.",
    youtubeUrl: "https://www.youtube.com/@ASMRGlow",
    youtubeHandle: "@ASMRGlow",
    featuredVideo: "ASMR 50 Triggers for ~2H of Tingles",
    videoId: "Tt7Tk0FUyBw",
    imageColor: "#8e44ad",
  },
  {
    id: "celaines-asmr",
    name: "Celaine's ASMR",
    country: "USA",
    subscribers: "1.8M",
    category: "Roleplay & Whisper",
    niche: "Medical Roleplay, Cranial Nerve Exam",
    description:
      "Celaine's ASMR creates high-quality daily content focused on medical roleplays and cranial nerve exams. With over 900 videos and 608 million total views, she is one of the most prolific ASMR creators.",
    youtubeUrl: "https://www.youtube.com/@CelainesASMR",
    youtubeHandle: "@CelainesASMR",
    featuredVideo:
      "ASMR The MOST Detailed Cranial Nerve Exam Doctor Roleplay",
    videoId: "",
    imageColor: "#2c3e50",
  },
  {
    id: "nanou-asmr",
    name: "Nanou ASMR",
    country: "France",
    subscribers: "1.6M",
    category: "Roleplay & Whisper",
    niche: "Tapping, Whispering, Makeup Roleplay",
    description:
      "French creator Nanou ASMR blends gentle tapping, soft whispering, and engaging roleplays to create a soothing atmosphere. With 1.6M YouTube subscribers and 1.7M TikTok followers, she has a massive cross-platform presence.",
    youtubeUrl: "https://www.youtube.com/@NanouASMR",
    youtubeHandle: "@NanouASMR",
    featuredVideo: "ASMR – MAKE-UP ARTIST does my MAKE-UP!",
    videoId: "",
    imageColor: "#e74c3c",
  },
  {
    id: "gracie-k",
    name: "Gracie K",
    country: "UK",
    subscribers: "1.5M",
    category: "Roleplay & Whisper",
    niche: "Everyday Triggers, Cooking, Lifestyle",
    description:
      "UK-based Gracie K uses everyday items like paperclips, feathers, and children's toys as ASMR triggers. Her content goes beyond random sounds, featuring cooking, grocery organizing, and daily life videos.",
    youtubeUrl: "https://www.youtube.com/@GracieK",
    youtubeHandle: "@GracieK",
    featuredVideo: "ASMR Plucking & Brushing Away Negative Energy",
    videoId: "XMUuS_iMWO8",
    imageColor: "#1abc9c",
  },
  {
    id: "edafoxx-asmr",
    name: "edafoxx ASMR",
    country: "Germany",
    subscribers: "1.5M",
    category: "Roleplay & Whisper",
    niche: "Voice-Focused, German Accent, Whispering",
    description:
      "German creator edafoxx offers diverse content including trigger words, whispering, and mic scratching. Her soothing German accent and mastery of ASMR techniques draw audiences in, as she shines primarily through her mesmerizing voice.",
    youtubeUrl: "https://www.youtube.com/@edafoxxASMR",
    youtubeHandle: "@edafoxxASMR",
    featuredVideo: "ASMR Pink Makeup on Mannequin Head",
    videoId: "8Oz2dADE1KU",
    imageColor: "#3498db",
  },
  {
    id: "moonlight-cottage-asmr",
    name: "Moonlight Cottage ASMR",
    country: "UK",
    subscribers: "1.4M",
    category: "Roleplay & Whisper",
    niche: "Vintage Roleplay, Cinematic, Immersive",
    description:
      "Moonlight Cottage ASMR stands out with her vintage-themed roleplays and exceptional production quality. With great acting and meticulous attention to costumes and props, her immersive videos transport viewers to another world.",
    youtubeUrl: "https://www.youtube.com/@MoonlightCottageASMR",
    youtubeHandle: "@MoonlightCottageASMR",
    featuredVideo:
      "Wand Shop | ASMR Roleplay (Harry Potter & Ollivanders inspired)",
    videoId: "8T5FeeNbCEQ",
    imageColor: "#f39c12",
  },
  {
    id: "karuna-satori-asmr",
    name: "Karuna Satori ASMR",
    country: "USA",
    subscribers: "1.3M",
    category: "Roleplay & Whisper",
    niche: "Spiritual, Mindfulness, Whispering",
    description:
      "Karuna Satori ASMR brings a spiritual dimension to relaxation content with diverse ideas including whispering, role-playing, and sleep-inducing sounds. Her popular videos have millions of views and inspire aspiring creators.",
    youtubeUrl: "https://www.youtube.com/@KarunaSatoriASMR",
    youtubeHandle: "@KarunaSatoriASMR",
    featuredVideo: "ASMR Mommy Cleans Your Ears",
    videoId: "",
    imageColor: "#9b59b6",
  },
  {
    id: "luna-bloom-asmr",
    name: "Luna Bloom ASMR",
    country: "Australia",
    subscribers: "1.3M",
    category: "Roleplay & Whisper",
    niche: "Personal Attention, Whispers, Sleep Aid",
    description:
      "Australian creator Luna Bloom mixes personal attention roleplays with soft whispers and sounds like tapping, brushing, and gentle movements. Her sleep-inducing content is a go-to for viewers seeking deep relaxation.",
    youtubeUrl: "https://www.youtube.com/@LunaBloomASMR",
    youtubeHandle: "@LunaBloomASMR",
    featuredVideo: "ASMR 1 or 2? (Eyes Closed) Personal Attention",
    videoId: "FojxOZGo8vo",
    imageColor: "#5b2c6f",
  },
  {
    id: "ephemeral-rift",
    name: "Ephemeral Rift",
    country: "USA",
    subscribers: "1.2M",
    category: "Roleplay & Whisper",
    niche: "Avant-garde, Performance Art, Experimental",
    description:
      "One of the first male ASMR artists to gain popularity, Ephemeral Rift blends avant-garde performance art with ASMR. His unique, experimental approach has built a dedicated following that appreciates his artistic vision.",
    youtubeUrl: "https://www.youtube.com/@EphemeralRift",
    youtubeHandle: "@EphemeralRift",
    featuredVideo: "Sleep for the Sleepless ASMR",
    videoId: "2WDphvKaL7w",
    imageColor: "#2c3e50",
  },
  {
    id: "whispersred-asmr",
    name: "WhispersRed ASMR",
    country: "UK",
    subscribers: "1.1M",
    category: "Roleplay & Whisper",
    niche: "Show & Tell, Personal Attention, Meditation",
    description:
      "WhispersRed ASMR is known for her incredibly soft voice and diverse content spanning show-and-tell triggers, personal attention, and meditation. Whether acting or being herself, her calming tone helps viewers feel warm and cared for.",
    youtubeUrl: "https://www.youtube.com/@WhispersRedASMR",
    youtubeHandle: "@WhispersRedASMR",
    featuredVideo: "ASMR 3.5 HOURS Fabric Sounds NO TALKING",
    videoId: "6HEuQHwctD4",
    imageColor: "#c0392b",
  },

  // ===== CINEMATIC & AMBIENT (3) =====
  {
    id: "goodnight-moon",
    name: "Goodnight Moon",
    country: "USA",
    subscribers: "1.1M",
    category: "Cinematic & Ambient",
    niche: "Cinematic Roleplay, Cozy, Ambient",
    description:
      "Goodnight Moon takes a cinematic approach to ASMR with cozy, warm settings and soft lighting. Her videos take place in lodges, bedrooms, parks, and patios, creating an atmosphere that feels like lying in bed on a rainy day.",
    youtubeUrl: "https://www.youtube.com/@GoodnightMoon",
    youtubeHandle: "@GoodnightMoon",
    featuredVideo:
      "Afternoon at the Herbologist's Greenhouse (ASMR)",
    videoId: "A91Rgu13llU",
    imageColor: "#1a5276",
  },
  {
    id: "asmr-chihun",
    name: "ASMR Chihun",
    country: "South Korea",
    subscribers: "3.6M",
    category: "Cinematic & Ambient",
    niche: "Relaxation, Ambient, Korean",
    description:
      "South Korean creator ASMR Chihun crafts deeply relaxing ambient content that transcends language barriers. His carefully produced videos combine soothing visuals with perfectly captured sounds for a premium relaxation experience.",
    youtubeUrl: "https://www.youtube.com/@ASMRChihun",
    youtubeHandle: "@ASMRChihun",
    featuredVideo: "ASMR Deep Relaxation Session",
    videoId: "8le4k0h3w-c",
    imageColor: "#117a65",
  },
  {
    id: "hamzy",
    name: "Hamzy",
    country: "South Korea",
    subscribers: "7M",
    category: "Cinematic & Ambient",
    niche: "Food, Lifestyle, Home Cooking",
    description:
      "Hamzy blends food ASMR with a lifestyle aesthetic, creating cozy home cooking content that feels intimate and authentic. Her Korean home-style meals paired with natural eating sounds have earned her 7 million subscribers.",
    youtubeUrl: "https://www.youtube.com/@Hamzy",
    youtubeHandle: "@Hamzy",
    featuredVideo: "Korean Home Cooking Mukbang",
    videoId: "",
    imageColor: "#d35400",
  },

  // ===== UP-AND-COMING / NICHE (7) =====
  {
    id: "raffytaphyasmr",
    name: "RaffyTaphyASMR",
    country: "USA",
    subscribers: "1M",
    category: "Satisfying & Triggers",
    niche: "Trigger Assortments, Hand Movements",
    description:
      "RaffyTaphyASMR may not release as much content as other creators, but his trigger assortments are among the best. His hand movement videos, accompanied by whispers and gentle sounds, help viewers wind down effectively.",
    youtubeUrl: "https://www.youtube.com/@RaffyTaphyASMR",
    youtubeHandle: "@RaffyTaphyASMR",
    featuredVideo: "ASMR Tapping",
    videoId: "DhtejBYCaOQ",
    imageColor: "#2ecc71",
  },
  {
    id: "rapunzel-asmr",
    name: "Rapunzel ASMR",
    country: "Unknown",
    subscribers: "707K",
    category: "Roleplay & Whisper",
    niche: "Ear Cleaning, 3Dio Mic, Sleep Aid",
    description:
      "Rapunzel ASMR specializes in realistic ear treatment sounds using the 3Dio microphone. Her ear cleaning and examination videos are so effective that most viewers fall asleep before they finish.",
    youtubeUrl: "https://www.youtube.com/@RapunzelASMR",
    youtubeHandle: "@RapunzelASMR",
    featuredVideo:
      "Twin Ear Cleaning That Will Make You Tingle 150%",
    videoId: "6TEIf48JSd4",
    imageColor: "#f1c40f",
  },
  {
    id: "diddly-asmr",
    name: "Diddly ASMR",
    country: "UK",
    subscribers: "609K",
    category: "Roleplay & Whisper",
    niche: "3D Binaural, Whisper, Pet ASMR",
    description:
      "Diddly ASMR stands out with her soft-spoken style and 3D binaural audio. She's especially known for creating content with her blue parakeet, offering a unique and charming take on the ASMR experience.",
    youtubeUrl: "https://www.youtube.com/@DiddlyASMR",
    youtubeHandle: "@DiddlyASMR",
    featuredVideo: "ASMR but my bird gives you tingles",
    videoId: "",
    imageColor: "#3498db",
  },
  {
    id: "pj-dreams-asmr",
    name: "PJ Dreams ASMR",
    country: "Unknown",
    subscribers: "576K",
    category: "Roleplay & Whisper",
    niche: "Relaxation, Consistent Content, Tingles",
    description:
      "PJ Dreams ASMR has been creating consistent, tingle-inducing content for 8 years. His dedication to the craft shows in videos that regularly reach millions of views, making him one of the most reliable ASMR creators.",
    youtubeUrl: "https://www.youtube.com/@PJDreamsASMR",
    youtubeHandle: "@PJDreamsASMR",
    featuredVideo: "ASMR tingles up and down your back",
    videoId: "",
    imageColor: "#1abc9c",
  },
  {
    id: "starling-asmr",
    name: "Starling ASMR",
    country: "Unknown",
    subscribers: "529K",
    category: "Roleplay & Whisper",
    niche: "Haircut Roleplay, Makeup, Face Exam",
    description:
      "Valentina, known as Starling ASMR, creates incredibly soothing roleplay content from haircuts to makeup application and face exams. Her soft whispers and calming sounds make her a popular source of inspiration for aspiring ASMR creators.",
    youtubeUrl: "https://www.youtube.com/@StarlingASMR",
    youtubeHandle: "@StarlingASMR",
    featuredVideo: "ASMR The Most Realistic Hair Cut of Your Life",
    videoId: "",
    imageColor: "#e74c3c",
  },
  {
    id: "heather-feather-asmr",
    name: "Heather Feather ASMR",
    country: "USA",
    subscribers: "527K",
    category: "Roleplay & Whisper",
    niche: "Pioneer, Binaural Roleplay, Tutorials",
    description:
      "Heather Feather is one of the true pioneers of ASMR on YouTube. While no longer active, her binaural roleplay videos with soft whispers and warm, tingly atmospheres remain a gold standard for ASMR content creation.",
    youtubeUrl: "https://www.youtube.com/@HeatherFeatherASMR",
    youtubeHandle: "@HeatherFeatherASMR",
    featuredVideo: "ASMR Ultimate Head and Scalp Massage Role Play",
    videoId: "BzMWXnYua_w",
    imageColor: "#e67e22",
  },
  {
    id: "catplant-asmr",
    name: "Catplant ASMR",
    country: "Unknown",
    subscribers: "486K",
    category: "Roleplay & Whisper",
    niche: "Gaming, Soft Spoken, Cosplay",
    description:
      "Catplant ASMR brings a laid-back vibe with soft-spoken personal attention content. As an avid gamer, she also offers video game triggers, immersive gameplays, and fun cosplay content that keeps tingles flowing.",
    youtubeUrl: "https://www.youtube.com/@CatplantASMR",
    youtubeHandle: "@CatplantASMR",
    featuredVideo: "Soft Spoken Personal Attention ASMR",
    videoId: "",
    imageColor: "#27ae60",
  },
];

export function getArtistBySlug(slug: string): Artist | undefined {
  return artists.find((a) => a.id === slug);
}

export function getArtistsByCategory(category: Category): Artist[] {
  return artists.filter((a) => a.category === category);
}

export function getRelatedArtists(artist: Artist, count: number = 4): Artist[] {
  return artists
    .filter((a) => a.id !== artist.id && a.category === artist.category)
    .slice(0, count);
}

export function getAllCountries(): string[] {
  const countries = [...new Set(artists.map((a) => a.country))].sort();
  return countries;
}
