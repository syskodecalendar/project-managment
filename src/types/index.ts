export type UserRole = 'Admin' | 'Management' | 'Sales' | 'Project Manager' | 'Developer' | 'QA';

export type AppPermission =
  | 'view_dashboard'
  | 'view_leads' | 'manage_leads' | 'delete_leads'
  | 'view_meetings' | 'manage_meetings' | 'delete_meetings'
  | 'view_proposals' | 'manage_proposals' | 'delete_proposals'
  | 'view_projects' | 'manage_projects' | 'delete_projects'
  | 'view_tasks' | 'manage_tasks' | 'delete_tasks'
  | 'view_qa' | 'manage_qa' | 'delete_qa'
  | 'view_infrastructure' | 'manage_infrastructure' | 'delete_infrastructure'
  | 'view_team' | 'manage_team' | 'delete_team'
  | 'view_credentials' | 'manage_credentials' | 'delete_credentials'
  | 'view_reports'
  | 'view_activity' | 'delete_activity'
  | 'view_settings' | 'manage_settings'
  | 'manage_users';

export interface UserProfile {
  id: string;
  userId?: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  phone?: string;
  jobTitle?: string;
  employeeCode?: string;
  status?: 'Active' | 'Inactive';
  permissions?: AppPermission[];
  permissionsCustomized?: boolean;
}

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type LeadPredefinedStatus = 
  | 'New Lead'
  | 'Contacted'
  | 'Follow-up Required'
  | 'Push to Meeting'
  | 'Meeting Scheduled'
  | 'Meeting Completed'
  | 'Requirement Gathering'
  | 'Proposal Preparing'
  | 'Proposal Sent'
  | 'Waiting for Client'
  | 'Negotiation'
  | 'Won'
  | 'Lost'
  | 'On Hold';

export interface LeadNextAction {
  action: string;
  dueDate: string;
  dueTime?: string;
  responsiblePerson: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
}

export interface Lead {
  id: string;
  leadId: string;
  leadName: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  whatsApp?: string;
  country: string;
  leadSource: string;
  industry: string;
  serviceInterested: string;
  estimatedProjectValue: number;
  currency: string;
  assignedSalesperson: string;
  createdDate: string;
  lastContactedDate: string;
  nextFollowUpDate: string;
  priority: PriorityLevel;
  status: LeadPredefinedStatus;
  customStatus?: string;
  notes?: string;
  nextAction?: LeadNextAction;
  convertedProjectId?: string;
}

export interface MeetingMinutes {
  requirementsDiscussed: string;
  clientConcerns?: string;
  budgetDiscussion?: string;
  competition?: string;
  decisionMakers?: string;
  requiredIntegrations?: string;
  importantRequirements?: string;
  nextAction?: string;
  followUpDate?: string;
  internalNotes?: string;
  attachments?: string[];
}

export interface Meeting {
  id: string;
  leadId: string;
  leadName: string;
  companyName: string;
  meetingType: 'Online' | 'Offline';
  platform?: 'Google Meet' | 'Microsoft Teams' | 'Zoom' | 'Other';
  meetingLink?: string;
  location?: string;
  address?: string;
  mapLink?: string;
  date: string;
  time: string;
  duration: string;
  salesperson: string;
  clientAttendees: string[];
  syskodeAttendees: string[];
  clientEmail?: string;
  purpose: string;
  agenda?: string;
  notes?: string;
  reminder?: boolean;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Rescheduled' | 'No Show';
  minutes?: MeetingMinutes;
}

export type DocumentCategory = 
  | 'Technical Proposal'
  | 'Commercial Proposal'
  | 'Combined Proposal'
  | 'Revised Proposal'
  | 'Scope Document'
  | 'Requirement Document'
  | 'Other';

export interface DocumentVersion {
  id: string;
  version: string;
  fileName: string;
  fileSize: string;
  fileType: string;
  storagePath: string;
  uploadedBy: string;
  uploadedDate: string;
  notes?: string;
  isCurrentVersion: boolean;
}

export interface ProposalDocument {
  id: string;
  leadId: string;
  documentName: string;
  category: DocumentCategory;
  versions: DocumentVersion[];
  currentVersionId: string;
}

export interface SyskodePricing {
  id: string;
  leadId: string;
  version: string;
  currency: string;
  developmentPrice: number;
  hostingPrice: number;
  supportPrice: number;
  amcPrice: number;
  otherCharges: number;
  discount: number;
  vatPercentage: number;
  vatAmount: number;
  total: number;
  finalAmount: number;
  notes?: string;
  uploadedFile?: string;
  uploadedDate: string;
  uploadedBy: string;
  isCurrent: boolean;
}

