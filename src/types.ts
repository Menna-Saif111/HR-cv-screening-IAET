export enum JobStatus {
  ACTIVE = "Active",
  ARCHIVED = "Archived",
  DRAFT = "Draft"
}

export enum DecisionStatus {
  ACCEPTED = "Accepted",
  MANUAL_REVIEW = "Manual Review",
  REJECTED = "Rejected"
}

export enum UserRole {
  SUPER_ADMIN = "Super Admin",
  HR_MANAGER = "HR Manager",
  HR_EMPLOYEE = "HR Employee"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: string;
}

export interface AdminSettings {
  acceptThreshold: number;
  reviewThreshold: number;
  departments: string[];
  departmentsAr?: string[];
  supportedLanguages: string[];
  reportTemplates?: string[];
  allowBackup?: boolean;
}

export interface Job {
  id: string;
  title: string;
  titleAr?: string;
  department: string;
  departmentAr?: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship";
  employmentTypeAr?: string;
  requiredExperience: number;
  requiredExperienceAr?: string;
  education: string;
  educationAr?: string;
  requiredSkills: string[];
  requiredSkillsAr?: string[];
  technicalSkills?: string[];
  softSkills?: string[];
  languages?: string[];
  certificates?: string[];
  minGpa?: string;
  minimumGpa?: string;
  location: string;
  locationAr?: string;
  salary?: string;
  priority: "High" | "Medium" | "Low";
  description: string;
  descriptionAr?: string;
  responsibilities?: string[];
  responsibilitiesAr?: string[];
  requirements?: string[];
  requirementsAr?: string[];
  preferredQualifications?: string[];
  preferredQualificationsAr?: string[];
  status: JobStatus;
  createdAt: string;
}

export interface WorkExperience {
  jobTitle: string;
  company: string;
  duration: string;
  years: number;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
}

export interface Candidate {
  id: string;
  name: string;
  nameAr?: string;
  email: string;
  phone: string;
  university: string;
  universityAr?: string;
  department: string;
  departmentAr?: string;
  graduationYear: string;
  experienceYears: number;
  skills: string[];
  certificates: string[];
  languages: string[];
  summary: string;
  education: string;
  workExperience: WorkExperience[];
  projects?: Project[];
  linkedin?: string;
  github?: string;
  portfolio?: string;
  cvFileName?: string;
  resumeFileName?: string;
  gpa?: string;
  skillsAr?: string[];
  summaryAr?: string;
  experience?: string;
  uploadedAt?: string;
  createdAt?: string;
}

export interface MatchAnalysis {
  id: string;
  candidateId: string;
  jobId: string;
  overallMatchScore: number;
  skillMatchScore: number;
  experienceMatchScore: number;
  educationMatchScore: number;
  languageMatchScore: number;
  certificationMatchScore: number;
  keywordMatchScore?: number;
  softSkillsMatchScore?: number;
  technicalSkillsMatchScore?: number;
  atsCompatibilityScore: number;
  
  decision: DecisionStatus;
  riskLevel: "Low" | "Medium" | "High";
  confidenceScore: number;
  
  skillsMatch: Array<{
    requiredSkill: string;
    candidateSkill: string;
    matched: boolean;
    missing?: boolean;
    strengthLevel: string;
  }>;
  missingSkills: string[];
  matchedSkills: string[];
  
  experienceAnalysis: {
    yearsComparison: string;
    industryComparison: string;
    jobTitleComparison: string;
    responsibilitiesComparison: string;
    explanation: string;
  };
  
  educationMatch: {
    degree: string;
    major: string;
    requiredQualification: string;
    missingQualification: string;
    compatibility: string;
  };
  
  certificationsCompare: string;
  languagesCompare: string;
  projectsCompare: string;
  
  strengths: string[];
  weaknesses: string[];
  improvementSuggestions: string[];
  hrRecommendation: string;
  summary: string;
  
  keywordsAnalysis?: Array<{
    keyword: string;
    type: string;
  }>;
  
  interviewQuestions: {
    technical: string[];
    behavioral: string[];
    scenario: string[];
    leadership: string[];
  };
  
  duplicateResume?: boolean;
  fakeExperienceIndicator?: boolean;
  missingContactInfo?: boolean;
  careerGaps?: string[];
  jobHopping?: boolean;
  overqualified?: boolean;
  underqualified?: boolean;
  resumeCompletenessScore?: number;
  readabilityScore?: number;
  formattingQualityScore?: number;
  grammarQualityScore?: number;
  
  suggestedDepartment?: string;
  suggestedJobLevel?: string;
  salaryRangeEstimate?: string;
  alternativeRoles?: string[];
  trainingRecommendations?: string[];
  skillsToLearn?: string[];
  careerRoadmap?: string[];
  
  recruiterNotes?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  role?: string;
  action: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}
