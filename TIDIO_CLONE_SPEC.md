# Tidio Clone - Complete Build Specification

## Project Overview
A full-stack Next.js application that replicates the Tidio website including homepage, features page, pricing page, and about page with modern UI/UX, animations, and responsive design.

## Tech Stack Recommendation

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React / Heroicons
- **Form Handling**: React Hook Form + Zod validation

### Backend & Infrastructure
- **Hosting**: Vercel (optimal for Next.js)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Email**: Resend or SendGrid
- **Analytics**: Vercel Analytics
- **Version Control**: GitHub (with Vercel integration for CI/CD)

### Alternative: Docker Deployment
If preferring Docker:
- Next.js + PostgreSQL + Redis
- Docker Compose setup
- Nginx reverse proxy
- Self-hosted on VPS

---

## Architecture Overview

```
/app
  /(marketing)
    /page.tsx                 # Homepage
    /features/page.tsx        # Features page
    /pricing/page.tsx         # Pricing page
    /about/page.tsx           # About page
    /contact/page.tsx         # Contact page
  /api
    /contact/route.ts         # Contact form API
    /newsletter/route.ts      # Newsletter signup
/components
  /ui                         # shadcn/ui components
  /layout                     # Header, Footer, Navigation
  /sections                   # Page-specific sections
  /pricing                    # Pricing components
  /features                   # Feature showcase components
/lib
  /supabase                   # Database client
  /utils                      # Helper functions
/public
  /images                     # Static assets
/styles
  /globals.css                # Global styles
```

---

## Sub-Agent Task Breakdown

### **Agent 1: Project Setup & Infrastructure**
**Deliverables:**
- Initialize Next.js 14 project with TypeScript
- Configure Tailwind CSS + shadcn/ui
- Set up ESLint, Prettier
- Configure Supabase client
- Set up environment variables
- Create base layout structure
- Implement responsive breakpoints
- Initialize Git repository
- Create GitHub repository
- Set up branch protection rules for `main`
- Configure `.gitignore` for Next.js

**Files to Create:**
- `next.config.js`
- `tailwind.config.ts`
- `tsconfig.json`
- `.env.local` (template)
- `.env.example` (for team reference)
- `.gitignore`
- `README.md` (project setup instructions)
- `lib/supabase/client.ts`
- `lib/supabase/server.ts`
- `app/layout.tsx`
- `app/globals.css`

**Git Workflow Setup:**
```bash
# Initialize repository
git init
git add .
git commit -m "Initial commit: Next.js project setup"

# Create GitHub repository (using gh CLI or manually)
gh repo create chatbot --public --source=. --remote=origin

# Push to GitHub
git push -u origin main
```

**Branch Strategy:**
- `main` - Production branch (protected, auto-deploys to Vercel)
- `develop` - Development branch (auto-deploys to preview)
- Feature branches: `feature/[agent-name]-[feature-name]`

---