export interface VendorPricing {
  id: string;
  version: string;
  price: number;
  currency: string;
  vat: number;
  discount: number;
  finalPrice: number;
  notes?: string;
  file?: string;
  uploadedDate: string;
}

export interface VendorProposal {
  id: string;
  version: string;
  fileName: string;
  storagePath?: string;
  uploadedDate: string;
  notes?: string;
}

export interface Vendor {
  id: string;
  leadId: string;
  vendorName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  notes?: string;
  proposals: VendorProposal[];
  pricings: VendorPricing[];
}

export interface AIProposalSummary {
  executiveSummary: string;
  customerRequirements: string[];
  projectScope: string;
  deliverables: string[];
  technologyStack: string[];
  integrations: string[];
  timeline: string;
  commercialTerms: string;
  clientResponsibilities: string[];
  syskodeResponsibilities: string[];
  exclusions: string[];
  risks: string[];
  importantClauses: string[];
  recommendedNextActions: string[];
  generatedAt?: string;
}

export interface AIComparisonMatrixItem {
  area: string;
  syskode: string;
  competitor: string;
  difference: string;
}

export interface AICompetitorComparison {
  matrix: AIComparisonMatrixItem[];
  syskodeAdvantages: string[];
  competitorAdvantages: string[];
  missingFeaturesInCompetitor: string[];
  priceDifference: string;
  commercialRisks: string[];
  negotiationStrategy: string[];
  salesTalkingPoints: string[];
  generatedAt?: string;
}

export type ProjectStatus = 
  | 'Planning'
  | 'Requirements'
  | 'UI/UX'
  | 'Development'
  | 'Internal Testing'
  | 'Client UAT'
  | 'Changes'
  | 'Deployment'
  | 'Support'
  | 'Completed'
  | 'On Hold';

export type ProjectHealthStatus = 'On Track' | 'Attention' | 'At Risk';

export interface Project {
  id: string;
  projectId: string;
  leadId?: string;
  projectName: string;
  client: string;
  projectType: string;
  projectManager: string;
  startDate: string;
  expectedCompletionDate: string;
  actualCompletionDate?: string;
  contractValue: number;
  currency: string;
  projectStatus: ProjectStatus;
  priority: PriorityLevel;
  progressPercentage: number;
  description?: string;
  supportPeriod?: string;
  amcStartDate?: string;
  amcEndDate?: string;
  healthStatus: ProjectHealthStatus;
  healthExplanation?: string;
  manualStatus?: string;
  lastStatusUpdatedAt?: string;
}


export interface ProjectStatusLog {
  id: string;
  projectId: string;
  projectStatus: ProjectStatus;
  manualStatus?: string;
  progressPercentage: number;
  changedBy: string;
  changedAt: string;
  previousProjectStatus?: ProjectStatus;
  previousManualStatus?: string;
  note?: string;
}

export type TeamRole = 
  | 'Project Manager'
  | 'Technical Lead'
  | 'Business Analyst'
  | 'UI/UX Designer'
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'WordPress Developer'
  | 'Zoho Developer'
  | 'Mobile Developer'
  | 'QA'
  | 'QA Engineer'
  | 'DevOps'
  | 'Digital Marketing'
  | 'Account Manager'
  | 'Other';

export interface ProjectMember {
  id: string;
  projectId: string;
  employeeName: string;
  role: TeamRole;
  responsibility: string;
  startDate: string;
  status: 'Assigned' | 'Working' | 'Waiting' | 'Blocked' | 'Completed';
  currentTask?: string;
  workload?: string;
  notes?: string;
}

export interface ResponsibilityMatrixItem {
  id: string;
  projectId: string;
  responsibility: string;
  primaryOwner: string;
  backupOwner?: string;
  status: 'Assigned' | 'In Progress' | 'Verified' | 'Pending';
}

export type TaskStatus = 'To Do' | 'In Progress' | 'Review' | 'Blocked' | 'Completed';

export interface Task {
  id: string;
  projectId: string;
  projectName: string;
  taskName: string;
  module: string;
  description?: string;
  assignedMember: string;
  priority: PriorityLevel;
  status: TaskStatus;
  startDate: string;
  dueDate: string;
  estimatedHours: number;
  actualHours: number;
  commentsCount?: number;
}

