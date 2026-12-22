type Skill = {
  title: string,
  icon: string,
  style?: object
};
type Testimonial = {
  quote: string,
  name: string,
  job: string
};
type Experience = {
  role: string,
  company: string,
  location: string,
  period: string,
  highlights: string[],
  stack: string[],
  certificate?: string, // optional URL; when set, a "Certificate" link appears on the experience row
};


export const skills: Skill[] = [
  {
    title: "NextJS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    // style: { filter: "invert(1)" },
  },
  {
    title: "Android",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
  },
  {
    title: "Android Studio",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
  },
  {
    title: "Kotlin",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
  },
  {
    title: "XML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xml/xml-original.svg",
  },
  {
    title: "Material UI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  },
  {
    title: "TailwindCSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    title: "Typescript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    title: "Nginx",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
  },
  {
    title: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    title: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    title: "Sass",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  },
  {
    title: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    title: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    title: "ExpressJS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    style: { filter: "invert(1)" },
  },
  {
    title: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    style: { filter: "invert(1)" },
  },
  {
    title: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    title: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    title: "Javascript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    title: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    title: "NodeJS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    title: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
  {
    title: "Flutter",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
  },
  {
    title: "Dart",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
  },

];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The communication throughout the project was spot on and the genre of design was carried out well.",
    name: "Wilson Bright",
    job: "Co-Founder of BlockSurvey",
  },
  {
    quote:
      "The code was clean, easy to understand, and exactly what I was looking for.",
    name: "Philip Imperato",
    job: "CEO of VisualBonus",
  },
  {
    quote:
      "My vision was executed perfectly. The quality and speed of the work was excellent.",
    name: "Zach Green",
    job: "Founder of Hangxiety Shrink",
  },
];

export const experiences: Experience[] = [
  {
    role: "Software Engineering Intern",
    company: "@Infomin Solutions",
    location: "Erode, Tamil Nadu",
    period: "Oct 2025 - Apr 2026",
    highlights: [
      "Developed web applications using React.js, Next.js, and Tailwind CSS, focusing on reusable components and maintainable frontend architecture.",
      "Built responsive user interfaces using modern UI libraries such as Material UI, DaisyUI, and Flowbite.",
      "Integrated REST APIs and implemented authentication workflows using JWT and OTP-based login systems.",
      "Optimized application performance by reducing unnecessary re-renders and improving component structure.",
      "Worked with Docker and cloud hosting platforms to support application deployment and maintainability.",
    ],
    stack: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Docker",
      "Git",
      "Nginx",
      "Material UI",
      "Sass",
      "Vercel",
      "HTML",
      "CSS",
      "Javascript",
      "Bootstrap",
      "NodeJS",
      "Figma",
    ],
     certificate: "https://drive.google.com/file/d/1kk4-IAFZdkahUNeWBYnM-NxNzwA1Eslt/view?usp=drive_link", // Infomin Solutions certificate: remove the leading // and paste your link
  },
  {
    role: "Frontend Developer Intern",
    company: "@KaranOdaka Pvt Ltd",
    location: "Chennai, Tamil Nadu",
    period: "Apr 2026 - Aug 2026",
    highlights: [
      "Developed modern, responsive web interfaces using React.js, Next.js, and Tailwind CSS, focusing on reusable components and clean frontend architecture.",
      "Designed and refined modern UI experiences by brainstorming UI/UX concepts, exploring design approaches, and improving usability across devices.",
      "Worked on UI/UX engineering, translating design ideas into functional, accessible, and visually consistent user interfaces.",
      "Collaborated with backend developers to integrate REST APIs, coordinate data flows, and ensure seamless frontend-backend communication.",
      "Coordinated with DevOps teams on development workflows, deployment requirements, and application delivery.",
      "Worked closely with marketing teams to understand business requirements and align frontend interfaces with product and marketing objectives.",
      "Explored AI-assisted software development workflows to accelerate implementation, improve code quality, and streamline problem-solving.",
      "Applied prompt engineering techniques to guide AI coding assistants, generate implementation ideas, debug issues, and improve development workflows.",
      "Explored harness engineering concepts, including structured instructions, reusable skills, context management, and AI-assisted development workflows.",
      "Leveraged AI-powered development tools such as Google Antigravity and GitHub Copilot to support coding, debugging, and implementation tasks."
    ],
    stack: [
      "React",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Modern UI Development",
      "UI/UX Engineering",
      "Responsive Design",
      "REST APIs",
      "Cross-Functional Collaboration",
      "Prompt Engineering",
      "AI-Assisted Development",
      "Harness Engineering",
      "Google Antigravity",
      "GitHub Copilot",
      "AI Instructions & Skills",
      "Git"
    ],
     certificate: "https://drive.google.com/file/d/1dxnTtr7z7QfqR8Y7f6sfLg1KxeofAuwy/view?usp=drive_link", // KaranOdaka certificate: remove the leading // and paste your link
  },
  {
    role: "Junior Software Engineer",
    company: "@Savyasasy Software Solutions Pvt. Ltd.",
    location: "Chennai, Tamil Nadu",
    period: "Dec 2026 - Present",
    highlights: [
      "Developing software applications using Kotlin and Android XML, building responsive interfaces and implementing application features.",
      "Working with modern Android UI development practices to create structured, reusable, and maintainable layouts.",
      "Exploring Flutter and cross-platform application development to expand mobile development capabilities.",
      "Leveraging Claude AI for AI-assisted software development, code generation, debugging, and implementation workflows.",
      "Applying harness engineering principles through structured instructions, reusable skills, context management, and AI-driven development workflows.",
      "Accelerating development cycles through AI-assisted problem-solving, iterative implementation, and efficient engineering practices.",
      "Exploring modern AI-powered development approaches to improve development productivity and streamline software delivery."
    ],
    stack: [
      "Kotlin",
      "Android Development",
      "Android XML",
      "Flutter",
      "Dart (Basics)",
      "Claude AI",
      "AI-Assisted Development",
      "Harness Engineering",
      "Prompt Engineering",
      "AI Instructions & Skills",
      "Git"
    ],
    // certificate: "PASTE_LINK_HERE", // Savyasasy certificate: remove the leading // and paste your link
  },
];
