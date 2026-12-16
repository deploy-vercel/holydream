/**
 * Campus information: book lists, holidays and the academic calendar.
 * Dates use ISO format (YYYY-MM-DD). Day counts, weekdays, totals and the
 * month-by-month calendar are all calculated automatically from this data.
 */

export const campusPage = {
  title: "Campus",
  subtitle: "Everything students and parents need to plan the school year.",
  eyebrow: "Plan the year",
  heading: "Campus Information",
  cards: [
    { icon: "books", title: "Books", text: "Class-wise list of textbooks and school-selected books.", href: "/campus/books" },
    { icon: "umbrella", title: "List of Holidays", text: "National, religious and school holidays of the session.", href: "/campus/holidays" },
    { icon: "calendar", title: "Academic Calendar", text: "Examinations, events, meetings and vacations, month by month.", href: "/campus/academic-calendar" },
  ],
} as const;

/** Weekly holidays (0 = Sunday … 5 = Friday, 6 = Saturday). */
export const weeklyHolidays = { days: [5, 6], label: "Friday & Saturday" };

export type BookSource = "NCTB" | "School";
export type BookGroup = { level: string; classes: { name: string; books: { title: string; source: BookSource }[] }[] };

export const bookLists: BookGroup[] = [
  {
    "level": "Pre-Primary",
    "classes": [
      {
        "name": "Play Group",
        "books": [
          {
            "title": "English Alphabet & Phonics",
            "source": "School"
          },
          {
            "title": "Bangla Bornomala",
            "source": "School"
          },
          {
            "title": "Numbers (1–20)",
            "source": "School"
          },
          {
            "title": "Rhymes & Poems",
            "source": "School"
          },
          {
            "title": "Drawing & Colouring",
            "source": "School"
          }
        ]
      },
      {
        "name": "Nursery",
        "books": [
          {
            "title": "English Reading & Writing",
            "source": "School"
          },
          {
            "title": "Bangla Reading & Writing",
            "source": "School"
          },
          {
            "title": "Mathematics (Numbers 1–50)",
            "source": "School"
          },
          {
            "title": "Rhymes & Poems",
            "source": "School"
          },
          {
            "title": "General Knowledge",
            "source": "School"
          },
          {
            "title": "Drawing & Colouring",
            "source": "School"
          }
        ]
      },
      {
        "name": "KG",
        "books": [
          {
            "title": "English Reader & Grammar",
            "source": "School"
          },
          {
            "title": "Bangla Reader",
            "source": "School"
          },
          {
            "title": "Mathematics (Numbers 1–100)",
            "source": "School"
          },
          {
            "title": "Rhymes & Poems",
            "source": "School"
          },
          {
            "title": "General Knowledge",
            "source": "School"
          },
          {
            "title": "Drawing & Colouring",
            "source": "School"
          }
        ]
      }
    ]
  },
  {
    "level": "Primary",
    "classes": [
      {
        "name": "Class I – II",
        "books": [
          {
            "title": "English For Today",
            "source": "NCTB"
          },
          {
            "title": "Amar Bangla Boi",
            "source": "NCTB"
          },
          {
            "title": "Primary Mathematics",
            "source": "NCTB"
          },
          {
            "title": "English Grammar",
            "source": "School"
          },
          {
            "title": "General Knowledge",
            "source": "School"
          },
          {
            "title": "Drawing",
            "source": "School"
          }
        ]
      },
      {
        "name": "Class III – V",
        "books": [
          {
            "title": "English For Today",
            "source": "NCTB"
          },
          {
            "title": "Amar Bangla Boi",
            "source": "NCTB"
          },
          {
            "title": "Primary Mathematics",
            "source": "NCTB"
          },
          {
            "title": "Primary Science",
            "source": "NCTB"
          },
          {
            "title": "Bangladesh and Global Studies",
            "source": "NCTB"
          },
          {
            "title": "Religion & Moral Education",
            "source": "NCTB"
          },
          {
            "title": "English Grammar & Composition",
            "source": "School"
          },
          {
            "title": "Bangla Grammar",
            "source": "School"
          }
        ]
      }
    ]
  },
  {
    "level": "Junior",
    "classes": [
      {
        "name": "Class VI – VII",
        "books": [
          {
            "title": "English For Today",
            "source": "NCTB"
          },
          {
            "title": "English Grammar and Composition",
            "source": "NCTB"
          },
          {
            "title": "Bangla Sahitya (Charupath)",
            "source": "NCTB"
          },
          {
            "title": "Bangla Bhashar Byakaran",
            "source": "NCTB"
          },
          {
            "title": "Mathematics",
            "source": "NCTB"
          },
          {
            "title": "Science",
            "source": "NCTB"
          },
          {
            "title": "Bangladesh and Global Studies",
            "source": "NCTB"
          },
          {
            "title": "Information and Communication Technology",
            "source": "NCTB"
          },
          {
            "title": "Religion & Moral Education",
            "source": "NCTB"
          },
          {
            "title": "Agriculture Studies / Home Science",
            "source": "NCTB"
          },
          {
            "title": "Work and Life Oriented Education",
            "source": "NCTB"
          },
          {
            "title": "Physical Education & Health",
            "source": "NCTB"
          },
          {
            "title": "Arts and Crafts",
            "source": "NCTB"
          }
        ]
      }
    ]
  }
];

