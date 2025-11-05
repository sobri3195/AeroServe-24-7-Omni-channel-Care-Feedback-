# AeroServe 24/7 - API Specification

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints require OAuth2/JWT authentication via `Authorization: Bearer {token}` header.

## Endpoints

### Authentication

#### POST /auth/login
Login user and receive JWT token.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "AGENT_L1|SUPERVISOR_L2|SERVICE_RECOVERY|MANAGEMENT|ADMIN",
    "skills": ["string"],
    "unit": "string"
  }
}
```

#### GET /auth/me
Get current authenticated user.

**Response:** User object

---

### Tickets

#### POST /api/tickets
Create a new ticket.

**Request Body:**
```json
{
  "channel": "PHONE|WHATSAPP|WEBCHAT|EMAIL|FORM",
  "topic": "string",
  "subject": "string",
  "description": "string",
  "contactId": "string (optional)",
  "priority": "LOW|MEDIUM|HIGH|URGENT (optional)"
}
```

**Response:** Ticket object

#### GET /api/tickets
List tickets with optional filters.

**Query Parameters:**
- `status`: OPEN|PENDING|NEED_INFO|RESOLVED|CLOSED
- `channel`: PHONE|WHATSAPP|WEBCHAT|EMAIL|FORM
- `assignee`: string (user ID)
- `priority`: LOW|MEDIUM|HIGH|URGENT
- `search`: string
- `page`: number (default: 1)
- `limit`: number (default: 20)

**Response:**
```json
{
  "tickets": [Ticket],
  "total": number,
  "page": number,
  "limit": number
}
```

#### GET /api/tickets/:id
Get ticket details.

**Response:** Ticket object

#### PATCH /api/tickets/:id/status
Update ticket status.

**Request Body:**
```json
{
  "status": "OPEN|PENDING|NEED_INFO|RESOLVED|CLOSED"
}
```

**Response:** Ticket object

#### PATCH /api/tickets/:id/assign
Assign ticket to user.

**Request Body:**
```json
{
  "assigneeId": "string"
}
```

**Response:** Ticket object

#### POST /api/tickets/:id/reply
Add reply to ticket.

**Request Body:**
```json
{
  "content": "string",
  "channel": "string (optional)",
  "attachments": ["string"] (optional, file IDs)
}
```

**Response:** Message object

#### POST /api/tickets/:id/note
Add internal note to ticket.

**Request Body:**
```json
{
  "content": "string",
  "mentions": ["string"] (optional, user IDs)
}
```

**Response:** Message object

#### GET /api/tickets/:id/messages
Get all messages for a ticket.

**Response:** Array of Message objects

#### POST /api/tickets/:id/escalate
Escalate ticket.

**Request Body:**
```json
{
  "level": number,
  "reason": "string"
}
```

**Response:** Ticket object

---

### Contacts

#### GET /api/contacts
List contacts.

**Query Parameters:**
- `search`: string
- `page`: number
- `limit`: number

**Response:**
```json
{
  "contacts": [Contact],
  "total": number
}
```

#### GET /api/contacts/:id
Get contact details.

**Response:** Contact object

#### GET /api/contacts/:id/history
Get contact interaction history.

**Response:** Array of Ticket objects

#### POST /api/contacts
Create new contact.

**Request Body:**
```json
{
  "name": "string",
  "phone": "string (optional)",
  "email": "string (optional)",
  "mrn": "string (optional)"
}
```

**Response:** Contact object

#### PATCH /api/contacts/:id
Update contact.

**Request Body:** Partial Contact object

**Response:** Contact object

---

### Knowledge Base

#### GET /api/kb/articles
List articles.

**Query Parameters:**
- `search`: string
- `category`: string
- `tags`: string[] (comma-separated)
- `active`: boolean

**Response:** Array of KnowledgeArticle objects

#### GET /api/kb/articles/:id
Get article details.

**Response:** KnowledgeArticle object

#### GET /api/kb/search
Search articles.

**Query Parameters:**
- `q`: string (search query)

**Response:** Array of KnowledgeArticle objects with relevance scores

#### POST /api/kb/articles
Create new article.

**Request Body:**
```json
{
  "title": "string",
  "content": "string",
  "category": "string",
  "tags": ["string"],
  "active": boolean
}
```

**Response:** KnowledgeArticle object

#### PATCH /api/kb/articles/:id
Update article.

**Request Body:** Partial KnowledgeArticle object

**Response:** KnowledgeArticle object

#### POST /api/kb/articles/:id/rate
Rate article helpfulness.

**Request Body:**
```json
{
  "helpful": boolean
}
```

**Response:** Success status

---

### Surveys

#### GET /api/surveys
List all surveys.

**Response:** Array of Survey objects

#### GET /api/surveys/:id
Get survey details.

**Response:** Survey object

#### POST /api/surveys
Create new survey.

**Request Body:**
```json
{
  "name": "string",
  "type": "IKM|NPS|CSAT",
  "questions": [SurveyQuestion],
  "triggerConditions": {
    "onStatus": "RESOLVED (optional)",
    "afterMinutes": number (optional),
    "channels": ["PHONE"] (optional)
  },
  "active": boolean
}
```

**Response:** Survey object

#### PATCH /api/surveys/:id
Update survey.

**Request Body:** Partial Survey object

**Response:** Survey object

#### POST /api/surveys/send
Send survey to contact.

**Request Body:**
```json
{
  "surveyId": "string",
  "ticketId": "string",
  "contactId": "string",
  "method": "EMAIL|SMS|WHATSAPP"
}
```

**Response:** Success status

#### GET /api/surveys/results
Get survey results.

**Query Parameters:**
- `surveyId`: string (optional)
- `from`: ISO date string
- `to`: ISO date string
- `unit`: string (optional)

**Response:**
```json
{
  "results": [SurveyResponse],
  "aggregates": {
    "avgScore": number,
    "nps": number,
    "responseRate": number
  }
}
```

#### POST /api/surveys/respond/:token
Submit survey response (public endpoint).

**Request Body:**
```json
{
  "responses": {
    "questionId": "answer"
  }
}
```

**Response:** Success status

---

### Reports

#### GET /api/reports/kpi
Get KPI metrics.

**Query Parameters:**
- `from`: ISO date string (required)
- `to`: ISO date string (required)
- `unit`: string (optional)
- `channel`: string (optional)

**Response:** KPIMetrics object

#### GET /api/reports/agents
Get agent performance metrics.

**Query Parameters:**
- `from`: ISO date string (required)
- `to`: ISO date string (required)
- `agentId`: string (optional)

**Response:** Array of AgentMetric objects

#### GET /api/reports/channels
Get channel performance report.

**Query Parameters:**
- `from`: ISO date string (required)
- `to`: ISO date string (required)

**Response:** Channel metrics object

#### GET /api/reports/topics
Get topic analysis report.

**Query Parameters:**
- `from`: ISO date string (required)
- `to`: ISO date string (required)

**Response:** Topic metrics object

#### GET /api/reports/sentiment
Get sentiment analysis report.

**Query Parameters:**
- `from`: ISO date string (required)
- `to`: ISO date string (required)

**Response:** Sentiment metrics object

#### GET /api/reports/export/:type
Export report as CSV.

**Query Parameters:**
- Same as respective report type
- `format`: csv (default)

**Response:** CSV file download

---

### Routing

#### GET /api/routing/rules
List routing rules.

**Response:** Array of RoutingRule objects

#### GET /api/routing/rules/:id
Get routing rule details.

**Response:** RoutingRule object

#### POST /api/routing/rules
Create routing rule.

**Request Body:**
```json
{
  "name": "string",
  "priority": number,
  "conditions": [
    {
      "field": "channel|topic|priority|time|keyword",
      "operator": "equals|contains|greater_than|less_than",
      "value": "string"
    }
  ],
  "assignTo": {
    "type": "SKILL|UNIT|USER",
    "value": "string"
  },
  "active": boolean
}
```

**Response:** RoutingRule object

#### PATCH /api/routing/rules/:id
Update routing rule.

**Request Body:** Partial RoutingRule object

**Response:** RoutingRule object

#### DELETE /api/routing/rules/:id
Delete routing rule.

**Response:** Success status

#### GET /api/routing/sla
List SLA policies.

**Response:** Array of SLAPolicy objects

#### POST /api/routing/sla
Create SLA policy.

**Request Body:**
```json
{
  "name": "string",
  "channel": "PHONE (optional)",
  "topic": "string (optional)",
  "priority": "LOW|MEDIUM|HIGH|URGENT",
  "responseTimeMinutes": number,
  "resolveTimeMinutes": number,
  "escalationRules": [
    {
      "level": number,
      "triggerAfterMinutes": number,
      "escalateTo": "SUPERVISOR_L2|string",
      "notifyMethod": ["EMAIL", "SMS", "PUSH"]
    }
  ],
  "active": boolean
}
```

**Response:** SLAPolicy object

#### PATCH /api/routing/sla/:id
Update SLA policy.

**Request Body:** Partial SLAPolicy object

**Response:** SLAPolicy object

#### GET /api/routing/templates
List reply templates.

**Query Parameters:**
- `category`: string (optional)

**Response:** Array of ReplyTemplate objects

---

### Quality

#### GET /api/quality/reviews
List quality reviews.

**Query Parameters:**
- `agentId`: string (optional)
- `from`: ISO date string (optional)
- `to`: ISO date string (optional)

**Response:** Array of QualityReview objects

#### GET /api/quality/reviews/:id
Get quality review details.

**Response:** QualityReview object

#### POST /api/quality/reviews
Create quality review.

**Request Body:**
```json
{
  "ticketId": "string",
  "agentId": "string",
  "criteria": [
    {
      "name": "string",
      "score": number,
      "maxScore": number,
      "weight": number,
      "comments": "string (optional)"
    }
  ],
  "strengths": "string (optional)",
  "improvements": "string (optional)",
  "coachingRequired": boolean
}
```

**Response:** QualityReview object

#### GET /api/quality/rubric
Get QA scoring rubric.

**Response:** Rubric object

#### PATCH /api/quality/rubric
Update QA scoring rubric.

**Request Body:** Rubric object

**Response:** Rubric object

#### GET /api/quality/coaching
List coaching plans.

**Query Parameters:**
- `agentId`: string (optional)

**Response:** Array of CoachingPlan objects

#### POST /api/quality/coaching
Create coaching plan.

**Request Body:** CoachingPlan object

**Response:** CoachingPlan object

---

### SIMRS Integration

#### GET /api/simrs/patient
Get patient information.

**Query Parameters:**
- `mrn`: string (required)

**Response:** Patient object (minimal PII)

#### GET /api/simrs/encounters
Get patient encounters.

**Query Parameters:**
- `mrn`: string (required)

**Response:** Array of Encounter objects

#### GET /api/simrs/appointments
Get patient appointments.

**Query Parameters:**
- `mrn`: string (required)

**Response:** Array of Appointment objects

---

### Finance Integration

#### POST /api/finance/recovery
Create service recovery request.

**Request Body:**
```json
{
  "ticketId": "string",
  "type": "REFUND|ADJUSTMENT|COMPENSATION",
  "amount": number,
  "reason": "string"
}
```

**Response:** ServiceRecovery object

#### GET /api/finance/recovery/:id
Get service recovery details.

**Response:** ServiceRecovery object

#### GET /api/finance/recovery/:id/status
Get service recovery status.

**Response:** Status object

#### POST /api/finance/recovery/:id/approve
Approve service recovery.

**Request Body:**
```json
{
  "notes": "string (optional)"
}
```

**Response:** ServiceRecovery object

#### POST /api/finance/recovery/:id/reject
Reject service recovery.

**Request Body:**
```json
{
  "reason": "string"
}
```

**Response:** ServiceRecovery object

---

### Quality/CIRS Integration

#### POST /api/quality/incidents
Create incident report.

**Request Body:**
```json
{
  "ticketId": "string",
  "type": "INCIDENT|CAPA",
  "severity": "LOW|MEDIUM|HIGH|CRITICAL",
  "description": "string",
  "unit": "string"
}
```

**Response:** CAPAIncident object

#### GET /api/quality/incidents/:id
Get incident details.

**Response:** CAPAIncident object

#### POST /api/quality/capa
Create CAPA.

**Request Body:**
```json
{
  "incidentId": "string",
  "rootCause": "string",
  "correctiveActions": ["string"],
  "preventiveActions": ["string"]
}
```

**Response:** CAPA object

---

### Admin

#### GET /api/admin/users
List users.

**Query Parameters:**
- `role`: UserRole (optional)
- `unit`: string (optional)

**Response:** Array of User objects

#### POST /api/admin/users
Create user.

**Request Body:** User object

**Response:** User object

#### PATCH /api/admin/users/:id
Update user.

**Request Body:** Partial User object

**Response:** User object

#### DELETE /api/admin/users/:id
Delete user.

**Response:** Success status

#### GET /api/admin/audit
Get audit logs.

**Query Parameters:**
- `userId`: string (optional)
- `action`: string (optional)
- `resource`: string (optional)
- `from`: ISO date string (optional)
- `to`: ISO date string (optional)

**Response:** Array of AuditLog objects

#### GET /api/admin/channels
Get channel configuration.

**Response:** Channel config objects

#### PATCH /api/admin/channels/:channel
Update channel configuration.

**Request Body:** Channel config object

**Response:** Channel config object

#### POST /api/admin/channels/:channel/test
Test channel connection.

**Response:** Test result object

---

## WebSocket Events

### Connection
```javascript
ws://localhost:3000/ws?token={jwt_token}
```

### Events

#### ticket:created
Emitted when a new ticket is created.

```json
{
  "event": "ticket:created",
  "data": Ticket
}
```

#### ticket:updated
Emitted when a ticket is updated.

```json
{
  "event": "ticket:updated",
  "data": Ticket
}
```

#### message:new
Emitted when a new message is added.

```json
{
  "event": "message:new",
  "data": Message
}
```

#### sla:breach
Emitted when SLA is breached.

```json
{
  "event": "sla:breach",
  "data": {
    "ticketId": "string",
    "type": "response|resolve"
  }
}
```

#### queue:update
Emitted when queue metrics change.

```json
{
  "event": "queue:update",
  "data": {
    "waiting": number,
    "active": number,
    "avgWaitTime": number
  }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "details": {} (optional)
  }
}
```

### Common Error Codes
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `422` - Validation Error
- `429` - Too Many Requests
- `500` - Internal Server Error

---

## Rate Limiting

- 100 requests per minute per user
- 1000 requests per hour per user
- Surge protection for chat/WhatsApp channels

Headers:
- `X-RateLimit-Limit`: Request limit
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset timestamp
