import type { Lang, SectionId } from './config';
import type { ProjectId } from '../data/site';

// House style: no em-dash and no en-dash anywhere in visible copy.
// Every claim here must match something a stranger can open and check.

export type Field = { label: string; value: string; quotes: string[] };

type Dict = {
  htmlLang: string;
  ogLocale: string;
  meta: { title: string; description: string; ogAlt: string };
  a11y: { skip: string; primary: string; lang: string; home: string; details: string };
  nav: Record<SectionId, string>;
  emailMe: string;
  hero: {
    lines: string[];
    intro: string;
    ctaWork: string;
    ctaEmail: string;
    status: string;
    place: string;
    tz: string;
  };
  fields: {
    title: string;
    intro: string;
    items: {
      id: string;
      label: string;
      text: string;
      evidence: { text: string; href?: string }[];
      img: string;
      w: number;
      h: number;
      alt: string;
    }[];
  };
  replay: {
    title: string;
    messageLabel: string;
    message: string;
    recordLabel: string;
    fields: Field[];
    inferred: { label: string; value: string; note: string };
    flag: string;
    waiting: string;
    approve: string;
    stamp: string;
    approved: string;
    again: string;
    caption: string;
    captionLink: string;
  };
  proof: { text: string; link: string; href: 'hackerone' | 'wpMergedSearch' | 'wordpress' | 'ranjapi' }[];
  work: {
    title: string;
    intro: string;
    demo: string;
    source: string;
    all: string;
    items: Record<ProjectId, { kind: string; summary: string; detail: string }>;
    facts: Partial<Record<ProjectId, string[]>>;
  };
  oss: {
    title: string;
    intro: string;
    merged: string;
    inReview: string;
    changes: Record<string, string>;
    note: string;
    profile: string;
  };
  security: {
    title: string;
    intro: string;
    labels: { severity: string; class: string; platform: string; reported: string; status: string };
    sealedTitle: string;
    sealed: string;
    xai: { award: string; summary: string; severity: string; class: string; reported: string; status: string; verify: string };
    onnx: { award: string; summary: string; severity: string; class: string; reported: string; status: string; verify: string };
    toolsTitle: string;
    tools: string[];
  };
  about: {
    title: string;
    lead: string;
    body: string[];
    stepsTitle: string;
    steps: { title: string; text: string }[];
    education: string;
    press: string;
    pressLink: string;
  };
  profile: {
    role: string;
    facts: { label: string; value: string }[];
    ctaLinkedin: string;
    photoAlt: string;
  };
  experience: {
    title: string;
    intro: string;
    items: {
      role: string;
      org: string;
      when: string;
      bullets: string[];
      img?: string;
      w?: number;
      h?: number;
      alt?: string;
      links?: { label: string; href: string }[];
    }[];
  };
  skills: {
    title: string;
    intro: string;
    groups: { label: string; items: string[] }[];
  };
  achievements: {
    title: string;
    intro: string;
    highlights: { title: string; text: string; img: string; w: number; h: number; alt: string; link?: { label: string; href: string } }[];
    mediaTitle: string;
    media: { outlet: string; date: string; headline: string; img: string; href?: string }[];
    read: string;
  };
  certificates: {
    title: string;
    intro: string;
    open: string;
    items: { title: string; issuer: string; date: string; number?: string; img: string; w: number; h: number; alt: string }[];
  };
  contact: {
    title: string;
    text: string;
    copy: string;
    copied: string;
    elsewhere: string;
  };
  footer: string;
};

const MESSAGE =
  'halo kak mau order dong, nama Rina Sari, kirim ke Jl. Melati No.12 Bandung 40123. minta 2 kaos polos hitam size L @85rb sama 1 topi baseball @60rb. bayar transfer BCA. tolong dikirim besok ya. wa 0812-3456-7890 makasih';

