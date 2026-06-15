export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Python' | 'ML/AI' | 'Data Analysis' | 'Frontend/Backend/Tools';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
