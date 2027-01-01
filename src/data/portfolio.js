export const portfolio = {
  name: 'Venkata Prasad Pandilla',
  title: 'AI/ML Engineer | Python | Machine Learning | Generative AI',
  location: 'Ongole, Andhra Pradesh',
  email: 'pandillavenkataprasad@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/venkata-prasad-pandilla-1bb744142/',
    github: 'https://github.com/venkataprasad2024',
    resume: '/resume.pdf',
  },
  roles: ['AI/ML Engineer', 'Python', 'Machine Learning', 'Generative AI'],
  about:
    'I am an MCA graduate (2026) focused on AI and machine learning, with Python project experience in Naive Bayes spam detection, a full-stack internship building web apps and REST APIs, and a foundation in Java, OOP and data structures and algorithms. I am seeking an AI/ML Engineer role.',
  aboutCard: {
    education: 'MCA / Aditya University',
    duration: '2024 → 2026',
    cgpa: '8.80 / 10',
    careerGoal: 'AI/ML Engineer',
  },
  skills: {
    'AI & ML': ['Machine Learning', 'Naive Bayes', 'Text Classification', 'Text Preprocessing', 'Bag-of-Words', 'NumPy'],
    'Currently learning': ['Deep Learning', 'NLP', 'Generative AI'],
    Languages: ['Python', 'Java', 'JavaScript (ES6+)'],
    Web: ['Flask', 'React.js', 'Node.js', 'Express.js', 'Bootstrap', 'REST APIs'],
    Databases: ['MySQL', 'MongoDB', 'SQL'],
    Tools: ['Jupyter Notebook', 'Git', 'GitHub', 'VS Code', 'Postman'],
    'Core CS': ['OOP', 'Data Structures and Algorithms', 'HTTP/HTTPS', 'TCP/IP'],
    Cloud: ['AWS (EC2, S3, IAM)'],
  },
  projects: [
    {
      id: 'docquery',
      name: 'DocQuery',
      eyebrow: 'RAG-based document Q&A assistant',
      year: 'In Progress',
      badge: 'In Progress',
      stack: ['Python', 'LangChain', 'ChromaDB', 'Flask', 'LLM API'],
      description:
        'I am building it to answer questions from uploaded PDFs with page citations, using chunking, embeddings and semantic search, with grounded prompts that decline when the answer is missing.',
      pipeline: ['PDF input', 'Chunking', 'Embeddings', 'Semantic search', 'Grounded answer'],
      accent: 'cyan',
    },
    {
      id: 'spam',
      name: 'AI-Powered Spam Mail Detection System',
      eyebrow: 'Naive Bayes text classification',
      year: '2025',
      stack: ['Python', 'Flask', 'NumPy'],
      description:
        'I built a Naive Bayes classifier with 90%+ accuracy on 1000+ emails, using text preprocessing and Bag-of-Words, in a 3-layer MVC-inspired structure.',
      pipeline: ['Raw email', 'Preprocess', 'Bag-of-Words', 'Naive Bayes', 'Spam / ham'],
      accent: 'orange',
    },
    {
      id: 'etrack',
      name: 'ETrack',
      eyebrow: 'College Property Management System',
      year: '2025',
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'WebSockets'],
      description:
        'I built it to track 500+ devices across 10+ locations, with real-time complaint tracking that reduced resolution delays by 30%.',
      pipeline: ['Device record', 'Location data', 'Live complaint', 'WebSocket update', 'Resolution'],
      accent: 'blue',
    },
  ],
  experience: {
    role: 'Full Stack Developer Intern',
    company: 'Technical Hub',
    period: 'Jun 2025 to Aug 2025',
    points: ['I developed 3 full-stack web apps serving 100+ users.', 'I designed and built 12+ REST APIs with CRUD and role-based access control.']
  },
  education: [
    { degree: 'MCA', school: 'Aditya University', period: '2024-2026', detail: 'CGPA 8.80/10' },
    { degree: 'B.Com', school: 'Sri Venkateswara Degree College', period: '2019-2023', detail: '' },
  ],
  certification: 'AWS Cloud Technical Essentials (Coursera / Amazon Web Services)',
};

export const spamSamples = [
  { label: 'spam', text: 'Congratulations you have won a free prize claim your cash reward now' },
  { label: 'spam', text: 'Urgent offer click now to get your exclusive bonus money' },
  { label: 'spam', text: 'You are selected for a lucky gift voucher reply to collect' },
  { label: 'spam', text: 'Win a free vacation by claiming your limited prize today' },
  { label: 'ham', text: 'Can we meet tomorrow to discuss the project update' },
  { label: 'ham', text: 'Please review the attached notes before our team call' },
  { label: 'ham', text: 'Your package will arrive tomorrow afternoon at the office' },
  { label: 'ham', text: 'Thanks for sending the report I will check it tonight' },
];

export const keywordAnswers = [
  { keywords: ['docquery', 'rag', 'pdf', 'document'], answer: 'I am building DocQuery as a RAG-based document Q&A assistant with page citations, chunking, embeddings, semantic search, and grounded prompts.' },
  { keywords: ['spam', 'classifier', 'naive', 'mail'], answer: 'I built the spam mail detection system with Python, Flask, NumPy, text preprocessing, Bag-of-Words, and a Naive Bayes classifier.' },
  { keywords: ['etrack', 'property', 'device', 'complaint'], answer: 'I built ETrack as a college property management system tracking 500+ devices across 10+ locations with real-time complaint tracking.' },
  { keywords: ['skill', 'learn', 'technology', 'stack'], answer: 'My skills cover AI and ML, Python, Java, JavaScript, Flask, React.js, Node.js, databases, AWS, and core CS foundations.' },
  { keywords: ['education', 'degree', 'mca', 'college'], answer: 'I am pursuing an MCA at Aditya University from 2024-2026 with a CGPA of 8.80/10, after completing a B.Com from 2019-2023.' },
  { keywords: ['contact', 'email', 'hire', 'connect'], answer: 'You can reach me at pandillavenkataprasad@gmail.com or through LinkedIn.' }
];
