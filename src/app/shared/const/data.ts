import { Icard, Ipro, Itable } from "../models/int";

export const fullStackRoadmap: Array<string> = [
  "Computer Basics & Internet",
  "HTML5",
  "CSS3",
  "Responsive Design (Flexbox, Grid)",
  "JavaScript Basics",
  "JavaScript Advanced (ES6+, Closures, Async/Await)",
  "Version Control (Git & GitHub)",
  "Basic Data Structures & Algorithms",
  "Frontend Framework (React)",
  "State Management (Context API / Redux)",
  "UI Libraries (Tailwind CSS / Bootstrap)",
  "Backend Basics (Node.js)",
  "Backend Framework (Express.js)",
  "REST APIs",
  "Authentication & Authorization (JWT, OAuth)",
  "Database Fundamentals",
  "NoSQL Database (MongoDB)",
  "SQL Database (PostgreSQL / MySQL)",
  "ORM / ODM (Mongoose / Prisma)",
  "API Security & Best Practices",
  "Testing (Jest, Postman)",
  "Deployment (Vercel, Netlify, Render)",
  "Cloud Basics (AWS / Firebase)",
  "System Design Basics",
  "Performance Optimization",
  "Real-World Projects",
  "Interview Preparation",
  "Resume & Portfolio Building"
];

export const colors: Array<string> = ["red", "blue", "black", "white", "pink", "orange", "green", "yellow"];

export const tableData: Array<Itable> = [
  { id: 1, name: "Arun", age: 22, role: "Frontend Developer" },
  { id: 2, name: "Karthik", age: 24, role: "Backend Developer" },
  { id: 3, name: "Meena", age: 21, role: "UI Designer" },
  { id: 4, name: "Priya", age: 23, role: "Full Stack Developer" }
];

export const cards: Array<Icard> = [
  { id: 1, title: "Angular Basics", description: "Learn components, modules, and data binding in Angular." },
  { id: 2, title: "TypeScript", description: "Understand types, interfaces, and classes for Angular development." },
  { id: 3, title: "HTML & CSS", description: "Build responsive layouts using modern HTML and CSS." },
  { id: 4, title: "Bootstrap", description: "Design fast and responsive UI using Bootstrap classes." },
  { id: 5, title: "JavaScript ES6", description: "Master modern JavaScript features like arrow functions and promises." },
  { id: 6, title: "Routing", description: "Navigate between pages using Angular Router." },
  { id: 7, title: "Forms", description: "Work with template-driven and reactive forms." },
  { id: 8, title: "HTTP & APIs", description: "Fetch and send data using HttpClient." },
  { id: 9, title: "Authentication", description: "Implement login and token-based authentication." },
  { id: 10, title: "State Management", description: "Manage app state efficiently using services and RxJS." },
  { id: 11, title: "Testing", description: "Write unit tests using Jasmine and Karma." },
  { id: 12, title: "Deployment", description: "Build and deploy Angular apps to production." }
];

export const products: Array<Ipro> = [
  {
    id: 1,
    title: "Wireless Headphones",
    subtitle: "Noise Cancelling",
    description: "High quality wireless headphones with active noise cancellation, long battery life, and comfortable ear cushions suitable for long usage.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 2,
    title: "Smart Watch",
    subtitle: "Fitness Tracker",
    description: "Smart watch with heart rate monitoring, sleep tracking, step counter, and water resistant design for daily fitness needs.",
    imageUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 3,
    title: "Laptop",
    subtitle: "High Performance",
    description: "Powerful laptop with fast processor, SSD storage, and high-resolution display suitable for work, coding, and entertainment.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    subtitle: "Portable Sound",
    description: "Portable Bluetooth speaker with deep bass, clear sound, and long battery backup for indoor and outdoor use.",
    imageUrl: "https://images.unsplash.com/photo-1705601009891-39e81cb913b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ymxvb3Rvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 5,
    title: "Smartphone",
    subtitle: "Latest Model",
    description: "Modern smartphone with high-speed performance, excellent camera quality, and long-lasting battery life.",
    imageUrl: "https://images.unsplash.com/photo-1672413514634-4781b15fd89e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnRwaG9uZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 6,
    title: "Gaming Mouse",
    subtitle: "RGB Lighting",
    description: "Ergonomic gaming mouse with adjustable DPI, RGB lighting, and smooth tracking for professional gaming experience.",
    imageUrl: "https://images.unsplash.com/photo-1628832307345-7404b47f1751?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 7,
    title: "Keyboard",
    subtitle: "Mechanical Keys",
    description: "Mechanical keyboard with durable keys, fast response time, and comfortable typing experience for long hours.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1683543124615-fb42e42c6201?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 8,
    title: "Power Bank",
    subtitle: "Fast Charging",
    description: "High capacity power bank with fast charging support, compact design, and multiple device compatibility.",
    imageUrl: "https://images.unsplash.com/photo-1614399113305-a127bb2ca893?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG93ZXIlMjBiYW5rfGVufDB8fDB8fHww"
  },
  {
    id: 9,
    title: "Camera",
    subtitle: "DSLR",
    description: "Professional DSLR camera with high resolution sensor, multiple shooting modes, and excellent low-light performance.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1711136677946-27ffc2a8cf7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNhbWVyYXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 10,
    title: "Earbuds",
    subtitle: "True Wireless",
    description: "True wireless earbuds with clear audio, touch controls, and compact charging case for easy portability.",
    imageUrl: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZWFyYnVkc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 11,
    title: "Tablet",
    subtitle: "Multi-purpose",
    description: "Lightweight tablet suitable for online learning, entertainment, and productivity with a smooth display.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1680371834119-bc9d0057ddec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dGFibGV0fGVufDB8fDB8fHww"
  },
  {
    id: 12,
    title: "Monitor",
    subtitle: "Full HD Display",
    description: "Full HD monitor with wide viewing angles, sharp visuals, and eye-care technology for comfortable viewing.",
    imageUrl: "https://images.unsplash.com/photo-1588200908342-23b585c03e26?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9uaXRlcnxlbnwwfHwwfHx8MA%3D%3D"
  }
];
