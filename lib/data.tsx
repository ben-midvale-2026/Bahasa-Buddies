export interface VocabularyWord {
  id: number;
  indonesian: string;
  english: string;
  pronunciation: string;
  image: string;
}

export interface Topic {
  id: number;
  slug: string;
  title: string;
  titleIndo: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  level: number;
  words: VocabularyWord[];
}

export interface CountingItem {
  id: number;
  emoji: string;
  name: string;
  englishName: string;
  count: number;
}

// --- TOPICS LIST ---
export const TOPICS: Topic[] = [
  // --- YEAR 3 ---
  {
    id: 1,
    slug: "greetings",
    title: "Greetings",
    titleIndo: "Salam",
    description: "Learn to say hello and goodbye!",
    icon: "👋",
    color: "text-pink-600",
    bgColor: "bg-pink-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Halo", english: "Hello", pronunciation: "ha-lo", image: "👋" },
      { id: 2, indonesian: "Hai", english: "Hi", pronunciation: "hai", image: "🙋" },
      { id: 3, indonesian: "Selamat pagi", english: "Good morning", pronunciation: "suh-la-mat pa-gee", image: "🌅" },
      { id: 4, indonesian: "Selamat siang", english: "Good afternoon", pronunciation: "suh-la-mat see-ang", image: "☀️" },
      { id: 5, indonesian: "Selamat sore", english: "Good late afternoon", pronunciation: "suh-la-mat so-ray", image: "🌇" },
      { id: 6, indonesian: "Selamat malam", english: "Good evening", pronunciation: "suh-la-mat ma-lam", image: "🌙" },
      { id: 7, indonesian: "Sampai jumpa", english: "Goodbye", pronunciation: "sam-pie joom-pa", image: "👋" },
      { id: 8, indonesian: "Bu", english: "Miss/Mrs/Ms", pronunciation: "boo", image: "👩‍🏫" },
      { id: 9, indonesian: "Pak", english: "Mr/Sir", pronunciation: "pak", image: "👨‍🏫" }
    ]
  },
  {
    id: 2,
    slug: "my-name",
    title: "My Name Is...",
    titleIndo: "Nama Saya...",
    description: "Learn to introduce yourself!",
    icon: "🙋",
    color: "text-cyan-600",
    bgColor: "bg-cyan-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Siapa", english: "Who", pronunciation: "see-a-pa", image: "❓" },
      { id: 2, indonesian: "Nama", english: "Name", pronunciation: "na-ma", image: "📛" },
      { id: 3, indonesian: "Saya", english: "I / My", pronunciation: "sa-ya", image: "👤" },
      { id: 4, indonesian: "Kamu", english: "You", pronunciation: "ka-moo", image: "👉" },
      { id: 5, indonesian: "Dia", english: "He / She", pronunciation: "dee-a", image: "🧑" },
      { id: 6, indonesian: "Salam kenal", english: "Nice to meet you", pronunciation: "sa-lam kuh-nal", image: "🤝" },
      { id: 7, indonesian: "Senang bertemu", english: "Pleased to meet you", pronunciation: "suh-nang ber-tuh-moo", image: "😊" },
      { id: 8, indonesian: "Sampai jumpa", english: "See you later", pronunciation: "sam-pie joom-pa", image: "👋" }
    ]
  },
  {
    id: 3,
    slug: "how-are-you",
    title: "How Are You?",
    titleIndo: "Apa Kabar?",
    description: "Ask and answer about feelings!",
    icon: "😊",
    color: "text-green-600",
    bgColor: "bg-green-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Apa kabar?", english: "How are you?", pronunciation: "a-pa ka-bar", image: "🤔" },
      { id: 2, indonesian: "Baik-baik saja", english: "I'm very well", pronunciation: "ba-eek ba-eek sa-ja", image: "😊" },
      { id: 3, indonesian: "Biasa saja", english: "I'm okay", pronunciation: "bee-a-sa sa-ja", image: "😐" },
      { id: 4, indonesian: "Kurang baik", english: "Not so fine", pronunciation: "koo-rang ba-eek", image: "😔" },
      { id: 5, indonesian: "Baik", english: "Good/Fine", pronunciation: "ba-eek", image: "👍" },
      { id: 6, indonesian: "Senang", english: "Happy", pronunciation: "suh-nang", image: "😄" },
      { id: 7, indonesian: "Sedih", english: "Sad", pronunciation: "suh-deeh", image: "😢" },
      { id: 8, indonesian: "Terima kasih", english: "Thank you", pronunciation: "tuh-ree-ma ka-see", image: "🙏" }
    ]
  },
  {
    id: 4,
    slug: "culture-puppets",
    title: "Culture & Puppets",
    titleIndo: "Budaya & Wayang",
    description: "Indonesian puppets and manners!",
    icon: "🎭",
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Wayang", english: "Puppet (Shadow)", pronunciation: "wa-yang", image: "🎭" },
      { id: 2, indonesian: "Dalang", english: "Puppeteer", pronunciation: "da-lang", image: "👤" },
      { id: 3, indonesian: "Kulit", english: "Leather", pronunciation: "koo-lit", image: "🐂" },
      { id: 4, indonesian: "Bayangan", english: "Shadow", pronunciation: "ba-ya-ngan", image: "👥" },
      { id: 5, indonesian: "Sopan", english: "Polite", pronunciation: "so-pan", image: "🙏" },
      { id: 6, indonesian: "Tangan kanan", english: "Right hand", pronunciation: "ta-ngan ka-nan", image: "✋" },
      { id: 7, indonesian: "Terima kasih", english: "Thank you", pronunciation: "tuh-ree-ma ka-see", image: "🎁" },
      { id: 8, indonesian: "Sama-sama", english: "You're welcome", pronunciation: "sa-ma sa-ma", image: "😊" }
    ]
  },
  {
    id: 5,
    slug: "classroom-praise",
    title: "Classroom Praise",
    titleIndo: "Pujian di Kelas",
    description: "Learn praise words for the classroom!",
    icon: "⭐",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Bagus", english: "Good", pronunciation: "ba-goos", image: "👍" },
      { id: 2, indonesian: "Bagus sekali", english: "Very good", pronunciation: "ba-goos suh-ka-lee", image: "👏" },
      { id: 3, indonesian: "Hebat", english: "Great", pronunciation: "heh-bat", image: "🌟" },
      { id: 4, indonesian: "Luar biasa", english: "Extraordinary", pronunciation: "loo-ar bee-a-sa", image: "🏆" },
      { id: 5, indonesian: "Fantastik", english: "Fantastic", pronunciation: "fan-tas-tik", image: "✨" },
      { id: 6, indonesian: "Menarik", english: "Interesting", pronunciation: "muh-na-rik", image: "🤩" },
      { id: 7, indonesian: "Kreatif", english: "Creative", pronunciation: "kre-a-tif", image: "🎨" },
      { id: 8, indonesian: "Pintar", english: "Smart", pronunciation: "pin-tar", image: "🧠" }
    ]
  },
  {
    id: 6,
    slug: "numbers",
    title: "Numbers 1-10",
    titleIndo: "Angka",
    description: "Count from 1 to 10 in Indonesian!",
    icon: "🔢",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Satu", english: "One", pronunciation: "sa-too", image: "1️⃣" },
      { id: 2, indonesian: "Dua", english: "Two", pronunciation: "doo-a", image: "2️⃣" },
      { id: 3, indonesian: "Tiga", english: "Three", pronunciation: "tee-ga", image: "3️⃣" },
      { id: 4, indonesian: "Empat", english: "Four", pronunciation: "em-pat", image: "4️⃣" },
      { id: 5, indonesian: "Lima", english: "Five", pronunciation: "lee-ma", image: "5️⃣" },
      { id: 6, indonesian: "Enam", english: "Six", pronunciation: "eh-nam", image: "6️⃣" },
      { id: 7, indonesian: "Tujuh", english: "Seven", pronunciation: "too-joo", image: "7️⃣" },
      { id: 8, indonesian: "Delapan", english: "Eight", pronunciation: "duh-la-pan", image: "8️⃣" },
      { id: 9, indonesian: "Sembilan", english: "Nine", pronunciation: "sem-bee-lan", image: "9️⃣" },
      { id: 10, indonesian: "Sepuluh", english: "Ten", pronunciation: "suh-poo-loo", image: "🔟" }
    ]
  },
  {
    id: 7,
    slug: "colors",
    title: "Colors",
    titleIndo: "Warna",
    description: "Discover the rainbow!",
    icon: "🎨",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Merah", english: "Red", pronunciation: "meh-rah", image: "🔴" },
      { id: 2, indonesian: "Biru", english: "Blue", pronunciation: "bee-roo", image: "🔵" },
      { id: 3, indonesian: "Kuning", english: "Yellow", pronunciation: "koo-ning", image: "🟡" },
      { id: 4, indonesian: "Hijau", english: "Green", pronunciation: "hee-jow", image: "🟢" },
      { id: 5, indonesian: "Oranye", english: "Orange", pronunciation: "o-ran-yeh", image: "🟠" },
      { id: 6, indonesian: "Ungu", english: "Purple", pronunciation: "oon-goo", image: "🟣" },
      { id: 7, indonesian: "Putih", english: "White", pronunciation: "poo-teeh", image: "⚪" },
      { id: 8, indonesian: "Hitam", english: "Black", pronunciation: "hee-tam", image: "⚫" },
      { id: 9, indonesian: "Cokelat", english: "Brown", pronunciation: "cho-klat", image: "🟤" },
      { id: 10, indonesian: "Merah muda", english: "Pink", pronunciation: "meh-rah moo-da", image: "🩷" }
    ]
  },
  {
    id: 8,
    slug: "animals",
    title: "Animals",
    titleIndo: "Binatang",
    description: "Meet animals from Indonesia!",
    icon: "🦁",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Kucing", english: "Cat", pronunciation: "koo-ching", image: "🐱" },
      { id: 2, indonesian: "Anjing", english: "Dog", pronunciation: "an-jing", image: "🐕" },
      { id: 3, indonesian: "Burung", english: "Bird", pronunciation: "boo-roong", image: "🐦" },
      { id: 4, indonesian: "Ikan", english: "Fish", pronunciation: "ee-kan", image: "🐟" },
      { id: 5, indonesian: "Gajah", english: "Elephant", pronunciation: "ga-jah", image: "🐘" },
      { id: 6, indonesian: "Harimau", english: "Tiger", pronunciation: "ha-ree-mow", image: "🐅" },
      { id: 7, indonesian: "Monyet", english: "Monkey", pronunciation: "mon-yet", image: "🐒" },
      { id: 8, indonesian: "Kelinci", english: "Rabbit", pronunciation: "kuh-lin-chee", image: "🐰" },
      { id: 9, indonesian: "Kura-kura", english: "Turtle", pronunciation: "koo-ra koo-ra", image: "🐢" },
      { id: 10, indonesian: "Ayam", english: "Chicken", pronunciation: "a-yam", image: "🐔" }
    ]
  },
  {
    id: 9,
    slug: "family",
    title: "Family",
    titleIndo: "Keluarga",
    description: "Learn about family members!",
    icon: "👨‍👩‍👧‍👦",
    color: "text-red-600",
    bgColor: "bg-red-100",
    level: 3,
    words: [
      { id: 1, indonesian: "Ibu", english: "Mother", pronunciation: "ee-boo", image: "👩" },
      { id: 2, indonesian: "Ayah", english: "Father", pronunciation: "a-yah", image: "👨" },
      { id: 3, indonesian: "Kakak", english: "Older sibling", pronunciation: "ka-kak", image: "🧑" },
      { id: 4, indonesian: "Adik", english: "Younger sibling", pronunciation: "a-dik", image: "👧" },
      { id: 5, indonesian: "Nenek", english: "Grandmother", pronunciation: "neh-nek", image: "👵" },
      { id: 6, indonesian: "Kakek", english: "Grandfather", pronunciation: "ka-kek", image: "👴" },
      { id: 7, indonesian: "Keluarga", english: "Family", pronunciation: "kuh-loo-ar-ga", image: "👨‍👩‍👧‍👦" },
      { id: 8, indonesian: "Bayi", english: "Baby", pronunciation: "ba-yee", image: "👶" }
    ]
  },

  // --- YEAR 4 TOPICS ---
  {
    id: 20,
    slug: "time",
    title: "Time",
    titleIndo: "Jam Berapa?",
    description: "Learn to tell the time!",
    icon: "⏰",
    color: "text-indigo-600",
    bgColor: "bg-indigo-100",
    level: 4,
    words: [
      { id: 1, indonesian: "Jam berapa?", english: "What time is it?", pronunciation: "jam buh-ra-pa", image: "⌚" },
      { id: 2, indonesian: "Jam satu", english: "One o'clock", pronunciation: "jam sa-too", image: "🕐" },
      { id: 3, indonesian: "Pagi", english: "Morning (AM)", pronunciation: "pa-gee", image: "🌅" },
      { id: 4, indonesian: "Malam", english: "Night (PM)", pronunciation: "ma-lam", image: "🌙" }
    ]
  },
  {
    id: 21,
    slug: "days",
    title: "Days of the Week",
    titleIndo: "Hari-hari",
    description: "Monday, Tuesday, Wednesday...",
    icon: "📅",
    color: "text-teal-600",
    bgColor: "bg-teal-100",
    level: 4,
    words: [
      { id: 1, indonesian: "Senin", english: "Monday", pronunciation: "suh-nin", image: "1️⃣" },
      { id: 2, indonesian: "Selasa", english: "Tuesday", pronunciation: "suh-la-sa", image: "2️⃣" },
      { id: 3, indonesian: "Rabu", english: "Wednesday", pronunciation: "ra-boo", image: "3️⃣" }
    ]
  },
  {
    id: 22,
    slug: "daily-routine",
    title: "Daily Activities",
    titleIndo: "Kegiatan Sehari-hari",
    description: "Eat, sleep, study, play!",
    icon: "🚲",
    color: "text-rose-600",
    bgColor: "bg-rose-100",
    level: 4,
    words: [
      { id: 1, indonesian: "Makan", english: "Eat", pronunciation: "ma-kan", image: "🍽️" },
      { id: 2, indonesian: "Tidur", english: "Sleep", pronunciation: "tee-door", image: "😴" }
    ]
  },

  // --- YEAR 5 TOPICS ---
  {
    id: 30,
    slug: "hobbies",
    title: "Hobbies",
    titleIndo: "Hobi",
    description: "What do you like to do?",
    icon: "⚽",
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
    level: 5,
    words: [
      { id: 1, indonesian: "Berenang", english: "Swimming", pronunciation: "buh-ruh-nang", image: "🏊" },
      { id: 2, indonesian: "Membaca", english: "Reading", pronunciation: "mem-ba-cha", image: "📖" }
    ]
  },
  {
    id: 31,
    slug: "weather",
    title: "The Weather",
    titleIndo: "Cuaca",
    description: "Is it hot or raining?",
    icon: "🌦️",
    color: "text-sky-600",
    bgColor: "bg-sky-100",
    level: 5,
    words: [
      { id: 1, indonesian: "Panas", english: "Hot", pronunciation: "pa-nas", image: "☀️" },
      { id: 2, indonesian: "Hujan", english: "Rain", pronunciation: "hoo-jan", image: "🌧️" }
    ]
  },
  {
    id: 32,
    slug: "transport",
    title: "Transport",
    titleIndo: "Transportasi",
    description: "Cars, buses, and becaks!",
    icon: "🚗",
    color: "text-slate-600",
    bgColor: "bg-slate-100",
    level: 5,
    words: [
      { id: 1, indonesian: "Mobil", english: "Car", pronunciation: "mo-bil", image: "🚗" },
      { id: 2, indonesian: "Becak", english: "Pedicab", pronunciation: "beh-chak", image: "🛺" }
    ]
  },

  // --- YEAR 6 TOPICS ---
  {
    id: 40,
    slug: "shopping",
    title: "Shopping",
    titleIndo: "Berbelanja",
    description: "Buying fruit and bargaining!",
    icon: "🛍️",
    color: "text-fuchsia-600",
    bgColor: "bg-fuchsia-100",
    level: 6,
    words: [
      { id: 1, indonesian: "Berapa harganya?", english: "How much is it?", pronunciation: "buh-ra-pa har-ga-nya", image: "💰" },
      { id: 2, indonesian: "Mahal", english: "Expensive", pronunciation: "ma-hal", image: "💸" }
    ]
  },
  {
    id: 41,
    slug: "directions",
    title: "Directions",
    titleIndo: "Arah",
    description: "Left, right, and straight on.",
    icon: "🗺️",
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    level: 6,
    words: [
      { id: 1, indonesian: "Kiri", english: "Left", pronunciation: "kee-ree", image: "⬅️" },
      { id: 2, indonesian: "Kanan", english: "Right", pronunciation: "ka-nan", image: "➡️" }
    ]
  },
  {
    id: 42,
    slug: "health",
    title: "Health",
    titleIndo: "Kesehatan",
    description: "Doctor, I have a headache!",
    icon: "🩺",
    color: "text-red-600",
    bgColor: "bg-red-100",
    level: 6,
    words: [
      { id: 1, indonesian: "Sakit kepala", english: "Headache", pronunciation: "sa-kit kuh-pa-la", image: "🤕" },
      { id: 2, indonesian: "Obat", english: "Medicine", pronunciation: "o-bat", image: "💊" }
    ]
  }
];