export type Holiday = {
  title: string;
  category: "National" | "Religious" | "School";
  start: string;
  end?: string;
  tentative: boolean;
  /** "holiday" = single holiday (rose), "vacation" = multi-day break (violet) */
  kind: "holiday" | "vacation";
};

export const holidays: Holiday[] = [
  {
    "title": "Shab-e-Barat",
    "category": "Religious",
    "start": "2027-01-24",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Shaheed Day & International Mother Language Day",
    "category": "National",
    "start": "2027-02-21",
    "tentative": false,
    "kind": "holiday"
  },
  {
    "title": "Shab-e-Qadr",
    "category": "Religious",
    "start": "2027-03-05",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Eid-ul-Fitr vacation",
    "category": "Religious",
    "start": "2027-03-07",
    "end": "2027-03-16",
    "tentative": true,
    "kind": "vacation"
  },
  {
    "title": "Independence & National Day",
    "category": "National",
    "start": "2027-03-26",
    "tentative": false,
    "kind": "holiday"
  },
  {
    "title": "Pohela Boishakh (Bangla New Year)",
    "category": "National",
    "start": "2027-04-14",
    "tentative": false,
    "kind": "holiday"
  },
  {
    "title": "May Day",
    "category": "National",
    "start": "2027-05-01",
    "tentative": false,
    "kind": "holiday"
  },
  {
    "title": "Eid-ul-Adha vacation",
    "category": "Religious",
    "start": "2027-05-14",
    "end": "2027-05-22",
    "tentative": true,
    "kind": "vacation"
  },
  {
    "title": "Buddha Purnima",
    "category": "Religious",
    "start": "2027-05-20",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Holy Ashura",
    "category": "Religious",
    "start": "2027-06-15",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Eid-e-Miladunnabi",
    "category": "Religious",
    "start": "2027-08-15",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Janmashtami",
    "category": "Religious",
    "start": "2027-08-25",
    "tentative": true,
    "kind": "holiday"
  },
  {
    "title": "Durga Puja vacation",
    "category": "Religious",
    "start": "2027-10-10",
    "end": "2027-10-14",
    "tentative": true,
    "kind": "vacation"
  },
  {
    "title": "Winter vacation",
    "category": "School",
    "start": "2027-12-15",
    "end": "2027-12-31",
    "tentative": false,
    "kind": "vacation"
  },
  {
    "title": "Victory Day",
    "category": "National",
    "start": "2027-12-16",
    "tentative": false,
    "kind": "holiday"
  },
  {
    "title": "Christmas Day",
    "category": "Religious",
    "start": "2027-12-25",
    "tentative": false,
    "kind": "holiday"
  }
];

export type CalendarEvent = {
  title: string;
  type: "event" | "exam" | "meeting";
  start: string;
  end?: string;
  tentative: boolean;
};

/** Academic events (holidays above are merged in automatically). */
export const calendarEvents: CalendarEvent[] = [
  {
    "title": "New session begins · Book distribution festival",
    "type": "event",
    "start": "2027-01-01",
    "tentative": false
  },
  {
    "title": "Regular classes begin",
    "type": "event",
    "start": "2027-01-03",
    "tentative": false
  },
  {
    "title": "Annual Sports Day",
    "type": "event",
    "start": "2027-02-04",
    "tentative": true
  },
  {
    "title": "Mother Language Day programme",
    "type": "event",
    "start": "2027-02-21",
    "tentative": false
  },
  {
    "title": "Independence Day celebration",
    "type": "event",
    "start": "2027-03-25",
    "tentative": false
  },
  {
    "title": "Pohela Boishakh celebration",
    "type": "event",
    "start": "2027-04-13",
    "tentative": false
  },
  {
    "title": "First Term Examination",
    "type": "exam",
    "start": "2027-04-18",
    "end": "2027-04-27",
    "tentative": true
  },
  {
    "title": "First Term result & parent–teacher meeting",
    "type": "meeting",
    "start": "2027-05-06",
    "tentative": true
  },
  {
    "title": "Half-Yearly Examination",
    "type": "exam",
    "start": "2027-06-20",
    "end": "2027-07-01",
    "tentative": true
  },
  {
    "title": "Half-Yearly result & parent–teacher meeting",
    "type": "meeting",
    "start": "2027-07-15",
    "tentative": true
  },
  {
    "title": "Science fair",
    "type": "event",
    "start": "2027-08-12",
    "tentative": true
  },
  {
    "title": "Inter-class debate competition",
    "type": "event",
    "start": "2027-09-16",
    "tentative": true
  },
  {
    "title": "Second Term Examination",
    "type": "exam",
    "start": "2027-09-26",
    "end": "2027-10-05",
    "tentative": true
  },
  {
    "title": "Cultural programme & art competition",
    "type": "event",
    "start": "2027-11-07",
    "tentative": true
  },
  {
    "title": "Annual Examination",
    "type": "exam",
    "start": "2027-11-14",
    "end": "2027-11-30",
    "tentative": true
  },
  {
    "title": "Annual result & report cards",
    "type": "meeting",
    "start": "2027-12-12",
    "tentative": true
  },
  {
    "title": "Victory Day programme",
    "type": "event",
    "start": "2027-12-15",
    "tentative": false
  }
];

/** Downloadable PDFs stored in /public/documents */
export const campusDocuments = {
  holidaysPdf: "/documents/holidays-2027.pdf",
  calendarPdf: "/documents/academic-calendar-2027.pdf",
};
