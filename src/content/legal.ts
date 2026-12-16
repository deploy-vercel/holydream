/**
 * Legal documents. Section bodies support a tiny markdown subset:
 *   **bold**, [link text](/path), paragraphs separated by a blank line,
 *   and lists where every line starts with "- ".
 */

export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { id: string; heading: string; body: string }[];
};

export const legalDocs: LegalDoc[] = [
  {
    "slug": "termsofuse",
    "title": "Terms of Use",
    "description": "The rules for using the Holy Dream Academy website.",
    "updated": "1 January 2026",
    "sections": [
      {
        "id": "acceptance-of-these-terms-1",
        "heading": "Acceptance of these terms",
        "body": "By using this website you agree to these Terms of Use and to our [Privacy Policy](/legal/appprivacypolicy). If you do not agree, please do not use the site."
      },
      {
        "id": "acceptable-use-2",
        "heading": "Acceptable use",
        "body": "You agree not to:\n\n- break the law or anyone else’s rights while using the site;\n- try to access accounts, data or parts of the site you are not allowed to;\n- send spam, malware or automated traffic that harms the site;\n- copy or reuse our content without permission."
      },
      {
        "id": "our-content-3",
        "heading": "Our content",
        "body": "All text, design and code on this website belong to Holy Dream Academy unless stated otherwise."
      },
      {
        "id": "disclaimer-4",
        "heading": "Disclaimer",
        "body": "The website is provided “as is”. We do our best to keep it accurate and available, but we cannot guarantee that it will always be error-free or online."
      },
      {
        "id": "changes-to-these-terms-5",
        "heading": "Changes to these terms",
        "body": "We may update these terms from time to time. The “Last updated” date at the top shows when they last changed."
      },
      {
        "id": "contact-us-6",
        "heading": "Contact us",
        "body": "Questions about this policy? Email **holydreamacademy@gmail.com** or use the [contact form](/contact). Postal address: Chhengarchar Bazar, Matlab Uttar, Chandpur, Bangladesh. Phone: 01965-571547."
      }
    ]
  },
  {
    "slug": "appprivacypolicy",
    "title": "Privacy Policy",
    "description": "What information Holy Dream Academy collects and how we use it.",
    "updated": "1 January 2026",
    "sections": [
      {
        "id": "information-we-collect-1",
        "heading": "Information we collect",
        "body": "- **Contact form** — your name, email, phone number (optional) and message.\n- **Visit statistics** — the page you opened, where you came from, your browser, IP address and approximate country.\n- **Dashboard accounts** — for administrators only: name, email, sign-in times and devices."
      },
      {
        "id": "how-we-use-it-2",
        "heading": "How we use it",
        "body": "We use this information only to answer your messages, keep the site secure and understand how the site is used. We do not sell your data."
      },
      {
        "id": "how-long-we-keep-it-3",
        "heading": "How long we keep it",
        "body": "Sign-in and activity logs are deleted automatically after 180 days. Contact messages are kept until they are no longer needed."
      },
      {
        "id": "your-rights-4",
        "heading": "Your rights",
        "body": "You can ask us to see, correct or delete the information we hold about you by contacting us."
      },
      {
        "id": "contact-us-5",
        "heading": "Contact us",
        "body": "Questions about this policy? Email **holydreamacademy@gmail.com** or use the [contact form](/contact). Postal address: Chhengarchar Bazar, Matlab Uttar, Chandpur, Bangladesh. Phone: 01965-571547."
      }
    ]
  },
  {
    "slug": "cookiepolicy",
    "title": "Cookie Policy",
    "description": "The cookies and browser storage this website uses.",
    "updated": "1 January 2026",
    "sections": [
      {
        "id": "what-we-use-1",
        "heading": "What we use",
        "body": "- **Session cookie** (\"token\") — keeps administrators signed in to the dashboard. Strictly necessary.\n- **Theme preference** — remembers light or dark mode in your browser.\n- **Visit flag** — makes sure one visit is counted only once per browser session.\n\nWe do not use advertising or third-party tracking cookies."
      },
      {
        "id": "controlling-cookies-2",
        "heading": "Controlling cookies",
        "body": "You can delete or block cookies in your browser settings. The public pages keep working; the dashboard needs the session cookie to sign in."
      },
      {
        "id": "contact-us-3",
        "heading": "Contact us",
        "body": "Questions about this policy? Email **holydreamacademy@gmail.com** or use the [contact form](/contact). Postal address: Chhengarchar Bazar, Matlab Uttar, Chandpur, Bangladesh. Phone: 01965-571547."
      }
    ]
  },
  {
    "slug": "refundpolicy",
    "title": "Refund Policy",
    "description": "How refunds work for fees paid to Holy Dream Academy.",
    "updated": "1 January 2026",
    "sections": [
      {
        "id": "eligibility-1",
        "heading": "Eligibility",
        "body": "Admission fees, session fees and monthly tuition fees paid to the school are normally not refundable.\n\nIf a fee was paid twice or more than the amount due by mistake, the extra amount is refunded or adjusted against the next payment."
      },
      {
        "id": "how-to-request-a-refund-2",
        "heading": "How to request a refund",
        "body": "Submit a written application to the accounts office with the student’s name, class, ID, the date of payment and the money receipt or transaction reference."
      },
      {
        "id": "processing-time-3",
        "heading": "Processing time",
        "body": "Approved refunds are paid back by the accounts office or adjusted against the next fee, normally within 15 working days of approval."
      },
      {
        "id": "contact-us-4",
        "heading": "Contact us",
        "body": "Questions about this policy? Email **holydreamacademy@gmail.com** or use the [contact form](/contact). Postal address: Chhengarchar Bazar, Matlab Uttar, Chandpur, Bangladesh. Phone: 01965-571547."
      }
    ]
  }
];

export const getLegalDoc = (slug: string) => legalDocs.find((d) => d.slug === slug);
