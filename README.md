# AeroServe 24/7 - Omni-channel Care & Feedback

A comprehensive React-based contact center application for healthcare that manages phone, WhatsApp, web chat, email, and form submissions in a unified omni-inbox. The system includes ticketing, SLA management, escalation, knowledge base, surveys (IKM/NPS/CSAT), and integrations with SIMRS, Finance, and Quality systems.

## Features

### 🎯 Core Features

- **Omni-channel Inbox**: Unified view of all communication channels (Phone, WhatsApp, Web Chat, Email, Forms)
- **Ticketing System**: Automated ticket creation with unique numbering, threading, and status management
- **SLA Management**: Configurable SLA policies with automatic escalation
- **Knowledge Base**: Searchable FAQ, SOPs, and decision trees with suggested answers
- **Survey System**: Automated IKM/NPS/CSAT surveys with results dashboard
- **Quality Monitoring**: QA scoring, call/chat review, and coaching plans
- **Reports & Analytics**: KPI tracking, channel performance, sentiment analysis

### 🔐 Security & Privacy

- **RBAC/ABAC**: Granular role-based access control
- **PII Minimization**: Masked sensitive data in UI
- **Audit Trail**: Complete logging of all actions
- **OAuth2/JWT**: Secure authentication
- **Data Loss Prevention**: Automatic masking of NIK/BPJS numbers

### 🔗 Integrations

- **SIMRS**: Patient lookup (MRN/encounter) - read-only
- **Finance**: Service recovery (refund/adjustment) with approval flow
- **Quality/CIRS**: Incident reporting and CAPA creation
- **Notifications**: WhatsApp/SMS/Email status updates

## User Roles

1. **Agent L1 (Frontliner)**: Handle tickets, answer FAQs, route to units
2. **Supervisor L2**: Manage queues, escalations, quality reviews, scheduling
3. **Service Recovery**: Process refunds/adjustments, sync CAPA
4. **Management**: Monitor KPIs, trends, IKM/NPS
5. **Admin**: Configure channels, templates, routing, SLA, integrations

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router** for navigation
- **Zustand** for state management
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API calls
- **date-fns** for date manipulation

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx
│   ├── TicketCard.tsx
│   ├── ConversationPane.tsx
│   └── SLAChip.tsx
├── pages/              # Route pages
│   ├── Login.tsx
│   ├── Inbox.tsx
│   ├── TicketDetail.tsx
│   ├── Contacts.tsx
│   ├── KnowledgeBase.tsx
│   ├── Surveys.tsx
│   ├── Reports.tsx
│   ├── Routing.tsx
│   ├── Quality.tsx
│   └── Admin.tsx
├── store/              # State management
│   ├── authStore.ts
│   └── ticketStore.ts
├── lib/                # Utilities
│   └── api.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## API Endpoints

### Tickets
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - List tickets (with filters)
- `GET /api/tickets/:id` - Get ticket details
- `PATCH /api/tickets/:id/status` - Update status
- `POST /api/tickets/:id/reply` - Add reply
- `POST /api/tickets/:id/note` - Add internal note
- `POST /api/tickets/:id/escalate` - Escalate ticket

### Contacts
- `GET /api/contacts` - List contacts
- `GET /api/contacts/:id` - Get contact details
- `GET /api/contacts/:id/history` - Get interaction history

### Knowledge Base
- `GET /api/kb/articles` - List articles
- `GET /api/kb/search?q=` - Search articles
- `POST /api/kb/articles/:id/rate` - Rate article

### Surveys
- `GET /api/surveys` - List surveys
- `POST /api/surveys/send` - Send survey
- `GET /api/surveys/results` - Get results

### Reports
- `GET /api/reports/kpi` - Get KPI metrics
- `GET /api/reports/agents` - Get agent metrics
- `GET /api/reports/channels` - Get channel report

### Routing
- `GET /api/routing/rules` - List routing rules
- `GET /api/routing/sla` - List SLA policies
- `GET /api/routing/templates` - List reply templates

### Quality
- `GET /api/quality/reviews` - List quality reviews
- `POST /api/quality/reviews` - Create review
- `GET /api/quality/coaching` - List coaching plans

### Integrations
- `GET /api/simrs/patient?mrn=` - Get patient info
- `POST /api/finance/recovery` - Create service recovery
- `POST /api/quality/incidents` - Create incident report

### Admin
- `GET /api/admin/users` - List users
- `POST /api/admin/users` - Create user
- `GET /api/admin/audit` - Get audit logs
- `GET /api/admin/channels` - Get channel config

## Key Features Implementation

### Omni-Inbox
All channels (phone, WhatsApp, chat, email, form) are consolidated into a single inbox with:
- Real-time updates via WebSocket/SSE
- Auto-tagging of topics and sentiment
- Threading of conversations across channels
- Safe attachment handling with virus scanning

### SLA & Escalation
- Configurable SLA policies per channel/topic/priority
- Visual SLA indicators with color-coded warnings
- Automatic escalation based on SLA breach
- Multi-level escalation chains (L1→L2→Owner)

### Knowledge Base
- Searchable articles with categories and tags
- Suggested answers based on keywords
- Helpfulness ratings
- Version control and review tracking

### Quality Monitoring
- Sampling of calls/chats for QA scoring
- Customizable scoring rubrics
- Calibration sessions
- Linked to coaching plans
- Real-time wallboard with queue metrics

### Service Excellence
- Automated IKM/NPS/CSAT surveys post-resolution
- Dashboard with results per channel/unit/agent
- Word cloud for complaint analysis
- Coaching loop tied to QA and NPS scores

## Performance Targets

- LCP < 2.5s on Inbox & Ticket Detail
- Real-time updates with WebSocket/SSE
- Queue durability during channel downtime
- Rate limiting and backpressure for chat/WhatsApp surges

## Security & Compliance

- RBAC with role-based access control
- PII minimization (show only MRN summary)
- TLS encryption for all communications
- Data Loss Prevention with NIK/BPJS masking
- Tamper-evident audit logs
- Consent notices on forms/surveys

## Development Guidelines

- Follow existing code conventions and patterns
- Use TypeScript for type safety
- Component naming: PascalCase
- File naming: PascalCase for components, camelCase for utilities
- Use Tailwind CSS for styling
- Keep components small and focused
- Write meaningful commit messages

## License

Proprietary - All rights reserved

## Support

For support and questions, contact the development team.
