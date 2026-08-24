export type UserRole = 'seeker' | 'employer' | 'both' | 'admin';

export type WorkType =
  | 'Hourly'
  | 'Daily'
  | 'Weekly'
  | 'Monthly'
  | 'Full-time'
  | 'Part-time'
  | 'Freelance'
  | 'Contract'
  | 'Remote'
  | 'Local'
  | 'Internship'
  | 'Apprenticeship';

export type JobCategory =
  | 'Construction'
  | 'Driving'
  | 'Home Services'
  | 'Delivery'
  | 'Hospitality'
  | 'Retail'
  | 'Healthcare'
  | 'Education'
  | 'Technology'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'Finance'
  | 'Freelancing'
  | 'Remote Work'
  | 'Other';

export type AvailabilityOption =
  | 'Available now'
  | 'Today'
  | 'Tomorrow'
  | 'This week'
  | 'Weekends'
  | 'Custom schedule';

export type ApplicationStatus =
  | 'Applied'
  | 'Viewed'
  | 'Shortlisted'
  | 'Interview'
  | 'Accepted'
  | 'Rejected'
  | 'Withdrawn'
  | 'Completed';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  phone?: string;
  role: UserRole;
  country: string;
  state: string;
  city: string;
  postalCode?: string;
  languages: string[];
  skills: string[];
  experienceYears: number;
  bio: string;
  availability: AvailabilityOption;
  preferredWorkType: WorkType[];
  preferredSalaryMin?: number;
  hourlyRate?: number;
  dailyRate?: number;
  remoteLocalPreference: 'Remote' | 'Local' | 'Both';
  verified: boolean;
  profileStrength: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  companyName?: string;
  companyDescription?: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  employerId: string;
  employerName: string;
  employerAvatar?: string;
  employerVerified: boolean;
  category: JobCategory;
  requiredSkills: string[];
  experienceYearsRequired: number;
  country: string;
  state: string;
  city: string;
  distanceKm?: number;
  remoteLocal: 'Remote' | 'Local' | 'Hybrid';
  workerCount: number;
  startDate: string;
  endDate?: string;
  workingHours?: string;
  payAmount: number;
  paymentPeriod: 'Hourly' | 'Daily' | 'Weekly' | 'Monthly' | 'Fixed';
  currency: string;
  requirements: string[];
  languagesRequired: string[];
  deadline: string;
  status: 'active' | 'closed' | 'draft' | 'flagged';
  createdAt: string;
  screeningQuestions?: string[];
  isDemo?: boolean;
}

export interface AIMatchScore {
  jobId: string;
  workerId: string;
  score: number; // 0 to 100
  reasons: string[];
  matchingSkills: string[];
  missingSkills: string[];
  distanceKm?: number;
  salaryAlignment: boolean;
  timeAlignment: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  employerId: string;
  employerName: string;
  applicantId: string;
  applicantName: string;
  applicantAvatar?: string;
  applicantSkills: string[];
  status: ApplicationStatus;
  coverMessage: string;
  appliedAt: string;
  updatedAt: string;
  matchScore?: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  fileUrl?: string;
  jobContextId?: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  participantDetails: {
    id: string;
    name: string;
    avatar?: string;
  }[];
  lastMessage: string;
  lastMessageTime: string;
  jobId?: string;
  jobTitle?: string;
}

export interface Review {
  id: string;
  jobId: string;
  reviewerId: string;
  reviewerName: string;
  targetUserId: string;
  targetRole: 'worker' | 'employer';
  rating: number; // 1 to 5
  reliability: number;
  communication: number;
  professionalism: number;
  workQuality: number;
  comment: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'job_match' | 'application_update' | 'message' | 'interview' | 'review' | 'system';
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface ReportItem {
  id: string;
  reporterId: string;
  targetType: 'job' | 'user';
  targetId: string;
  targetTitleName: string;
  reason: string;
  details: string;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
  aiFlagged?: boolean;
}
