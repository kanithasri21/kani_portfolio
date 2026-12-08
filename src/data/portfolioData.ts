export type ProjectCategory = 'All' | 'AI/ML' | 'Full Stack' | 'Web';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  highlightBadge: string;
  problem: string;
  techStack: string[];
  result: string;
  githubUrl?: string;
  demoUrl?: string;
  metrics: { label: string; value: string }[];
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  tag: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  highlights: string[];
}

export interface SkillGroup {
  category: 'Languages' | 'ML/AI' | 'Web' | 'Tools';
  description: string;
  items: { name: string; level?: string }[];
}

export const PROFILE = {
  name: 'Kanitha Sri',
  role: 'B.Tech AI & Data Science Student',
  tagline: 'Turning Ideas into Digital Experience',
  location: 'Coimbatore, Tamil Nadu',
  email: 'kanithasri05@gmail.com',
  availability: '3rd Year B.Tech AI & DS • Open to Internships',
  summary:
    'I am a passionate and dedicated B.Tech Artificial Intelligence and Data Science student with a strong interest in technology, innovation, and problem-solving. I have knowledge of Web Development and Machine Learning, along with programming skills in Python, HTML, CSS, and JavaScript. I enjoy exploring new technologies, building creative solutions, and continuously improving my technical abilities. I am a quick learner, adaptable, and motivated to turn ideas into meaningful digital experiences.',
  socials: {
    github: 'https://github.com/kanithasri21',
    linkedin: 'https://www.linkedin.com/in/kanitha-sri-8435863b7',
  },
  resumeFile: `${import.meta.env.BASE_URL}Kanitha_Sri_Resume.pdf`,
};

export const HERO_METRICS = [
  { label: 'Academic Year', value: '3rd Year', detail: 'B.Tech AI & Data Science' },
  { label: 'CGPA', value: '7.98 / 10', detail: 'Christ The King Engg. College' },
  { label: 'Research', value: 'IEEE Paper', detail: 'HydroVision AI (LSTM + Flask)' },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'Christ The King Engineering College, Coimbatore, Tamil Nadu',
    period: '3rd Year',
    score: 'CGPA: 7.98 / 10.0',
    highlights: [
      'Core Focus: Machine Learning, Deep Learning (LSTM & CNNs), Computer Vision, SQL & Full-Stack Web Development with Flask',
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: 'Project & Research',
    title: 'HydroVision AI — IEEE Conference Paper',
    organization: 'LSTM + Flask',
    description:
      'Built an LSTM-based hydrological forecasting model integrated with a Flask web application, and published the work as an IEEE conference paper.',
    tag: 'IEEE Paper',
  },
  {
    period: 'Deep Learning',
    title: 'Plant Disease Detection (45 Classes)',
    organization: 'TensorFlow + MobileNetV2',
    description:
      'Trained a MobileNetV2 transfer-learning image classifier across 45 plant disease classes, achieving ~90% validation accuracy.',
    tag: 'Computer Vision',
  },
  {
    period: 'Full-Stack Web',
    title: 'College Fee System',
    organization: 'Deployed on Render',
    description:
      'Developed and deployed a live web-based College Fee System to streamline fee tracking and student payment records.',
    tag: 'Live App',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Programming and database query languages I actively use.',
    items: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'SQL' },
    ],
  },
  {
    category: 'ML/AI',
    description: 'Deep learning architectures and frameworks used in my projects.',
    items: [
      { name: 'TensorFlow' },
      { name: 'MobileNetV2' },
      { name: 'LSTM' },
    ],
  },
  {
    category: 'Web',
    description: 'Backend and frontend technologies for building and deploying web apps.',
    items: [
      { name: 'Flask' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    category: 'Tools',
    description: 'Development, experimentation, version control, and containerization tools.',
    items: [
      { name: 'Git' },
      { name: 'Google Colab' },
      { name: 'VS Code' },
      { name: 'Docker' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hydrovision-ai',
    title: 'HydroVision AI',
    subtitle: 'LSTM Forecasting Model & Flask Web Application',
    categories: ['AI/ML', 'Full Stack'],
    highlightBadge: 'IEEE Conference Paper',
    problem:
      'Accurately forecasting nonlinear hydrological time-series patterns for timely water-resource and risk insights.',
    techStack: ['Python', 'TensorFlow', 'LSTM', 'Flask', 'HTML', 'CSS'],
    result:
      'Built an LSTM forecasting pipeline served through a Flask web interface; research published as an IEEE conference paper.',
    metrics: [
      { label: 'Publication', value: 'IEEE Paper' },
      { label: 'Model', value: 'LSTM' },
      { label: 'Backend', value: 'Flask' },
    ],
  },
  {
    id: 'plant-disease-detection',
    title: 'Plant Disease Detection',
    subtitle: '45-Class Crop Leaf Classification with MobileNetV2',
    categories: ['AI/ML'],
    highlightBadge: '~90% Val Accuracy',
    problem:
      'Identifying crop leaf diseases early across many plant varieties so infections can be caught before spreading.',
    techStack: ['Python', 'TensorFlow', 'MobileNetV2', 'Google Colab'],
    result:
      'Trained a lightweight MobileNetV2 transfer-learning classifier across 45 plant disease classes, achieving ~90% validation accuracy.',
    metrics: [
      { label: 'Classes', value: '45 Diseases' },
      { label: 'Val Accuracy', value: '~90%' },
      { label: 'Backbone', value: 'MobileNetV2' },
    ],
  },
  {
    id: 'college-fee-system',
    title: 'College Fee System',
    subtitle: 'Web-Based Student Fee Management Application',
    categories: ['Full Stack', 'Web'],
    highlightBadge: 'Live Deployed',
    problem:
      'Manual college fee record tracking is error-prone and slow for students and administration to verify.',
    techStack: ['Python', 'Flask', 'SQL', 'HTML', 'CSS'],
    result:
      'Built and deployed a working College Fee System web application hosted live on Render.',
    demoUrl: 'https://college-fee-system-5.onrender.com',
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Hosting', value: 'Render' },
      { label: 'Stack', value: 'Flask + SQL' },
    ],
  },
];
