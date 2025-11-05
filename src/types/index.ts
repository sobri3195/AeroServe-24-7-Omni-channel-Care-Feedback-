export type UserRole = 
  | 'AGENT_L1' 
  | 'SUPERVISOR_L2' 
  | 'SERVICE_RECOVERY' 
  | 'MANAGEMENT' 
  | 'ADMIN';

export type Channel = 
  | 'PHONE' 
  | 'WHATSAPP' 
  | 'WEBCHAT' 
  | 'EMAIL' 
  | 'FORM';

export type TicketStatus = 
  | 'OPEN' 
  | 'PENDING' 
  | 'NEED_INFO' 
  | 'RESOLVED' 
  | 'CLOSED';

export type TicketPriority = 
  | 'LOW' 
  | 'MEDIUM' 
  | 'HIGH' 
  | 'URGENT';

export type Sentiment = 
  | 'POSITIVE' 
  | 'NEUTRAL' 
  | 'NEGATIVE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  unit: string;
  avatarUrl?: string;
}

export interface Contact {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  mrn?: string;
  lastInteraction?: Date;
  totalTickets: number;
  piiMasked?: boolean;
}

export interface Message {
  id: string;
  ticketId: string;
  senderId: string;
  senderName: string;
  senderType: 'AGENT' | 'CUSTOMER' | 'SYSTEM';
  content: string;
  channel: Channel;
  timestamp: Date;
  attachments?: Attachment[];
  isInternal?: boolean;
}

export interface Attachment {
  id: string;
  filename: string;
  size: number;
  url: string;
  mimeType: string;
  scanned: boolean;
}

export interface Ticket {
  id: string;
  number: string;
  channel: Channel;
  status: TicketStatus;
  priority: TicketPriority;
  topic: string;
  subject: string;
  description: string;
  contactId: string;
  contactName: string;
  assigneeId?: string;
  assigneeName?: string;
  createdAt: Date;
  updatedAt: Date;
  firstResponseAt?: Date;
  resolvedAt?: Date;
  slaResponseDue?: Date;
  slaResolveDue?: Date;
  slaBreach: boolean;
  sentiment?: Sentiment;
  tags: string[];
  mrn?: string;
  relatedIncidentId?: string;
  relatedRecoveryId?: string;
}

export interface SLAPolicy {
  id: string;
  name: string;
  channel?: Channel;
  topic?: string;
  priority: TicketPriority;
  responseTimeMinutes: number;
  resolveTimeMinutes: number;
  escalationRules: EscalationRule[];
  active: boolean;
}

export interface EscalationRule {
  id: string;
  level: number;
  triggerAfterMinutes: number;
  escalateTo: UserRole | string;
  notifyMethod: ('EMAIL' | 'SMS' | 'PUSH')[];
}

export interface RoutingRule {
  id: string;
  name: string;
  priority: number;
  conditions: RoutingCondition[];
  assignTo: {
    type: 'SKILL' | 'UNIT' | 'USER';
    value: string;
  };
  active: boolean;
}

export interface RoutingCondition {
  field: 'channel' | 'topic' | 'priority' | 'time' | 'keyword';
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than';
  value: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  helpfulCount: number;
  notHelpfulCount: number;
  version: number;
  lastReviewDate: Date;
  createdBy: string;
  updatedAt: Date;
  active: boolean;
}

export interface ReplyTemplate {
  id: string;
  name: string;
  subject?: string;
  body: string;
  category: string;
  variables: string[];
  channels: Channel[];
}

export interface Survey {
  id: string;
  name: string;
  type: 'IKM' | 'NPS' | 'CSAT';
  questions: SurveyQuestion[];
  triggerConditions: {
    onStatus?: TicketStatus;
    afterMinutes?: number;
    channels?: Channel[];
  };
  active: boolean;
}

export interface SurveyQuestion {
  id: string;
  type: 'RATING' | 'SCALE' | 'TEXT' | 'CHOICE';
  question: string;
  required: boolean;
  options?: string[];
  scale?: { min: number; max: number; labels?: Record<number, string> };
}

export interface SurveyResponse {
  id: string;
  surveyId: string;
  ticketId: string;
  contactId: string;
  responses: Record<string, any>;
  score?: number;
  submittedAt: Date;
}

export interface ServiceRecovery {
  id: string;
  ticketId: string;
  type: 'REFUND' | 'ADJUSTMENT' | 'COMPENSATION';
  amount: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  requestedBy: string;
  requestedAt: Date;
  approvedBy?: string;
  approvedAt?: Date;
  notes?: string;
}

export interface QualityReview {
  id: string;
  ticketId: string;
  agentId: string;
  reviewerId: string;
  score: number;
  maxScore: number;
  criteria: QualityCriteria[];
  strengths?: string;
  improvements?: string;
  coachingRequired: boolean;
  reviewedAt: Date;
}

export interface QualityCriteria {
  name: string;
  score: number;
  maxScore: number;
  weight: number;
  comments?: string;
}

export interface KPIMetrics {
  period: { from: Date; to: Date };
  totalTickets: number;
  avgResponseTimeMinutes: number;
  avgResolveTimeMinutes: number;
  firstContactResolutionRate: number;
  slaComplianceRate: number;
  customerSatisfactionScore: number;
  npsScore?: number;
  ticketsByChannel: Record<Channel, number>;
  ticketsByStatus: Record<TicketStatus, number>;
  ticketsByTopic: Record<string, number>;
  agentMetrics?: AgentMetric[];
}

export interface AgentMetric {
  agentId: string;
  agentName: string;
  ticketsHandled: number;
  avgHandleTime: number;
  fcrRate: number;
  qualityScore: number;
  customerSatScore: number;
}

export interface AuditLog {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  resourceId: string;
  changes?: Record<string, any>;
  ipAddress?: string;
}

export interface Patient {
  mrn: string;
  name: string;
  dob?: string;
  phone?: string;
  lastVisit?: Date;
  activeAppointments?: number;
}

export interface CAPAIncident {
  id: string;
  ticketId: string;
  type: 'INCIDENT' | 'CAPA';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  status: string;
  reportedBy: string;
  reportedAt: Date;
}
