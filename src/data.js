// Edit this file to update the portfolio content.
// All files (Resume.pdf, Bak.jpg, certificates...) go in the /public folder.
export const asset = (f) => import.meta.env.BASE_URL + f;
export const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`;

export const LINKS = {
  github: "https://github.com/ankitsingh2004",
  linkedin: "https://www.linkedin.com/in/ankit-singh-55154b311/",
  leetcode: "https://leetcode.com/u/Ankit2030/",
  email: "as5806801@gmail.com",
  phone: "+91 63984 57546",
  sheet:
    "https://script.google.com/macros/s/AKfycbzeo8tzK8aTT5CGrrcaDuFi9aVi35B8ljzrS-AoZNAic3DP6zsAfpZpZ1dXPAz99QzK/exec",
};

export const DATA = {
  roles: ["MCA Student", "Full-Stack Developer", "AI/ML Enthusiast"],

  skills: [
    {
      category: "Programming languages",
      items: ["C++", "Python", "JavaScript", "Java", "C"],
    },
    {
      category: "Web (MERN stack)",
      items: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "REST APIs",
        "Socket.io",
        "HTML",
        "CSS",
      ],
    },
    {
      category: "AI / ML and cloud",
      items: [
        "Machine Learning",
        "Generative AI",
        "Agentic AI",
        "IBM Cloud",
        "IBM Granite",
        "watsonx.ai",
        "Pandas",
        "Streamlit",
        "Cloud Computing",
      ],
    },
    {
      category: "Core and tools",
      items: [
        "Data Structures",
        "Algorithms",
        "OOP",
        "SQL",
        "Git & GitHub",
        "Postman",
      ],
    },
  ],

  education: [
    {
      period: "2026 – 2028",
      title: "MCA — Master of Computer Applications",
      org: "Graphic Era University, Dehradun",
      current: true,
    },
    {
      period: "2023 – 2026",
      title: "BCA — Bachelor of Computer Applications",
      org: "Graphic Era Hill University, Dehradun",
    },
    {
      period: "2023",
      title: "Class 12 — Uttarakhand Board",
      org: "UK Board of Secondary Education",
    },
    {
      period: "2021",
      title: "Class 10 — Uttarakhand Board",
      org: "UK Board of Secondary Education",
    },
  ],

  experience: [
    {
      title: "AI and Cloud Intern",
      org: "IBM SkillsBuild (Edunet Foundation)",
      period: "Oct 2026 – Nov 2026 · 4 weeks",
      icon: "cpu",
      points: [
        "Built and deployed AI solutions on IBM Cloud using IBM Bob, IBM Granite and watsonx.ai.",
        "Trained and tested no-code ML models, and developed AI agents with orchestration and guardrails.",
        "Delivered the AI Startup Funding Finder as the internship capstone.",
      ],
    },
    {
      title: "AI and Machine Learning Intern",
      org: "Internship program",
      period: "Dec 2025 – Jan 2026 · 2 months",
      icon: "briefcase",
      file: "AIML_Internship_2.pdf",
      points: [
        "Performed data preprocessing, model training and evaluation using Python.",
        "Applied end-to-end ML workflows on practical, real-world datasets.",
      ],
    },
    {
      title: "Academic Project Lead — Process Management Tool",
      org: "College project",
      period: "Jan 2025 – Jun 2025",
      icon: "code",
      points: [
        "Led a team building a real-time process and memory monitoring tool.",
        "Ran Agile sprints and mentored 3 team members in Python.",
      ],
    },
    {
      title: "Young Turks 25 — Round 1",
      org: "Young Turks",
      period: "2025",
      icon: "award",
      file: "young_turks25_round_1_achievement_page-0001.jpg",
      points: ["Cleared Round 1 of a competitive talent program."],
    },
  ],

  projects: [
    {
      title: "AI Startup Funding Finder",
      category: "ai",
      tags: ["Python", "Streamlit", "IBM Granite"],
      img: "1460925895917-afdab827c52f",
      desc: "An AI tool that helps startups discover relevant funding opportunities, with direct application and contact links for each one. Built as the IBM SkillsBuild capstone.",
    },
    {
      title: "Intelligent AI Attendance System",
      category: "ai",
      tags: ["Python", "Streamlit", "AI/ML"],
      img: "1550751827-4bd374c3f58b",
      desc: "SnapClass: a face recognition system that identifies people from camera input and marks attendance automatically, with session-wise records.",
      live: "https://intelligent-attendance-system-landi.vercel.app/",
      github: "https://github.com/ankitsingh2004",
    },
    {
      title: "Personal Diet Planner",
      category: "ai",
      tags: ["Python", "Streamlit", "Pandas"],
      img: "1490645935967-10de6ba17061",
      desc: "Classifies BMI and generates personalised diet and calorie plans from age, gender and activity level.",
      live: "https://diet-planner-8hzzylecnqrwrsk3pdzvru.streamlit.app/",
    },
    {
      title: "Real-time Collaboration Editor",
      category: "fullstack",
      tags: ["React", "Node.js", "Socket.io", "MongoDB"],
      img: "1555066931-4365d14bab8c",
      desc: "A collaborative editor where multiple users edit at once, with live sync and presence indicators.",
      github: "https://github.com/ankitsingh2004/collaboration-editor",
    },
    {
      title: "Expense Tracker",
      category: "fullstack",
      tags: ["React", "Node.js", "MongoDB"],
      img: "1554224155-6726b3ff858f",
      desc: "Full-stack expense management with category breakdowns, charts, budget planning and authentication.",
      live: "https://expense-tracker-nu-bay.vercel.app/",
    },
    {
      title: "Advanced Todo List",
      category: "frontend",
      tags: ["JavaScript", "HTML/CSS", "LocalStorage"],
      img: "1507925921958-8a62f3d1a50d",
      desc: "Task manager with categories, priorities, due dates and progress tracking, with zero dependencies.",
      github: "https://github.com/ankitsingh2004/Advance-Todo-List",
    },
    {
      title: "CPU Scheduling & Process Manager",
      category: "systems",
      tags: ["Python", "psutil", "Algorithms"],
      img: "1551288049-bebda4e38f71",
      desc: "System monitoring tool implementing FCFS, SJF and Round Robin scheduling with real-time resource tracking.",
      github: "https://github.com/ankitsingh2004/process-manager",
    },
    {
      title: "DSA & Java Applications",
      category: "systems",
      tags: ["Java", "C++", "OOP", "DSA"],
      img: "1555949963-aa79dcee981c",
      desc: "Data structure implementations, algorithm solutions and object-oriented applications in Java and C++.",
      github: "https://github.com/ankitsingh2004/DSAwithCpp",
    },
  ],

  certifications: [
    {
      title: "AWS Cloud Practitioner Essentials",
      org: "AWS Training & Certification · Nov 2026",
      file: "cloud_computing_practitioner.pdf",
    },
    {
      title: "AI/ML Internship Certificate",
      org: "AI/ML Internship Program",
      file: "AIML_Internship_2.pdf",
    },
    {
      title: "Agentic AI Certificate",
      org: "Agentic AI Program",
      file: "AgenticAiCertificate.pdf",
    },
    {
      title: "Internship Certificate",
      org: "Internship Program",
      file: "Internship.png",
    },
    {
      title: "TCS iON Career Edge — Young Professional",
      org: "Tata Consultancy Services",
      file: "tcs-certificate.jpg",
    },
    { title: "Machine Learning", org: "Coursera", file: "Coursera.jpg" },
    {
      title: "Young Turks 25 — Round 1 Achievement",
      org: "Young Turks",
      file: "young_turks25_round_1_achievement_page-0001.jpg",
    },
    {
      title: "NaukriCampus Participation",
      org: "NaukriCampus",
      file: "NaukriCampus_Certificate_Participation_page-0001.jpg",
    },
  ],

  services: [
    {
      title: "Full-stack web development",
      desc: "End-to-end MERN builds, from database design to a deployed frontend.",
    },
    {
      title: "Frontend development",
      desc: "Fast, accessible interfaces built with React and modern CSS.",
    },
    {
      title: "AI-powered apps",
      desc: "Python and Streamlit tools that put machine learning to practical use.",
    },
    {
      title: "Landing pages",
      desc: "Clear, fast landing pages that are easy to maintain.",
    },
  ],
};
