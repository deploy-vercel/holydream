/** About pages: school story, mission/vision/values and leaders' messages. */

export const about = {
  title: "About Holy Dream Academy",
  subtitle: "Inspiring Young Minds, Nurturing Bright Futures",
  eyebrow: "Our story",
  heading: "Welcome to Holy Dream Academy",
  image: "/images/school/annual-sports-team.jpg",
  highlights: [
    { icon: "language", label: "English Medium & English Version" },
    { icon: "book", label: "Modern, Islamic & digital learning" },
    { icon: "graduation", label: "Play to Class Seven" },
    { icon: "hands", label: "Founded 18 March 2023" },
  ],
  /** The first paragraph is shown as the lead. */
  paragraphs: [
    "Welcome to Holy Dream Academy, where education is more than just learning from textbooks—it is a journey of discovery, personal growth, and lifelong learning. Founded on 18 March 2023 at Chhengarchar Bazar, Matlab Uttar, Chandpur, our school is run with a blend of modern, Islamic and digital learning. From Play to Class Five we teach in English Medium, and Classes Six and Seven follow the English Version. We are committed to providing quality education in a supportive, engaging, and student-friendly environment where every child is encouraged to learn, explore, and achieve their full potential.",
    "At Holy Dream Academy, we believe that every student is unique and possesses the ability to learn, grow, and succeed. Our educational approach focuses on building strong academic foundations, developing English language proficiency, encouraging critical thinking, and nurturing creativity, confidence, and independent learning. Through meaningful classroom experiences and effective teaching practices, we strive to make learning enjoyable, purposeful, and relevant to the needs of today’s learners",
    "We recognize that education plays a vital role in shaping not only a student’s academic future but also their character, values, and sense of responsibility. Therefore, we encourage our students to develop honesty, discipline, respect, kindness, teamwork, and a positive attitude towards life. We aim to create an environment where students feel valued, express their ideas confidently, ask questions freely, and learn to respect different perspectives.",
    "We also believe that a successful educational journey depends on the strong partnership between students, teachers, parents, and the school community. Through guidance, encouragement, and cooperation, we strive to support the overall development of every learner and help them build the knowledge, skills, and confidence needed to face future challenges.",
    "Our commitment extends beyond academic achievement. We aspire to nurture curious minds, responsible citizens, creative thinkers, and confident individuals who are prepared to embrace opportunities and contribute positively to society.",
    "At Holy Dream Academy, every child matters, every learning experience has value, and every step forward is an opportunity to grow.",
    "Together, we are building a future where knowledge inspires excellence, character guides success, and every learner has the opportunity to shine.",
  ],
  quote: "Welcome to the Holy Dream family—a place to learn, grow, and achieve.",
  purpose: {
    eyebrow: "Our purpose",
    title: "Mission, Vision & Values",
    text: "The guiding principles that shape every decision we make and every student we educate.",
    items: [
      {
        icon: "bullseye",
        title: "Our Mission",
        text: "To provide quality education in a supportive, engaging and student-friendly environment where every child is encouraged to learn, explore and achieve their full potential.",
      },
      {
        icon: "eye",
        title: "Our Vision",
        text: "To nurture curious minds, responsible citizens, creative thinkers and confident individuals who are prepared to embrace opportunities and contribute positively to society.",
      },
      {
        icon: "heart",
        title: "Our Values",
        text: "Honesty, discipline, respect, kindness, teamwork and a positive attitude towards life — values that guide our students in school and beyond.",
      },
    ],
  },
  approach: {
    eyebrow: "What makes us different",
    title: "Our Educational Approach",
  },
} as const;

export type LeaderMessage = {
  slug: "ceo-message" | "principal-message";
  pageTitle: string;
  heading: string;
  name: string;
  role: string;
  /** Photo inside /public. Set to null to show the placeholder avatar. */
  photo: string | null;
  paragraphs: string[];
  other: { label: string; href: string };
};

// ─────────────────────────────────────────────────────────────────────────────
// The names, photos and wording below are PLACEHOLDERS — the Facebook page does
// not list the school's chairman or principal. Replace them with the real ones.
// ─────────────────────────────────────────────────────────────────────────────
export const leaders: Record<LeaderMessage["slug"], LeaderMessage> = {
  "ceo-message": {
    slug: "ceo-message",
    pageTitle: "CEO's Message",
    heading: "Message from Chairman",
    name: "Chairman's name (to be added)",
    role: "Chairman",
    // Add a photo, e.g. "/images/leaders/chairman.jpg"
    photo: null,
    paragraphs: [
      "It is a matter of great pride and joy to introduce Holy Dream Academy — a place where learning, growth and character-building come together. Since our founding in 2023 at Chhengarchar, we have remained committed to quality education that nurtures both the mind and the heart.",
      "Our school is run with a blend of modern, Islamic and digital learning. We want every child to grow in knowledge, good manners and faith, and to become confident with the technology of today's world.",
      "We believe that education goes beyond textbooks. It is about shaping confident, curious and responsible individuals who are prepared to face the challenges of an ever-changing world. Our dedicated teachers work to create an inspiring environment where students are encouraged to explore, question and achieve their best.",
      "Alongside academics, we place strong emphasis on values, discipline, creativity and life skills. With the support of parents and the enthusiasm of our students, we strive to keep growing as a community of learners.",
    ],
    other: { label: "Principal's Message", href: "/about/principal-message" },
  },
  "principal-message": {
    slug: "principal-message",
    pageTitle: "Principal's Message",
    heading: "Message from Principal",
    name: "Principal's name (to be added)",
    role: "Principal",
    // Add a photo, e.g. "/images/leaders/principal.jpg"
    photo: null,
    paragraphs: [
      "Dear students, parents and well-wishers, welcome to Holy Dream Academy.",
      "Education is more than learning from textbooks — it is a journey of discovery, personal growth and lifelong learning. From Play to Class Five our lessons are in English Medium, and Classes Six and Seven follow the English Version, with Islamic values and digital skills woven into school life.",
      "Our teachers know each child well. Through effective teaching, regular assessment and caring guidance, we help every learner move forward at the right pace. We want our students to feel valued, to express their ideas confidently, to ask questions freely and to respect different perspectives.",
      "Alongside academics, we give equal importance to discipline, punctuality and good manners. Our co-curricular activities — presentations, recitation, art and cultural programmes — give every child the chance to shine beyond the classroom.",
      "I thank our parents for their continued cooperation and encourage them to stay in regular contact with the class teachers. Together, let us build a future where knowledge inspires excellence, character guides success, and every learner has the opportunity to shine.",
    ],
    other: { label: "CEO's Message", href: "/about/ceo-message" },
  },
};
