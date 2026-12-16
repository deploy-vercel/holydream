/**
 * Administration: leadership, teachers and staff.
 * Photos: put image files in /public/images/staff/ and set `photo`, e.g.
 *   photo: "/images/staff/irin-islam.jpg"
 * Members with `photo: null` show a placeholder avatar.
 */

export const administrationPage = {
  title: "Administration",
  subtitle: "The people who lead, teach and care for our students.",
  eyebrow: "Our people",
  heading: "Leadership & Faculty",
};

export type StaffMember = { name: string; designation: string; qualification?: string; photo: string | null };
export type StaffGroup = { slug: string; title: string; badge: string; description: string; members: StaffMember[] };

/*
 * Add each person like this (photo is optional):
 *   { name: "Full Name", designation: "Assistant Teacher", qualification: "B.Ed", photo: "/images/staff/full-name.jpg" },
 * Groups with no members show a "This list is being updated" message.
 */
export const staffGroups: StaffGroup[] = [
  {
    "slug": "board-of-trustees",
    "title": "Board of Trustees",
    "badge": "Leadership",
    "description": "The Board of Trustees guides the vision, policy and long-term development of Holy Dream Academy.",
    "members": []
  },
  {
    "slug": "management",
    "title": "Managements",
    "badge": "School Management",
    "description": "The management team leads the day-to-day running of the school — academics, administration, accounts and student welfare.",
    "members": []
  },
  {
    "slug": "primary-teachers",
    "title": "Primary School Teachers",
    "badge": "Play – Class V",
    "description": "Our primary branch teachers give children a caring, joyful and strong start in English Medium — from Play to Class V.",
    "members": []
  },
  {
    "slug": "junior-teachers",
    "title": "Junior School Teachers",
    "badge": "Class VI – Class VII",
    "description": "Our high school branch teachers help students in Classes VI and VII build deeper subject knowledge, good study habits and independent learning in English Version.",
    "members": []
  },
  {
    "slug": "support-staff",
    "title": "Support Staff",
    "badge": "Office & Campus Support",
    "description": "Our support staff keep the school running smoothly every day — office, accounts, library, security and campus care.",
    "members": []
  }
];

export const getStaffGroup = (slug: string) => staffGroups.find((g) => g.slug === slug);