// 10 Counting items for "Ada berapa?" quiz
export const COUNTING_ITEMS: CountingItem[] = [
  { id: 1, emoji: "📕", name: "buku", englishName: "books", count: 3 },
  { id: 2, emoji: "✏️", name: "pensil", englishName: "pencils", count: 7 },
  { id: 3, emoji: "🎒", name: "tas", englishName: "bags", count: 2 },
  { id: 4, emoji: "💺", name: "kursi", englishName: "chairs", count: 5 },
  { id: 5, emoji: "📋", name: "papan tulis", englishName: "whiteboards", count: 1 },
  { id: 6, emoji: "🖍️", name: "krayon", englishName: "crayons", count: 9 },
  { id: 7, emoji: "📏", name: "penggaris", englishName: "rulers", count: 4 },
  { id: 8, emoji: "✂️", name: "gunting", englishName: "scissors", count: 6 },
  { id: 9, emoji: "📓", name: "buku tulis", englishName: "notebooks", count: 8 },
  { id: 10, emoji: "🖊️", name: "pulpen", englishName: "pens", count: 10 }
];

// Number words lookup
export const NUMBER_WORDS: { [key: number]: string } = {
  1: "satu",
  2: "dua",
  3: "tiga",
  4: "empat",
  5: "lima",
  6: "enam",
  7: "tujuh",
  8: "delapan",
  9: "sembilan",
  10: "sepuluh"
};