const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  meta: {
    title: 'Aldo Rizona, law graduate and security researcher',
    description:
      'Law graduate (S.H.) in Padang, Indonesia, working on security research and AI tools. A $2,500 bounty from X/xAI, 7 pull requests merged into WordPress, and AI tools that quote their sources.',
    ogAlt: 'Aldo Rizona, law graduate who researches application security and builds work tools with AI, with his portrait.',
  },
  a11y: {
    skip: 'Skip to content',
    primary: 'Sections',
    lang: 'Language',
    home: 'Aldo Rizona, back to top',
    details: 'Show details',
  },
  nav: {
    fields: 'Focus',
    about: 'Profile',
    experience: 'Experience',
    work: 'Projects',
    security: 'Security',
    'open-source': 'Open source',
    achievements: 'Achievements',
    certificates: 'Certificates',
  },
  emailMe: 'Email me',
  hero: {
    lines: ['Aldo', 'Rizona'],
    intro:
      'Trained in Constitutional Law, I read regulations closely and map compliance risk, in documents and in digital systems. I have hands-on experience at a religious court and a law office, take part in bug bounty programs, and use AI to automate work.',
    ctaWork: 'See experience',
    ctaEmail: 'Email me',
    status: 'Open to work',
    place: 'Padang',
    tz: 'WIB',
  },
  fields: {
    title: 'What I work on',
    intro: 'Each file holds what I did and where you can check it.',
    items: [
      {
        id: 'law',
        label: 'Law and compliance',
        text: 'Field practice at the Religious Court of Solok and an internship at the An-Najda Consultant law office. The habit I carry from law into every job: read the rules and look for what they forgot to cover.',
        evidence: [
          { text: 'Court practice certificate, Pengadilan Agama Solok (2025)', href: '#certificates' },
          { text: 'Advocate internship certificate No. 004/KH-AC/X-2024', href: '#certificates' },
          { text: 'Bachelor of Laws (S.H.), Constitutional Law, UIN Imam Bonjol Padang, GPA 3.40' },
        ],
        img: '/img/cert-pasolok',
        w: 1100,
        h: 778,
        alt: 'Internship and judicial practice certificate from Pengadilan Agama Solok.',
      },
      {
        id: 'security',
        label: 'Application security',
        text: 'I test access control in web applications and report what I find through official bug bounty programs.',
        evidence: [
          { text: 'US$2,500 bounty from X/xAI for an IDOR in Grok (HackerOne, January 2026)', href: '#security' },
          { text: 'Denial-of-service report on ONNX, published on huntr (December 2025)', href: '#security' },
        ],
        img: '/img/exp-bugbounty',
        w: 900,
        h: 689,
        alt: 'HackerOne record of the resolved Grok report.',
      },
      {
        id: 'ai',
        label: 'AI and automation',
        text: 'I write the spec, direct AI agents to write the code, then test and fix the result until it is ready to use.',
        evidence: [
          { text: 'ranjapi.com, the halal traceability platform of a national finalist team at OASE III PTKIN 2026', href: '#work' },
          { text: 'Rapikan and handoff, tools that wait for a person to approve before they act', href: '#work' },
          { text: '8 pull requests merged into WordPress Presence API and TestSprite CLI', href: '#open-source' },
          { text: 'Six websites for small local businesses (2025)' },
        ],
        img: '/img/proj-ranjapi',
        w: 1000,
        h: 625,
        alt: 'The RANJAPI halal traceability platform.',
      },
      {
        id: 'speaking',
        label: 'Speaking',
        text: 'I deliver training on using AI for academic writing at the Faculty of Islamic Economics and Business, UIN Imam Bonjol Padang.',
        evidence: [
          { text: 'Two sessions on 17 and 19 November 2026, with more than 100 and about 80 participants' },
          { text: 'Speaker certificate from the Islamic Accounting Study Program (B.808/Un.13/FEBI/PP.00.9/12/2026)', href: '#certificates' },
          { text: 'Material on responsible AI governance, prepared for a FEBI lecturer to deliver' },
        ],
        img: '/shots/talk-febi-2026',
        w: 550,
        h: 625,
        alt: 'Aldo Rizona speaking in front of a slide titled AI sebagai Asisten Mahasiswa.',
      },
    ],
  },
  replay: {
    title: 'Rapikan, replayed',
    messageLabel: 'Incoming WhatsApp order',
    message: MESSAGE,
    recordLabel: 'Structured record',
    fields: [
      { label: 'Customer', value: 'Rina Sari', quotes: ['nama Rina Sari'] },
      { label: 'Items', value: 'Kaos polos hitam (L) × 2, Topi baseball × 1', quotes: ['2 kaos polos hitam size L', '1 topi baseball'] },
      { label: 'Deliver to', value: 'Jl. Melati No.12, Bandung 40123', quotes: ['kirim ke Jl. Melati No.12 Bandung 40123'] },
      { label: 'Payment', value: 'Bank transfer (BCA)', quotes: ['bayar transfer BCA'] },
      { label: 'Ship', value: 'Tomorrow', quotes: ['tolong dikirim besok'] },
    ],
    inferred: { label: 'Total', value: 'Rp230.000', note: 'Inferred from line items, not stated' },
    flag: 'No delivery fee in the message. Ask before confirming.',
    waiting: 'Waiting for a person. Nothing has been sent.',
    approve: 'Approve record',
    stamp: 'Approved',
    approved: 'Approved by a person. Rapikan never sends anything on its own.',
    again: 'Replay',
    caption: 'A replay of Rapikan’s sample order, scripted on this page. Point at a field to see its source.',
    captionLink: 'Try the live tool',
  },
  proof: [
    { text: 'National finalist at OASE III PTKIN 2026 with Team RANJAPI.', link: 'ranjapi.com', href: 'ranjapi' },
    { text: '$2,500 bounty from X/xAI for a High-severity access-control report.', link: 'HackerOne profile', href: 'hackerone' },
    { text: '7 pull requests merged into WordPress Presence API.', link: 'See them on GitHub', href: 'wpMergedSearch' },
    { text: 'Listed as a contributor to the Presence API plugin on WordPress.org.', link: 'WordPress.org profile', href: 'wordpress' },
  ],
  work: {
    title: 'Projects',
    intro: 'Things I built that you can open. Most have public source code, and several run live in your browser.',
    demo: 'Live demo',
    source: 'Source code',
    all: 'All repositories on GitHub',
    items: {
      ranjapi: {
        kind: 'Halal traceability platform',
        summary: 'Built for Team RANJAPI at OASE III PTKIN 2026. Each batch carries a QR code that opens its ingredients and production record.',
        detail:
          'Batch QR verification, forward and backward tracing of ingredients, recall simulation, and a SHA-256 hash chain that applies a basic blockchain principle to show when a record has been changed. Live at ranjapi.com.',
      },
      handoff: {
        kind: 'Open-source AI browser agent',
        summary: 'You log in yourself, a Claude agent drives the browser, and anything sensitive waits for your approval.',
        detail:
          'It works from screenshots and indexed page elements instead of hand-written selectors. New actions are plain decorated functions. Approval runs in four modes, from paranoid to dry-run. MIT licensed, 34 automated tests, and it ships a Claude Code skill.',
      },
      rapikan: {
        kind: 'Applied-LLM tool',
        summary: 'Turns messy business text into structured records. Every field quotes its source, gaps are flagged, and a person approves.',
        detail:
          'Six workflows, from WhatsApp orders and support tickets to receipts. It runs in the page with no backend, and your API key never leaves your browser. The replay at the top of this page uses its sample order.',
      },
      injectlab: {
        kind: 'Prompt-injection training range',
        summary: 'Attack a simulated assistant. Its defence layers tell you what they caught, so you learn to diagnose instead of copying payloads.',
        detail: 'Runs offline in the browser, with levels, hints and a cheat sheet of technique families.',
      },
      ledgerline: {
        kind: 'Invoice studio',
        summary: 'Build an invoice and print a clean PDF without uploading anything.',
        detail: 'One HTML file, no dependencies, works offline. Saved clients stay on your device.',
      },
      securetask: {
        kind: 'Security-first REST API',
        summary: 'A FastAPI backend that shows how I handle authentication and access control.',
        detail:
          'JWT with separate access and refresh tokens, per-object authorization, login rate limiting, and a pytest suite that includes a cross-account test. OpenAPI docs are generated automatically.',
      },
      quickops: {
        kind: 'Ops automation kit',
        summary: 'Outreach, reply monitoring and delivery workflows for a one-person shop.',
        detail: 'Python and the Gmail API, wired together so one operator can run like a small team.',
      },
    },
    facts: {
      handoff: ['Log in yourself.', 'Hand the browser to an AI.', 'Approve before it acts.', 'Modes: gated, paranoid, dry-run, yolo'],
      rapikan: ['Every field quotes its source.', 'Gaps are flagged, not invented.', 'A person approves.', 'Six workflows, no backend'],
      securetask: ['JWT access and refresh tokens', 'Passwords hashed with bcrypt', 'Other users’ tasks return 404', 'Login: 5 tries per minute per IP', 'OpenAPI docs at /docs'],
      quickops: ['Outreach', 'Reply monitoring', 'Delivery workflows', 'Gmail API'],
    },
  },
  oss: {
    title: 'Code maintainers kept',
    intro:
      'Pull requests to projects I don’t own, each reviewed by someone with no reason to be generous. Seven landed in WordPress’s Presence API, and WordPress.org lists me as a contributor to the plugin.',
    merged: 'Merged',
    inReview: 'In review',
    changes: {
      '#213': 'Store presence data as longtext and compare the schema version as an integer.',
      '#240': 'Add test coverage for cron scheduling.',
      '#258': 'Delete expired presence rows by key in bounded passes.',
      '#436': 'Run the Jest unit tests in CI.',
      '#719': 'Show client_id and expiry in the DB viewer.',
      '#760': 'Move the debugger and DB viewer into a presence-debugger plugin.',
      '#774': 'Let a site switch off the Active Posts dashboard widget.',
      '#48': 'Bound cursor loops in pagination without dropping empty pages.',
      '#13324': 'Align the line height of the update details toggle.',
      '#1335': 'Fix an IndexError crash in the datetime parser on malformed format strings.',
    },
    note: 'Two are still open. They are shown as open, not rounded up.',
    profile: 'WordPress.org profile',
  },
  security: {
    title: 'Security findings',
    intro: 'I report through official channels. Most audits find nothing. These two found something.',
    labels: { severity: 'Severity', class: 'Class', platform: 'Platform', reported: 'Reported', status: 'Status' },
    sealedTitle: 'Sealed',
    sealed: 'The program lets me say the bounty exists, not how the weakness works. The details stay sealed.',
    xai: {
      award: '$2,500 bounty',
      summary: 'A High-severity access-control flaw on the X/xAI Grok surface, reported through HackerOne, triaged, escalated and rewarded.',
      severity: 'High, CVSS 7.5',
      class: 'Broken access control (IDOR)',
      reported: 'January 2026',
      status: 'Resolved',
      verify: 'Verify on HackerOne',
    },
    onnx: {
      award: 'Publicly disclosed',
      summary:
        'A denial-of-service in the ONNX specification. The Expand operator never bounds its output size, so a model of about 183 bytes can ask the runtime for roughly 300 TB of memory and crash services that load models automatically.',
      severity: 'Medium, CVSS 5.5',
      class: 'CWE-400, uncontrolled resource consumption',
      reported: 'December 2025',
      status: 'Public on huntr',
      verify: 'Read the report on huntr',
    },
    toolsTitle: 'Tools I test with',
    tools: ['Burp Suite', 'Postman', 'Docker'],
  },
  about: {
    title: 'I read systems the way I read statutes.',
    lead: 'I graduated in Constitutional Law from UIN Imam Bonjol Padang. Law trained one habit I use every day: read a rule to find what it forgot to say.',
    body: [
      'The article that omits a condition. The definition drawn too narrowly. The procedure that never says who verifies. Software reads the same way. An API is a set of rules about who may reach what, and an AI agent is a set of rules about what it may do without asking.',
      'That is why the tools I build quote their evidence and stop for a person before acting. It is also how I found the bug X/xAI paid for. All of it is self-taught, and built from Padang.',
    ],
    stepsTitle: 'How I work',
    steps: [
      { title: 'Write the spec', text: 'What the tool must do, what it must never do, and how we will know it works.' },
      { title: 'Direct the agents', text: 'AI coding agents write much of the code, inside that spec.' },
      { title: 'Review and test', text: 'I read the changes, run the tests, and try to break it.' },
      { title: 'Ship and own it', text: 'If it fails in production, that is on me, not the model.' },
    ],
    education: 'Sarjana Hukum (S.H.), Constitutional Law, UIN Imam Bonjol Padang. Graduated 2026.',
    press: 'ReWork Academy told the story of a constitutional-law student who found a Grok vulnerability.',
    pressLink: 'Read the feature',
  },
  profile: {
    role: 'Law graduate who researches application security and builds work tools with AI.',
    facts: [
      { label: 'Based in', value: 'Padang, West Sumatra, Indonesia' },
      { label: 'Education', value: 'S.H., Constitutional Law, UIN Imam Bonjol Padang, 2026' },
      { label: 'GPA', value: '3.40 / 4.00' },
      { label: 'Focus', value: 'Compliance, data protection, security research, AI and automation' },
    ],
    ctaLinkedin: 'LinkedIn',
    photoAlt: 'Formal portrait of Aldo Rizona.',
  },
  experience: {
    title: 'Experience',
    intro: 'From a courtroom and a law office to security research and technology. Newest first.',
    items: [
      {
        role: 'Speaker, AI for Academic Writing Training',
        org: 'Faculty of Islamic Economics and Business, UIN Imam Bonjol Padang',
        when: '17 and 19 November 2026',
        bullets: [
          'Delivered “AI sebagai Asisten Mahasiswa: Menulis Artikel dan Skripsi dengan Cerdas dan Jujur” (AI as a student’s assistant: writing articles and theses smartly and honestly) in two sessions, with more than 100 and about 80 participants.',
          'The 19 November session was the Scientific Article Writing Training for Islamic Accounting Students, held by the Islamic Accounting Study Program; certificate No. B.808/Un.13/FEBI/PP.00.9/12/2026.',
        ],
        img: '/shots/talk-febi-2026',
        w: 550,
        h: 625,
        alt: 'Aldo Rizona speaking in front of a slide titled AI sebagai Asisten Mahasiswa.',
      },
      {
        role: 'Technology Lead',
        org: 'RANJAPI Research Team, UIN Imam Bonjol Padang',
        when: 'October to November 2026',
        bullets: [
          'Built ranjapi.com, a halal traceability platform with batch QR verification, ingredient tracing, recall simulation, and a SHA-256 hash chain that applies a basic blockchain principle to show when a record has been changed.',
          'National finalist with the team at OASE III PTKIN 2026, UIN Sunan Kalijaga Yogyakarta.',
        ],
        img: '/shots/oase-final-2026',
        w: 540,
        h: 480,
        alt: 'Team RANJAPI presenting to the judges at the OASE III PTKIN 2026 final.',
        links: [{ label: 'ranjapi.com', href: 'https://ranjapi.com' }],
      },
      {
        role: 'Application Security Researcher / Bug Bounty Hunter',
        org: 'Independent',
        when: 'December 2025 to present',
        bullets: [
          'Reported a high-severity access-control flaw (IDOR) in Grok to X/xAI through HackerOne and received a US$2,500 bounty (January 2026).',
          'Identified a denial-of-service (CWE-400) in the ONNX Expand operator and reported it through huntr (December 2025).',
          'Also active on Bugcrowd, using AI to map targets and plan test scenarios.',
        ],
        img: '/img/exp-bugbounty',
        w: 900,
        h: 689,
        alt: 'HackerOne activity page showing the resolved X/xAI report and the US$2,500 bounty.',
        links: [{ label: 'HackerOne profile', href: 'https://hackerone.com/xauud/hacktivity?type=user' }],
      },
      {
        role: 'Website and AI Work-Tool Builder',
        org: 'Independent',
        when: 'September 2025 to present',
        bullets: [
          'Builds digital products with AI coding agents: writing instructions and specs, testing the output, fixing errors, and deciding the final version.',
          'Delivered six websites for small businesses (2025).',
        ],
        img: '/img/exp-ai-builder',
        w: 900,
        h: 562,
        alt: 'Rapikan, an AI tool that turns messy business text into structured data.',
        links: [{ label: 'GitHub', href: 'https://github.com/aldorizona10-glitch' }],
      },
      {
        role: 'Court Internship and Judicial Practice',
        org: 'Religious Court of Solok (Pengadilan Agama Solok), West Sumatra',
        when: '20 January to 21 February 2025',
        bullets: [
          'Supported daily work and learned the service flow through rotations in the one-stop service desk (PTSP), the registry, and the chief judge’s chambers.',
          'Observed mediation and counselling of parties in divorce cases.',
          'Passed the final exam, a mock trial playing judge, clerk, counsel, witness, plaintiff and defendant.',
          'Received a certificate signed by the court’s chief and deputy chief.',
        ],
        img: '/img/cert-pasolok',
        w: 1100,
        h: 778,
        alt: 'Internship and judicial practice certificate from Pengadilan Agama Solok.',
      },
      {
        role: 'Advocate Internship',
        org: 'An-Najda Consultant Law Office (Nelvi Sudirianti, S.HI., M.H. & Partners), Padang',
        when: '15 to 30 July 2024',
        bullets: [
          'Recorded client details and the core issues during legal consultations.',
          'Attended hearings at the Religious Court and the Administrative Court (PTUN) to observe cases and how counsel argues them.',
          'Passed and received a certificate from the head of the office (No. 004/KH-AC/X-2024).',
        ],
        img: '/img/cert-annajda',
        w: 702,
        h: 477,
        alt: 'Advocate internship certificate from Kantor Hukum An-Najda Consultant.',
      },
      {
        role: 'Bachelor of Laws (S.H.), Constitutional Law',
        org: 'Faculty of Sharia, UIN Imam Bonjol Padang',
        when: '2022 to 2026',
        bullets: [
          'GPA 3.40 out of 4.00.',
          'Passed the thesis defense (munaqasyah) on 16 September 2026.',
          'Equipment coordinator for the 51st community service program (KKN) in Kinali, West Pasaman, July to August 2025.',
        ],
      },
    ],
  },
  skills: {
    title: 'Skills, tools and languages',
    intro: 'What I work with. The code is written with AI coding agents under my direction.',
    groups: [
      {
        label: 'Law',
        items: ['Constitutional law', 'Legal research', 'Legal writing', 'Regulatory analysis', 'Compliance', 'Personal data protection'],
      },
      {
        label: 'Security',
        items: ['Application security', 'Vulnerability research', 'Bug bounty', 'Burp Suite', 'Postman', 'Docker'],
      },
      {
        label: 'AI and automation',
        items: ['Artificial intelligence (AI)', 'Large language models (LLM)', 'Automation systems', 'AI agents', 'Prompt engineering', 'Workflow automation', 'Claude', 'Claude API', 'Claude Code', 'ChatGPT', 'OpenAI Codex', 'Google Gemini', 'Google Antigravity', 'DeepSeek', 'OpenCode', '9Router', 'Grok', 'Lovable', 'Kling AI'],
      },
      {
        label: 'Code',
        items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'FastAPI', 'Next.js', 'PostgreSQL', 'MySQL', 'Git', 'GitHub', 'WordPress'],
      },
      { label: 'Office', items: ['Microsoft Word', 'Microsoft Excel', 'Spreadsheets'] },
      { label: 'Languages', items: ['Indonesian (native)', 'English (basic, reading)'] },
    ],
  },
  achievements: {
    title: 'Achievements and press',
    intro: 'Results you can check, and the outlets that covered them.',
    highlights: [
      {
        title: 'National finalist, OASE III PTKIN 2026',
        text: 'Halal Product Technology and Food Security track, with Team RANJAPI. Passed the national preliminary round (results announced 27 October 2026) as one of eight finalist teams, then presented in the final in Yogyakarta. 54 universities took part.',
        img: '/img/ach-oase-penyisihan',
        w: 900,
        h: 762,
        alt: 'Official OASE announcement of the eight teams that passed the preliminary round, including UIN Imam Bonjol Padang.',
        link: { label: 'Tribun Padang coverage', href: 'https://padang.tribunnews.com/sumatera-barat/180386/uin-imam-bonjol-padang-perkenalkan-inovasi-ranjapi-di-ajang-oase-2026' },
      },
      {
        title: 'Credited by Make WordPress Core',
        text: 'Listed in the props of the official post “Presence API: What’s new” (2 October 2026), after 7 pull requests were merged into the official Presence API plugin.',
        img: '/img/ach-wp-props',
        w: 640,
        h: 440,
        alt: 'The Make WordPress Core post Presence API: What’s new.',
        link: { label: 'Read the post', href: 'https://make.wordpress.org/core/2026/10/02/presence-api-whats-new/' },
      },
    ],
    mediaTitle: 'In the press',
    media: [
      { outlet: 'Tribun Padang', date: '7 November 2026', headline: 'UIN Imam Bonjol Padang Perkenalkan Inovasi Ranjapi di Ajang OASE 2026', img: '/img/media-tribunpadang', href: 'https://padang.tribunnews.com/sumatera-barat/180386/uin-imam-bonjol-padang-perkenalkan-inovasi-ranjapi-di-ajang-oase-2026' },
      { outlet: 'KabarMinang.com', date: '6 November 2026', headline: 'Coverage of Team RANJAPI at OASE III PTKIN 2026', img: '/img/media-kabarminang' },
      { outlet: 'Educare.co.id', date: '5 November 2026', headline: 'Limbah Jantung Pisang Disulap Jadi Randang, Inovasi Mahasiswa UIN IB Padang Tembus OASE', img: '/img/media-educare', href: 'https://educare.co.id/limbah-jantung-pisang-disulap-jadi-randang-inovasi-mahasiswa-uin-ib-padang-tembus-oase' },
      { outlet: 'Humas UIN Imam Bonjol Padang', date: '5 November 2026', headline: 'RANJAPI, inovasi mahasiswa UIN IB Padang olah limbah jantung pisang menjadi produk halal', img: '/img/media-humas-uinib' },
      { outlet: 'ReWork Academy (Instagram)', date: '20 July 2026', headline: 'A constitutional-law student who found a Grok vulnerability', img: '/img/media-rework', href: 'https://www.instagram.com/p/DbBAZLeGGv6/' },
    ],
    read: 'Read',
  },
  certificates: {
    title: 'Certificates',
    intro: 'Official documents from the issuers, shown as issued.',
    open: 'Open full size',
    items: [
      { title: 'Speaker, Scientific Article Writing Training for Islamic Accounting Students (Pelatihan Penulisan Artikel Ilmiah Mahasiswa Akuntansi Syariah)', issuer: 'Islamic Accounting Study Program, Faculty of Islamic Economics and Business, UIN Imam Bonjol Padang', date: '19 November 2026', number: 'B.808/Un.13/FEBI/PP.00.9/12/2026', img: '/img/cert-pemateri-aks', w: 1100, h: 778, alt: 'Certificate of appreciation naming Aldo Rizona as speaker at the scientific article writing training for Islamic Accounting students.' },
      { title: 'Finalist, OASE III PTKIN 2026, Halal Product Technology and Food Security', issuer: 'Ministry of Religious Affairs of the Republic of Indonesia', date: '7 November 2026', number: '712/Dt.I.III/PP.01/11/2026', img: '/img/cert-oase', w: 1100, h: 777, alt: 'OASE III PTKIN 2026 finalist certificate for Aldo Rizona.' },
      { title: 'Court Internship and Judicial Practice', issuer: 'Pengadilan Agama Solok', date: '3 March 2025', img: '/img/cert-pasolok', w: 1100, h: 778, alt: 'Internship and judicial practice certificate from Pengadilan Agama Solok.' },
      { title: 'Advocate Internship', issuer: 'Kantor Hukum An-Najda Consultant', date: 'July 2024', number: '004/KH-AC/X-2024', img: '/img/cert-annajda', w: 702, h: 477, alt: 'Advocate internship certificate from Kantor Hukum An-Najda Consultant.' },
    ],
  },
  contact: {
    title: 'Hiring, or have a workflow to automate?',
    text: 'I’m open to roles in compliance, data protection, security research, and AI and automation, remote or in Indonesia, and to freelance projects. Email is the fastest way to reach me.',
    copy: 'Copy email',
    copied: 'Copied',
    elsewhere: 'Elsewhere',
  },
  footer: 'Built with Astro and directed with AI coding agents. Every claim on this page links to a source you can check.',
};

