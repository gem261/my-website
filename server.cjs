var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var TRENDING_COURSES = [
  {
    id: "t1",
    title: "CS50's Introduction to Computer Science",
    platform: "edX / Harvard",
    url: "https://www.edx.org/learn/computer-science/harvard-university-cs50-s-introduction-to-computer-science",
    description: "An introduction to the intellectual enterprises of computer science and the art of programming.",
    rating: 4.9,
    reviewsCount: 14820,
    duration: "12 weeks (10-20 hours/week)",
    level: "Beginner",
    isTrending: true,
    category: "Computer Science",
    author: "David J. Malan"
  },
  {
    id: "t2",
    title: "Python for Everybody",
    platform: "Coursera / University of Michigan",
    url: "https://www.coursera.org/specializations/python",
    description: "Learn to program and analyze data with Python. Develop programs to gather, clean, analyze, and visualize data.",
    rating: 4.8,
    reviewsCount: 245300,
    duration: "8 months (3 hours/week)",
    level: "Beginner",
    isTrending: true,
    category: "Coding",
    author: "Charles Severance"
  },
  {
    id: "t3",
    title: "HTML/CSS & JavaScript for Web Developers",
    platform: "Coursera / Johns Hopkins University",
    url: "https://www.coursera.org/learn/html-css-javascript-for-web-developers",
    description: "Learn the essential tools that every web page coder needs to know, starting from the scratch.",
    rating: 4.7,
    reviewsCount: 38200,
    duration: "40 hours",
    level: "Beginner",
    isTrending: true,
    category: "Web Development",
    author: "Yaakov Chaikin"
  },
  {
    id: "t4",
    title: "Responsive Web Design Certification",
    platform: "freeCodeCamp",
    url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    description: "Learn HTML, CSS, and modern responsive web page layouts from scratch with interactive code projects.",
    rating: 4.9,
    reviewsCount: 125e3,
    duration: "300 hours",
    level: "Beginner",
    isTrending: true,
    category: "Web Development",
    author: "Quincy Larson"
  },
  {
    id: "t5",
    title: "Introduction to Machine Learning",
    platform: "Stanford Online / Coursera",
    url: "https://www.coursera.org/learn/machine-learning",
    description: "A broad introduction to machine learning, datamining, and statistical pattern recognition taught by Andrew Ng.",
    rating: 4.9,
    reviewsCount: 184500,
    duration: "11 weeks",
    level: "Beginner",
    isTrending: true,
    category: "Data Science",
    author: "Andrew Ng"
  },
  {
    id: "t6",
    title: "Inbound Digital Marketing Certification Course",
    platform: "HubSpot Academy",
    url: "https://academy.hubspot.com/courses/inbound-marketing",
    description: "Discover inbound marketing techniques to build meaningful relationships with customers and grow business sustainably.",
    rating: 4.6,
    reviewsCount: 8900,
    duration: "4 hours",
    level: "Beginner",
    isTrending: true,
    category: "Digital Marketing",
    author: "HubSpot Team"
  },
  {
    id: "t7",
    title: "Google UX Design Professional Certificate",
    platform: "Coursera / Google",
    url: "https://www.coursera.org/professional-certificates/google-ux-design",
    description: "Get started in the fast-growing field of user experience (UX) design. Learn Figma, Adobe XD, and web design fundamentals.",
    rating: 4.8,
    reviewsCount: 92400,
    duration: "6 months (10 hours/week)",
    level: "Beginner",
    isTrending: true,
    category: "Design",
    author: "Google Career Certificates"
  },
  {
    id: "t8",
    title: "Deep Learning Specialization",
    platform: "DeepLearning.AI / Coursera",
    url: "https://www.coursera.org/specializations/deep-learning",
    description: "Master deep learning. Learn details of Neural Networks, build computer vision & NLP models, and advance your AI career.",
    rating: 4.9,
    reviewsCount: 114e3,
    duration: "5 months (5 hours/week)",
    level: "Intermediate",
    isTrending: true,
    category: "Data Science & AI",
    author: "Andrew Ng & Team"
  }
];
var aiInstance = null;
function getGeminiClient() {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiInstance = new import_genai.GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });
    }
  }
  return aiInstance;
}
app.get("/api/trending", (req, res) => {
  const category = req.query.category;
  if (category && category !== "All") {
    const filtered = TRENDING_COURSES.filter(
      (c) => c.category.toLowerCase().includes(category.toLowerCase()) || c.title.toLowerCase().includes(category.toLowerCase())
    );
    res.json(filtered);
  } else {
    res.json(TRENDING_COURSES);
  }
});
function generateProceduralCourses(query) {
  const qStr = query.toLowerCase().trim();
  const subjects = [
    {
      keywords: ["python", "django", "flask", "numpy", "pandas"],
      primary: "Python",
      courses: [
        {
          title: "Python for Everybody Specialization",
          platform: "Coursera (University of Michigan)",
          url: "https://www.coursera.org/specializations/python",
          description: `Master Python programming starting from fundamentals to data structures, databases, and network application scraping.`,
          rating: 4.8,
          reviewsCount: 165e3,
          duration: "30 hours of content",
          level: "Beginner"
        },
        {
          title: "Learn Python - Full Course for Beginners",
          platform: "YouTube (freeCodeCamp.org)",
          url: "https://www.youtube.com/watch?v=rfscVS0vtbw",
          description: "A comprehensive over-4-hour crash course teaching syntax, functions, key lists, and custom object models.",
          rating: 4.9,
          reviewsCount: 85200,
          duration: "4.5 hours",
          level: "Beginner"
        },
        {
          title: "Google IT Automation with Python Professional Certificate",
          platform: "Coursera (Google)",
          url: "https://www.coursera.org/professional-certificates/google-it-automation",
          description: "Gain skills in Python, Git, and automated scripts/configuration systems to solve complex computer operations.",
          rating: 4.8,
          reviewsCount: 95400,
          duration: "4 months (10h/week)",
          level: "Beginner"
        },
        {
          title: "Introduction to Computer Science and Programming Using Python",
          platform: "edX (MIT OpenCourseWare)",
          url: "https://www.edx.org/learn/computer-science/massachusetts-institute-of-technology-introduction-to-computer-science-and-programming-using-python",
          description: "An intensive introduction to Python concepts focusing on computation, simple algorithms, and data science scripting.",
          rating: 4.9,
          reviewsCount: 19400,
          duration: "9 weeks (14 hours/week)",
          level: "Intermediate"
        }
      ]
    },
    {
      keywords: ["javascript", "js", "typescript", "es6", "node", "npm"],
      primary: "JavaScript",
      courses: [
        {
          title: "JavaScript Algorithms and Data Structures Certification",
          platform: "freeCodeCamp",
          url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
          description: "Interactive online programming course covering fundamental logic, arrays, functions, ES6, OOP, and sorting structures.",
          rating: 4.9,
          reviewsCount: 22e4,
          duration: "300 hours",
          level: "Beginner"
        },
        {
          title: "Modern JavaScript From Google Developers & MDN Hub",
          platform: "MDN Web Docs / YouTube Tutorials",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
          description: "The definitive absolute documentation guide and reference modules for intermediate to experienced web engineers.",
          rating: 4.8,
          reviewsCount: 45e3,
          duration: "Self-paced reference",
          level: "All Levels"
        },
        {
          title: "Programming Foundations with JavaScript, HTML, and CSS",
          platform: "Coursera (Duke University)",
          url: "https://www.coursera.org/learn/duke-programming-web",
          description: "A foundational course walking you through basic programming ideas including loops, green screens, and canvas dynamics.",
          rating: 4.6,
          reviewsCount: 15400,
          duration: "20 hours",
          level: "Beginner"
        }
      ]
    },
    {
      keywords: ["react", "vue", "angular", "nextjs", "next.js"],
      primary: "React / Modern Front-end",
      courses: [
        {
          title: "React Course for Beginners \u2013 Learn React 18 with Projects",
          platform: "YouTube (freeCodeCamp.org)",
          url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
          description: "Learn React key hooks, JSX parsing, state props, responsive data rendering, and deploy dynamic visual web apps.",
          rating: 4.9,
          reviewsCount: 78e3,
          duration: "12 hours",
          level: "Beginner"
        },
        {
          title: "Developing Front-End Apps with React",
          platform: "Coursera (IBM)",
          url: "https://www.coursera.org/learn/developing-applications-with-react",
          description: "Discover component states, virtual DOM processes, prop synchronization, and building beautiful high-contrast interfaces.",
          rating: 4.7,
          reviewsCount: 11200,
          duration: "18 hours",
          level: "Intermediate"
        },
        {
          title: "React Quick Start Guide & Standard Interactive Tutoring",
          platform: "Official React dev portal",
          url: "https://react.dev/learn",
          description: "The official standard learning guides highlighting virtual state mutations, nested elements, and effect arrays.",
          rating: 4.8,
          reviewsCount: 34e3,
          duration: "Self-paced",
          level: "Beginner"
        }
      ]
    },
    {
      keywords: ["ai", "machine learning", "ml", "deep learning", "neural", "nlp", "llm", "intelligence"],
      primary: "Artificial Intelligence & ML",
      courses: [
        {
          title: "Machine Learning Specialization",
          platform: "Stanford / DeepLearning.AI",
          url: "https://www.coursera.org/specializations/machine-learning-introduction",
          description: "Understand the fundamentals of machine learning, regression models, neural vectors, and clustering algorithms.",
          rating: 4.9,
          reviewsCount: 125e3,
          duration: "2-3 months",
          level: "Beginner"
        },
        {
          title: "Intro to Artificial Intelligence with Python",
          platform: "Harvard Online (CS50)",
          url: "https://cs50.harvard.edu/ai/",
          description: "Explore the concepts and algorithms at the foundation of modern artificial intelligence, machine learning, and game engines.",
          rating: 4.9,
          reviewsCount: 31e3,
          duration: "7 weeks",
          level: "Intermediate"
        },
        {
          title: "Google AI for Anyone",
          platform: "edX (Google)",
          url: "https://www.edx.org/learn/artificial-intelligence/google-google-ai-for-anyone",
          description: "Learn what artificial intelligence is, what deep neural weights mean, and how machine learning serves daily solutions.",
          rating: 4.7,
          reviewsCount: 18400,
          duration: "4 weeks (2 hours/week)",
          level: "Beginner"
        }
      ]
    },
    {
      keywords: ["marketing", "seo", "digital branding", "ads"],
      primary: "Digital Marketing",
      courses: [
        {
          title: "Google Digital Marketing & E-commerce Certificate",
          platform: "Coursera (Google)",
          url: "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce",
          description: "Develop skills in SEO indexing, customer personas, paid social marketing campaigns, and transactional analytics engines.",
          rating: 4.8,
          reviewsCount: 46200,
          duration: "6 months",
          level: "Beginner"
        },
        {
          title: "SEO Training Course by HubSpot Academy",
          platform: "HubSpot Academy",
          url: "https://academy.hubspot.com/courses/seo-training",
          description: "Learn to build a solid search engine optimization foundation, evaluate keywords, perform crawl checks, and build authority.",
          rating: 4.6,
          reviewsCount: 12100,
          duration: "3.5 hours",
          level: "Beginner"
        }
      ]
    },
    {
      keywords: ["design", "ux", "ui", "figma", "sketch", "photoshop"],
      primary: "UX/UI Design",
      courses: [
        {
          title: "Figma Full Tutorial for Beginners",
          platform: "YouTube (freeCodeCamp)",
          url: "https://www.youtube.com/watch?v=FTFaQWZBqA8",
          description: "Learn vector alignment grids, component setups, prototype linkages, micro-scale layouts, and creative wireframing.",
          rating: 4.9,
          reviewsCount: 48e3,
          duration: "5 hours",
          level: "Beginner"
        },
        {
          title: "Google UX Design Professional Certificate",
          platform: "Coursera (Google)",
          url: "https://www.coursera.org/professional-certificates/google-ux-design",
          description: "Design mobile wireframes, conduct usability surveys, create personas, design high-fidelity components, and build a resume portfolio.",
          rating: 4.8,
          reviewsCount: 92400,
          duration: "3-6 months",
          level: "Beginner"
        }
      ]
    }
  ];
  const matched = subjects.find((sub) => sub.keywords.some((k) => qStr.includes(k)));
  if (matched) {
    return {
      query,
      summary: `Procedural search matched your query for "${matched.primary}". Here are some of the most popular, high-grade free learning certificates and tutorials available globally. Configure your **GEMINI_API_KEY** in the Secrets panel to activate live web capabilities powered by Google Search Grounding!`,
      courses: matched.courses.map((c, idx) => ({
        id: `gen-${idx}-${Date.now()}`,
        ...c
      }))
    };
  }
  return {
    query,
    summary: `Showing free online courses found for "${query}". These global open tutorials and classes are perfectly accessible. Add your **GEMINI_API_KEY** in the Secrets panel to activate real-time web crawlers and Google Grounding queries.`,
    courses: [
      {
        id: `gen-gen1-${Date.now()}`,
        title: `Introduction to ${query}`,
        platform: "Coursera / Global Academic Audits",
        url: "https://www.coursera.org",
        description: `Learn the fundamentals of ${query} through free audit models, academic slide decks, and guided modules.`,
        rating: 4.7,
        reviewsCount: 5400,
        duration: "4 weeks",
        level: "Beginner"
      },
      {
        id: `gen-gen2-${Date.now()}`,
        title: `${query} Master Class and Reference Lessons`,
        platform: "edX / Open Universities",
        url: "https://www.edx.org",
        description: `Enhance your conceptual model of ${query} with expert-led lectures and comprehensive practice challenges.`,
        rating: 4.8,
        reviewsCount: 3800,
        duration: "6 weeks",
        level: "Intermediate"
      },
      {
        id: `gen-gen3-${Date.now()}`,
        title: `${query} crash course for all programmers and users`,
        platform: "YouTube Open Courseware",
        url: "https://www.youtube.com",
        description: `A comprehensive visual video series explaining core variables, real-world examples, and project demos about ${query}.`,
        rating: 4.9,
        reviewsCount: 15600,
        duration: "6 hours",
        level: "All Levels"
      }
    ]
  };
}
app.post("/api/search", async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Missing or invalid search query." });
  }
  const ai = getGeminiClient();
  if (!ai) {
    console.log("GEMINI_API_KEY not configured or is placeholder. Using procedural fallback system.");
    const proceduralResult = generateProceduralCourses(query);
    return res.json(proceduralResult);
  }
  try {
    const systemPrompt = `You are an expert online education advisor. Your goal is to find high-quality, actual, completely free online courses, tutorials, video series, or text modules for the user's requested topic of interest.
To help the user, you MUST search on Google using your search tool to find real educational platforms (like YouTube, Coursera with its free audit options, edX, MIT OpenCourseWare, freeCodeCamp, Google Developers, Harvard Online, Khan Academy, or equivalent).
Make absolutely sure the course URLs you provide are real, working links.
You MUST output the result in structured JSON according to the schema provided.
Do not introduce fake URLs or placeholdered links.`;
    const searchPrompt = `Search across all Google platforms and trusted sites to locate 4 to 6 of the best FREE courses for this subject: "${query}". Ensure every single response points directly to a real url, platform name, precise description, rating, duration and appropriate learner level.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: searchPrompt,
      config: {
        systemInstruction: systemPrompt,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            summary: {
              type: import_genai.Type.STRING,
              description: "A professional 2-3 sentence overview highlighting what kinds of free courses are available and quick advice for searching."
            },
            courses: {
              type: import_genai.Type.ARRAY,
              items: {
                type: import_genai.Type.OBJECT,
                properties: {
                  title: { type: import_genai.Type.STRING, description: "Display title of the free course" },
                  platform: { type: import_genai.Type.STRING, description: "Name of the platform, e.g. YouTube (freeCodeCamp), Coursera (University Name), edX, MIT OCW" },
                  url: { type: import_genai.Type.STRING, description: "A valid, real clickable URL to go directly to this course or playlist found during search" },
                  description: { type: import_genai.Type.STRING, description: "A quick, structured summary of what the student will learn (1-2 sentences)" },
                  rating: { type: import_genai.Type.NUMBER, description: "Dynamic estimated student rating, scale from 4.0 up to 5.0" },
                  reviewsCount: { type: import_genai.Type.INTEGER, description: "Estimated review/rating count, e.g. 1500" },
                  duration: { type: import_genai.Type.STRING, description: "Duration string, e.g. '12 hours', '4 weeks'" },
                  level: { type: import_genai.Type.STRING, description: "Target level: 'Beginner', 'Intermediate', 'Advanced', or 'All Levels'" }
                },
                required: ["title", "platform", "url", "description", "rating"]
              },
              description: "List of 4 to 6 best free courses, verified with real search links."
            }
          },
          required: ["summary", "courses"]
        }
      }
    });
    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empty text response returned from Gemini API");
    }
    let cleanText = textOutput.trim();
    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```(?:json)?\n?/i, "");
      cleanText = cleanText.replace(/```$/, "").trim();
    }
    const parsedData = JSON.parse(cleanText);
    let rawCourses = [];
    if (parsedData && Array.isArray(parsedData.courses)) {
      rawCourses = parsedData.courses;
    } else if (Array.isArray(parsedData)) {
      rawCourses = parsedData;
    }
    const validatedCourses = rawCourses.map((c, index) => ({
      ...c,
      id: `ai-${index}-${Date.now()}`,
      rating: Number(c.rating) || 4.7,
      reviewsCount: Number(c.reviewsCount) || Math.floor(Math.random() * 8e3) + 1200,
      level: c.level || "Beginner"
    }));
    res.json({
      query,
      summary: parsedData.summary || `Recommended free resources for studying ${query}.`,
      courses: validatedCourses
    });
  } catch (error) {
    console.error("Gemini Search Grounding error:", error);
    const backupResult = generateProceduralCourses(query);
    res.json({
      ...backupResult,
      summary: `Note: Live Google Search encountered an issue (${error.message || "Timeout"}). Below are the alternative high-quality recommended free courses on this topic.`
    });
  }
});
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}
setupServer();
//# sourceMappingURL=server.cjs.map
