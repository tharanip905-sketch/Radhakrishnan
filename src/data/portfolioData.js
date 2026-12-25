export const personalInfo = {
  name: 'Radhakrishnan V',
  initials: 'RV',
  heroHeading: "Hi, I'm Radhakrishnan V",
  role: 'Computer Science & Engineering Student | Aspiring AI, Machine Learning & Software Developer.',
  tagline:
    'I build data-driven Machine Learning models and reliable software applications using Python, Java, and modern analytical tools to solve real-world problems.',
  email: 'radha93843216@gmail.com',
  phone: '+91 9384321691',
  phoneHref: 'tel:+919384321691',
  location: 'Tamil Nadu, India',
  locationDetail: 'Tamil Nadu, India (Namakkal / Dharmapuri)',
  github: 'https://github.com/Radhakrishnan-125',
  githubDisplay: 'github.com/Radhakrishnan-125',
  linkedin: 'https://www.linkedin.com/in/radhakrishnanv2005',
  linkedinDisplay: 'linkedin.com/in/radhakrishnanv2005',
  resumePath: '/Radhakrishnan_V_Resume.pdf',
  resumePrompt:
    'Want the full academic and project timeline in one place? Download my one-page resume (PDF).',
  footerText:
    '© 2026 Radhakrishnan V. Designed and built to showcase projects in AI, Machine Learning, and Software Development.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  paragraphs: [
    'I am Radhakrishnan V, a motivated Computer Science and Engineering undergraduate at Paavai College of Engineering (2023–2027) with a strong interest in Artificial Intelligence, Machine Learning, Computer Vision, and software development. I enjoy transforming raw data and complex requirements into practical, well-structured technical solutions using Python, Java, and core machine learning libraries.',
    'During my internship as a Junior Software Trainee at Eagle-HiTech Softclou Pvt Ltd, I contributed to the "CMAC" project by designing and coding software components according to project specifications while collaborating to meet deadlines. Alongside industry training, I have built end-to-end machine learning projects—including Mobile Price Classification and House Price Prediction—covering data preprocessing, exploratory data analysis, feature selection, and algorithm benchmarking.',
    'Backed by strong analytical thinking, self-learning habits, and teamwork—including representing my district in official Republic Day and Independence Day ceremonial parades—I am actively seeking entry-level software development, AI, and Machine Learning opportunities where I can contribute to impactful projects and grow continuously as a technology professional.',
  ],
  highlights: [
    {
      label: 'Academic Degree',
      value: 'B.E. Computer Science and Engineering',
      subvalue: 'Paavai College of Engineering (2023–2027)',
      accent: 'crimson',
    },
    {
      label: 'Core Focus',
      value: 'AI, Machine Learning & Computer Vision',
      subvalue: 'Building data-driven models & practical software',
      accent: 'red',
    },
    {
      label: 'Core Development',
      value: 'Python & Java Programming',
      subvalue: 'Clean, structured, reliable implementation',
      accent: 'crimson',
    },
    {
      label: 'Industry Experience',
      value: 'Junior Software Trainee — CMAC Project',
      subvalue: 'Eagle-HiTech Softclou Pvt Ltd (Jun 2025 – Jul 2025)',
      accent: 'red',
    },
    {
      label: 'Engineering Mindset',
      value: 'Solving Real-World Problems',
      subvalue: 'Data preprocessing, EDA, benchmarking & teamwork',
      accent: 'crimson',
    },
  ],
};