export type CredentialCategory = 
  | 'WordPress'
  | 'Hosting'
  | 'Domain'
  | 'Server'
  | 'SSH'
  | 'FTP'
  | 'SFTP'
  | 'Database'
  | 'Supabase'
  | 'AWS'
  | 'Google Cloud'
  | 'Azure'
  | 'GitHub'
  | 'Payment Gateway'
  | 'Zoho'
  | 'Email'
  | 'API'
  | 'Other';

export interface Credential {
  id: string;
  projectId: string;
  category: CredentialCategory;
  service: string;
  loginUrl?: string;
  username: string;
  passwordSecret: string;
  accountEmail?: string;
  responsiblePerson: string;
  notes?: string;
  lastUpdated: string;
  updatedBy: string;
}

export interface DomainRecord {
  id: string;
  projectId: string;
  domainName: string;
  registrar: string;
  accountEmail: string;
  purchasedBy: string;
  responsiblePerson: string;
  purchaseDate: string;
  renewalDate: string;
  autoRenewal: boolean;
  cost: number;
  currency: string;
  status: 'Active' | 'Pending Renewal' | 'Expired' | 'Transferred';
}

export interface HostingAccount {
  id: string;
  projectId: string;
  hostingProvider: string;
  hostingPlan: string;
  serverIp?: string;
  controlPanel?: string;
  accountEmail: string;
  responsiblePerson: string;
  startDate: string;
  renewalDate: string;
  cost: number;
  currency: string;
  billingCycle: 'Monthly' | 'Quarterly' | 'Annually' | 'Bi-Annually';
  status: 'Active' | 'Pending Renewal' | 'Expired' | 'Suspended';
}

export interface SSLCertificate {
  id: string;
  projectId: string;
  provider: string;
  issuedDate: string;
  expiryDate: string;
  autoRenew: boolean;
  responsiblePerson: string;
  status: 'Active' | 'Expiring Soon' | 'Expired';
}

export interface RepositoryRecord {
  id: string;
  projectId: string;
  githubUrl: string;
  repositoryOwner: string;
  mainBranch: string;
  developmentBranch: string;
  deploymentBranch: string;
  responsibleDeveloper: string;
}

export interface DeploymentRecord {
  id: string;
  projectId: string;
  productionUrl?: string;
  stagingUrl?: string;
  developmentUrl?: string;
  deploymentProvider: string;
  responsiblePerson: string;
  lastDeployment: string;
  deploymentNotes?: string;
}

export interface RenewalWarning {
  id: string;
  type: 'Domain' | 'Hosting' | 'SSL' | 'AMC' | 'Support';
  title: string;
  relatedProject: string;
  expiryDate: string;
  daysRemaining: number;
  severity: 'Expired' | 'Critical (<=7d)' | 'High (<=15d)' | 'Medium (<=30d)' | 'Low (<=60d)';
}

export type TestCaseStatus = 'Not Tested' | 'Passed' | 'Failed' | 'Blocked' | 'Retest';
export type TestCaseSeverity = 'Minor' | 'Major' | 'Critical' | 'Blocker';

export interface TestCase {
  id: string;
  testCaseId: string;
  projectId: string;
  module: string;
  feature: string;
  scenario: string;
  preconditions?: string;
  steps: string[];
  expectedResult: string;
  actualResult?: string;
  status: TestCaseStatus;
  priority: PriorityLevel;
  severity: TestCaseSeverity;
  assignedQA: string;
  testedDate?: string;
  environment?: string;
  browser?: string;
  device?: string;
  evidence?: string[];
  comments?: string;
}

export interface Comment {
  id: string;
  relatedType: 'lead' | 'meeting' | 'proposal' | 'project' | 'task' | 'testCase';
  relatedId: string;
  userName: string;
  userRole: UserRole;
  userAvatar?: string;
  content: string;
  createdAt: string;
  mentions?: string[];
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  date: string;
  time: string;
  relatedRecordType: string;
  relatedRecordId: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'followUp' | 'meeting' | 'proposal' | 'task' | 'qa' | 'renewal';
  date: string;
  isRead: boolean;
  linkTo?: string;
  relatedRecordType?: string;
  relatedRecordId?: string;
}

export interface CompanySettings {
  companyName: string;
  logoUrl?: string;
  address: string;
  currency: string;
  timezone: string;
  aiFeaturesEnabled: boolean;
  leadStatuses: string[];
  projectStatuses: string[];
  serviceTypes: string[];
}
