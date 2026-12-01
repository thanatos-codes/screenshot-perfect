import portrait from '@/assets/nabhan-portrait.png.asset.json';
import website from '@/assets/website-placeholder.svg.asset.json';
import programming from '@/assets/programming-placeholder.svg.asset.json';
import documentation from '@/assets/documentation-placeholder.svg.asset.json';

export const portfolio = {
  name: 'Nabhan',
  title: 'Web Developer | Python & C Programmer',
  eyebrow: 'Development with purpose',
  intro: 'Bringing ideas to life through thoughtful websites, practical programming, and a detail-oriented approach.',
  portrait: portrait.url,
  portraitAlt: 'Nabhan wearing a black suit and maroon shirt outdoors',
  cvUrl: null as string | null,
  email: null as string | null,
  github: null as string | null,
  linkedin: null as string | null,
  nav: ['About', 'Skills', 'Projects', 'Services', 'Contact'],
  about: [
    "I'm Nabhan, a web developer and programmer with skills in HTML, CSS, JavaScript, Python, and C. I enjoy turning ideas into clean, functional digital experiences.",
    'My focus is on thoughtful web development, practical problem-solving, and clear documentation. Whether it’s a website, a Python script, or an organized document, I care about making the result useful and easy to work with.',
  ],
  skills: [
    { title: 'Web Development', icon: 'web', description: 'The foundations of a well-crafted web experience.', items: ['HTML', 'CSS', 'JavaScript'] },
    { title: 'Programming', icon: 'code', description: 'Logical thinking. Practical solutions. Clean code.', items: ['Python', 'C'] },
    { title: 'Productivity', icon: 'document', description: 'Clear, organized documents that get the job done.', items: ['MS Office'] },
  ],
  projects: [
    { title: '[PLACEHOLDER] Web project', image: website.url, alt: 'Illustrative website mockup for a placeholder project', description: '[PLACEHOLDER] Add a real website project, its purpose, and your contribution.', tags: ['HTML', 'CSS', 'JavaScript'], demo: null, github: null },
    { title: '[PLACEHOLDER] Programming project', image: programming.url, alt: 'Illustrative code editor for a placeholder project', description: '[PLACEHOLDER] Add a real programming project and the problem it solves.', tags: ['Python', 'C'], demo: null, github: null },
    { title: '[PLACEHOLDER] Documentation project', image: documentation.url, alt: 'Illustrative document for a placeholder project', description: '[PLACEHOLDER] Add a real documentation project and a summary of the work.', tags: ['MS Office'], demo: null, github: null },
  ],
  services: [
    { title: 'Website Development', icon: 'web', description: 'Clean, responsive websites built with HTML, CSS, and JavaScript.' },
    { title: 'Python Scripting', icon: 'code', description: 'Practical scripts for automation, everyday tasks, and problem-solving.' },
    { title: 'MS Office Documentation', icon: 'document', description: 'Well-structured documents, spreadsheets, and presentations.' },
  ],
  sections: {
    about: { eyebrow: '01 / A little about me', title: 'Thoughtful code.\nMeaningful results.' },
    skills: { eyebrow: '02 / My toolkit', title: 'Skills I bring to the table', description: 'A practical toolkit for building, solving, and getting things done.' },
    projects: { eyebrow: '03 / Selected work', title: 'A space for my projects', description: 'Real work will live here. These previews are placeholders, not completed projects.' },
    services: { eyebrow: '04 / What I can help with', title: 'From an idea to a solution', description: 'Focused services, with attention to the details that matter.' },
    contact: { eyebrow: '05 / Get in touch', title: 'Let’s build something\nworthwhile.', description: 'Have a project in mind or an opportunity to discuss? I’d love to hear from you.' },
  },
  labels: {
    work: 'View My Work', cv: 'Download CV', cvMissing: '[PLACEHOLDER] CV not yet provided', contact: 'Contact Me',
    send: 'Send Message', name: 'Your name', email: 'Your email', message: 'Your message',
    namePlaceholder: 'Enter your name', emailPlaceholder: 'you@example.com', messagePlaceholder: 'Tell me about your project or opportunity…',
    unsent: 'Your message has not been sent. [PLACEHOLDER] Message delivery is not connected yet.',
    photoCaption: 'Nabhan / Developer', photoDetail: 'Code. Create. Refine.',
    footer: 'Designed with care. Built with purpose.', placeholder: '[PLACEHOLDER]',
  },
};