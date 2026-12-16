import type { IconName } from "@/components/icons";

/** Facilities: index cards, home page preview and detail pages. */

export type Facility = {
  slug: string;
  title: string;
  icon: IconName;
  image: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
};

export const facilitiesPage = {
  title: "Facilities",
  subtitle: "Well-equipped spaces and caring support for every learner.",
  eyebrow: "On campus",
  heading: "Our Facilities",
  text: "Everything our students need to learn, explore and grow — safely and happily.",
};

export const facilities: Facility[] = [
  {
    slug: "library",
    title: "Library",
    icon: "book",
    image: "/images/facilities/library.jpg",
    summary: "A quiet, welcoming library with textbooks, story books and reference materials for every age group.",
    paragraphs: [
      "Our library is the heart of reading at Holy Dream Academy. It offers textbooks, English and Bangla story books, encyclopaedias, dictionaries and general-knowledge titles chosen for young readers.",
      "Every class has regular library periods. Students learn how to choose books, borrow and return them responsibly, and develop a lifelong habit of reading for pleasure and for learning.",
    ],
    highlights: [
      "Textbooks and reference books for Play to Class VII",
      "English and Bangla story books",
      "Weekly library periods for each class",
      "Book borrowing for students",
      "Reading corners for junior classes",
      "Annual book festival and reading activities",
    ],
  },
  {
    slug: "laboratory",
    title: "Laboratory",
    icon: "flask",
    image: "/images/facilities/laboratory.jpg",
    summary: "Science laboratory where students turn lessons into hands-on experiments under teacher supervision.",
    paragraphs: [
      "Science is best learned by doing. In our laboratory students carry out practical work in physics, chemistry and biology that brings their textbook lessons to life.",
      "All practical classes are supervised by subject teachers, and students are taught to follow safety rules, record observations carefully and draw their own conclusions.",
    ],
    highlights: [
      "Practical classes for physics, chemistry and biology",
      "Experiments linked to the class syllabus",
      "Teacher-supervised sessions",
      "Safety rules and equipment",
      "Hands-on activities for the junior classes",
      "Science fair projects",
    ],
  },
  {
    slug: "medical",
    title: "Medical",
    icon: "heartbeat",
    image: "/images/facilities/medical.jpg",
    summary: "First-aid and medical support on campus so that every child is cared for during the school day.",
    paragraphs: [
      "The health and safety of our students comes first. The school keeps a first-aid room with basic medical supplies, and staff are ready to look after any student who feels unwell or is injured during the school day.",
      "Parents are informed immediately in case of illness or injury. We encourage parents to keep the school updated about any allergies, medical conditions or medicines their child needs.",
    ],
    highlights: [
      "First-aid room with basic medicines",
      "Immediate care for minor illness and injuries",
      "Parents contacted without delay",
      "Health records kept for each student",
      "Health and hygiene awareness sessions",
      "Rest area for students who feel unwell",
    ],
  },
  {
    slug: "digital-classroom",
    title: "Digital Class Room",
    icon: "teacher",
    image: "/images/facilities/digital-classroom.jpg",
    summary: "Multimedia classrooms that make lessons visual, interactive and easier to understand.",
    paragraphs: [
      "Our digital classrooms are equipped with multimedia projectors and sound systems so teachers can use pictures, videos, animations and presentations in their lessons.",
      "Visual learning helps students understand difficult ideas, keeps lessons engaging and prepares children to learn confidently with technology.",
    ],
    highlights: [
      "Multimedia projector and sound system",
      "Videos, animations and presentations in lessons",
      "Interactive learning activities",
      "Digital content for every subject",
      "Engaging lessons for every class",
      "Comfortable, well-lit classrooms",
    ],
  },
  {
    slug: "computer-lab",
    title: "Computer Lab",
    icon: "laptop",
    image: "/images/facilities/computer-lab.jpg",
    summary: "A computer lab where students learn ICT skills, typing, internet safety and basic programming.",
    paragraphs: [
      "In the computer lab every student gets hands-on practice with computers. Lessons follow the ICT syllabus and build practical digital skills step by step.",
      "Students learn to use word processing and presentation software, search the internet safely and responsibly, and are introduced to basic programming ideas.",
    ],
    highlights: [
      "Hands-on practice for every student",
      "ICT lessons for every class",
      "Typing, documents and presentations",
      "Safe and responsible internet use",
      "Introduction to programming",
      "Supervised by the ICT teacher",
    ],
  },
  {
    slug: "debate-club",
    title: "Debate Club",
    icon: "microphone",
    image: "/images/facilities/debate-club.jpg",
    summary: "A club that builds confident speakers — debate, recitation, public speaking and extempore.",
    paragraphs: [
      "The Debate Club gives students a platform to think critically, express their ideas clearly and listen to different points of view with respect.",
      "Members take part in regular practice sessions, inter-class debates, recitation and public-speaking events, and represent the school in competitions.",
    ],
    highlights: [
      "English and Bangla debate",
      "Public speaking and extempore speech",
      "Recitation and storytelling",
      "Inter-class debate competitions",
      "Training by teacher-moderators",
      "Builds confidence and leadership",
    ],
  },
];

export const getFacility = (slug: string) => facilities.find((f) => f.slug === slug);
