/** Admission pages: levels, steps, documents, rules, transfer and prospectus. */

export const admissionPage = {
  title: "Admission",
  intro:
    "Admission to Holy Dream Academy for Session 2027 is going on from Play to Class Seven — English Medium for Play to Class Five and English Version for Classes Six and Seven. The last date to submit the admission form is 15 December 2026, and the admission test will be held on Friday, 18 December 2026 at 10:00 am. Parents are welcome to visit the school, meet our teachers and see the campus.",
  applyBand: {
    title: "Apply online",
    text: "Submit the admission form from home — the school office will call you.",
    cta: "Online Admission",
    href: "/admission/apply",
  },
  levelsHeading: { eyebrow: "Choose a level", title: "Classes We Offer" },
  quickLinks: [
    { label: "Admission Information", href: "/admission/information" },
    { label: "Rules and Regulations", href: "/admission/rules-and-regulations" },
    { label: "Transfer Procedure", href: "/admission/transfer-procedure" },
    { label: "Prospectus", href: "/admission/prospectus" },
  ],
};

export type AdmissionLevel = {
  slug: "pg-kg" | "class-1-5" | "class-6-7";
  title: string;
  badge: string;
  image: string;
  summary: string;
  classes: string[];
  paragraphs: string[];
  ages: { className: string; age: string }[];
  subjects: string[];
  test: string;
};

export const admissionLevels: AdmissionLevel[] = [
  {
    slug: "pg-kg",
    title: "PG – KG",
    badge: "Pre-Primary",
    image: "/images/school/new-year-celebration.jpg",
    summary:
      "A joyful, caring start to school life through play, stories, rhymes and early reading, writing and numbers.",
    classes: ["Play Group", "Nursery", "KG"],
    paragraphs: [
      "Our pre-primary section (Play Group, Nursery and KG) is taught in English Medium and gives young children a gentle and joyful start to school. Learning happens through play, stories, rhymes, songs, drawing and hands-on activities.",
      "Children build early English and Bangla reading and writing, number sense, fine-motor skills and good habits such as sharing, listening and taking turns — preparing them confidently for Class I.",
    ],
    ages: [
      { className: "Play Group", age: "3+ years" },
      { className: "Nursery", age: "4+ years" },
      { className: "KG", age: "5+ years" },
    ],
    subjects: ["English", "Bangla", "Mathematics", "Rhymes & Poems", "General Knowledge", "Drawing & Colouring"],
    test: "Admission to Play Group is through a short, friendly meeting with the child and parents. Nursery and KG admission includes a simple oral assessment of letters, numbers and rhymes. The Session 2027 admission test is on Friday, 18 December 2026 at 10:00 am.",
  },
  {
    slug: "class-1-5",
    title: "Class I – Class V",
    badge: "Primary",
    image: "/images/school/cultural-programme.jpg",
    summary:
      "Strong foundations in English, Bangla, Mathematics and Science in English Medium, with Islamic values and digital skills.",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    paragraphs: [
      "The primary section (Class I to Class V) is taught in English Medium. Students develop strong foundations in English, Bangla and Mathematics, and are introduced to Science, Bangladesh & Global Studies and Religion & Moral Education, alongside Islamic values and digital skills.",
      "Lessons are activity-based and interactive. Regular class tests, homework and parent–teacher meetings help us track progress and support every child.",
    ],
    ages: [
      { className: "Class I", age: "6+ years" },
      { className: "Class II", age: "7+ years" },
      { className: "Class III", age: "8+ years" },
      { className: "Class IV", age: "9+ years" },
      { className: "Class V", age: "10+ years" },
    ],
    subjects: [
      "English",
      "Bangla",
      "Mathematics",
      "Science",
      "Bangladesh & Global Studies",
      "Religion & Moral Education",
      "Drawing",
      "Physical Education",
    ],
    test: "Admission is based on a written test in English, Bangla and Mathematics followed by a short interview with the student and parents. The Session 2027 admission test is on Friday, 18 December 2026 at 10:00 am.",
  },
  {
    slug: "class-6-7",
    title: "Class VI – Class VII",
    badge: "Junior",
    image: "/images/school/science-lab.jpg",
    summary:
      "Junior classes in English Version that build deeper subject knowledge, good study habits and independent learning.",
    classes: ["Class VI", "Class VII"],
    paragraphs: [
      "Classes VI and VII follow the English Version. Students build deeper subject knowledge across Bangla, English, Mathematics, Science, ICT, Bangladesh & Global Studies and Religion & Moral Education.",
      "Lessons combine regular class work, practical activities and presentations with Islamic values and digital skills, and regular class tests and parent–teacher meetings help every student do their best.",
    ],
    ages: [
      { className: "Class VI", age: "11+ years" },
      { className: "Class VII", age: "12+ years" },
    ],
    subjects: [
      "Bangla",
      "English",
      "Mathematics",
      "Science",
      "ICT",
      "Bangladesh & Global Studies",
      "Religion & Moral Education",
      "Physical Education & Health",
    ],
    test: "Admission is based on a written test in English, Bangla, Mathematics and General Science, followed by an interview. The Session 2027 admission test is on Friday, 18 December 2026 at 10:00 am.",
  },
];

