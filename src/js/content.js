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
  tiktok: "", // paste your TikTok profile URL here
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
    {
      label: "Tiktok",
      url: LINKS.tiktok,
      icon: "src/img/icons/tiktok.svg",
    },
  ],
  sections: [
    {
      id: "solutions",
      title: "Solutions",
      type: "cards",
      items: [
        {
          title: "Websites and Apps",
          text: "Get a website or system that makes your daily work easier and helps you serve your customers better.",
          links: [{ label: "Inquire", url: "#contact" }],
        },
        {
          title: "Data Management",
          text: "Keep your records organized, safe and easy to find when you need them.",
          links: [{ label: "Inquire", url: "#contact" }],
        },
        {
          title: "Computer and Network Setup",
          text: "Have your computers and internet connection set up properly, so you can focus on your business.",
          links: [{ label: "Inquire", url: "#contact" }],
        },
      ],
    },
    {
      id: "projects",
      title: "Projects",
      type: "projects",
      items: [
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
            {
              label: "Donate",
              url: " https://buymeacoffee.com/jc4balost",
            },
          ],
        },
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
          title: "User Service",
          tag: "Microservice",
          text: "A Spring Boot REST API for user accounts, login and roles. I built endpoints for registration, profile and email updates, password change and reset, and role management, with BCrypt password checks and JWT tokens that carry the user's roles.",
          images: [
            {
              src: "src/img/user-service/1.png",
              caption: "Bruno API collection",
            },
            { src: "src/img/user-service/2.png" },
          ],
          details: {
            Role: "Backend developer",
            Year: "2024–2026",
            Team: "Solo",
          },
          bullets: [
            "Built versioned REST endpoints for user and role management",
            "Issued signed, expiring JWTs with role claims on login",
            "Set up dev, Docker and production configuration profiles",
            "Documented and tested the API with a Bruno collection",
          ],
          stack: [
            "Java 17",
            "Spring Boot",
            "Spring Data JPA",
            "Spring Security",
            "JWT",
            "MySQL",
            "Docker",
            "Bruno",
          ],
          links: [
            {
              label: "View code",
              url: "https://github.com/jc4balos/user-service",
            },
            {
              label: "Bruno Collection",
              url: "https://github.com/jc4balos/user-service/tree/main/bruno",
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
          title: "Backend Development",
          text: "Java and PHP, with Spring Boot, Spring Data JPA, Hibernate and Maven for REST APIs and microservices.",
        },
        {
          title: "API Design and Security",
          text: "REST API design, JWT authentication, Spring Security and API testing with Bruno.",
        },
        {
          title: "Databases",
          text: "MySQL and MariaDB: database design, normalization, SQL, ETL, data migration and automated backups.",
        },
        {
          title: "Web Development",
          text: "HTML, CSS and JavaScript for building web interfaces.",
        },
        {
          title: "DevOps and Scripting",
          text: "Docker, Apache, Git, GitHub, PowerShell and Python, including desktop apps with PySide6.",
        },
        {
          title: "Systems Administration",
          text: "Computer systems servicing, Windows, Group Policy and Task Scheduler.",
        },
        {
          title: "Systems and Network Administration",
          text: "Computer systems servicing, networking with DHCP and DNS setup, Windows, Group Policy and Task Scheduler.",
        },
        {
          title: "Technical Training",
          text: "CSS NC II instruction, lesson planning and competency assessment.",
        },
        {
          title: "AI-Assisted Coding",
          text: "Using AI tools to speed up development, with review and testing of the generated code.",
        },
      ],
    },
    {
      id: "experience",
      title: "Experience",
      type: "timeline",
      items: [
        {
          date: "Mar 2026 – January 2027",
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
          link: "https://www.credly.com/badges/81c0a2db-b582-4c0c-972e-375b15b86eee/linked_in_profile",
          linkText: "Verify badge",
        },

        {
          title: "Customer Service NC II",
          text: "TESDA",
          details: {
            Issued: "July 12, 2025",
            Validity: "July 11, 2030",
            COC1: "Prepare products for display",
            COC2: "Sell products and services",
            COC3: "Interact with customers",
            COC4: "Operate retail equipment",
            COC5: "Balance register/terminal",
            COC6: "Perform stock control procedures",
          },
        },
        {
          title: "Visual Graphic Design NC III",
          text: "TESDA",

          details: {
            Issued: "Jan 2027",
            COC1: "Develop designs for a logo",
            COC2: "Develop designs for print media",
            COC3: "Develop designs for user experience",
            COC4: "Develop designs for user interface",
            COC5: "Develop designs for product packaging",
            COC6: "Design booth and product/window display",
          },
        },
      ],
    },
  ],
};
