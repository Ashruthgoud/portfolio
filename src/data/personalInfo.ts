import { PersonalInfo, Skill, Education, Experience } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Ashruth Goud',
  title: 'UI/UX Designer',
  email: 'gopagariashruth@gmail.com',
  phone: '+91 9014674011',
  location: 'Hyderabad, India',
  bio: 'UI/UX Designer focused on crafting intuitive and delightful mobile experiences. I enjoy designing smooth user experiences and bringing them to life with clean interfaces. I thrive in fast-paced environments and love solving real-world user problems through design.',
  socialLinks: {
    linkedin: 'https://linkedin.com/in/ashruth-goud',
    github: 'https://github.com/ashruth-goud',
    whatsapp: 'https://wa.me/919014674011',
  },
};

export const careerObjective = `Determined and adaptable individual eager to embark on a career journey. While I may not possess extensive experience, I bring a strong work ethic, a growth mindset, and a passion for learning and improving. I am committed to investing time and effort into acquiring new skills and knowledge to excel in any role I undertake.`;

export const skills: Skill[] = [
  {
    category: 'Design Tools',
    items: ['Figma', 'Adobe XD', 'Miro', 'Whimsical'],
  },
  {
    category: 'Development',
    items: ['Flutter', 'Dart', 'React', 'Next.js', 'TypeScript'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'Java'],
  },
  {
    category: 'Cloud & Certifications',
    items: ['AWS Solutions Architect', 'Google Cloud Computing'],
  },
];

export const education: Education[] = [
  {
    institution: 'Vellore Institute of Technology',
    degree: 'B. Tech',
    location: 'Chennai',
    period: '2021 - 2025',
    grade: 'CGPA: 6.94',
  },
  {
    institution: 'Racharla Junior College',
    degree: 'Intermediate',
    location: 'Hyderabad',
    period: '2019 - 2021',
    grade: 'Percentage: 75%',
  },
  {
    institution: 'Oxford High School',
    degree: '10th Standard',
    location: 'Hyderabad',
    period: '2018 - 2019',
    grade: 'CGPA: 8.8',
  },
];

export const experience: Experience[] = [
  {
    company: 'NextKinLife LLC',
    role: 'UI Development Intern',
    period: 'June 2025 – October 2025',
    location: 'Innovation & Technology',
    description: [
      'Successfully completed an internship with NextKinLife LLC from June 2025 to October 2025.',
      'Developed custom widgets to enhance code modularity and reusability.',
      'Worked on UI development to ensure pixel-perfect and responsive interfaces.',
      'Took ownership of complete screen development, managing the process from design implementation to integration.',
      'Created and maintained data helper utilities to streamline data operations.',
      'Organized and maintained constant files (Colors, Texts, etc.) for consistent application styling.',
    ],
  },
];

export const softSkills = [
  'Public Speaking',
  'Logical Reasoning',
  'Analytical Thinking',
  'Collaboration',
  'Quick Learning',
  'User Research',
];