export const getAdmissionLevel = (slug: string) => admissionLevels.find((l) => l.slug === slug);

/** Options of the online admission form. */
export const admissionClasses = admissionLevels.flatMap((l) => l.classes);

export const admissionInfo = {
  eyebrow: "How to apply",
  steps: [
    { title: "Collect the form", text: "Collect the admission form from the school office, or ask for it by phone." },
    {
      title: "Submit the form",
      text: "Submit the completed form with the required documents and the admission-test fee — for Session 2027, by 15 December 2026.",
    },
    {
      title: "Admission test",
      text: "Your child sits for an age-appropriate admission test or assessment — for Session 2027, on Friday, 18 December 2026 at 10:00 am.",
    },
    { title: "Interview", text: "A short meeting with the student and parents/guardians." },
    { title: "Result", text: "Results are announced on the notice board and by phone." },
    {
      title: "Confirm admission",
      text: "Complete admission by paying the admission and monthly fees within the given date.",
    },
  ],
  documents: [
    "Completed admission form",
    "Online birth registration certificate of the student (photocopy)",
    "Four recent passport-size colour photographs of the student",
    "Two passport-size photographs of each parent / guardian",
    "National ID card of both parents (photocopy)",
    "Transfer Certificate (TC) and last report card — for students coming from another school (Class I and above)",
    "Vaccination card — for Play Group to KG",
  ],
  notes: [
    "Seats are limited and given on the basis of the admission test and interview.",
    "Admission and monthly fee details are available at the school office.",
    "Incomplete forms or forms without the required documents will not be accepted.",
    "The decision of the admission committee is final.",
  ],
};