const id: Dict = {
  htmlLang: 'id',
  ogLocale: 'id_ID',
  meta: {
    title: 'Aldo Rizona, Sarjana Hukum dan peneliti keamanan',
    description:
      'Sarjana Hukum (S.H.) di Padang yang menekuni riset keamanan dan tool AI. Bounty $2.500 dari X/xAI, 7 pull request yang di-merge ke WordPress, dan tool AI yang mengutip sumbernya.',
    ogAlt: 'Aldo Rizona, sarjana hukum yang meneliti keamanan aplikasi dan membangun alat kerja dengan AI, beserta fotonya.',
  },
  a11y: {
    skip: 'Lompat ke konten',
    primary: 'Bagian',
    lang: 'Bahasa',
    home: 'Aldo Rizona, kembali ke atas',
    details: 'Lihat detail',
  },
  nav: {
    fields: 'Bidang',
    about: 'Profil',
    experience: 'Pengalaman',
    work: 'Proyek',
    security: 'Keamanan',
    'open-source': 'Open source',
    achievements: 'Prestasi',
    certificates: 'Sertifikat',
  },
  emailMe: 'Kirim email',
  hero: {
    lines: ['Aldo', 'Rizona'],
    intro:
      'Berlatar belakang Hukum Tata Negara, saya terbiasa menelaah peraturan secara cermat dan memetakan risiko kepatuhan, baik pada dokumen maupun sistem digital. Saya berpengalaman praktik di pengadilan agama dan kantor advokat, aktif dalam program <i lang="en">bug bounty</i>, serta memanfaatkan AI untuk mengotomatiskan pekerjaan.',
    ctaWork: 'Lihat pengalaman',
    ctaEmail: 'Kirim email',
    status: 'Terbuka untuk peluang kerja',
    place: 'Padang',
    tz: 'WIB',
  },
  fields: {
    title: 'Bidang yang saya tekuni',
    intro: 'Setiap berkas berisi apa yang saya kerjakan dan tempat buktinya dapat diperiksa.',
    items: [
      {
        id: 'law',
        label: 'Hukum dan kepatuhan',
        text: 'Praktik kerja lapangan di Pengadilan Agama Solok dan magang di Kantor Hukum An-Najda Consultant. Kebiasaan dari ilmu hukum yang saya bawa ke setiap pekerjaan: membaca aturan untuk menemukan hal yang luput diatur.',
        evidence: [
          { text: 'Sertifikat praktik peradilan, Pengadilan Agama Solok (2025)', href: '#certificates' },
          { text: 'Sertifikat magang advokat Nomor 004/KH-AC/X-2024', href: '#certificates' },
          { text: 'Sarjana Hukum (S.H.), Hukum Tata Negara, UIN Imam Bonjol Padang, IPK 3,40' },
        ],
        img: '/img/cert-pasolok',
        w: 1100,
        h: 778,
        alt: 'Sertifikat magang dan praktik peradilan dari Pengadilan Agama Solok.',
      },
      {
        id: 'security',
        label: 'Keamanan aplikasi',
        text: 'Saya menguji kontrol akses pada aplikasi web, lalu melaporkan temuan melalui jalur resmi program <i lang="en">bug bounty</i>.',
        evidence: [
          { text: 'Imbalan US$2.500 dari X/xAI atas kerentanan IDOR pada Grok (HackerOne, Januari 2026)', href: '#security' },
          { text: 'Laporan <i lang="en">denial-of-service</i> pada ONNX, dipublikasikan di huntr (Desember 2025)', href: '#security' },
        ],
        img: '/img/exp-bugbounty',
        w: 900,
        h: 689,
        alt: 'Catatan HackerOne untuk laporan Grok yang sudah selesai.',
      },
      {
        id: 'ai',
        label: 'AI dan otomasi',
        text: 'Saya menyusun spesifikasi, mengarahkan agen AI menulis kode, lalu menguji dan memperbaiki hasilnya hingga siap dipakai.',
        evidence: [
          { text: 'ranjapi.com, platform ketertelusuran halal milik tim finalis nasional OASE III PTKIN 2026', href: '#work' },
          { text: 'Rapikan dan handoff, alat yang menunggu persetujuan manusia sebelum bertindak', href: '#work' },
          { text: 'Delapan <i lang="en">pull request</i> diterima di WordPress Presence API dan TestSprite CLI', href: '#open-source' },
          { text: 'Enam situs web untuk pelaku UMKM (2025)' },
        ],
        img: '/img/proj-ranjapi',
        w: 1000,
        h: 625,
        alt: 'Platform ketertelusuran halal RANJAPI.',
      },
      {
        id: 'speaking',
        label: 'Pemateri',
        text: 'Saya menyampaikan pelatihan pemanfaatan AI untuk penulisan karya ilmiah di Fakultas Ekonomi dan Bisnis Islam, UIN Imam Bonjol Padang.',
        evidence: [
          { text: 'Dua sesi pada 17 dan 19 November 2026, diikuti lebih dari 100 dan sekitar 80 peserta' },
          { text: 'Sertifikat pemateri dari Program Studi Akuntansi Syariah (Nomor B.808/Un.13/FEBI/PP.00.9/12/2026)', href: '#certificates' },
          { text: 'Materi subtema tata kelola AI yang disusun untuk dibawakan dosen FEBI' },
        ],
        img: '/shots/talk-febi-2026',
        w: 550,
        h: 625,
        alt: 'Aldo Rizona menyampaikan materi di depan slide berjudul AI sebagai Asisten Mahasiswa.',
      },
    ],
  },
  replay: {
    title: 'Rapikan, diputar ulang',
    messageLabel: 'Pesanan masuk lewat WhatsApp',
    message: MESSAGE,
    recordLabel: 'Record terstruktur',
    fields: [
      { label: 'Pelanggan', value: 'Rina Sari', quotes: ['nama Rina Sari'] },
      { label: 'Barang', value: 'Kaos polos hitam (L) × 2, Topi baseball × 1', quotes: ['2 kaos polos hitam size L', '1 topi baseball'] },
      { label: 'Kirim ke', value: 'Jl. Melati No.12, Bandung 40123', quotes: ['kirim ke Jl. Melati No.12 Bandung 40123'] },
      { label: 'Pembayaran', value: 'Transfer bank (BCA)', quotes: ['bayar transfer BCA'] },
      { label: 'Pengiriman', value: 'Besok', quotes: ['tolong dikirim besok'] },
    ],
    inferred: { label: 'Total', value: 'Rp230.000', note: 'Dihitung dari rincian barang, tidak disebut' },
    flag: 'Ongkir tidak disebut di pesan. Tanyakan dulu sebelum konfirmasi.',
    waiting: 'Menunggu persetujuan manusia. Belum ada yang dikirim.',
    approve: 'Setujui record',
    stamp: 'Disetujui',
    approved: 'Disetujui oleh manusia. Rapikan tidak pernah mengirim apa pun sendiri.',
    again: 'Putar ulang',
    caption: 'Putar ulang contoh pesanan dari Rapikan, dijalankan di halaman ini. Arahkan ke sebuah kolom untuk melihat sumbernya.',
    captionLink: 'Coba tool aslinya',
  },
  proof: [
    { text: 'Finalis nasional OASE III PTKIN 2026 bersama Tim RANJAPI.', link: 'ranjapi.com', href: 'ranjapi' },
    { text: 'Bounty $2.500 dari X/xAI untuk laporan kontrol akses berseveritas High.', link: 'Profil HackerOne', href: 'hackerone' },
    { text: '7 pull request di-merge ke WordPress Presence API.', link: 'Lihat di GitHub', href: 'wpMergedSearch' },
    { text: 'Tercatat sebagai kontributor plugin Presence API di WordPress.org.', link: 'Profil WordPress.org', href: 'wordpress' },
  ],
  work: {
    title: 'Proyek',
    intro: 'Karya yang bisa dibuka. Sebagian besar kodenya publik, dan beberapa bisa langsung dicoba di browser.',
    demo: 'Demo live',
    source: 'Kode sumber',
    all: 'Semua repositori di GitHub',
    items: {
      ranjapi: {
        kind: 'Platform ketertelusuran halal',
        summary: 'Dibangun untuk Tim RANJAPI di OASE III PTKIN 2026. Setiap batch punya kode QR yang membuka bahan baku dan catatan produksinya.',
        detail:
          'Verifikasi QR per batch, penelusuran bahan baku maju dan mundur, simulasi recall, dan rantai hash SHA-256 yang menerapkan prinsip dasar blockchain untuk menunjukkan bila sebuah catatan diubah. Live di ranjapi.com.',
      },
      handoff: {
        kind: 'Agen browser AI open source',
        summary: 'Anda login sendiri, agen Claude menjalankan browser, dan setiap aksi sensitif menunggu persetujuan Anda.',
        detail:
          'Bekerja dari screenshot dan elemen halaman yang diberi indeks, bukan selector yang ditulis manual. Aksi baru cukup berupa fungsi dengan dekorator. Persetujuan punya empat mode, dari paranoid sampai dry-run. Lisensi MIT, 34 tes otomatis, dan sudah termasuk skill Claude Code.',
      },
      rapikan: {
        kind: 'Tool applied-LLM',
        summary: 'Mengubah teks bisnis yang berantakan jadi record terstruktur. Setiap kolom mengutip sumbernya, yang kosong ditandai, dan manusia yang menyetujui.',
        detail:
          'Enam alur kerja, dari order WhatsApp dan tiket support sampai struk. Berjalan di halaman tanpa backend, dan API key Anda tidak pernah keluar dari browser. Putar ulang di bagian atas halaman ini memakai contoh pesanannya.',
      },
      injectlab: {
        kind: 'Arena latihan prompt injection',
        summary: 'Serang asisten simulasi. Lapisan pertahanannya memberi tahu apa yang mereka tangkap, jadi Anda belajar mendiagnosis, bukan menyalin payload.',
        detail: 'Berjalan offline di browser, dengan level, petunjuk, dan contekan keluarga teknik serangan.',
      },
      ledgerline: {
        kind: 'Studio invoice',
        summary: 'Susun invoice dan cetak PDF yang rapi tanpa mengunggah apa pun.',
        detail: 'Satu berkas HTML, tanpa dependensi, jalan offline. Daftar klien tersimpan di perangkat Anda saja.',
      },
      securetask: {
        kind: 'REST API yang mengutamakan keamanan',
        summary: 'Backend FastAPI yang menunjukkan cara saya menangani autentikasi dan kontrol akses.',
        detail:
          'JWT dengan token akses dan refresh yang terpisah, otorisasi per objek, pembatasan login, dan suite pytest yang mencakup tes lintas akun. Dokumentasi OpenAPI dibuat otomatis.',
      },
      quickops: {
        kind: 'Kit otomasi operasional',
        summary: 'Alur outreach, pemantauan balasan, dan pengiriman untuk usaha yang dijalankan satu orang.',
        detail: 'Python dan Gmail API, dirangkai supaya satu orang bisa bekerja seperti tim kecil.',
      },
    },
    facts: {
      handoff: ['Login sendiri.', 'Serahkan browser ke AI.', 'Setujui sebelum bertindak.', 'Mode: gated, paranoid, dry-run, yolo'],
      rapikan: ['Setiap kolom mengutip sumbernya.', 'Yang kosong ditandai, bukan dikarang.', 'Manusia yang menyetujui.', 'Enam alur kerja, tanpa backend'],
      securetask: ['Token akses dan refresh JWT', 'Password di-hash dengan bcrypt', 'Tugas milik orang lain: 404', 'Login: 5 kali per menit per IP', 'Dokumentasi OpenAPI di /docs'],
      quickops: ['Outreach', 'Pemantauan balasan', 'Alur pengiriman', 'Gmail API'],
    },
  },
  oss: {
    title: 'Kode yang diterima maintainer',
    intro:
      'Pull request ke proyek yang bukan milik saya, masing-masing ditinjau orang yang tidak punya alasan untuk berbaik hati. Tujuh masuk ke Presence API milik WordPress, dan WordPress.org mencatat saya sebagai kontributor plugin tersebut.',
    merged: 'Di-merge',
    inReview: 'Ditinjau',
    changes: {
      '#213': 'Menyimpan data presence sebagai longtext dan membandingkan versi skema sebagai integer.',
      '#240': 'Menambah cakupan tes untuk penjadwalan cron.',
      '#258': 'Menghapus baris presence kedaluwarsa per key dalam batch terbatas.',
      '#436': 'Menjalankan unit test Jest di CI.',
      '#719': 'Menampilkan client_id dan waktu kedaluwarsa di DB viewer.',
      '#760': 'Memindahkan debugger dan DB viewer ke plugin presence-debugger.',
      '#774': 'Memungkinkan situs mematikan widget dasbor Active Posts.',
      '#48': 'Membatasi cursor loop pada paginasi tanpa membuang halaman kosong.',
      '#13324': 'Merapikan tinggi baris tombol detail pembaruan.',
      '#1335': 'Memperbaiki crash IndexError di parser datetime saat format string tidak valid.',
    },
    note: 'Dua masih terbuka. Ditampilkan apa adanya, tidak dibulatkan ke atas.',
    profile: 'Profil WordPress.org',
  },
  security: {
    title: 'Temuan keamanan',
    intro: 'Saya melapor lewat jalur resmi. Sebagian besar audit tidak menemukan apa-apa. Dua ini menemukan sesuatu.',
    labels: { severity: 'Severity', class: 'Kelas', platform: 'Platform', reported: 'Dilaporkan', status: 'Status' },
    sealedTitle: 'Disegel',
    sealed: 'Program hanya mengizinkan saya menyebut bahwa bounty-nya ada, bukan cara kerja kelemahannya. Detailnya tetap tertutup.',
    xai: {
      award: 'Bounty $2.500',
      summary: 'Celah kontrol akses berseveritas High pada Grok milik X/xAI, dilaporkan lewat HackerOne, ditriase, dinaikkan severitasnya, lalu dibayar.',
      severity: 'High, CVSS 7.5',
      class: 'Broken access control (IDOR)',
      reported: 'Januari 2026',
      status: 'Selesai diperbaiki',
      verify: 'Verifikasi di HackerOne',
    },
    onnx: {
      award: 'Sudah dipublikasikan',
      summary:
        'Denial-of-service pada spesifikasi ONNX. Operator Expand tidak pernah membatasi ukuran keluarannya, sehingga model berukuran sekitar 183 byte bisa meminta memori sekitar 300 TB dan membuat layanan yang memuat model otomatis ikut mati.',
      severity: 'Medium, CVSS 5.5',
      class: 'CWE-400, konsumsi sumber daya tak terkendali',
      reported: 'Desember 2025',
      status: 'Publik di huntr',
      verify: 'Baca laporannya di huntr',
    },
    toolsTitle: 'Alat yang saya pakai untuk pengujian',
    tools: ['Burp Suite', 'Postman', 'Docker'],
  },
  about: {
    title: 'Saya membaca sistem seperti membaca undang-undang.',
    lead: 'Saya lulusan Hukum Tata Negara UIN Imam Bonjol Padang. Ilmu hukum menanamkan satu kebiasaan yang saya pakai setiap hari: membaca aturan untuk menemukan apa yang lupa diatur.',
    body: [
      'Pasal yang melewatkan satu kondisi. Definisi yang ditarik terlalu sempit. Prosedur yang tidak pernah menyebut siapa yang memverifikasi. Perangkat lunak dibaca dengan cara yang sama. API adalah aturan tentang siapa boleh menjangkau apa, dan agen AI adalah aturan tentang apa yang boleh ia lakukan tanpa bertanya.',
      'Karena itu tool yang saya bangun selalu mengutip buktinya dan berhenti menunggu manusia sebelum bertindak. Dengan cara yang sama saya menemukan bug yang dibayar X/xAI. Semuanya saya pelajari sendiri, dan dikerjakan dari Padang.',
    ],
    stepsTitle: 'Cara saya bekerja',
    steps: [
      { title: 'Tulis spesifikasi', text: 'Apa yang harus dilakukan tool, apa yang tidak boleh, dan bagaimana kita tahu ia berhasil.' },
      { title: 'Arahkan agen', text: 'Agen AI menulis sebagian besar kodenya, di dalam batas spesifikasi itu.' },
      { title: 'Review dan uji', text: 'Saya membaca perubahannya, menjalankan tes, dan mencoba merusaknya.' },
      { title: 'Rilis dan bertanggung jawab', text: 'Kalau gagal di produksi, itu tanggung jawab saya, bukan modelnya.' },
    ],
    education: 'Sarjana Hukum (S.H.), Hukum Tata Negara, UIN Imam Bonjol Padang. Lulus 2026.',
    press: 'ReWork Academy menceritakan kisah mahasiswa hukum tata negara yang menemukan kerentanan di Grok.',
    pressLink: 'Baca liputannya',
  },
  profile: {
    role: 'Sarjana hukum yang meneliti keamanan aplikasi dan membangun alat kerja dengan AI.',
    facts: [
      { label: 'Domisili', value: 'Padang, Sumatera Barat' },
      { label: 'Pendidikan', value: 'S.H., Hukum Tata Negara, UIN Imam Bonjol Padang, 2026' },
      { label: 'IPK', value: '3,40 / 4,00' },
      { label: 'Fokus', value: 'Kepatuhan, pelindungan data, riset keamanan, AI dan otomasi' },
    ],
    ctaLinkedin: 'LinkedIn',
    photoAlt: 'Foto formal Aldo Rizona.',
  },
  experience: {
    title: 'Pengalaman',
    intro: 'Dari ruang sidang dan kantor advokat sampai riset keamanan dan teknologi. Diurutkan dari yang terbaru.',
    items: [
      {
        role: 'Pemateri Pelatihan Pemanfaatan AI untuk Penulisan Karya Ilmiah',
        org: 'Fakultas Ekonomi dan Bisnis Islam, UIN Imam Bonjol Padang',
        when: '17 dan 19 November 2026',
        bullets: [
          'Membawakan materi “AI sebagai Asisten Mahasiswa: Menulis Artikel dan Skripsi dengan Cerdas dan Jujur” dalam dua sesi, masing-masing diikuti lebih dari 100 dan sekitar 80 peserta.',
          'Sesi 19 November 2026 merupakan Pelatihan Penulisan Artikel Ilmiah Mahasiswa Akuntansi Syariah yang diselenggarakan Program Studi Akuntansi Syariah; bersertifikat Nomor B.808/Un.13/FEBI/PP.00.9/12/2026.',
        ],
        img: '/shots/talk-febi-2026',
        w: 550,
        h: 625,
        alt: 'Aldo Rizona menyampaikan materi di depan slide berjudul AI sebagai Asisten Mahasiswa.',
      },
      {
        role: 'Penanggung Jawab Bidang Teknologi',
        org: 'Tim Riset RANJAPI, UIN Imam Bonjol Padang',
        when: 'Oktober sampai November 2026',
        bullets: [
          'Membangun ranjapi.com, platform ketertelusuran halal dengan verifikasi QR per batch, penelusuran bahan baku, simulasi recall, dan rantai hash SHA-256 yang menerapkan prinsip dasar blockchain untuk mendeteksi perubahan catatan.',
          'Bersama tim menjadi finalis nasional OASE III PTKIN 2026 di UIN Sunan Kalijaga Yogyakarta.',
        ],
        img: '/shots/oase-final-2026',
        w: 540,
        h: 480,
        alt: 'Tim RANJAPI presentasi di depan dewan juri pada final OASE III PTKIN 2026.',
        links: [{ label: 'ranjapi.com', href: 'https://ranjapi.com' }],
      },
      {
        role: 'Peneliti Keamanan Aplikasi / Bug Bounty Hunter',
        org: 'Mandiri',
        when: 'Desember 2025 sampai sekarang',
        bullets: [
          'Melaporkan kerentanan kontrol akses (IDOR) tingkat tinggi pada Grok kepada X/xAI melalui HackerOne dan menerima bounty US$2.500 (Januari 2026).',
          'Mengidentifikasi denial-of-service (CWE-400) pada operator Expand di ONNX dan menyampaikan laporannya melalui huntr (Desember 2025).',
          'Turut berpartisipasi di Bugcrowd, dengan AI sebagai alat bantu pemetaan target dan penyusunan skenario pengujian.',
        ],
        img: '/img/exp-bugbounty',
        w: 900,
        h: 689,
        alt: 'Halaman aktivitas HackerOne yang menampilkan laporan X/xAI yang selesai dan bounty US$2.500.',
        links: [{ label: 'Profil HackerOne', href: 'https://hackerone.com/xauud/hacktivity?type=user' }],
      },
      {
        role: 'Pembuat Website dan Alat Kerja Berbasis AI',
        org: 'Mandiri',
        when: 'September 2025 sampai sekarang',
        bullets: [
          'Membangun produk digital berbantuan agen AI melalui penyusunan instruksi dan spesifikasi, pengujian keluaran, perbaikan kesalahan, serta penentuan versi akhir.',
          'Menyelesaikan enam situs web untuk pelaku UMKM (2025).',
        ],
        img: '/img/exp-ai-builder',
        w: 900,
        h: 562,
        alt: 'Rapikan, alat AI yang mengubah teks bisnis berantakan menjadi data terstruktur.',
        links: [{ label: 'GitHub', href: 'https://github.com/aldorizona10-glitch' }],
      },
      {
        role: 'Magang dan Praktik Peradilan',
        org: 'Pengadilan Agama Solok, Sumatera Barat',
        when: '20 Januari sampai 21 Februari 2025',
        bullets: [
          'Membantu tugas harian dan mempelajari alur pelayanan melalui rotasi di bagian PTSP (Pelayanan Terpadu Satu Pintu), kepaniteraan, dan ruang hakim ketua.',
          'Mengamati proses penasihatan kepada para pihak dalam perkara perceraian.',
          'Menempuh ujian akhir berupa praktik sidang dengan memerankan hakim, panitera, kuasa hukum, saksi, penggugat, dan tergugat.',
          'Memperoleh sertifikat yang ditandatangani Ketua dan Wakil Ketua pengadilan.',
        ],
        img: '/img/cert-pasolok',
        w: 1100,
        h: 778,
        alt: 'Sertifikat magang dan praktik peradilan dari Pengadilan Agama Solok.',
      },
      {
        role: 'Magang Advokat',
        org: 'Kantor Hukum An-Najda Consultant (Nelvi Sudirianti, S.HI., M.H. & Rekan), Kota Padang',
        when: '15 sampai 30 Juli 2024',
        bullets: [
          'Mencatat data dan pokok permasalahan klien selama sesi konsultasi hukum.',
          'Menghadiri persidangan di Pengadilan Agama dan Pengadilan Tata Usaha Negara (PTUN) untuk mengamati jalannya perkara dan cara kuasa hukum beracara.',
          'Dinyatakan lulus dan menerima sertifikat dari pimpinan kantor (Nomor 004/KH-AC/X-2024).',
        ],
        img: '/img/cert-annajda',
        w: 702,
        h: 477,
        alt: 'Sertifikat magang advokat dari Kantor Hukum An-Najda Consultant.',
      },
      {
        role: 'Sarjana Hukum (S.H.), Hukum Tata Negara',
        org: 'Fakultas Syariah, UIN Imam Bonjol Padang',
        when: '2022 sampai 2026',
        bullets: [
          'IPK 3,40 dari 4,00.',
          'Lulus sidang munaqasyah pada 16 September 2026.',
          'Koordinator Perlengkapan KKN Periode ke-51 di Kecamatan Kinali, Kabupaten Pasaman Barat, Juli sampai Agustus 2025.',
        ],
      },
    ],
  },
  skills: {
    title: 'Keahlian, alat, dan bahasa',
    intro: 'Yang saya pakai untuk bekerja. Kodenya ditulis dengan agen AI di bawah arahan saya.',
    groups: [
      {
        label: 'Hukum',
        items: ['Hukum tata negara', 'Riset hukum', 'Penulisan hukum', 'Analisis regulasi', 'Kepatuhan', 'Pelindungan data pribadi'],
      },
      {
        label: 'Keamanan',
        items: ['Keamanan aplikasi', 'Riset kerentanan', 'Bug bounty', 'Burp Suite', 'Postman', 'Docker'],
      },
      {
        label: 'AI dan otomasi',
        items: ['Artificial intelligence (AI)', 'Large language model (LLM)', 'Sistem otomasi (automation system)', 'Agen AI', 'Prompt engineering', 'Otomasi alur kerja', 'Claude', 'Claude API', 'Claude Code', 'ChatGPT', 'OpenAI Codex', 'Google Gemini', 'Google Antigravity', 'DeepSeek', 'OpenCode', '9Router', 'Grok', 'Lovable', 'Kling AI'],
      },
      {
        label: 'Pemrograman',
        items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'FastAPI', 'Next.js', 'PostgreSQL', 'MySQL', 'Git', 'GitHub', 'WordPress'],
      },
      { label: 'Perkantoran', items: ['Microsoft Word', 'Microsoft Excel', 'Spreadsheet'] },
      { label: 'Bahasa', items: ['Indonesia (bahasa ibu)', 'Inggris (dasar, membaca)'] },
    ],
  },
  achievements: {
    title: 'Prestasi dan liputan',
    intro: 'Capaian yang bisa dicek, dan media yang memberitakannya.',
    highlights: [
      {
        title: 'Finalis Nasional OASE III PTKIN 2026',
        text: 'Bidang Teknologi Produk Halal dan Ketahanan Pangan Halal, bersama Tim RANJAPI. Lolos seleksi penyisihan nasional (diumumkan 27 Oktober 2026) sebagai satu dari delapan tim finalis, lalu presentasi di babak final di Yogyakarta. Ajang ini diikuti 54 PTKIN.',
        img: '/img/ach-oase-penyisihan',
        w: 900,
        h: 762,
        alt: 'Pengumuman resmi OASE tentang delapan tim yang lolos seleksi penyisihan, termasuk UIN Imam Bonjol Padang.',
        link: { label: 'Liputan Tribun Padang', href: 'https://padang.tribunnews.com/sumatera-barat/180386/uin-imam-bonjol-padang-perkenalkan-inovasi-ranjapi-di-ajang-oase-2026' },
      },
      {
        title: 'Disebut dalam publikasi resmi Make WordPress Core',
        text: 'Tercantum dalam daftar ucapan terima kasih artikel “Presence API: What’s new” (2 Oktober 2026), setelah 7 pull request diterima di plugin resmi Presence API.',
        img: '/img/ach-wp-props',
        w: 640,
        h: 440,
        alt: 'Artikel Make WordPress Core berjudul Presence API: What’s new.',
        link: { label: 'Baca artikelnya', href: 'https://make.wordpress.org/core/2026/10/02/presence-api-whats-new/' },
      },
    ],
    mediaTitle: 'Liputan media',
    media: [
      { outlet: 'Tribun Padang', date: '7 November 2026', headline: 'UIN Imam Bonjol Padang Perkenalkan Inovasi Ranjapi di Ajang OASE 2026', img: '/img/media-tribunpadang', href: 'https://padang.tribunnews.com/sumatera-barat/180386/uin-imam-bonjol-padang-perkenalkan-inovasi-ranjapi-di-ajang-oase-2026' },
      { outlet: 'KabarMinang.com', date: '6 November 2026', headline: 'Liputan Tim RANJAPI di OASE III PTKIN 2026', img: '/img/media-kabarminang' },
      { outlet: 'Educare.co.id', date: '5 November 2026', headline: 'Limbah Jantung Pisang Disulap Jadi Randang, Inovasi Mahasiswa UIN IB Padang Tembus OASE', img: '/img/media-educare', href: 'https://educare.co.id/limbah-jantung-pisang-disulap-jadi-randang-inovasi-mahasiswa-uin-ib-padang-tembus-oase' },
      { outlet: 'Humas UIN Imam Bonjol Padang', date: '5 November 2026', headline: 'RANJAPI, inovasi mahasiswa UIN IB Padang olah limbah jantung pisang menjadi produk halal', img: '/img/media-humas-uinib' },
      { outlet: 'ReWork Academy (Instagram)', date: '20 Juli 2026', headline: 'Kisah mahasiswa hukum tata negara yang menemukan kerentanan di Grok', img: '/img/media-rework', href: 'https://www.instagram.com/p/DbBAZLeGGv6/' },
    ],
    read: 'Baca',
  },
  certificates: {
    title: 'Sertifikat',
    intro: 'Dokumen resmi dari penyelenggara, ditampilkan sesuai aslinya.',
    open: 'Lihat ukuran penuh',
    items: [
      { title: 'Pemateri Pelatihan Penulisan Artikel Ilmiah Mahasiswa Akuntansi Syariah', issuer: 'Program Studi Akuntansi Syariah, Fakultas Ekonomi dan Bisnis Islam, UIN Imam Bonjol Padang', date: '19 November 2026', number: 'B.808/Un.13/FEBI/PP.00.9/12/2026', img: '/img/cert-pemateri-aks', w: 1100, h: 778, alt: 'Sertifikat penghargaan untuk Aldo Rizona sebagai pemateri Pelatihan Penulisan Artikel Ilmiah Mahasiswa Akuntansi Syariah.' },
      { title: 'Finalis OASE III PTKIN 2026, Teknologi Produk Halal dan Ketahanan Pangan Halal', issuer: 'Kementerian Agama Republik Indonesia', date: '7 November 2026', number: '712/Dt.I.III/PP.01/11/2026', img: '/img/cert-oase', w: 1100, h: 777, alt: 'Sertifikat finalis OASE III PTKIN 2026 atas nama Aldo Rizona.' },
      { title: 'Magang dan Praktek Peradilan', issuer: 'Pengadilan Agama Solok', date: '3 Maret 2025', img: '/img/cert-pasolok', w: 1100, h: 778, alt: 'Sertifikat magang dan praktik peradilan dari Pengadilan Agama Solok.' },
      { title: 'Magang Advokat', issuer: 'Kantor Hukum An-Najda Consultant', date: 'Juli 2024', number: '004/KH-AC/X-2024', img: '/img/cert-annajda', w: 702, h: 477, alt: 'Sertifikat magang advokat dari Kantor Hukum An-Najda Consultant.' },
    ],
  },
  contact: {
    title: 'Sedang merekrut, atau punya alur kerja yang ingin diotomasi?',
    text: 'Saya terbuka untuk posisi di bidang kepatuhan (compliance), pelindungan data, riset keamanan, serta AI dan otomasi, remote atau di Indonesia, juga untuk proyek lepas. Email adalah cara tercepat menghubungi saya.',
    copy: 'Salin email',
    copied: 'Tersalin',
    elsewhere: 'Di tempat lain',
  },
  footer: 'Dibangun dengan Astro dan diarahkan bersama agen AI. Setiap klaim di halaman ini tertaut ke sumber yang bisa Anda cek.',
};

const DICTS: Record<Lang, Dict> = { en, id };

export function t(lang: Lang): Dict {
  return DICTS[lang] ?? DICTS.en;
}
