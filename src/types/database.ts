export type UserRole = 'student' | 'organiser' | 'admin';

export type EventApprovalStatus =
  | 'draft'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'published';

export type EventScheduleStatus =
  | 'upcoming'
  | 'ongoing'
  | 'completed'
  | 'cancelled';

export type EventType =
  | 'event'
  | 'hackathon'
  | 'workshop'
  | 'competition'
  | 'internship'
  | 'scholarship';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export interface College {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  domain: string;
  isFlagship: boolean;
}

export interface Profile {
  id: string;
  college_id: string;
  full_name: string;
  email: string;
  role: UserRole;
  department: string;
  year_of_study?: string;
  roll_number?: string;
  interests: string[];
  bio: string;
  avatar_initials: string;
  is_active: boolean;
  joined_at: string;
}

export interface Organisation {
  id: string;
  college_id: string;
  name: string;
  slug: string;
  type: 'Technical Club' | 'Cultural Society' | 'Entrepreneurship Cell' | 'Department Council' | 'Student Chapter';
  description: string;
  verification_status: VerificationStatus;
  rejection_reason?: string;
  contact_email: string;
  faculty_advisor: string;
  member_count: number;
  founded_year: number;
  website?: string;
}

export interface OrganisationMember {
  id: string;
  organisation_id: string;
  profile_id: string;
  role: 'lead' | 'coordinator' | 'member';
}

export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  accent_hex: string;
  is_active: boolean;
}

export interface CampusEvent {
  id: string;
  college_id: string;
  organisation_id: string;
  organisation_name: string;
  created_by: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category_id: string;
  event_type: EventType;
  date: string;
  start_time: string;
  end_time: string;
  venue: string;
  mode: 'In-Person' | 'Online' | 'Hybrid';
  eligibility: string;
  registration_deadline: string;
  capacity: number;
  registered_count: number;
  registration_mode: 'in_platform' | 'external';
  registration_url?: string;
  poster_url: string;
  approval_status: EventApprovalStatus;
  schedule_status: EventScheduleStatus;
  rejection_reason?: string;
  is_featured: boolean;
  prize_pool?: string;
  tags: string[];
  updated_after_approval?: boolean;
  created_at: string;
  updated_at: string;
}

export interface EventRegistration {
  id: string;
  event_id: string;
  student_id: string;
  student_name: string;
  student_email: string;
  college_id: string;
  status: 'confirmed' | 'cancelled';
  registered_at: string;
  team_name?: string;
  notes?: string;
}

export interface Bookmark {
  id: string;
  event_id: string;
  student_id: string;
  created_at: string;
}

export interface Notification {
  id: string;
  recipient_role: UserRole | 'all';
  college_id: string;
  title: string;
  message: string;
  type: 'approval' | 'rejection' | 'registration' | 'announcement' | 'event_update';
  related_event_id?: string;
  is_read: boolean;
  created_at: string;
}

export interface EventReview {
  id: string;
  event_id: string;
  reviewer_id: string;
  reviewer_name: string;
  decision: 'approved' | 'rejected' | 'revision_requested';
  reason?: string;
  reviewed_at: string;
}

export interface Announcement {
  id: string;
  college_id: string;
  title: string;
  body: string;
  priority: 'standard' | 'important';
  author_name: string;
  published_at: string;
}
