/**
 * FAAN VemTap API Types
 * Based on Version 1.0 of the API Reference
 */

// --- Global Enums ---

export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  LOCATION_ADMIN = 'LOCATION_ADMIN',
  DEPARTMENT_ADMIN = 'DEPARTMENT_ADMIN',
  USER = 'USER',
}

export enum TouchpointType {
  FEEDBACK = 'FEEDBACK',
  COMPLAINT = 'COMPLAINT',
  INCIDENT = 'INCIDENT',
}

export enum SubmissionStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  ARCHIVED = 'ARCHIVED',
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum ReportType {
  INCIDENT = 'INCIDENT',
  FEEDBACK = 'FEEDBACK',
  COMPLAINT = 'COMPLAINT',
  SUGGESTION = 'SUGGESTION',
}

export enum InternalReportStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  REVIEWED = 'REVIEWED',
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export enum TemplateStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum TimeRange {
  TODAY = 'TODAY',
  LAST_7_DAYS = 'LAST_7_DAYS',
  LAST_30_DAYS = 'LAST_30_DAYS',
  LAST_1_YEAR = 'LAST_1_YEAR',
  CUSTOM = 'CUSTOM',
}

export enum IssueCategory {
  FACILITIES = 'FACILITIES',
  CLEANING = 'CLEANING',
  SECURITY = 'SECURITY',
  IT_INTERNET = 'IT_INTERNET',
  POWER = 'POWER',
  HVAC = 'HVAC',
  STAFF_CONDUCT = 'STAFF_CONDUCT',
  PASENGER_FLOW = 'PASENGER_FLOW',
  LIGHTING = 'LIGHTING',
  WATER_RESTROOMS = 'WATER_RESTROOMS',
  SIGNAGE = 'SIGNAGE',
  GENERAL = 'GENERAL',
}


// --- Global Response Envelope ---

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  statusCode: number;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    statusCode: number;
    message: string | string[];
    error: string; // HTTP error name e.g. "Conflict"
  };
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// --- Module: Auth ---

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: Role;
  isActive: boolean;
  departmentId: string | null;
  locationId: string | null;
  department?: {
    id: string;
    name: string;
    code: string;
    location: {
      id: string;
      name: string;
      airportCode: string;
      city: string;
      organization: {
        id: string;
        name: string;
      } | null;
    } | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    departmentId: string | null;
    locationId: string | null;
  };
  accessToken: string;
  refreshToken: string;
}

// --- Module: Organizations ---

export interface Organization {
  id: string;
  name: string;
  code: string;
  description: string | null;
  logo: string | null;
  supportUrl: string | null;
  emailAlerts: boolean;
  smsAlerts: boolean;
  retentionDays: number;
  apiKey: string | null;
  webhookUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  locations?: Array<{
    id: string;
    name: string;
    code: string;
    airportCode: string;
    city: string;
    _count: {
      departments: number;
      touchpoints: number;
    };
  }>;
}

// --- Module: Locations ---

export interface Location {
  id: string;
  organizationId: string;
  name: string;
  code: string;
  airportCode: string;
  address: string;
  city: string;
  state: string;
  country: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  organization?: {
    id: string;
    name: string;
    code: string;
  };
  departments?: Array<{
    id: string;
    name: string;
    code: string;
    _count: {
      users: number;
      touchpoints: number;
    };
  }>;
  _count?: {
    departments?: number;
    touchpoints: number;
    reports: number;
  };
}

// --- Module: Departments ---

export interface Department {
  id: string;
  locationId: string;
  name: string;
  code: string;
  responsibility: string | null;
  color: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  location?: {
    id: string;
    name: string;
    airportCode: string;
    city: string;
    organization?: Organization;
  };
  users?: Array<{
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: Role;
    isActive: boolean;
  }>;
  _count?: {
    touchpoints: number;
  };
  touchpoints?: Touchpoint[];
  staffCount?: number;
  touchpointCount?: number;
  activeIssueCount?: number;
}

// --- Module: Touchpoints ---

// --- Module: Feedback Forms ---

export interface FeedbackFormField {
  id: string;
  type: string;
  label: string;
  name: string;
  required: boolean;
  options: string[];
  order: number;
}

export interface FeedbackForm {
  id: string;
  title: string;
  description: string | null;
  successMessage?: string;
  fields: FeedbackFormField[];
  isActive: boolean;
  locationId: string;
  departmentId: string;
  createdAt: string;
  updatedAt: string;
}

/** @deprecated Use FeedbackFormField */
export interface FormField {
  id: string;
  type: 'text' | 'dropdown' | 'file' | 'date' | 'rating' | 'textarea' | 'email' | 'number' | 'select' | 'checkbox';
  label: string;
  name?: string;
  required?: boolean;
  options?: string[];
  maxRating?: number;
}

export interface Touchpoint {
  id: string;
  uuid: string;
  locationId: string;
  departmentId: string;
  createdById: string;
  title: string;
  description: string | null;
  type: TouchpointType;
  slug: string;
  /** @deprecated Use feedbackForms */
  formConfig: FormField[];
  feedbackForms?: FeedbackForm[];
  feedbackFormIds?: string[];
  templateIds: string[];
  templates?: ReportTemplate[];
  isActive: boolean;
  interactions: number;
  createdAt: string;
  updatedAt: string;
  location?: { id: string; name: string; airportCode: string; city: string; };
  department?: { id: string; name: string; code: string; };
  createdBy?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
}

// --- Module: Submissions ---

