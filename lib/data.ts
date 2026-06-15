import { Skill, Project, Experience } from './types';

export const skills: Skill[] = [
  // Python
  { name: 'Python', level: 95, category: 'Python' },
  { name: 'Pandas', level: 90, category: 'Python' },
  { name: 'NumPy', level: 88, category: 'Python' },
  { name: 'Scikit-learn', level: 85, category: 'Python' },

  // ML/AI
  { name: 'Machine Learning', level: 92, category: 'ML/AI' },
  { name: 'Deep Learning', level: 88, category: 'ML/AI' },
  { name: 'NLP', level: 85, category: 'ML/AI' },
  { name: 'Computer Vision', level: 80, category: 'ML/AI' },

  // Data Analysis
  { name: 'Data Visualization', level: 90, category: 'Data Analysis' },
  { name: 'Statistical Analysis', level: 88, category: 'Data Analysis' },
  { name: 'SQL', level: 92, category: 'Data Analysis' },
  { name: 'Excel/Power BI', level: 85, category: 'Data Analysis' },

  // Frontend/Backend/Tools
  { name: 'React', level: 85, category: 'Frontend/Backend/Tools' },
  { name: 'FastAPI', level: 82, category: 'Frontend/Backend/Tools' },
  { name: 'Docker', level: 80, category: 'Frontend/Backend/Tools' },
  { name: 'Git', level: 90, category: 'Frontend/Backend/Tools' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Sentiment Analysis Dashboard',
    description: 'Real-time sentiment analysis tool using NLP and deep learning to analyze Twitter data. Features interactive visualizations and trend detection.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
    tags: ['NLP', 'Deep Learning', 'Python', 'React'],
    link: '#',
    github: '#',
  },
  {
    id: '2',
    title: 'Customer Churn Prediction',
    description: 'Machine learning model predicting customer churn with 94% accuracy. Includes feature engineering, model selection, and deployment pipeline.',
    image: 'https://images.unsplash.com/photo-1516321325253-23ef0c3107aa?w=500&h=300&fit=crop',
    tags: ['Machine Learning', 'Python', 'Data Analysis'],
    link: '#',
    github: '#',
  },
  {
    id: '3',
    title: 'Stock Market Analysis',
    description: 'Comprehensive analysis of stock market trends using time series analysis and predictive modeling. Interactive dashboard for real-time insights.',
    image: 'https://images.unsplash.com/photo-1526628652108-0c4dd09e682f?w=500&h=300&fit=crop',
    tags: ['Data Analysis', 'Visualization', 'Python', 'Finance'],
    link: '#',
    github: '#',
  },
  {
    id: '4',
    title: 'Image Classification API',
    description: 'FastAPI-based service for image classification using pre-trained CNN models. Deployed on cloud with Docker containerization.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&h=300&fit=crop',
    tags: ['Computer Vision', 'FastAPI', 'Docker', 'Deep Learning'],
    link: '#',
    github: '#',
  },
];

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Senior Data Scientist',
    company: 'TechVision Analytics',
    period: '2022 - Present',
    description: 'Leading ML projects, mentoring junior data scientists, and implementing production-level AI solutions for Fortune 500 clients.',
  },
  {
    id: '2',
    title: 'Data Analyst',
    company: 'DataFlow Solutions',
    period: '2020 - 2022',
    description: 'Performed exploratory data analysis, created automated dashboards, and developed predictive models for business intelligence.',
  },
  {
    id: '3',
    title: 'ML Engineer Intern',
    company: 'AI Innovations Lab',
    period: '2019 - 2020',
    description: 'Developed and trained machine learning models, contributed to open-source projects, and collaborated on research initiatives.',
  },
];

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
