# Contributing to AeroServe 24/7

Thank you for your interest in contributing to AeroServe 24/7! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the project
- Show empathy towards other contributors

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- Code editor (VS Code recommended)

### Setup Development Environment

1. Clone the repository
```bash
git clone https://github.com/your-org/aeroserve.git
cd aeroserve
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env
```

4. Start development server
```bash
npm run dev
```

## Development Workflow

### Branch Strategy

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Urgent production fixes

### Creating a New Feature

1. Create a feature branch
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes
3. Write tests if applicable
4. Commit your changes (see commit guidelines)
5. Push to remote
```bash
git push origin feature/your-feature-name
```

6. Create a Pull Request

## Code Style Guidelines

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable names

```typescript
// Good
interface TicketProps {
  ticket: Ticket;
  onUpdate: (ticket: Ticket) => void;
}

// Bad
interface Props {
  data: any;
  callback: Function;
}
```

### React Components

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props

```typescript
// Good
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary' }) => {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
};

export default Button;
```

### File Organization

```
src/
├── components/       # Reusable UI components
├── pages/           # Route pages
├── store/           # State management
├── lib/             # Utilities and helpers
├── types/           # TypeScript types/interfaces
└── hooks/           # Custom React hooks
```

### Naming Conventions

- **Components**: PascalCase (e.g., `TicketCard.tsx`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables/Functions**: camelCase (e.g., `handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Interfaces/Types**: PascalCase (e.g., `TicketProps`)

### CSS/Styling

- Use Tailwind CSS utility classes
- Keep custom CSS minimal
- Use clsx for conditional classes

```typescript
import clsx from 'clsx';

<div className={clsx(
  'base-class',
  isActive && 'active-class',
  isDisabled && 'disabled-class'
)}>
  Content
</div>
```

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(inbox): add channel filter dropdown

Add a dropdown filter to allow users to filter tickets by communication channel.
Includes all channels: Phone, WhatsApp, Email, Web Chat, and Forms.

Closes #123
```

```bash
fix(ticket): resolve SLA calculation error

Fix issue where SLA was calculated incorrectly for weekend tickets.
Now properly accounts for business hours only.

Fixes #456
```

## Pull Request Process

### Before Submitting

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Tests pass locally
- [ ] No console errors or warnings
- [ ] Documentation updated if needed

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe how you tested your changes

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
```

### Review Process

1. Submit PR with detailed description
2. Wait for CI/CD checks to pass
3. Address reviewer feedback
4. Get at least one approval
5. Squash and merge

## Testing Guidelines

### Unit Tests

- Write tests for utility functions
- Test component behavior
- Use meaningful test descriptions

```typescript
describe('formatDate', () => {
  it('should format date correctly', () => {
    const result = formatDate('2024-01-01');
    expect(result).toBe('January 1, 2024');
  });

  it('should handle invalid dates', () => {
    const result = formatDate('invalid');
    expect(result).toBe('Invalid Date');
  });
});
```

### Integration Tests

- Test user workflows
- Test API interactions
- Test state management

## Documentation

### Code Documentation

- Add JSDoc comments for complex functions
- Document component props
- Explain non-obvious logic

```typescript
/**
 * Calculates SLA breach time based on business hours
 * @param startDate - Ticket creation date
 * @param slaMinutes - SLA target in minutes
 * @returns Date when SLA will be breached
 */
function calculateSLABreach(startDate: Date, slaMinutes: number): Date {
  // Implementation
}
```

### README Updates

- Update README.md for new features
- Add examples and usage instructions
- Keep installation steps current

## Issue Reporting

### Bug Reports

Include:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (browser, OS, etc.)

### Feature Requests

Include:
- Clear description of feature
- Use case and benefits
- Proposed solution (if any)
- Alternative solutions considered

## Project Structure

### Key Directories

```
/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/         # Route pages
│   ├── store/         # Zustand stores
│   ├── lib/           # Utilities
│   ├── types/         # TypeScript types
│   └── hooks/         # Custom hooks
├── public/            # Static assets
├── dist/              # Build output
└── docs/              # Documentation
```

## API Integration

### Adding New API Endpoints

1. Add type definitions in `src/types/`
2. Add API function in `src/lib/api.ts`
3. Use in components via state management
4. Handle errors appropriately

```typescript
// types/index.ts
export interface NewFeature {
  id: string;
  name: string;
}

// lib/api.ts
export const newFeatureApi = {
  getFeatures: () => api.get('/features'),
  createFeature: (data: NewFeature) => api.post('/features', data),
};

// store/featureStore.ts
export const useFeatureStore = create<FeatureState>((set) => ({
  features: [],
  fetchFeatures: async () => {
    const data = await newFeatureApi.getFeatures();
    set({ features: data });
  },
}));
```

## Performance Guidelines

### Best Practices

- Use `React.memo` for expensive components
- Implement code splitting with `React.lazy`
- Optimize images and assets
- Minimize re-renders
- Use `useCallback` and `useMemo` appropriately

```typescript
// Code splitting
const Reports = lazy(() => import('./pages/Reports'));

// Memoization
const MemoizedTicketCard = React.memo(TicketCard);

// Callbacks
const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

## Security Guidelines

- Never commit sensitive data
- Use environment variables for config
- Validate all user inputs
- Sanitize data before display
- Follow OWASP guidelines
- Keep dependencies updated

## Accessibility

- Use semantic HTML
- Add ARIA labels where needed
- Ensure keyboard navigation works
- Maintain color contrast ratios
- Test with screen readers

```typescript
<button
  aria-label="Close ticket"
  onClick={handleClose}
>
  <X className="w-4 h-4" />
</button>
```

## Release Process

1. Update version in `package.json`
2. Update CHANGELOG.md
3. Create release branch
4. Run full test suite
5. Create release tag
6. Deploy to production
7. Monitor for issues

## Getting Help

- Check existing documentation
- Search closed issues
- Ask in team chat
- Create a new issue with details

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Team meetings

## Questions?

Contact the maintainers:
- Technical Lead: tech@yourdomain.com
- Project Manager: pm@yourdomain.com

Thank you for contributing to AeroServe 24/7!