export const skillsData = {
  intro:
    'I combine foundational programming skills with machine learning workflows and collaborative development tools to turn ideas and datasets into working systems.',
  categories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core Languages',
      accent: 'red',
      skills: [
        { name: 'Python', tag: 'AI / ML & Scripting' },
        { name: 'Java', tag: 'OOP & Software Dev' },
      ],
    },
    {
      id: 'ml-ds',
      title: 'Machine Learning & Data Science',
      subtitle: 'Modeling & Analytics',
      accent: 'crimson',
      skills: [
        { name: 'Scikit-learn', tag: 'ML Pipelines' },
        { name: 'Pandas', tag: 'Data Manipulation' },
        { name: 'NumPy', tag: 'Numerical Computing' },
        { name: 'Matplotlib', tag: 'Data Visualization' },
        { name: 'Data Preprocessing', tag: 'Cleaning & Scaling' },
        { name: 'Exploratory Data Analysis (EDA)', tag: 'Pattern Discovery' },
        { name: 'Feature Selection', tag: 'Signal Optimization' },
        { name: 'Classification & Regression', tag: 'Supervised Learning' },
      ],
    },
    {
      id: 'web',
      title: 'Web Technologies',
      subtitle: 'Markup & Structure',
      accent: 'red',
      skills: [{ name: 'HTML', tag: 'Semantic Structure' }],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      subtitle: 'Workflow & Data',
      accent: 'crimson',
      skills: [
        { name: 'Git', tag: 'Version Control' },
        { name: 'GitHub', tag: 'Code Collaboration' },
        { name: 'Microsoft Excel', tag: 'Spreadsheet Analysis' },
      ],
    },
    {
      id: 'soft-skills',
      title: 'Soft Skills',
      subtitle: 'Collaboration & Growth',
      accent: 'red',
      skills: [
        { name: 'Problem-Solving', tag: 'Structured Debugging' },
        { name: 'Analytical Thinking', tag: 'Data-First Reasoning' },
        { name: 'Teamwork', tag: 'Cross-Team Delivery' },
        { name: 'Adaptability', tag: 'Agile Workflows' },
        { name: 'Communication', tag: 'Clear Technical Sync' },
        { name: 'Self-Learning', tag: 'Continuous Upskilling' },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: 'mobile-price-classification',
    index: '01',
    title: 'Mobile Price Classification',
    category: 'Supervised Classification',
    accent: 'red',
    description:
      'A supervised machine learning system that predicts mobile phone price categories based on hardware and technical specifications.',
    problem:
      'Comparing smartphone specifications across models makes estimating fair price brackets difficult without automated analysis. This project automates mobile price-range classification using structured device features.',
    workflow: [
      'Data preprocessing',
      'Exploratory Data Analysis',
      'Classification algorithms',
      'Model comparison',
      'Prediction workflow',
    ],
    caseStudy: {
      challenge:
        'Smartphone buyers and analysts face wide price variation across overlapping hardware specs, making manual price-tier estimation inconsistent.',
      approach:
        'Loaded and inspected the mobile specifications dataset using Pandas and NumPy, visualized feature distributions and correlations with Matplotlib, and performed data preprocessing. Built and benchmarked multiple classification algorithms in Scikit-learn to compare predictive performance across price ranges.',
      outcome:
        'Selected the top-performing classification model and integrated it into a clear prediction workflow capable of categorizing mobile devices into their respective price brackets accurately.',
    },
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/Radhakrishnan-125',
  },
  {
    id: 'house-price-prediction',
    index: '02',
    title: 'House Price Prediction Using Smart Regression Techniques',
    category: 'Predictive Regression Analytics',
    accent: 'crimson',
    description:
      'A machine learning project that estimates residential property prices using housing features and regression techniques.',
    problem:
      'Property valuation depends on multiple interacting housing features. This project builds an accurate, data-backed regression model to forecast house prices reliably from property specifications.',
    workflow: [
      'Data preprocessing',
      'Feature selection',
      'Exploratory Data Analysis',
      'Regression model implementation',
      'Model evaluation',
    ],
    caseStudy: {
      challenge:
        'Predicting house prices accurately requires identifying which property features meaningfully drive valuation while filtering out noise in raw housing data.',
      approach:
        'Cleaned and preprocessed the housing dataset, conducted exploratory data analysis (EDA) with Matplotlib, and performed feature selection to highlight high-impact variables. Trained and evaluated multiple regression models in Scikit-learn to compare error rates and generalization.',
      outcome:
        'Identified the best-performing regression model for estimating house prices from property specifications, creating a structured pipeline for data-driven real estate price prediction.',
    },
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/Radhakrishnan-125',
  },
];

export const experienceData = [
  {
    role: 'Junior Software Trainee',
    company: 'Eagle-HiTech Softclou Pvt Ltd',
    period: 'June 2025 – July 2025',
    project: 'CMAC Software Project',
    responsibilities: [
      'Contributed directly to the development of the "CMAC" software project by designing and coding functional software components based on technical project specifications.',
      'Applied structured programming and problem-solving skills to troubleshoot implementation tasks and deliver reliable modules within project deadlines.',
      'Collaborated with a professional team and adapted quickly to new technologies and engineering workflows.',
    ],
  },
];

export const educationData = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Paavai College of Engineering',
    location: 'Namakkal, Tamil Nadu',
    period: '2023–2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.79',
    accent: 'crimson',
    status: 'Pursuing Undergraduate Degree',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Paramveer Hi-Tech Matric Hr. Sec. School',
    location: 'Dharmapuri, Tamil Nadu',
    period: '2021–2023',
    scoreLabel: 'Percentage',
    scoreValue: '68.3%',
    accent: 'red',
    status: 'Higher Secondary Education',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Paramveer Hi-Tech Matric Hr. Sec. School',
    location: 'Dharmapuri, Tamil Nadu',
    period: 'Secondary School',
    scoreLabel: 'Percentage',
    scoreValue: '99%',
    accent: 'crimson',
    status: 'Secondary Education',
  },
];

export const certificationsData = [
  {
    title: 'Full Stack Web Development',
    issuer: 'CodeEmy',
    category: 'Web Development',
    accent: 'red',
  },
  {
    title: 'Game Development',
    issuer: 'Karpagam',
    category: 'Interactive Software',
    accent: 'crimson',
  },
  {
    title: 'Paper Presentation',
    issuer: 'PGP',
    category: 'Technical Presentation',
    accent: 'red',
  },
  {
    title: 'Climate and Environment',
    issuer: 'Way2me',
    category: 'Environmental Awareness',
    accent: 'crimson',
  },
];

export const extracurricularData = {
  title: 'Ceremonial Parade Participant',
  organization: 'District Administration, Namakkal',
  events: ['Republic Day 2026', 'Independence Day 2025'],
  description:
    'Participated in the official Ceremonial Parade for Republic Day (2026) and Independence Day (2025), demonstrating discipline, teamwork, and civic dedication.',
};

export const contactData = {
  heading: "Let's Build Something Impactful Together.",
  opportunityMessage:
    'I am currently looking for internships and entry-level roles in Software Development, Artificial Intelligence, and Machine Learning. Whether you have an opportunity, a project collaboration, or just want to connect, feel free to send a message or reach out directly.',
};