export interface Submission {
  id: string; // The UUID
  code: string; // Submission Code e.g. "SUB-8812"
  uuid?: string; // Optional fallback
  touchpointId: string;
  locationId: string;
  departmentId: string | null;
  userId: string | null;
  status: SubmissionStatus;
  priority: Priority;
  type: TouchpointType; // Derived from touchpoint
  /** @deprecated Use formResponses */
  formData: Record<string, any>;
  formResponses?: FeedbackResponse[]; 
  fieldResponses?: any[]; // To satisfy current frontend usage
  submittedAt: string;
  createdAt: string;
  touchpoint?: Touchpoint;
  location?: string | { id: string; name: string; airportCode: string; city: string; };
  department?: string | { id: string; name: string; code: string; };
  internalNotes?: Array<{
    author: string;
    content: string;
    time: string;
    isSystem: boolean;
  }>;
}

export interface FeedbackFieldResponse {
  id: string;
  fieldId: string;
  value: string;
  field?: FeedbackFormField;
}

export interface FeedbackResponse {
  id?: string;
  formId: string;
  title: string;
  answers: Array<{
    fieldId: string;
    label: string;
    value: string;
    field?: FeedbackFormField;
  }>;
  // Deprecated fields from old model
  form?: FeedbackForm;
  responses?: FeedbackFieldResponse[];
}

export interface SubmissionListItem {
  id: string;
  type: TouchpointType;
  location: string;
  status: SubmissionStatus;
  department: string;
  priority: Priority;
  submittedAt: string;
}

// --- Module: Reports & Issues ---

export interface InternalReport {
  id: string; // UUID from backend
  code: string; // Human-readable code (e.g. ISS-7649)
  title: string;
  content: string;
  description?: string;
  status: InternalReportStatus;
  priority: Priority;
  reportType: ReportType;
  locationId: string;
  locationName?: string;
  departmentId: string;
  departmentName?: string;
  templateId?: string;
  templateName?: string;
  reportedBy?: string;
  date?: string;
  fieldValues?: Record<string, any>;
  location: string | { id: string; name: string; airportCode: string; city: string; };
  department: string | null | { id: string; name: string; code: string; };
  author: string | { id: string; firstName: string; lastName: string; email: string; };
  assignee: string | null | { id: string; firstName: string; lastName: string; email: string; };
  assignedTo?: string | null;
  createdAt: string;
  internalNotes?: Array<{
    author: string;
    content: string;
    time: string;
    isSystem: boolean;
  }>;
  notes?: Array<{
    id: string;
    author: string;
    content: string;
    createdAt: string;
    isSystem: boolean;
  }>;
}

export interface CreateIssueDto {
  title: string;
  content: string;
  locationIds?: string[];
  departmentIds?: string[];
  priority?: Priority;
  reportType?: ReportType;
}

export interface ReportTemplate {
  id: string;
  uuid: string;
  name: string;
  description: string | null;
  locationId: string;
  locationName?: string;
  departmentId: string;
  departmentName?: string;
  location?: {
    id: string;
    name: string;
    airportCode?: string;
  };
  department?: {
    id: string;
    name: string;
    code?: string;
  };
  schema: ReportTemplateField[];
  status: TemplateStatus;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReportTemplateField {
  id: string;
  type: 'text' | 'number' | 'date' | 'dropdown' | 'textarea' | 'select' | 'checkbox';
  label: string;
  name: string;
  required: boolean;
  options?: string[];
}

export interface CreateReportTemplateDto {
  name: string;
  description?: string;
  locationIds?: string[];
  departmentIds?: string[];
  schema: ReportTemplateField[];
}

// --- Module: Analytics ---

export interface AnalyticsSummary {
  totalSubmissions: number;
  totalSubmissionsGrowth: number;
  openSubmissions: number;
  resolvedSubmissions: number;
  archivedSubmissions: number;
  incidents: number;
  complaints: number;
  feedbacks: number;
  totalIssues: number;
  totalIssuesGrowth: number;
  pendingIssues: number;
  inProgressIssues: number;
  resolvedIssues: number;
  resolvedIssuesGrowth: number;
  closedIssues: number;
  averageRating: number | null;
  averageRatingGrowth: number;
  avgResponseTime: number | null;
  resolutionRate: number | null;
}

export interface TrendPoint {
  date: string;
  count: number;
}

export interface AnalyticsTrends {
  submissions: TrendPoint[];
  issues: TrendPoint[];
}

export interface DistributionItem {
  name: string;
  count: number;
  percentage: number;
}

export interface AnalyticsDistribution {
  byType: DistributionItem[];
  byStatus: DistributionItem[];
  byPriority: DistributionItem[];
  byCategory: DistributionItem[];
}

export interface ZoneHealthMetric {
  id: number;
  label: string;
  value: number;
  status: 'green' | 'yellow' | 'red';
  desc: string;
}

export interface ZoneHealthResponse {
  data: ZoneHealthMetric[];
}


export interface Activity {
  id: string;
  type: 'SUBMISSION' | 'REPORT' | 'NOTE';
  title: string;
  content: string;
  timestamp: string;
  code?: string;
  status?: string;
  author?: string;
}

export interface ActivityResponse {
  data: Activity[];
}

export interface LocationPerformance {
  id: string;
  name: string;
  code: string;
  submissions: number;
  openSubmissions: number;
  resolvedSubmissions: number;
  issues: number;
  averageRating: number | null;
}

export interface DeptPerformance {
  id: string;
  name: string;
  code: string;
  submissions: number;
  openSubmissions: number;
  resolvedSubmissions: number;
  issues: number;
  averageRating: number | null;
}

export interface TouchpointTop {
  id: string;
  title: string;
  location: string;
  department: string;
  submissions: number;
  interactions: number;
  averageRating: number | null;
}