### **Agent 2: Design System & Shared Components**
**Deliverables:**
- Create color palette matching Tidio (Blue #0566FF, grays, etc.)
- Typography system (similar to euclidcircularb)
- Reusable Button components with variants
- Card components
- Badge/Tag components
- Input and Form components
- Modal/Dialog components
- Loading states and skeletons

**Components to Build:**
- `components/ui/button.tsx`
- `components/ui/card.tsx`
- `components/ui/badge.tsx`
- `components/ui/input.tsx`
- `components/ui/select.tsx`
- `components/ui/dialog.tsx`
- `components/ui/skeleton.tsx`
- `components/ui/toggle.tsx`
- `components/ui/slider.tsx`

**Design Tokens:**
```typescript
colors: {
  primary: '#0566FF',
  secondary: '#EFF2F6',
  accent: '#00D4FF',
  dark: '#1A1A1A',
  light: '#FFFFFF',
  gray: {
    50: '#F9FAFB',
    100: '#EFF2F6',
    // ... etc
  }
}
```

---

### **Agent 3: Navigation & Layout Components**
**Deliverables:**
- Sticky navigation header
- Desktop mega-menu with dropdowns
- Mobile hamburger menu
- Footer with multiple columns
- Newsletter signup form
- Social media links
- Breadcrumb navigation

**Components to Build:**
- `components/layout/header.tsx`
- `components/layout/navigation.tsx`
- `components/layout/mobile-menu.tsx`
- `components/layout/footer.tsx`
- `components/layout/newsletter-form.tsx`

**Features:**
- Smooth scroll behavior
- Active link highlighting
- Dropdown animations
- Mobile menu slide-in animation
- Sticky header with shadow on scroll

**Navigation Structure:**
```typescript
const navigation = {
  product: ['Lyro AI Agent', 'Live Chat', 'Help Desk', 'Flows', 'Integrations'],
  solutions: ['Customer Service', 'Marketing & Sales'],
  industry: ['Ecommerce'],
  resources: ['Blog', 'Help Center', 'API Docs'],
}
```

---

### **Agent 4: Homepage (Part 1 - Hero & Features)**
**Deliverables:**
- Hero section with animated headline
- CTA buttons (Start for free, Contact sales)
- Product showcase cards (Lyro AI, Help Desk, Flows)
- Animated metrics section (300K+ brands, 4.7/5 rating)
- Trust badges and social proof

**Components to Build:**
- `components/sections/hero.tsx`
- `components/sections/product-showcase.tsx`
- `components/sections/metrics-banner.tsx`
- `components/sections/trust-badges.tsx`

**Animations:**
- Fade-in on scroll
- Counter animations for metrics
- Gradient text effects
- Floating/hover effects on cards

**Content Structure:**
```typescript
{
  hero: {
    headline: "Welcome to the new standard in customer service",
    subheadline: "Push your resolution rates...",
    ctaPrimary: "Start for free",
    ctaSecondary: "Contact sales"
  },
  metrics: {
    users: "300K+",
    rating: "4.7/5",
    reviews: "1,769+",
    resolution: "67%"
  }
}
```

---

### **Agent 5: Homepage (Part 2 - Features & Testimonials)**
**Deliverables:**
- Feature grid/cards section
- Integration showcase
- Customer testimonials carousel
- Video/demo embed sections
- Call-to-action sections

**Components to Build:**
- `components/sections/feature-grid.tsx`
- `components/sections/integrations.tsx`
- `components/sections/testimonials.tsx`
- `components/sections/demo-video.tsx`
- `components/sections/cta-section.tsx`

**Features:**
- Carousel/slider for testimonials
- Logo grid for integrations
- Parallax effects
- Hover animations on feature cards

---

### **Agent 6: Pricing Page**
**Deliverables:**
- Pricing tier cards (Starter, Growth, etc.)
- Monthly/Annual toggle
- Conversation volume slider
- Feature comparison table
- Plan selection CTAs
- FAQ section

**Components to Build:**
- `components/pricing/pricing-card.tsx`
- `components/pricing/billing-toggle.tsx`
- `components/pricing/volume-slider.tsx`
- `components/pricing/comparison-table.tsx`
- `components/pricing/faq-accordion.tsx`
- `app/pricing/page.tsx`

**State Management:**
```typescript
interface PricingState {
  billingPeriod: 'monthly' | 'annual';
  conversationVolume: number;
  selectedPlan: 'starter' | 'growth' | 'enterprise';
}
```

**Pricing Data Structure:**
```typescript
const pricingPlans = [
  {
    name: 'Starter',
    monthly: 29,
    annual: 24.17,
    conversations: 100,
    features: ['Basic analytics', 'Email support', 'Live chat'],
    target: 'Small businesses focused on enhancing customer satisfaction'
  },
  {
    name: 'Growth',
    monthly: 59,
    annual: 49.17,
    conversations: 2000,
    features: ['Advanced analytics', 'Priority support', 'Custom permissions'],
    target: 'Teams prioritizing customer service'
  }
]
```

**Interactivity:**
- Real-time price calculation based on slider
- Smooth transitions between billing periods
- Highlight "most popular" plan
- Animate price changes

---

### **Agent 7: Features Page**
**Deliverables:**
- Feature showcase sections for each product
- Lyro AI Agent section with demos
- Live Chat feature breakdown
- Ticketing System overview
- Flows automation showcase
- Integration highlights

**Components to Build:**
- `components/features/feature-hero.tsx`
- `components/features/ai-agent-section.tsx`
- `components/features/live-chat-section.tsx`
- `components/features/ticketing-section.tsx`
- `components/features/flows-section.tsx`
- `components/features/integration-list.tsx`
- `app/features/page.tsx`

**Layout Pattern:**
- Alternating left/right image-text sections
- Feature cards with icons
- Screenshot galleries
- Animated transitions between sections

**Content Structure:**
```typescript
const features = [
  {
    id: 'lyro-ai',
    title: 'Lyro AI Agent',
    description: 'Reclaims up to 67% of team\'s time',
    highlights: [
      'Multilingual support',
      'Product recommendations',
      'AI-driven email resolutions'
    ],
    demo: '/videos/lyro-demo.mp4'
  },
  // ... more features
]
```

---

### **Agent 8: About Page**
**Deliverables:**
- Company story section
- Team member cards
- Mission/vision statements
- Office locations with map
- Funding & achievements
- Company values section

**Components to Build:**
- `components/about/company-story.tsx`
- `components/about/team-grid.tsx`
- `components/about/leadership-card.tsx`
- `components/about/values-section.tsx`
- `components/about/office-locations.tsx`
- `app/about/page.tsx`

**Team Data Structure:**
```typescript
const leadership = [
  {
    name: 'Tytus Gołas',
    role: 'Chief Executive Officer',
    image: '/team/tytus.jpg',
    bio: 'Founded Tidio in 2013...',
    linkedin: 'https://linkedin.com/...'
  },
  // ... more team members
]
```

---

### **Agent 9: Contact Page & Forms**
**Deliverables:**
- Contact form with validation
- Sales inquiry form
- Form submission API routes
- Email notification system
- Success/error toast notifications
- Form field validation with Zod

**Components to Build:**
- `components/forms/contact-form.tsx`
- `components/forms/sales-form.tsx`
- `app/contact/page.tsx`
- `app/api/contact/route.ts`
- `app/api/sales/route.ts`

**Form Schema:**
```typescript
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
  phone: z.string().optional(),
  interests: z.array(z.string())
})
```

**API Integration:**
- Store submissions in Supabase
- Send email notifications via Resend
- Rate limiting
- CAPTCHA/bot protection

---

### **Agent 10: Animations & Interactions**
**Deliverables:**
- Scroll-triggered animations
- Hover effects for cards/buttons
- Page transition animations
- Loading states
- Micro-interactions
- Parallax effects
- Smooth scrolling

**Implementation:**
- Framer Motion variants
- Intersection Observer for scroll animations
- Custom hooks for scroll position
- CSS transitions for performance

**Animation Patterns:**
```typescript
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}
```

---

### **Agent 11: Database & Backend Logic**
**Deliverables:**
- Supabase schema design
- Tables for contact submissions, newsletter signups
- RLS (Row Level Security) policies
- API routes for data fetching
- Error handling and logging

**Database Schema:**
```sql
-- Contact Submissions
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  message TEXT NOT NULL,
  phone VARCHAR(50),
  interests TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Newsletter Signups
CREATE TABLE newsletter_signups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Pricing Inquiries
CREATE TABLE pricing_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  plan VARCHAR(50),
  conversation_volume INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

### **Agent 12: SEO & Performance Optimization**
**Deliverables:**
- Meta tags for all pages
- Open Graph images
- Sitemap generation
- robots.txt
- Image optimization
- Code splitting
- Bundle size optimization
- Lighthouse score > 90

**Files to Create:**
- `app/sitemap.ts`
- `app/robots.ts`
- `public/og-image.png`
- `next-seo.config.ts`

**SEO Metadata:**
```typescript
export const metadata = {
  title: 'Tidio Clone - AI-Powered Customer Service',
  description: 'Welcome to the new standard in customer service...',
  openGraph: {
    title: 'Tidio Clone',
    description: '...',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
  }
}
```

**Performance Targets:**
- First Contentful Paint < 1.8s
- Time to Interactive < 3.5s
- Cumulative Layout Shift < 0.1
- Lazy load images below the fold
- Use next/image for optimization

---

### **Agent 13: Testing & Quality Assurance**
**Deliverables:**
- Unit tests for utilities
- Component tests with React Testing Library
- E2E tests with Playwright
- Accessibility testing
- Cross-browser testing
- Mobile responsiveness testing

**Testing Setup:**
```bash
# Dependencies
pnpm add -D @testing-library/react @testing-library/jest-dom
pnpm add -D @playwright/test
pnpm add -D jest jest-environment-jsdom
```

**Test Coverage:**
- Form validation logic
- Pricing calculator
- API routes
- Component rendering
- User interactions
- Navigation flows

---

### **Agent 14: Deployment & DevOps**
**Deliverables:**
- Vercel deployment configuration
- Environment variable setup
- CI/CD pipeline with GitHub
- Preview deployments for PRs
- Production monitoring
- Error tracking (Sentry)
- GitHub Actions workflows (optional)

**GitHub + Vercel Integration:**
1. **Connect GitHub Repository to Vercel**
   - Go to Vercel Dashboard → Import Project
   - Select GitHub repository `tidio-clone`
   - Authorize Vercel to access the repo
   - Vercel auto-detects Next.js framework

2. **Configure Deployment Settings**
   - Production Branch: `main`
   - Preview Branches: All other branches (automatic)
   - Build Command: `pnpm build`
   - Output Directory: `.next`
   - Install Command: `pnpm install`
   - Framework Preset: Next.js

3. **Set Environment Variables in Vercel**
   - Add all env vars in Vercel Dashboard → Settings → Environment Variables
   - Separate configs for Production, Preview, Development
   - Use Vercel CLI for bulk import: `vercel env pull`

4. **Branch Protection Rules (GitHub)**
   ```yaml
   main branch:
     - Require pull request reviews (1 approval)
     - Require status checks to pass (Vercel deployment)
     - Require branches to be up to date
     - No direct pushes to main
     - Enforce for administrators
   ```

5. **Configure Vercel Settings**
   - Enable Vercel Analytics
   - Set up custom domain (optional)
   - Configure preview deployment comments on PRs
   - Enable automatic deployment on push to main

**CI/CD Workflow:**
```
Developer Flow:
1. Create feature branch: git checkout -b feature/new-feature
2. Make changes and commit: git commit -m "Add new feature"
3. Push to GitHub: git push origin feature/new-feature
4. Vercel automatically creates preview deployment
5. Create Pull Request on GitHub
6. Review preview deployment link in PR comments
7. Request code review from team
8. After approval, merge PR to main
9. Vercel automatically deploys to production
10. Production URL updates instantly
```

**Vercel Configuration File (`vercel.json`):**
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "github": {
    "enabled": true,
    "autoAlias": true,
    "silent": false,
    "autoJobCancelation": true
  },
  "git": {
    "deploymentEnabled": {
      "main": true,
      "develop": true
    }
  }
}
```

**Environment Variables:**
```bash
# .env.local (local development)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# .env.production (set in Vercel Dashboard)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=https://tidio-clone.vercel.app
```

**Optional: GitHub Actions for Additional Checks**
Create `.github/workflows/ci.yml`:
```yaml
name: CI

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [main, develop]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build
```

**Deployment Checklist:**
- ✅ GitHub repository created and configured
- ✅ Vercel project connected to GitHub
- ✅ Environment variables set in Vercel
- ✅ Branch protection enabled on `main`
- ✅ Preview deployments enabled
- ✅ Production domain configured
- ✅ Analytics enabled
- ✅ Error tracking (Sentry) integrated
- ✅ Build and deployment tested

---

## Project Timeline Estimate

| Phase | Duration | Agents |
|-------|----------|--------|
| Setup & Infrastructure | 1-2 days | Agent 1 |
| Design System | 2-3 days | Agent 2 |
| Layout Components | 2 days | Agent 3 |
| Homepage | 3-4 days | Agents 4, 5 |
| Pricing Page | 2-3 days | Agent 6 |
| Features Page | 2-3 days | Agent 7 |
| About & Contact | 2 days | Agents 8, 9 |
| Animations | 2 days | Agent 10 |
| Backend | 2 days | Agent 11 |
| SEO & Performance | 1-2 days | Agent 12 |
| Testing | 2-3 days | Agent 13 |
| Deployment | 1 day | Agent 14 |

**Total Estimated Time**: 3-4 weeks with parallel development

---

## Key Features Summary

### Core Functionality
✅ Responsive design (mobile, tablet, desktop)
✅ Interactive pricing calculator
✅ Contact forms with validation
✅ Newsletter signup
✅ Smooth animations and transitions
✅ SEO optimized
✅ Fast page loads (<3s)
✅ Accessible (WCAG 2.1 AA)

### Pages
- Homepage (hero, features, testimonials, integrations)
- Pricing (interactive calculator, comparison table)
- Features (detailed product breakdown)
- About (team, company story, values)
- Contact (form, sales inquiries)

### Technical Features
- Server-side rendering (SSR)
- Static generation where possible
- API routes for form submissions
- Database integration (Supabase)
- Email notifications
- Analytics tracking
- Error monitoring

---

## Design Considerations

### Color Palette
- Primary Blue: `#0566FF`
- Light Background: `#EFF2F6`
- Accent Blue: `#00D4FF`
- Dark Text: `#1A1A1A`
- Light Text: `#6B7280`

### Typography Scale
- Heading 1: 56px / 3.5rem
- Heading 2: 48px / 3rem
- Heading 3: 36px / 2.25rem
- Heading 4: 24px / 1.5rem
- Body: 16px / 1rem
- Small: 14px / 0.875rem

### Spacing System
- Use Tailwind's spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 96)
- Consistent padding: sections (py-16 to py-24)
- Container max-width: 1280px

### Component Patterns
- Cards with subtle shadows and hover effects
- Rounded corners (8px-16px)
- Gradient overlays on images
- Icon + Text combinations
- CTA buttons with hover animations

---

## Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "@supabase/supabase-js": "^2.39.0",
    "framer-motion": "^11.0.0",
    "react-hook-form": "^7.50.0",
    "zod": "^3.22.0",
    "@radix-ui/react-accordion": "^1.1.2",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-slider": "^1.1.2",
    "lucide-react": "^0.344.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0",
    "resend": "^3.2.0",
    "sharp": "^0.33.0"
  },
  "devDependencies": {
    "@types/node": "^20.11.0",
    "@types/react": "^18.2.0",
    "typescript": "^5.3.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.56.0",
    "prettier": "^3.2.0",
    "@testing-library/react": "^14.1.0",
    "@playwright/test": "^1.41.0"
  }
}
```

---

## Success Metrics

- **Performance**: Lighthouse score > 90
- **Accessibility**: WCAG 2.1 AA compliant
- **SEO**: All meta tags, sitemap, structured data
- **Responsiveness**: Works on all devices 320px+
- **Browser Support**: Chrome, Firefox, Safari, Edge (last 2 versions)
- **Load Time**: FCP < 1.8s, TTI < 3.5s
- **Code Quality**: ESLint/Prettier passing, no console errors

---

## Git & Deployment Workflow

### Repository Structure
```
tidio-clone/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
├── vercel.json                 # Vercel configuration
└── [Next.js project files...]
```

### Git Workflow for All Agents

**Each agent should follow this workflow:**

1. **Create Feature Branch**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/agent-X-feature-name
   ```