export const CATEGORIES = [
  { name: "Greetings", count: 9, slug: "greetings" },
  { name: "My Name", count: 8, slug: "my-name" },
  { name: "How Are You?", count: 8, slug: "how-are-you" },
  { name: "Classroom Praise", count: 8, slug: "classroom-praise" },
  { name: "Numbers", count: 10, slug: "numbers" },
  { name: "Colors", count: 10, slug: "colors" }
];

export const POPULAR_POSTS = [];

export const PHRASES = [
  { indonesian: "Apa kabar?", english: "How are you?", pronunciation: "a-pa ka-bar" },
  { indonesian: "Baik-baik saja", english: "I'm very well", pronunciation: "ba-eek ba-eek sa-ja" },
  { indonesian: "Nama saya...", english: "My name is...", pronunciation: "na-ma sa-ya" },
  { indonesian: "Saya dari Australia", english: "I am from Australia", pronunciation: "sa-ya da-ree Australia" },
  { indonesian: "Salam kenal", english: "Nice to meet you", pronunciation: "sa-lam kuh-nal" },
  { indonesian: "Terima kasih", english: "Thank you", pronunciation: "tuh-ree-ma ka-see" }
];

// Lesson Section Types
export interface LessonSection {
  id: number;
  title: string;
  titleEnglish: string;
  type: 'map' | 'vocabulary' | 'song' | 'practice' | 'activity' | 'game' | 'counting' | 'conversation' | 'feelings' | 'culture';
  content: {
    indonesian: string;
    english: string;
  }[];
}

