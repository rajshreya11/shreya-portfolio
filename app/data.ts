export const email = "rajshreya2810@gmail.com",
  github = "https://github.com/rajshreya11",
  linkedin = "https://www.linkedin.com/in/shreya-raj-4a0627212",
  resume = "/Shreya_Raj_Resume.pdf",
  locationText = "Bengaluru, India",
  availability = "Available for opportunities",
  status = "Immediate joiner · Open to relocation across India",
  summary =
    "11 months of Java backend experience at Wolken Software and 6 months of .NET full-stack development at Infosys.";
export const jobs = [
  [
    ".NET full-stack development",
    "Infosys Ltd.",
    "System Engineer",
    "Feb 2026 – Jul 2026 · Mysuru",
    "I connected Angular forms to ASP.NET Core APIs with TypeScript and HttpClient. I implemented authentication and CRUD operations in C# using Entity Framework Core, LINQ and SQL Server stored procedures. I checked API requests and database changes with Postman, Visual Studio and SSMS, and tracked changes in Git.",
  ],
  [
    "Java backend development",
    "Wolken Software Pvt. Ltd.",
    "Associate Product Developer",
    "Oct 2024 – Sep 2025 · Bengaluru",
    "I developed Java modules and reusable REST and SOAP APIs for enterprise IT service management. I mapped custom attributes to JSON payloads and automated response processing with JavaScript and jq for service requests and ticket creation. I tested integrations and MySQL queries and updated records through JDBC. I used Git, Bitbucket and Jira for code reviews and Agile sprints.",
  ],
];
export const skills = [
  [
    "Frontend",
    "Angular, TypeScript, JavaScript, RxJS, HTML5, CSS3, HttpClient",
    "ShoppingKart",
  ],
  [
    "API & Integration",
    "REST APIs, SOAP APIs, JSON, Swagger, OpenAPI, Postman",
    "Wolken Software",
  ],
  [
    "Backend",
    "Java, C#, Python, ASP.NET Core, .NET, JDBC, Entity Framework Core, LINQ, FastAPI, SQLAlchemy",
    "Wolken Software · Speech-to-Text",
  ],
  [
    "Data & Cloud",
    "SQL, SQL Server, MySQL, PostgreSQL, Stored Procedures, AWS EC2, S3, RDS, IAM, VPC",
    "Infosys · AWS Academy",
  ],
  [
    "Developer tools",
    "Git, Bitbucket, Jira, Visual Studio, VS Code, SSMS, MySQL Workbench, DBeaver, MSTest",
  ],
  [
    "Engineering fundamentals",
    "Object-oriented programming, debugging, workflow automation, API integration, database connectivity, Agile and Scrum, code reviews",
  ],
  ["Currently learning", "Spring Boot, Hibernate and JPA, Bootstrap"],
];
export const education = [
  "BE in Computer Science Engineering",
  "2020 – 2024 · PES College of Engineering, Mandya, Karnataka · Visvesvaraya Technological University",
  "AWS Academy Cloud Virtual Internship",
  "Sep – Dec 2023 · Remote · Cloud infrastructure, EC2, S3, RDS, IAM, VPC, networking and cloud security fundamentals.",
];
export const projects = [
  {
    slug: "shoppingkart",
    title: "ShoppingKart",
    type: "Full-stack engineering",
    intro:
      "An e-commerce application that takes shoppers from product discovery to checkout and ratings.",
    problem:
      "Customers need to keep their cart intact across protected pages. The API also needs to validate purchase requests independently of the browser.",
    work: "I built the Angular forms, route protection and REST endpoints for registration, login, product and category management, carts, orders and ratings.",
    stack:
      "Angular 15 · TypeScript · RxJS · C# · ASP.NET Core Web API (.NET 10) · Entity Framework Core · SQL Server · Swagger · MSTest",
    steps: [
      "Angular",
      "ASP.NET Core Web API",
      "Application logic",
      "Entity Framework Core",
      "SQL Server",
    ],
    details: [
      "Send a cart item with HttpClient",
      "Validate the request DTO",
      "Apply cart rules",
      "Map the record through a repository",
      "Persist the cart change",
    ],
    test: "I documented endpoints in Swagger and wrote MSTest checks for request models. I configured CORS and implemented password hashing and error handling.",
    lesson:
      "A route guard controls navigation. The API still needs to check every request. A useful next test would simulate two simultaneous cart updates.",
  },
  {
    slug: "speech-to-text",
    title: "Multilingual AI Speech-to-Text",
    type: "AI integration & backend development",
    intro:
      "A searchable transcript workspace for conversations that switch between Hindi and English.",
    problem:
      "A spoken phrase can be hard to find again, especially when a conversation changes languages mid-sentence.",
    work: "I connected a pre-trained Faster-Whisper model to FastAPI and built an Angular interface for viewing, editing and deleting saved transcripts.",
    stack:
      "Python · Faster-Whisper · FastAPI · Angular · TypeScript · PostgreSQL · SQLAlchemy",
    steps: [
      "Angular interface",
      "FastAPI",
      "Faster-Whisper",
      "SQLAlchemy",
      "PostgreSQL",
    ],
    details: [
      "Submit an audio file",
      "Receive the upload",
      "Transcribe mixed speech",
      "Map the transcript to a record",
      "Save for later retrieval",
    ],
    test: "A validation plan would compare mixed-language samples with manual transcripts, then check that edits and deletions survive a reload.",
    lesson:
      "Model inference and record editing have different latency requirements. Longer uploads could run as background jobs with visible progress.",
    repo: github + "/SpeechToText",
  },
  {
    slug: "plate-detection",
    title: "Fake Number Plate Detection",
    type: "Computer vision · 2023",
    intro:
      "A computer vision project combining CNN analysis with optical character recognition to examine registration plates.",
    problem:
      "A vehicle image contains far more than the registration text. The plate must be isolated before its characters can be read.",
    work: "I preprocessed vehicle images, detected plate regions, extracted areas of interest and used CNN analysis and OCR.",
    stack: "Python · TensorFlow · Keras · OpenCV · CNN · OCR",
    steps: [
      "Input image",
      "Preprocessing",
      "Plate detection",
      "Region extraction",
      "Character recognition",
      "Output",
    ],
    details: [
      "Load a vehicle image",
      "Prepare the image for analysis",
      "Locate the plate",
      "Crop to the detected region",
      "Read characters",
      "Review the extracted text",
    ],
    test: "Evaluation included accuracy, precision, recall and F1-score. No numerical scores are published.",
    lesson:
      "Reading the characters alone cannot establish authenticity. Future tests could separate localization errors from character recognition errors under glare and perspective distortion.",
  },
];
export type Project = (typeof projects)[number];