2. **Work on Features**
   ```bash
   # Make changes
   git add .
   git commit -m "feat: descriptive commit message"
   ```

3. **Push to GitHub**
   ```bash
   git push origin feature/agent-X-feature-name
   ```

4. **Create Pull Request**
   - Go to GitHub repository
   - Click "New Pull Request"
   - Select `feature/agent-X-feature-name` → `main`
   - Add description and screenshots
   - Vercel will automatically comment with preview URL
   - Request review

5. **After PR Approval**
   - Merge PR to `main` branch
   - **Automatic Production Deployment** triggers on Vercel
   - Delete feature branch after merge

### Commit Message Convention
```bash
# Format
<type>: <description>

# Types
feat:     New feature
fix:      Bug fix
docs:     Documentation changes
style:    Code style changes (formatting)
refactor: Code refactoring
test:     Adding tests
chore:    Maintenance tasks

# Examples
git commit -m "feat: add pricing calculator component"
git commit -m "fix: correct mobile menu animation"
git commit -m "docs: update README with setup instructions"
```

### Deployment Pipeline

```
┌─────────────────┐
│  Developer      │
│  Commits Code   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Push to        │
│  Feature Branch │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  Vercel Creates         │
│  Preview Deployment     │
│  (Automatic)            │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Create Pull Request    │
│  on GitHub              │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Code Review &          │
│  Preview Testing        │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Merge PR to main       │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Vercel Deploys to      │
│  Production             │
│  (Automatic)            │
└─────────────────────────┘
```

### Important Notes
- **Never push directly to `main`** - Always use Pull Requests
- **Every push to `main` deploys to production** via Vercel
- Preview deployments are created for all PRs
- Use meaningful commit messages
- Keep PRs focused and small when possible
- Test locally before pushing

---

## Next Steps

1. **Review and approve this specification**
2. **Create GitHub repository** (`gh repo create tidio-clone`)
3. **Initialize project with Agent 1**
4. **Connect repository to Vercel**
5. **Configure branch protection rules**
6. **Run agents in parallel where possible**
7. **Each agent creates PRs for their features**
8. **Review and merge PRs to trigger production deployments**
9. **Conduct integration testing after each phase**
10. **Final QA and production launch**

---

## Notes

- This spec assumes no authentication/login system (can be added if needed)
- No actual chat functionality - just marketing pages
- Can add blog/resources section if desired
- Consider adding i18n for multiple languages
- May want to add dark mode toggle

**Ready to start building? Let's go! 🚀**
