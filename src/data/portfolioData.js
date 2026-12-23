export const portfolioData = {
  name: "Dinesh Kadel",
  role: "Fullstack Developer | Software Engineering Enthusiast | AI & ML Explorer",
  location: "Kathmandu, Bagmati Province, Nepal",
  email: "dineshkadel11@email.com",
  github: "https://github.com/dineshkadel",
  linkedin: "https://www.linkedin.com/in/dinesh-kadel-7aa589292/",
  twitter: "https://twitter.com/dineshkadel",

  education: [
    {
      degree: "Bachelor in Computer Application (BCA)",
      school: "Tribhuvan University - National College of Computer Studies",
      location: "Kathmandu, Nepal",
      period: "2023 — Ongoing",
      year: "3rd Year",
      status: "ongoing",
      icon: "fa-graduation-cap"
    },
    {
      degree: "+2 Science ",
      school: "Bageshwori Secondary School",
      location: "Dhading, Malekhu",
      period: "2021 — 2023",
      status: "completed",
      icon: "fa-school"
    }
  ],

  skills: [
    { name: "React", icon: "devicon-react-original colored" },
    { name: "Next.js", icon: "devicon-nextjs-plain text-text" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "Go", icon: "devicon-go-original-wordmark colored" },
    { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    { name: "Express.js", icon: "devicon-express-original text-text" },
    { name: "NestJS", icon: "devicon-nestjs-original colored" },
    { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain colored" },
    { name: "HTML5", icon: "devicon-html5-plain colored" },
    { name: "CSS3", icon: "devicon-css3-plain colored" },
    { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
    { name: "MySQL", icon: "devicon-mysql-plain colored" },
    { name: "Mongoose", icon: "fas fa-database text-green" },
    { name: "Docker", icon: "devicon-docker-plain colored" },
    { name: "Kubernetes", icon: "devicon-kubernetes-plain colored" },
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "GitHub", icon: "devicon-github-original text-text" },
    { name: "Linux", icon: "devicon-linux-plain text-text" },
    { name: "REST APIs", icon: "fas fa-network-wired text-sky" },
    { name: "Socket.io", icon: "devicon-socketio-original text-text" },
    { name: "Postman", icon: "devicon-postman-plain colored" },
    { name: "VS Code", icon: "devicon-vscode-plain colored" },
    { name: "Java", icon: "devicon-java-plain colored" },
    { name: "PHP", icon: "devicon-php-plain colored" }
  ],

  projects: [
    {
      name: "Restuarant Recommendation and Delivery Service",
      description: "A web-based application for ordering restaurant food item and also receive the personalize restaurant recommedation and  make payments through integrated payment gateways.",
      gradient: "from-emerald-900/30 to-teal-900/30",
      iconColor: "text-green",
      icon: "fa-house-user",
      image: "/projects/restaurant/homepagescreen.png",
      images: [
        "/projects/restaurant/homepagescreen.png",
        "/projects/restaurant/explorepage.png",
        "/projects/restaurant/restaurantdashboard.png",
        "/projects/restaurant/admindashborad.png"
      ],
      video: "",
      stack: ['GO','PostgreSQL','TypeScript','React'],
      github: "https://github.com/dineshkadel/Local_household_service_booking",
      demo: "#"
    },
    {
      name: "Medical Image Classifier - CNN",
      description: "A multi-modality medical image analysis app built with Python and TensorFlow, using EfficientNetB0 transfer learning to classify brain tumors, diabetic retinopathy, and bone fractures from scans.",
      gradient: "from-rose-900/30 to-red-900/30",
      iconColor: "text-sky",
      icon: "fa-stethoscope",
      image: "/projects/medical/analyzepagescreen.png",
      images: ["/projects/medical/analyzepagescreen.png"],
      video: "",
      stack: ["Python", "TensorFlow", "EfficientNetB0", "CNN"],
      github: "https://github.com/dineshkadel/medical_image_analyzer",
      demo: null
    },
    {
      name: "Echo - Chat Application",
      description: "Real-time messaging app using Socket.io with rooms, private messages, and live online status indicators.",
      gradient: "from-green-900/30 to-emerald-900/30",
      iconColor: "text-green",
      icon: "fa-comments",
      image: "/projects/echo/landingpagescreen.png",
      images: [
        "/projects/echo/landingpagescreen.png",
        "/projects/echo/chatscreen.png"
      ],
      video: "",
      stack: ["NextJS", "MongoDB", "Socket.io", "TypeScript"],
      github: "https://github.com/dineshkadel/Echo--A-Chatapp-",
      demo: "#"
    },
    {
      name: "HomeCare Service",
      description: "A web-based application for booking household services. Features Authentication, browse services, book appointments, admin control and make payments through integrated payment gateways.",
      gradient: "from-emerald-900/30 to-teal-900/30",
      iconColor: "text-green",
      icon: "fa-house-user",
      image: "/projects/homecare/homepagehomecare.png",
      images: [
        "/projects/homecare/homepagehomecare.png",
        "/projects/homecare/servicepage.png"
      ],
      video: "",
      stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/dineshkadel/Local_household_service_booking",
      demo: "#"
    },
    {
      name: "E-commerce Website: Saasto Bazaar",
      description: "A web-based application for online shopping. Features Authentication, browse products, add to cart, admin control and make payments through integrated payment gateways.",
      gradient: "from-sky-900/30 to-blue-900/30",
      iconColor: "text-sky",
      icon: "fa-cart-shopping",
      image: "",
      video: "",
      stack: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/dineshkadel/E_commerce-_website-About_-local-_mart",
      demo: "#"
    },
    {
      name: "Learning Management System",
      description: "Full-featured online store with course listings, Category management, JWT auth, and payment integration with ESewa. Built with the MERN stack.",
      gradient: "from-cyan-900/30 to-blue-900/30",
      iconColor: "text-sky",
      icon: "fa-graduation-cap",
      image: "",
      video: "",
      stack: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/dineshkadel/Learning_Management_System_",
      demo: "#"
    }
  ],

  about: {
    description: [
      "Hi, I'm a fullstack developer and BCA student at National College of Computer Studies, Tribhuvan University. I'm passionate about building scalable web applications and enjoy working across the entire stack from designing databases to building responsive frontends.",
      "I'm always exploring new technologies and love turning ideas into real products. Outside of code, I enjoy open source contributions and connecting with the developer community."
    ]
  },

  interests: ["Web Dev", "APIs", "Open Source", "UI/UX", "CI/CD", "AI/ML"]
};