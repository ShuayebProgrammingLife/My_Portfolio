export const portfolioData = {
  personal: {
    name: "Shuayeb Hossain",
    designation: "Full Stack Web Developer",
    tagline: "Building sleek, responsive, and performance-driven web applications with modern web technologies.",
    heroBio: "Undergraduate student in Computer Science & Engineering (B.Sc. in CSE) at the University of Dhaka passionate about full-stack engineering, React ecosystems, and solving real-world challenges through elegant code.",
    avatarUrl: "/profile.jpg",
    resumeUrl: "/Shuayeb_Hossain_Resume.pdf",
    location: "Dhaka, Bangladesh",
    availability: "Open to Internships, Freelance & Full-time Opportunities"
  },

  socialLinks: {
    github: "https://github.com/ShuayebProgrammingLife",
    linkedin: "https://www.linkedin.com/in/shuayeb-hossain-3329b03ab/",
    twitter: "https://x.com/ShuayebHossain1",
    facebook: "https://www.facebook.com/shuayeb.hossain.2024/"
  },

  aboutMe: {
    journey: "My programming journey started with a genuine fascination for building things that live on the internet. As a Computer Science & Engineering (B.Sc. in CSE) student at the University of Dhaka, I have immersed myself in modern web architecture, responsive UI design, and JavaScript ecosystems, constantly pushing myself to write cleaner, more maintainable code.",
    workEnjoyed: "I enjoy architecting intuitive React frontends, designing seamless user experiences with Tailwind CSS, and connecting robust backend APIs. Transforming complex problems into simple, elegant digital interfaces is what drives me every day.",
    hobbies: [
      { name: "Tech & Innovation", icon: "Activity", desc: "Exploring emerging web tools, open-source libraries, and modern frontend frameworks." },
      { name: "Sports & Fitness", icon: "Activity", desc: "Enjoying workout sessions and outdoor sports to stay disciplined and energized." },
      { name: "Tech Podcasts & Discussions", icon: "Headphones", desc: "Listening to software engineering podcasts and developer stories." },
      { name: "Reading & Learning", icon: "Coffee", desc: "Continuous learning across technology, science, and problem-solving." }
    ],
    personality: "Driven, detail-oriented, and eager to learn. I take pride in being a quick learner, an adaptable team player, and someone who always strives to deliver polished, bug-free work."
  },

  skills: {
    frontend: [
      { name: "React.js", level: 92, status: "Advanced", icon: "Code2" },
      { name: "JavaScript (ES6+)", level: 90, status: "Advanced", icon: "FileCode" },
      { name: "Tailwind CSS", level: 95, status: "Expert", icon: "Palette" },
      { name: "HTML5 & Modern CSS3", level: 95, status: "Expert", icon: "Layout" },
      { name: "Next.js", level: 80, status: "Proficient", icon: "Globe" },
      { name: "Redux Toolkit", level: 82, status: "Proficient", icon: "Layers" }
    ],
    backend: [
      { name: "Node.js", level: 84, status: "Proficient", icon: "Server" },
      { name: "Express.js", level: 86, status: "Proficient", icon: "Cpu" },
      { name: "MongoDB & Mongoose", level: 82, status: "Proficient", icon: "Database" },
      { name: "Firebase (Auth / Firestore)", level: 88, status: "Advanced", icon: "Flame" },
      { name: "RESTful APIs", level: 90, status: "Advanced", icon: "Send" },
      { name: "PostgreSQL Basics", level: 70, status: "Intermediate", icon: "DatabaseBackup" }
    ],
    tools: [
      { name: "Git & GitHub", level: 92, status: "Advanced", icon: "GitBranch" },
      { name: "VS Code", level: 96, status: "Expert", icon: "Terminal" },
      { name: "Vite", level: 90, status: "Advanced", icon: "Zap" },
      { name: "Postman", level: 88, status: "Advanced", icon: "CheckCircle2" },
      { name: "Figma (UI/UX Handoff)", level: 78, status: "Proficient", icon: "Figma" },
      { name: "Vercel / Netlify", level: 90, status: "Advanced", icon: "Cloud" }
    ]
  },

  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering (B.Sc. in CSE) - 3rd Year",
      institution: "Dhaka University (University of Dhaka)",
      period: "Currently Running (3rd Year, 1st Semester)",
      grade: "CGPA: 3.53",
      description: "Pursuing undergraduate degree in Computer Science and Engineering (CSE) at the University of Dhaka. Actively focused on software engineering, data structures, algorithms, database management systems, and modern full-stack web applications.",
      highlights: [
        "Major: Computer Science & Engineering (CSE)",
        "Current CGPA: 3.53",
        "Running: 3rd Year 1st Semester",
        "University of Dhaka"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Naogaon Government College, Naogaon",
      period: "Batch: 2022",
      grade: "Science Group",
      description: "Successfully completed Higher Secondary Certificate (HSC) in Science with rigorous coursework in Mathematics, Physics, Chemistry, and Information & Communication Technology.",
      highlights: [
        "HSC Batch 2022",
        "Naogaon Government College, Naogaon",
        "Science Background"
      ]
    }
  ],

  experience: [], // Removed as requested

  projects: [
    {
      id: "rehaat",
      title: "ReHaat - Secondhand & Resale Marketplace",
      category: "Full Stack / E-Commerce",
      badge: "Featured",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=80",
      shortDescription: "A modern peer-to-peer marketplace for buying and selling pre-owned items with category filtering, user listings, and seamless checkout.",
      fullDescription: "ReHaat is a full-stack resale marketplace designed to connect buyers and sellers of pre-owned goods. It features user authentication, dynamic product listing management, category and price-range filtering, wishlist support, and a clean, responsive shopping experience.",
      techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Firebase Auth"],
      liveUrl: "https://rehaat-web.vercel.app",
      clientGithub: "https://github.com/ShuayebProgrammingLife/rehaat-client",
      challenges: [
        "Designing a smooth multi-step product listing flow with image previews and form validation.",
        "Managing real-time filter and search state across multiple product categories without unnecessary re-renders.",
        "Securing user-specific actions like editing or deleting listings with proper authentication checks."
      ],
      futurePlans: [
        "Add real-time buyer-seller chat using WebSockets.",
        "Integrate location-based item discovery and distance filtering.",
        "Implement an automated seller rating and review system."
      ]
    },
    {
      id: "pizzahub",
      title: "PizzaHub - Online Pizza Ordering & Delivery App",
      category: "Food & Delivery",
      badge: "Web App",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
      shortDescription: "An interactive food ordering platform featuring customizable pizza sizes, toppings, live cart management, and order tracking.",
      fullDescription: "PizzaHub delivers a fast, appetizing online ordering experience. Users can browse signature pizzas, customize crust, size, and extra toppings, manage their cart with real-time price updates, and place orders with a streamlined checkout flow.",
      techStack: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "Context API", "Vercel", "Lucide Icons"],
      liveUrl: "https://pizzahub-client-phi.vercel.app",
      clientGithub: "https://github.com/ShuayebProgrammingLife/pizzahub-client",
      challenges: [
        "Handling dynamic price calculations for customized pizza sizes, crusts, and multiple add-on toppings.",
        "Keeping cart state synchronized across page reloads using persistent storage.",
        "Creating a mobile-friendly menu layout that showcases food imagery without slowing down page load."
      ],
      futurePlans: [
        "Add live order status tracking from kitchen preparation to doorstep delivery.",
        "Integrate promo code validation and loyalty reward points.",
        "Build an admin dashboard for managing menu items and incoming orders."
      ]
    },
    {
      id: "givehand",
      title: "GiveHand - Community Donation & Charity Platform",
      category: "Social Impact / Full Stack",
      badge: "Featured",
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&auto=format&fit=crop&q=80",
      shortDescription: "A transparent crowdfunding and donation platform connecting donors with verified community causes, relief campaigns, and charities.",
      fullDescription: "GiveHand empowers individuals and organizations to launch fundraising campaigns and support meaningful causes. It features campaign progress tracking, category filtering, donor contribution history, and a clear, trustworthy interface.",
      techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Firebase Auth"],
      liveUrl: "https://givehand-flax.vercel.app",
      clientGithub: "https://github.com/ShuayebProgrammingLife/GiveHand_Client",
      challenges: [
        "Calculating and rendering real-time campaign funding progress bars accurately as donations arrive.",
        "Structuring campaign and donation schemas to maintain transparent, auditable contribution records.",
        "Ensuring an accessible, empathetic UI that builds trust for first-time donors."
      ],
      futurePlans: [
        "Integrate local mobile banking (bKash/Nagad) and Stripe payment gateways.",
        "Add verified badge workflows and document uploads for campaign organizers.",
        "Implement automated email receipts and campaign milestone updates for donors."
      ]
    }
  ],

  contact: {
    email: "shuayebhossaineng@gmail.com",
    phone: "01330546984",
    whatsapp: "01330546984",
    whatsappLink: "https://wa.me/8801330546984?text=Hello%20Shuayeb,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
    address: "Dhaka, Bangladesh",
    socialNote: "Feel free to drop a message anytime. I usually reply promptly."
  }
};
