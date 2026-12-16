/** Home page content. */

export const heroSlides = [
  {
    image: "/images/hero/students-and-teachers.jpg",
    position: "object-[60%_50%]",
    kicker: "Welcome to Holy Dream Academy",
    title: "Inspiring Young Minds, Nurturing Bright Futures",
    text: "Modern, Islamic and digital learning from Play to Class Seven at Chhengarchar, Matlab Uttar, Chandpur.",
  },
  {
    image: "/images/hero/science-class.jpg",
    position: "object-center",
    kicker: "Learning by doing",
    title: "Curious minds, meaningful classroom experiences",
    text: "Strong academic foundations, critical thinking and creativity for every learner.",
  },
  {
    image: "/images/hero/sports-celebration.jpg",
    position: "object-[70%_50%]",
    kicker: "Beyond the classroom",
    title: "Confidence built on the field, the stage and in class",
    text: "Sports, culture and clubs that help every child discover their strengths.",
  },
  {
    image: "/images/hero/art-class.jpg",
    position: "object-[40%_50%]",
    kicker: "Creative learning",
    title: "Room to imagine, create and express",
    text: "Art, craft and cultural activities that nurture creativity and independent learning.",
  },
  {
    image: "/images/hero/prize-giving.jpg",
    position: "object-[60%_50%]",
    kicker: "Every child matters",
    title: "A place to learn, grow, and achieve",
    text: "A supportive, engaging and student-friendly environment from Play to Class Seven.",
  },
];

export const heroButtons = {
  primaryLabel: "Admission Information",
  primaryHref: "/admission/information",
  secondaryLabel: "About Us",
  secondaryHref: "/about",
};

export const quickLinks = [
  {
    icon: "graduation",
    title: "Online Admission",
    text: "Classes, age guidelines and how to apply",
    cta: "Apply Now",
    href: "/admission/apply",
  },
  {
    icon: "book",
    title: "Notice Board",
    text: "Latest notices and announcements",
    cta: "View Notices",
    href: "/notices",
  },
  {
    icon: "teacher",
    title: "Academic Calendar",
    text: "Exams, events and holidays of the year",
    cta: "View Calendar",
    href: "/campus/academic-calendar",
  },
  {
    icon: "userTie",
    title: "Rules & Regulations",
    text: "Attendance, uniform, conduct and fees",
    cta: "Read Rules",
    href: "/admission/rules-and-regulations",
  },
] as const;

export const welcome = {
  eyebrow: "About us",
  title: "Welcome to Holy Dream Academy",
  subtitle: "Inspiring Young Minds, Nurturing Bright Futures",
  mainImage: "/images/school/sports-march-past.jpg",
  secondImage: "/images/school/science-lab.jpg",
  badge: { big: "PG–VII", small: "Since 2023" },
  paragraphs: [
    "Welcome to Holy Dream Academy, where education is more than just learning from textbooks—it is a journey of discovery, personal growth, and lifelong learning. Founded in 2023 at Chhengarchar, Matlab Uttar, our school is run with a blend of modern, Islamic and digital learning — English Medium from Play to Class Five and English Version for Classes Six and Seven — in a supportive, engaging, and student-friendly environment where every child is encouraged to learn, explore, and achieve their full potential.",
    "At Holy Dream Academy, we believe that every student is unique and possesses the ability to learn, grow, and succeed. Our educational approach focuses on building strong academic foundations, developing English language proficiency, encouraging critical thinking, and nurturing creativity, confidence, and independent learning. Through meaningful classroom experiences and effective teaching practices, we strive to make learning enjoyable, purposeful, and relevant to the needs of today’s learners",
  ],
  highlights: [
    { icon: "language", label: "English Medium & English Version" },
    { icon: "book", label: "Modern, Islamic & digital learning" },
    { icon: "graduation", label: "Play to Class Seven" },
    { icon: "hands", label: "Student-friendly environment" },
  ],
} as const;

export const sections = {
  notices: {
    eyebrow: "Stay updated",
    title: "Latest Notices & Announcements",
    text: "Important updates, circulars and announcements from the school administration.",
  },
  programmes: {
    eyebrow: "Our programmes",
    title: "Classes at Holy Dream",
    text: "English Medium from Play to Class Five and English Version for Classes Six and Seven — from the first day of school to the junior classes.",
  },
  values: {
    eyebrow: "Character first",
    title: "Values We Nurture",
    text: "We encourage our students to develop honesty, discipline, respect, kindness, teamwork, and a positive attitude towards life.",
    background: "/images/school/sports-prize-winners.jpg",
  },
  approach: {
    eyebrow: "Why choose us",
    title: "Our Approach to Learning",
    text: "Learning that is enjoyable, purposeful and relevant to the needs of today’s learners.",
  },
  facilities: {
    eyebrow: "Facilities",
    title: "Everything a Learner Needs",
    text: "Well-equipped spaces and caring support that make every school day productive and safe.",
  },
  gallery: {
    eyebrow: "Campus life",
    title: "Photo Gallery",
    text: "Moments from our sports, cultural programmes and classrooms.",
  },
  map: {
    eyebrow: "Find us",
    title: "Visit Our Campus",
  },
};

export const values = [
  { icon: "shield", label: "Honesty" },
  { icon: "scale", label: "Discipline" },
  { icon: "hands", label: "Respect" },
  { icon: "heart", label: "Kindness" },
  { icon: "users", label: "Teamwork" },
  { icon: "smile", label: "Positive Attitude" },
] as const;

export const approach = [
  {
    icon: "graduation",
    title: "Strong Academic Foundations",
    text: "A well-planned programme in English Medium and English Version, taught with care from the earliest classes.",
  },
  {
    icon: "language",
    title: "English Language Proficiency",
    text: "Daily practice in reading, writing, listening and speaking so students communicate with confidence.",
  },
  {
    icon: "lightbulb",
    title: "Critical Thinking",
    text: "Students are encouraged to ask questions freely, solve problems and respect different perspectives.",
  },
  {
    icon: "palette",
    title: "Creativity & Confidence",
    text: "Art, culture, debate and sports help every child express ideas and discover their strengths.",
  },
  {
    icon: "teacher",
    title: "Effective Teaching",
    text: "Meaningful classroom experiences that make learning enjoyable, purposeful and relevant.",
  },
  {
    icon: "hands",
    title: "School–Family Partnership",
    text: "Students, teachers and parents working together to support the overall development of every learner.",
  },
] as const;

export const ctaBand = {
  badge: "Admission enquiries",
  title: "Ready to join the Holy Dream family?",
  text: "Session 2027 admission is going on · Play to Class Seven · Forms due 15 December 2026, admission test 18 December 2026.",
  primary: { label: "Admission Information", href: "/admission/information" },
  secondary: { label: "Contact Us", href: "/contact" },
};
