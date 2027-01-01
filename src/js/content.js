// EDIT THIS FILE to update the site. You don't need to touch the HTML.
// Text may contain simple HTML, such as links.
//
// ADD PHOTOS: put the file in src/img/, then write its path. Names are case-sensitive
// on GitHub Pages (Photo.JPG is not photo.jpg). Resize to about 1600px wide first.
// ADD AN ITEM: copy a template below into a section's "items".
// ADD A SECTION: copy the section template into "sections". The menu updates by itself.
// HIDE A SECTION: add  hidden: true
//
// ---------------- TEMPLATES (copy, paste, remove the //) ----------------
// Only "title" is needed in project, card and timeline items. Delete the rest if unused.
//
// Project (section type "projects")
// {
//   title: "Project name",
//   tag: "Client work",
//   text: "What it does and what you did.",
//   images: [
//     { src: "src/img/my-project-1.jpg", caption: "Login page" },
//     "src/img/my-project-2.jpg",   // caption is optional
//   ],
//   details: { Role: "Backend developer", Year: "2027", Team: "3 people" },
//   bullets: ["Built the REST API", "Deployed with Docker"],
//   stack: ["Java", "Spring Boot"],
//   links: [{ label: "View code", url: "https://github.com/jc4balos" }],
// },
//
// Card: skill, certificate, award (section type "cards")
// {
//   title: "Certificate name",
//   text: "Issuing organization",
//   image: "src/img/cert/my-cert.jpg",
//   details: { Issued: "Jan 2027" },
//   link: "https://example.com",
//   linkText: "Verify",
// },
//
// Experience or education (section type "timeline")
// {
//   date: "2027 – Present",
//   title: "Position, Organization",
//   text: "Short summary.",
//   bullets: ["First duty", "Second duty"],
//   images: ["src/img/event-1.jpg"],
// },
//
// Photo album section (put it inside "sections")
// {
//   id: "gallery",
//   title: "Gallery",
//   type: "photos",
//   items: [
//     { src: "src/img/event-1.jpg", caption: "Seminar, 2027" },
//     { src: "src/img/event-2.jpg" },
//   ],
// },
// -----------------------------------------------------------------------
// All URLs live here. Use them anywhere below as LINKS.name
const LINKS = {
  music: "", // paste your music page URL here
  gitWrapped: "https://git-wrapped.com/2026/jc4balos",
  email: "jc4balos@gmail.com",
  github: "https://github.com/jc4balos",
  linkedin: "https://www.linkedin.com/in/jc4balos/",
  facebook: "https://www.facebook.com/jc4balos/",
  instagram: "https://www.instagram.com/jc4balos_/",
  certiport:
    "https://www.credly.com/badges/81c0a2db-b582-4c0c-972e-375b15b86eee/linked_in_profile",
  // croptradeRepo: "paste the URL here",
};

const SITE = {
  hero: {
    name: "John Conrad Abalos",
    role: "Software Engineer",
    intro:
      "I plan and build scalable IT Solutions. Based in Cabanatuan City, Nueva Ecija, Philippines. I am also a " +
      (LINKS.music
        ? `<a href="${LINKS.music}" target="_blank" rel="noopener">musician</a>.`
        : "musician."),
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
          title: "Audrion",
          tag: "Open Source Project",
          text: "A Python-based DJ and live-event audio workstation featuring dual music decks, customizable soundboard, audio mixing, MIDI controller support, and programmable action buttons with macro automation.",
          images: [
            { src: "src/img/audrion/1.png", caption: "Main Interface" },
            { src: "src/img/audrion/2.png", caption: "Pads and Macros" },
            { src: "src/img/audrion/3.png", caption: "Macro Settings" }, // caption is optional
          ],
          stack: ["Python"],
          links: [
            { label: "View code", url: "https://github.com/jc4balos/Audrion" },
            {
              label: "Download",
              url: "https://github.com/jc4balos/Audrion/releases/latest",
            },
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
          url: LINKS.instagram,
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
