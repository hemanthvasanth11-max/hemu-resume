export type PageId = 'overview' | 'resume' | 'biodata';

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export interface ProjectEntry {
  title: string;
  description: string;
}

export interface ProfileData {
  shortName: string;
  fullName: string;
  roleTitle: string;
  degreeLine: string;
  classLabel: string;
  overviewBio: string;
  photoUrl: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  cgpa: string;
  cgpaCaption: string;
  semester: string;
  semesterCaption: string;
  resumeUpdatedYear: string;
  careerSummary: string;
  education: EducationEntry[];
  projects: ProjectEntry[];
  programmingLanguages: string;
  coreSkills: string;
  softSkills: string;
  certifications: string[];
  achievements: string[];
  registerNumber: string;
  dateOfBirth: string;
  copyrightYear: string;
}

export const DEFAULT_PROFILE: ProfileData = {
  shortName: 'Hemanth Vasanth',
  fullName: 'Hemanth Vasanth Akkasali',
  roleTitle: 'Software Engineering',
  degreeLine: 'B.E. Computer Science',
  classLabel: 'Class of 2024',
  overviewBio:
    'Computer Science and Engineering undergraduate skilled in Java and C programming, with strong problem-solving abilities and teamwork skills. Passionate about software development, learning new technologies.',
  photoUrl: '/assets/aistudio/hemu_46611a9f.jpeg',
  location: 'Shimoga, Karnataka, India',
  email: 'hemanthvasanth18@gmail.com',
  phone: '+91-7975993445',
  linkedinUrl:
    'https://www.linkedin.com/in/hemanthvasanth-hemanthvasanth-a2802a346/',
  linkedinLabel: 'LinkedIn',
  githubUrl: 'https://github.com/hemanthvasanth11-max',
  githubLabel: 'GitHub',
  cgpa: '8.1',
  cgpaCaption: 'Out of 10.0 scale',
  semester: '5',
  semesterCaption: 'B.E. Computer Science',
  resumeUpdatedYear: '2026',
  careerSummary:
    'Computer Science and Engineering undergraduate with a strong foundation in Java programming, problem-solving, and logical thinking. Skilled in teamwork, quick learning, and adaptability, with the ability to learn new technologies and work effectively in collaborative environments.',
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      institution: 'PES Institute of Technology and Management, Shimoga',
      period: '2024 – 2028',
    },
    {
      degree: 'Pre-University Education in Science',
      institution: 'Vikasa Composite Pre-University College, Shimoga',
      period: '2023 – 2024',
      score: '92.33%',
    },
    {
      degree: 'Secondary School Education',
      institution: 'Vikasa High School, Shimoga',
      period: '2021 – 2022',
      score: '90.1%',
    },
  ],
  projects: [
    {
      title:
        'CyberGuard AI – AI-Powered Web Threat Detection and Digital Safety Assistant',
      description:
        'Developed an AI-powered web threat detection and digital safety assistant that identifies phishing websites and suspicious messages, analyzes potential online threats, and generates risk scores with safety alerts to help users stay safe online.',
    },
  ],
  programmingLanguages: 'Java, C',
  coreSkills: 'Problem-Solving, Logical Thinking',
  softSkills: 'Teamwork, Quick Learning, Adaptability',
  certifications: ['NPTEL Certification: Data Structures and Algorithm Design'],
  achievements: [
    'Secured a good academic performance throughout my education.',
    'Actively participated in academic and technical events.',
  ],
  registerNumber: '4PM24CS057',
  dateOfBirth: '28 August 2006',
  copyrightYear: '2026',
};

export const PROFILE_STORAGE_KEY = 'hv_resume_profile_v1';

export function loadProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      education:
        Array.isArray(parsed.education) && parsed.education.length > 0
          ? parsed.education
          : DEFAULT_PROFILE.education,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PROFILE.projects,
      softSkills:
        typeof parsed.softSkills === 'string' && parsed.softSkills.trim().length > 0
          ? parsed.softSkills
          : DEFAULT_PROFILE.softSkills,
      certifications:
        Array.isArray(parsed.certifications) && parsed.certifications.length > 0
          ? parsed.certifications
          : DEFAULT_PROFILE.certifications,
      achievements:
        Array.isArray(parsed.achievements) && parsed.achievements.length > 0
          ? parsed.achievements
          : DEFAULT_PROFILE.achievements,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ProfileData): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearProfile(): void {
  try {
    window.localStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch {
    // Ignore storage errors safely
  }
}