export const rules = {
  eyebrow: "For students & parents",
  intro:
    "These rules help us keep Holy Dream Academy a safe, disciplined and happy place to learn. Every student and parent is expected to read and follow them.",
  sections: [
    {
      title: "Attendance & punctuality",
      items: [
        "Students must arrive at school at least 10 minutes before the first bell.",
        "At least 80% attendance is required to sit for the annual examination.",
        "For any absence, parents must send a written application on the day the student returns.",
        "Students may not leave the campus during school hours without written permission from the Principal or class teacher.",
      ],
    },
    {
      title: "Uniform & appearance",
      items: [
        "Students must wear the complete, clean school uniform with the school ID card every day.",
        "Hair must be neat and tidy; nails kept short and clean.",
        "Jewellery, fashion accessories and coloured shoes are not allowed.",
      ],
    },
    {
      title: "Conduct & discipline",
      items: [
        "Students must be respectful and polite to teachers, staff, guests and fellow students.",
        "Bullying, fighting, using bad language or damaging school property are serious offences.",
        "Mobile phones, smart watches and electronic gadgets are not allowed on campus.",
        "Students are expected to keep the classrooms and campus clean.",
      ],
    },
    {
      title: "Studies & examinations",
      items: [
        "Homework and class work must be completed regularly and on time.",
        "Students must bring the books and materials needed for each day.",
        "Unfair means in any test or examination will lead to cancellation of that examination.",
        "Missed examinations are not normally retaken, except for medical reasons with a doctor’s certificate.",
      ],
    },
    {
      title: "Fees",
      items: [
        "Monthly tuition fees must be paid by the 10th of each month.",
        "A late fee may be charged for payment after the due date.",
        "Students with unpaid dues may not be allowed to sit for examinations.",
        "Fees once paid are not refundable.",
      ],
    },
    {
      title: "Parents & guardians",
      items: [
        "Parents should attend parent–teacher meetings and check the diary and notices regularly.",
        "Only parents or authorised guardians with the guardian card may collect a student.",
        "Any change of address or phone number must be reported to the office immediately.",
        "Parents may meet teachers during the visiting hours fixed by the school.",
      ],
    },
  ],
};

export const transfer = {
  eyebrow: "Transfer Certificate (TC)",
  intro:
    "A Transfer Certificate (TC) is issued when a student leaves Holy Dream Academy to join another school. Students coming to Holy Dream from another school must also bring a TC from their previous school.",
  leavingSteps: [
    {
      title: "Written application",
      text: "The parent / guardian submits a written application to the Principal stating the reason for the transfer.",
    },
    { title: "Clear all dues", text: "All tuition fees and other dues must be paid up to the month of leaving." },
    { title: "Return school items", text: "Return library books, the ID card and any other school property." },
    { title: "TC fee", text: "Pay the Transfer Certificate fee at the accounts office." },
    { title: "Collect the TC", text: "The TC is normally ready within 7 working days of the application." },
  ],
  joiningDocuments: [
    "Transfer Certificate from the previous school (original)",
    "Last examination report card / mark sheet",
    "Online birth registration certificate",
  ],
  notes: [
    "A TC is issued only to the parent / guardian registered with the school.",
    "Duplicate TCs are issued only on a written application with a valid reason.",
  ],
};

export const prospectus = {
  eyebrow: "Online prospectus",
  intro:
    "This online prospectus gives families an overview of Holy Dream Academy — who we are, what we teach and how to join us. A printed copy is available at the school office together with the admission form.",
  image: "/images/school/annual-sports-team.jpg",
  sections: [
    {
      title: "About the school",
      text: "Founded on 18 March 2023 at Chhengarchar Bazar, Matlab Uttar, Chandpur — a school run with a blend of modern, Islamic and digital learning, from Play to Class Seven.",
    },
    {
      title: "Classes offered",
      text: "Pre-primary (Play Group, Nursery, KG) and Primary (Class I–V) in English Medium; Class VI–VII in English Version.",
    },
    {
      title: "Curriculum",
      text: "English Medium from Play to Class Five and English Version for Classes Six and Seven, with Islamic values, digital skills, English language proficiency and activity-based learning.",
    },
    {
      title: "Facilities",
      text: "Library, science laboratory, medical / first-aid room, digital classrooms, computer lab and debate club.",
    },
    {
      title: "Assessment",
      text: "Regular class tests, a half-yearly examination and an annual examination, with report cards and parent–teacher meetings.",
    },
    {
      title: "Co-curricular activities",
      text: "Annual sports, cultural programmes, art competitions, debate, recitation, national-day celebrations and study tours.",
    },
    {
      title: "Admission",
      text: "Session 2027: submit the form by 15 December 2026; admission test on Friday, 18 December 2026 at 10:00 am. See Admission Information for steps, documents and age guidelines.",
    },
    {
      title: "Contact",
      text: "Phone 01965-571547 · Primary branch 01918373619 · High school branch 01601040435 · Email holydreamacademy@gmail.com.",
    },
  ],
};
