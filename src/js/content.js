// EDIT THIS FILE to update the site. You don't need to touch the HTML.
// Text may contain simple HTML, such as links.
//
// ADD A SECTION: copy a block inside "sections". The menu updates by itself.
// Section types:
//   cards    items: [{ title, text, image?, link?, linkText? }]
//   projects items: [{ title, tag?, text, stack: [], images: [], links?: [{ label, url }] }]
//   images   items: [{ src, alt, link? }]
//   timeline items: [{ date, title, text }]
// All URLs live here. Use them anywhere below as LINKS.name
const LINKS = {
  gitWrapped: "https://git-wrapped.com/2026/jc4balos",
  email: "jc4balos@gmail.com",
  github: "https://github.com/jc4balos",
  linkedin: "https://www.linkedin.com/in/jc4balos/",
  facebook: "https://www.facebook.com/jc4bal0s/",
  instagram: "https://www.instagram.com/jc4balos_/",
  music: "https://pumpkinwarrior.github.io",
  certiport:
    "https://www.credly.com/badges/81c0a2db-b582-4c0c-972e-375b15b86eee/linked_in_profile",
  // croptradeRepo: "paste the URL here",
};

const SITE = {
  hero: {
    name: "John Conrad Abalos",
    role: "Software Engineer",
    intro:
      'I plan and build scalable IT Solutuions. Based in Cabanatuan City, Nueva Ecija, Philippines. I am also a <a href="' +
      LINKS.music +
      '" target="_blank" rel="noopener">musician</a>.',
    photo: "src/img/portrait.webp",
  },
  contact: {
    title: "Contact me",
    text: "Have a project or a question? Send me a message.",
  },
  socials: [
    { label: "GitHub", url: LINKS.github, icon: "src/img/icons/github.svg" },
    {
      label: "LinkedIn",
      url: LINKS.linkedin,
      icon: "src/img/icons/linkedin.svg",
    },
    {
      label: "Facebook",
      url: LINKS.facebook,
      icon: "src/img/icons/facebook.svg",
    },
    {
      label: "Instagram",
      url: LINKS.instagram,
      icon: "src/img/icons/instagram.svg",
    },
  ],
  sections: [
    {
      id: "projects",
      title: "Projects",
      type: "projects",
      items: [
        {
          title: "Project OneLink",
          tag: "School platform",
          text: "A microservices platform that centralizes a school's administrative and IT processes. I helped design its architecture and built its user, laboratory request, inventory and IT administration services, plus the API gateway.",
          stack: [
            "Java",
            "Spring Boot",
            "JWT",
            "RBAC",
            "Nginx/OpenResty",
            "Docker",
            "Bruno",
          ],
        },
        {
          title: "CropTrade",
          tag: "Capstone",
          text: "An online marketplace and discussion portal for farmers. I developed the frontend.",
          stack: [
            "Spring Boot",
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap",
            "MySQL",
          ],
          images: [1, 2, 3, 4, 5, 6, 7].map(
            (n) => `src/img/croptrade-${n}.jpg`,
          ),
        },
      ],
    },
    {
      id: "github",
      title: "GitHub Wrapped",
      type: "images",
      wide: true,
      items: [
        {
          src: "https://git-wrapped.com/api/github/wrapped-card?username=jc4balos&theme=0",
          alt: "@jc4balos's GitHub Wrapped 2026",
          link: LINKS.gitWrapped,
        },
      ],
    },
    {
      id: "skills",
      title: "Skills",
      type: "cards",
      items: [
        {
          title: "Database Management",
          text: "MySQL, MariaDB, SQL, normalization, database design, ETL and data migration.",
        },
        { title: "Web Development", text: "HTML, CSS, JavaScript and PHP." },
        {
          title: "Java",
          text: "Spring Boot, Spring Data JPA, Hibernate and Maven for REST APIs and microservices.",
        },
        { title: "Python", text: "General-purpose programming and scripting." },
      ],
    },
    {
      id: "experience",
      title: "Experience",
      type: "timeline",
      items: [
        {
          date: "Mar 2026 – Present",
          title: "IT Staff, Top Link Global College",
          text: "Develop Project OneLink, deploy its servers with Docker, and manage IT operations for eight laboratories.",
        },
        {
          date: "Sep 2024 – Feb 2026",
          title: "Diploma Instructor, Top Link Global College",
          text: "Taught object-oriented programming, information management, data structures and algorithms, and database systems.",
        },
      ],
    },
    {
      id: "education",
      title: "Education",
      type: "timeline",
      items: [
        {
          date: "21 units completed",
          title: "MS in Information Technology",
          text: "Major in Data Science.",
        },
        {
          date: "2020 – 2024",
          title: "BS in Information Technology",
          text: "Major in Database Systems Technology, Nueva Ecija University of Science and Technology. Academic Distinction Awardee.",
        },
      ],
    },
    {
      id: "credentials",
      title: "Credentials",
      type: "cards",
      items: [
        {
          title: "IT Specialist: Databases",
          text: "Certiport",
          image: "src/img/cert/certiport.jpg",
          link: LINKS.certiport,
          linkText: "Verify badge",
        },
        { title: "DICT Diagnostic Examination", text: "Passer" },
        { title: "Customer Service NC II", text: "TESDA passer" },
      ],
    },
  ],
};
