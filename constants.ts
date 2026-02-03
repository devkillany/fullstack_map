
import { RoadmapData } from './types';

// Fixed type errors by converting string properties to Translatable objects
export const INITIAL_ROADMAP_DATA: RoadmapData = {
  phases: [
    {
      id: 'p1',
      title: { ar: 'المرحلة 1: الأساس الصلب (Frontend Core)', en: 'Phase 1: Solid Foundation (Frontend Core)' },
      duration: { ar: 'الشهر 1', en: 'Month 1' },
      weeks: [
        {
          id: 'w1',
          title: { ar: 'الأسبوع 1: أدوات المطوّر المحترف', en: 'Week 1: Professional Developer Tools' },
          skills: [
            { id: 's1-1', name: { ar: 'VS Code (Shortcuts & Extensions)', en: 'VS Code (Shortcuts & Extensions)' }, isCompleted: false },
            { id: 's1-2', name: { ar: 'Git & GitHub (Commit, Branch, Merge)', en: 'Git & GitHub (Commit, Branch, Merge)' }, isCompleted: false },
            { id: 's1-3', name: { ar: 'Command Line Basics (Terminal)', en: 'Command Line Basics (Terminal)' }, isCompleted: false },
            { id: 's1-4', name: { ar: 'How Web Works (DNS, HTTP, Browsers)', en: 'How Web Works (DNS, HTTP, Browsers)' }, isCompleted: false }
          ],
          projects: [{ id: 'prj1-1', name: { ar: 'README احترافي + GitHub Repo', en: 'Professional README + GitHub Repo' }, isCompleted: false }]
        },
        {
          id: 'w2',
          title: { ar: 'الأسبوع 2: HTML5 الاحترافي', en: 'Week 2: Professional HTML5' },
          skills: [
            { id: 's2-1', name: { ar: 'Semantic HTML & Structure', en: 'Semantic HTML & Structure' }, isCompleted: false },
            { id: 's2-2', name: { ar: 'Forms, Validations & Inputs', en: 'Forms, Validations & Inputs' }, isCompleted: false },
            { id: 's2-3', name: { ar: 'Accessibility basics (a11y)', en: 'Accessibility basics (a11y)' }, isCompleted: false },
            { id: 's2-4', name: { ar: 'SEO Fundamentals (Meta tags)', en: 'SEO Fundamentals (Meta tags)' }, isCompleted: false }
          ],
          projects: [{ id: 'prj2-1', name: { ar: 'صفحة Portfolio بسيطة بـ HTML فقط', en: 'Simple HTML Portfolio' }, isCompleted: false }]
        },
        {
          id: 'w3',
          title: { ar: 'الأسبوع 3: CSS3 المتقدم', en: 'Week 3: Advanced CSS3' },
          skills: [
            { id: 's3-1', name: { ar: 'Box Model & Display properties', en: 'Box Model & Display properties' }, isCompleted: false },
            { id: 's3-2', name: { ar: 'Flexbox & CSS Grid Mastery', en: 'Flexbox & CSS Grid Mastery' }, isCompleted: false },
            { id: 's3-3', name: { ar: 'Responsive Design (Media Queries)', en: 'Responsive Design (Media Queries)' }, isCompleted: false },
            { id: 's3-4', name: { ar: 'CSS Variables & Keyframe Animations', en: 'CSS Variables & Keyframe Animations' }, isCompleted: false }
          ],
          projects: [{ id: 'prj3-1', name: { ar: 'Landing Page Responsive كاملة', en: 'Full Responsive Landing Page' }, isCompleted: false }]
        },
        {
          id: 'w4',
          title: { ar: 'الأسبوع 4: أساسيات JavaScript', en: 'Week 4: JavaScript Basics' },
          skills: [
            { id: 's4-1', name: { ar: 'Data Types, Variables & Functions', en: 'Data Types, Variables & Functions' }, isCompleted: false },
            { id: 's4-2', name: { ar: 'ES6+ (Arrow functions, Destructuring)', en: 'ES6+ (Arrow functions, Destructuring)' }, isCompleted: false },
            { id: 's4-3', name: { ar: 'Arrays & Objects Manipulation', en: 'Arrays & Objects Manipulation' }, isCompleted: false },
            { id: 's4-4', name: { ar: 'Loops, Scope & Error Handling', en: 'Loops, Scope & Error Handling' }, isCompleted: false }
          ],
          projects: [{ id: 'prj4-1', name: { ar: 'Calculator App / Quiz App', en: 'Calculator App / Quiz App' }, isCompleted: false }]
        }
      ]
    },
    {
      id: 'p2',
      title: { ar: 'المرحلة 2: JS المتقدم وتفاعلية المتصفح', en: 'Phase 2: Advanced JS & Browser Interactivity' },
      duration: { ar: 'الشهر 2', en: 'Month 2' },
      weeks: [
        {
          id: 'w5',
          title: { ar: 'الأسبوع 5: DOM & Browser API', en: 'Week 5: DOM & Browser API' },
          skills: [
            { id: 's5-1', name: { ar: 'DOM Manipulation & Selection', en: 'DOM Manipulation & Selection' }, isCompleted: false },
            { id: 's5-2', name: { ar: 'Event Listeners & Delegation', en: 'Event Listeners & Delegation' }, isCompleted: false },
            { id: 's5-3', name: { ar: 'LocalStorage & SessionStorage', en: 'LocalStorage & SessionStorage' }, isCompleted: false }
          ],
          projects: [{ id: 'prj5-1', name: { ar: 'To-Do App مع حفظ البيانات', en: 'To-Do App with Storage' }, isCompleted: false }]
        },
        {
          id: 'w6',
          title: { ar: 'الأسبوع 6: Async JS & External APIs', en: 'Week 6: Async JS & External APIs' },
          skills: [
            { id: 's6-1', name: { ar: 'Promises & Fetch API', en: 'Promises & Fetch API' }, isCompleted: false },
            { id: 's6-2', name: { ar: 'Async / Await Pattern', en: 'Async / Await Pattern' }, isCompleted: false },
            { id: 's6-3', name: { ar: 'Working with JSON & REST APIs', en: 'Working with JSON & REST APIs' }, isCompleted: false }
          ],
          projects: [{ id: 'prj6-1', name: { ar: 'Weather App / API Search Engine', en: 'Weather App / API Search Engine' }, isCompleted: false }]
        },
        {
          id: 'w7',
          title: { ar: 'الأسبوع 7: جودة الكود (Clean Code)', en: 'Week 7: Code Quality (Clean Code)' },
          skills: [
            { id: 's7-1', name: { ar: 'Modular JavaScript (ES Modules)', en: 'Modular JavaScript (ES Modules)' }, isCompleted: false },
            { id: 's7-2', name: { ar: 'Clean Code Principles (DRY, KISS)', en: 'Clean Code Principles (DRY, KISS)' }, isCompleted: false },
            { id: 's7-3', name: { ar: 'Browser Debugging Masterclass', en: 'Browser Debugging Masterclass' }, isCompleted: false }
          ],
          projects: [{ id: 'prj7-1', name: { ar: 'Refactor لمشروع قديم كلياً', en: 'Complete Project Refactoring' }, isCompleted: false }]
        },
        {
          id: 'w8',
          title: { ar: 'الأسبوع 8: Git الاحترافي والتعاون', en: 'Week 8: Professional Git & Collaboration' },
          skills: [
            { id: 's8-1', name: { ar: 'Git Workflow (Gitflow)', en: 'Git Workflow (Gitflow)' }, isCompleted: false },
            { id: 's8-2', name: { ar: 'Handling Conflicts & Rebase', en: 'Handling Conflicts & Rebase' }, isCompleted: false },
            { id: 's8-3', name: { ar: 'Pull Requests & Code Reviews', en: 'Pull Requests & Code Reviews' }, isCompleted: false }
          ],
          projects: []
        }
      ]
    },
    {
      id: 'p3',
      title: { ar: 'المرحلة 3: عالم React والـ Frontend Modern', en: 'Phase 3: React World & Modern Frontend' },
      duration: { ar: 'الأشهر 3-4', en: 'Months 3-4' },
      weeks: [
        {
          id: 'w9-10',
          title: { ar: 'الأسبوع 9-10: React Fundamentals', en: 'Weeks 9-10: React Fundamentals' },
          skills: [
            { id: 's9-1', name: { ar: 'JSX, Components & Props', en: 'JSX, Components & Props' }, isCompleted: false },
            { id: 's9-2', name: { ar: 'useState & Event Handling', en: 'useState & Event Handling' }, isCompleted: false },
            { id: 's9-3', name: { ar: 'React Development Tools', en: 'React Development Tools' }, isCompleted: false }
          ],
          projects: [{ id: 'prj9-1', name: { ar: 'React Counter & Advanced Forms', en: 'React Counter & Advanced Forms' }, isCompleted: false }]
        },
        {
          id: 'w11-12',
          title: { ar: 'الأسبوع 11-12: Advanced Hooks & Effects', en: 'Weeks 11-12: Advanced Hooks & Effects' },
          skills: [
            { id: 's11-1', name: { ar: 'useEffect Lifecycle management', en: 'useEffect Lifecycle management' }, isCompleted: false },
            { id: 's11-2', name: { ar: 'Conditional Rendering & Lists', en: 'Conditional Rendering & Lists' }, isCompleted: false },
            { id: 's11-3', name: { ar: 'Handling inputs and refs (useRef)', en: 'Handling inputs and refs (useRef)' }, isCompleted: false }
          ],
          projects: [{ id: 'prj11-1', name: { ar: 'Blog UI (Static Content)', en: 'Blog UI (Static Content)' }, isCompleted: false }]
        },
        {
          id: 'w13',
          title: { ar: 'الأسبوع 13: Routing & Navigation', en: 'Week 13: Routing & Navigation' },
          skills: [
            { id: 's13-1', name: { ar: 'React Router v6', en: 'React Router v6' }, isCompleted: false },
            { id: 's13-2', name: { ar: 'Nested Routes & Layouts', en: 'Nested Routes & Layouts' }, isCompleted: false },
            { id: 's13-3', name: { ar: 'Protected Routes (Auth UI)', en: 'Protected Routes (Auth UI)' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w14',
          title: { ar: 'الأسبوع 14: State Management', en: 'Week 14: State Management' },
          skills: [
            { id: 's14-1', name: { ar: 'Context API for global state', en: 'Context API for global state' }, isCompleted: false },
            { id: 's14-2', name: { ar: 'Handling large state objects', en: 'Handling large state objects' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w15',
          title: { ar: 'الأسبوع 15: Data Fetching with TanStack', en: 'Week 15: Data Fetching with TanStack' },
          skills: [
            { id: 's15-1', name: { ar: 'React Query (useQuery, useMutation)', en: 'React Query (useQuery, useMutation)' }, isCompleted: false },
            { id: 's15-2', name: { ar: 'Cache Management & Prefetching', en: 'Cache Management & Prefetching' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w16',
          title: { ar: 'الأسبوع 16: Modern CSS & Design', en: 'Week 16: Modern CSS & Design' },
          skills: [
            { id: 's16-1', name: { ar: 'Tailwind CSS Mastery', en: 'Tailwind CSS Mastery' }, isCompleted: false },
            { id: 's16-2', name: { ar: 'Building Reusable Components', en: 'Building Reusable Components' }, isCompleted: false }
          ],
          projects: [{ id: 'prj16-1', name: { ar: 'Dashboard React (Auth + CRUD UI)', en: 'React Dashboard (Auth + CRUD UI)' }, isCompleted: false }]
        }
      ]
    },
    {
      id: 'p4',
      title: { ar: 'المرحلة 4: Backend & Database (Node.js)', en: 'Phase 4: Backend & Database (Node.js)' },
      duration: { ar: 'الأشهر 5-6', en: 'Months 5-6' },
      weeks: [
        {
          id: 'w17',
          title: { ar: 'الأسبوع 17: Backend Basics', en: 'Week 17: Backend Basics' },
          skills: [
            { id: 's17-1', name: { ar: 'HTTP/HTTPS, REST Architecture', en: 'HTTP/HTTPS, REST Architecture' }, isCompleted: false },
            { id: 's17-2', name: { ar: 'Request/Response lifecycle', en: 'Request/Response lifecycle' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w18-19',
          title: { ar: 'الأسبوع 18-19: Node.js & Express', en: 'Weeks 18-19: Node.js & Express' },
          skills: [
            { id: 's18-1', name: { ar: 'Express Server setup', en: 'Express Server setup' }, isCompleted: false },
            { id: 's18-2', name: { ar: 'Middlewares (BodyParser, Cors, Morgan)', en: 'Middlewares (BodyParser, Cors, Morgan)' }, isCompleted: false },
            { id: 's18-3', name: { ar: 'Routing & Error Handling', en: 'Routing & Error Handling' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w20',
          title: { ar: 'الأسبوع 20: NoSQL & MongoDB', en: 'Week 20: NoSQL & MongoDB' },
          skills: [
            { id: 's20-1', name: { ar: 'MongoDB Atlas & Compass', en: 'MongoDB Atlas & Compass' }, isCompleted: false },
            { id: 's20-2', name: { ar: 'Mongoose Schemas & CRUD', en: 'Mongoose Schemas & CRUD' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w21-22',
          title: { ar: 'الأسبوع 21-22: Security & Auth', en: 'Weeks 21-22: Security & Auth' },
          skills: [
            { id: 's21-1', name: { ar: 'JWT (JSON Web Tokens) Auth', en: 'JWT (JSON Web Tokens) Auth' }, isCompleted: false },
            { id: 's21-2', name: { ar: 'Bcrypt Password Hashing', en: 'Bcrypt Password Hashing' }, isCompleted: false },
            { id: 's21-3', name: { ar: 'Roles & Permissions (RBAC)', en: 'Roles & Permissions (RBAC)' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w23-24',
          title: { ar: 'الأسبوع 23-24: Advanced API Features', en: 'Weeks 23-24: Advanced API Features' },
          skills: [
            { id: 's23-1', name: { ar: 'Pagination, Filtering, Sorting', en: 'Pagination, Filtering, Sorting' }, isCompleted: false },
            { id: 's23-2', name: { ar: 'File Uploads (Multer & Cloudinary)', en: 'File Uploads (Multer & Cloudinary)' }, isCompleted: false }
          ],
          projects: [{ id: 'prj23-1', name: { ar: 'Full REST API Blog System', en: 'Full REST API Blog System' }, isCompleted: false }]
        }
      ]
    },
    {
      id: 'p5',
      title: { ar: 'المرحلة 5: تطبيق الـ Full Stack الشامل', en: 'Phase 5: Comprehensive Full Stack App' },
      duration: { ar: 'الشهر 7', en: 'Month 7' },
      weeks: [
        {
          id: 'w25-28',
          title: { ar: 'أسابيع المشروع الكبير', en: 'Final Project Weeks' },
          skills: [
            { id: 's25-1', name: { ar: 'Frontend-Backend Integration', en: 'Frontend-Backend Integration' }, isCompleted: false },
            { id: 's25-2', name: { ar: 'State Persistance & Hydration', en: 'State Persistance & Hydration' }, isCompleted: false },
            { id: 's25-3', name: { ar: 'Production Deployment (Vercel/Render)', en: 'Production Deployment (Vercel/Render)' }, isCompleted: false }
          ],
          projects: [{ id: 'prj25-1', name: { ar: 'E-commerce / Task Manager / Booking App', en: 'E-commerce / Task Manager / Booking App' }, isCompleted: false }]
        }
      ]
    },
    {
      id: 'p6',
      title: { ar: 'المرحلة 6: الجاهزية لسوق العمل والـ Scaling', en: 'Phase 6: Job Readiness & Scaling' },
      duration: { ar: 'الشهر 8', en: 'Month 8' },
      weeks: [
        {
          id: 'w29',
          title: { ar: 'الأسبوع 29: TypeScript Mastery', en: 'Week 29: TypeScript Mastery' },
          skills: [
            { id: 's29-1', name: { ar: 'Interfaces, Types & Generics', en: 'Interfaces, Types & Generics' }, isCompleted: false },
            { id: 's29-2', name: { ar: 'TS with React & Node', en: 'TS with React & Node' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w30',
          title: { ar: 'الأسبوع 30: Next.js Frameowrk', en: 'Week 30: Next.js Framework' },
          skills: [
            { id: 's30-1', name: { ar: 'Server Side Rendering (SSR)', en: 'Server Side Rendering (SSR)' }, isCompleted: false },
            { id: 's30-2', name: { ar: 'Static Site Generation (SSG)', en: 'Static Site Generation (SSG)' }, isCompleted: false },
            { id: 's30-3', name: { ar: 'App Router & Server Components', en: 'App Router & Server Components' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w31',
          title: { ar: 'الأسبوع 31: Testing', en: 'Week 31: Testing' },
          skills: [
            { id: 's31-1', name: { ar: 'Unit Testing (Jest)', en: 'Unit Testing (Jest)' }, isCompleted: false },
            { id: 's31-2', name: { ar: 'React Testing Library (RTL)', en: 'React Testing Library (RTL)' }, isCompleted: false }
          ],
          projects: []
        },
        {
          id: 'w32',
          title: { ar: 'الأسبوع 32: التحسين والانتشار', en: 'Week 32: Optimization & Deployment' },
          skills: [
            { id: 's32-1', name: { ar: 'Performance Optimization', en: 'Performance Optimization' }, isCompleted: false },
            { id: 's32-2', name: { ar: 'Advanced Web Security', en: 'Advanced Web Security' }, isCompleted: false },
            { id: 's32-3', name: { ar: 'CI/CD Pipelines basics', en: 'CI/CD Pipelines basics' }, isCompleted: false }
          ],
          projects: []
        }
      ]
    }
  ],
  bonusSkills: [
    { id: 'b1', name: { ar: 'Problem Solving (LeetCode/Codewars)', en: 'Problem Solving (LeetCode/Codewars)' }, isCompleted: false },
    { id: 'b2', name: { ar: 'Data Structures & Algorithms', en: 'Data Structures & Algorithms' }, isCompleted: false },
    { id: 'b3', name: { ar: 'How to read technical documentation', en: 'How to read technical documentation' }, isCompleted: false },
    { id: 'b4', name: { ar: 'Soft Skills & Interview Prep', en: 'Soft Skills & Interview Prep' }, isCompleted: false }
  ],
  portfolioRequirements: [
    { id: 'pr1', name: { ar: 'Landing Page الاحترافية', en: 'Professional Landing Page' }, isCompleted: false },
    { id: 'pr2', name: { ar: 'React Dashboard (Admin UI)', en: 'React Dashboard (Admin UI)' }, isCompleted: false },
    { id: 'pr3', name: { ar: 'Backend API Project (MERN Stack)', en: 'Backend API Project (MERN Stack)' }, isCompleted: false },
    { id: 'pr4', name: { ar: 'Full-Stack App (Real World)', en: 'Full-Stack App (Real World)' }, isCompleted: false },
    { id: 'pr5', name: { ar: 'GitHub منظم بـ Documentation', en: 'Organized GitHub with Documentation' }, isCompleted: false },
    { id: 'pr6', name: { ar: 'روابط Live لكل المشاريع', en: 'Live Links for all Projects' }, isCompleted: false }
  ]
};