export interface Lesson {
  topicSlug: string;
  sections: LessonSection[];
}

export const LESSONS: Lesson[] = [
  {
    topicSlug: "greetings",
    sections: [
      {
        id: 1,
        title: "Ini Indonesia!",
        titleEnglish: "Here is Indonesia!",
        type: "map",
        content: []
      },
      {
        id: 2,
        title: "Salam",
        titleEnglish: "Greetings",
        type: "vocabulary",
        content: [
          { indonesian: "Halo!", english: "Hello!" },
          { indonesian: "Hai!", english: "Hi!" },
          { indonesian: "Selamat pagi!", english: "Good morning!" },
          { indonesian: "Selamat siang!", english: "Good (middle of the) day!" },
          { indonesian: "Selamat sore!", english: "Good (late) afternoon!" },
          { indonesian: "Selamat malam!", english: "Good evening/night!" },
          { indonesian: "Sampai jumpa!", english: "See you later!" },
          { indonesian: "Bu", english: "Miss/Mrs/Ms (for women)" },
          { indonesian: "Pak", english: "Mr/Sir (for men)" }
        ]
      },
      {
        id: 3,
        title: "Lagu - Selamat Pagi Bu!",
        titleEnglish: "Song - Good morning mum!",
        type: "song",
        content: [
          { indonesian: "Selamat pagi Bu,", english: "Good morning mum," },
          { indonesian: "Selamat pagi Pak,", english: "Good morning dad," },
          { indonesian: "Selamat pagi semua!", english: "Good morning everyone!" },
          { indonesian: "", english: "" },
          { indonesian: "Selamat pagi Bu,", english: "Good morning mum," },
          { indonesian: "Selamat pagi Pak,", english: "Good morning dad," },
          { indonesian: "Selamat pagi Merdeka!", english: "Good morning freedom!" }
        ]
      }
    ]
  },
  {
    topicSlug: "my-name",
    sections: [
      {
        id: 1,
        title: "Siapa nama kamu?",
        titleEnglish: "What's your name?",
        type: "vocabulary",
        content: [
          { indonesian: "Hai! Siapa nama kamu?", english: "Hi! What's your name?" },
          { indonesian: "Hai! Nama saya Sadriani.", english: "Hi! My name's Sadriani." },
          { indonesian: "Siapa nama kamu?", english: "What's your name?" },
          { indonesian: "Nama saya Wisnu.", english: "My name is Wisnu." },
          { indonesian: "Salam kenal.", english: "Nice to meet you." },
          { indonesian: "Salam kenal juga.", english: "Nice to meet you too." },
          { indonesian: "Sampai jumpa!", english: "See you later!" }
        ]
      },
      {
        id: 2,
        title: "Lagu - Nama saya ...",
        titleEnglish: "Song - My name is ...",
        type: "song",
        content: [
          { indonesian: "Hai!", english: "Hi!" },
          { indonesian: "Nama saya Chris.", english: "My name is Chris." },
          { indonesian: "Siapa nama kamu?", english: "What's your name?" },
          { indonesian: "Nama saya Soepri.", english: "My name is Soepri." },
          { indonesian: "Nama dia Soepri dan dia ada di tengah.", english: "His name is Soepri and he's now in the middle." },
          { indonesian: "Katakan sekali lagi, dan lebih keras.", english: "Say it again, once again, this time louder please." },
          { indonesian: "Nama saya Soepri", english: "My name is Soepri" },
          { indonesian: "dan saya ada di tengah.", english: "and I am in the middle now." },
          { indonesian: "Halo Soepri, senang bertemu dengan kamu.", english: "Hi Soepri, great to see you." },
          { indonesian: "Halo Chris, sampai jumpa!", english: "Hi Chris, see you later!" },
          { indonesian: "", english: "" },
          { indonesian: "Hai! Siapa nama kamu?", english: "Hi! What's your name?" },
          { indonesian: "Nama saya Janine.", english: "My name is Janine." },
          { indonesian: "Nama dia Janine", english: "Her name is Janine" },
          { indonesian: "dan dia ada di tengah.", english: "and she's in the middle now." },
          { indonesian: "Katakan sekali lagi,", english: "Say it again," },
          { indonesian: "dan lebih keras.", english: "once again, this time louder please." },
          { indonesian: "Nama saya Janine", english: "My name is Janine" },
          { indonesian: "dan saya ada di tengah.", english: "and I am in the middle now." },
          { indonesian: "Halo Janine, senang bertemu dengan kamu.", english: "Hi Janine, great to see you." },
          { indonesian: "Halo Soepri, sampai jumpa!", english: "Hi Soepri, see you later!" }
        ]
      },
      {
        id: 3,
        title: "Nama saya ...",
        titleEnglish: "My name is ...",
        type: "practice",
        content: [
          { indonesian: "Siapa nama kamu?", english: "What's your name?" },
          { indonesian: "Nama saya ... .", english: "My name is ... ." },
          { indonesian: "Salam kenal.", english: "Nice to meet you." },
          { indonesian: "Salam kenal juga.", english: "Nice to meet you too." },
          { indonesian: "Sampai jumpa!", english: "See you later!" }
        ]
      },
      {
        id: 4,
        title: "Boneka jari",
        titleEnglish: "Finger puppet",
        type: "activity",
        content: [
          { indonesian: "Siapa nama kamu?", english: "What's your name?" },
          { indonesian: "Nama saya ... .", english: "My name is ... ." },
          { indonesian: "Salam kenal.", english: "Nice to meet you." },
          { indonesian: "Sampai jumpa!", english: "See you later!" }
        ]
      }
    ]
  },
  {
    topicSlug: "how-are-you",
    sections: [
      {
        id: 1,
        title: "Apa kabar?",
        titleEnglish: "How are you?",
        type: "vocabulary",
        content: [
          { indonesian: "Apa kabar?", english: "How are you?" },
          { indonesian: "Kabar baik.", english: "I'm fine." },
          { indonesian: "Baik-baik saja!", english: "I'm very well!" },
          { indonesian: "Biasa saja.", english: "I'm okay. / So-so." },
          { indonesian: "Kurang baik.", english: "Not so fine." }
        ]
      },
      {
        id: 2,
        title: "Perasaan",
        titleEnglish: "Feelings",
        type: "feelings",
        content: [
          { indonesian: "Saya senang.", english: "I am happy." },
          { indonesian: "Saya sedih.", english: "I am sad." },
          { indonesian: "Saya lelah.", english: "I am tired." },
          { indonesian: "Saya lapar.", english: "I am hungry." },
          { indonesian: "Saya haus.", english: "I am thirsty." }
        ]
      },
      {
        id: 3,
        title: "Percakapan",
        titleEnglish: "Conversation",
        type: "conversation",
        content: [
          { indonesian: "Halo! Apa kabar?", english: "Hello! How are you?" },
          { indonesian: "Baik-baik saja! Kamu?", english: "I'm very well! And you?" },
          { indonesian: "Saya juga baik.", english: "I'm also fine." },
          { indonesian: "Syukurlah!", english: "That's great!" },
          { indonesian: "Sampai jumpa!", english: "See you later!" },
          { indonesian: "Sampai jumpa!", english: "See you later!" }
        ]
      }
    ]
  },
  {
    topicSlug: "classroom-praise",
    sections: [
      {
        id: 1,
        title: "Pujian",
        titleEnglish: "Praise Words",
        type: "vocabulary",
        content: [
          { indonesian: "Bagus!", english: "Good!" },
          { indonesian: "Bagus sekali!", english: "Very good! / Well done!" },
          { indonesian: "Baik sekali!", english: "Very well done!" },
          { indonesian: "Hebat!", english: "Great!" },
          { indonesian: "Luar biasa!", english: "Extraordinary! / Amazing!" },
          { indonesian: "Fantastik!", english: "Fantastic!" },
          { indonesian: "Menarik!", english: "Interesting!" },
          { indonesian: "Kreatif!", english: "Creative!" }
        ]
      },
      {
        id: 2,
        title: "Pujian Lainnya",
        titleEnglish: "More Praise",
        type: "vocabulary",
        content: [
          { indonesian: "Pintar!", english: "Smart! / Clever!" },
          { indonesian: "Benar!", english: "Correct!" },
          { indonesian: "Betul!", english: "Right!" },
          { indonesian: "Sempurna!", english: "Perfect!" },
          { indonesian: "Cantik!", english: "Beautiful!" },
          { indonesian: "Keren!", english: "Cool! / Awesome!" }
        ]
      },
      {
        id: 3,
        title: "Di Kelas",
        titleEnglish: "In the Classroom",
        type: "practice",
        content: [
          { indonesian: "Guru: Bagus sekali, Rani!", english: "Teacher: Very good, Rani!" },
          { indonesian: "Rani: Terima kasih, Bu.", english: "Rani: Thank you, Miss." },
          { indonesian: "Guru: Kerja yang hebat!", english: "Teacher: Great work!" },
          { indonesian: "Murid: Terima kasih, Pak.", english: "Student: Thank you, Sir." }
        ]
      }
    ]
  },
  {
    topicSlug: "numbers",
    sections: [
      {
        id: 1,
        title: "Nomor 1 - 10",
        titleEnglish: "Numbers 1 - 10",
        type: "vocabulary",
        content: [
          { indonesian: "satu", english: "one" },
          { indonesian: "dua", english: "two" },
          { indonesian: "tiga", english: "three" },
          { indonesian: "empat", english: "four" },
          { indonesian: "lima", english: "five" },
          { indonesian: "enam", english: "six" },
          { indonesian: "tujuh", english: "seven" },
          { indonesian: "delapan", english: "eight" },
          { indonesian: "sembilan", english: "nine" },
          { indonesian: "sepuluh", english: "ten" }
        ]
      },
      {
        id: 2,
        title: "Lagu - Sepuluh bunga",
        titleEnglish: "Song - Ten flowers",
        type: "song",
        content: [
          { indonesian: "Satu, dua, tiga, bunga,", english: "One, two, three flowers," },
          { indonesian: "empat, lima, enam, bunga,", english: "four, five, six flowers," },
          { indonesian: "tujuh, delapan, sembilan, bunga,", english: "seven, eight, nine flowers," },
          { indonesian: "sepuluh bunga-bunga.", english: "ten flowers." }
        ]
      },
      {
        id: 3,
        title: "Nomor-nomor",
        titleEnglish: "Numbers",
        type: "game",
        content: []
      },
      {
        id: 4,
        title: "Ada berapa?",
        titleEnglish: "How many are there?",
        type: "counting",
        content: []
      }
    ]
  },
  {
    topicSlug: "culture-puppets",
    sections: [
      {
        id: 1,
        title: "Wayang Kulit",
        titleEnglish: "Shadow Puppets",
        type: "culture",
        content: [
          { indonesian: "Wayang adalah teater boneka tradisional.", english: "Wayang is traditional puppet theatre." },
          { indonesian: "Dalang adalah orang yang memainkan wayang.", english: "The Dalang is the person who plays the puppets." },
          { indonesian: "Wayang kulit terbuat dari kulit.", english: "Shadow puppets are made from leather." }
        ]
      },
      {
        id: 2,
        title: "Membuat Wayang",
        titleEnglish: "Making Puppets",
        type: "activity",
        content: []
      },
      {
        id: 3,
        title: "Sopan Santun",
        titleEnglish: "Manners & Gestures",
        type: "culture",
        content: []
      }
    ]
  }
];