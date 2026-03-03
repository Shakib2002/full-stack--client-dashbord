# Content Writing SaaS Client Dashboard - Technical Specification

## Project Overview

**Project Name:** ContentFlow Dashboard  
**Project Type:** Full-stack SaaS Web Application  
**Core Functionality:** A client dashboard for a content writing business that allows clients to view orders, create new content requests, and manage their account settings.  
**Target Users:** 
- Content writing clients (primary)
- Admin/team accounts for the content writing agency

**Tech Stack:**
- Frontend: Next.js (App Router)
- Styling: Tailwind CSS
- Backend/Database: Supabase (PostgreSQL + Auth)
- Deployment: Netlify

---

## Architecture

### System Flow

```mermaid
flowchart TB
    subgraph "Client Layer"
        L[ Landing Page ]
        A[ Auth Pages<br/>/login /register ]
    end
    
    subgraph "Dashboard Layer"
        D[ Main Dashboard<br/>/dashboard ]
        O[ Orders List<br/>/dashboard/orders ]
        C[ Create Order<br/>/dashboard/orders/new ]
        S[ Settings<br/>/dashboard/settings ]
    end
    
    subgraph "Settings Sub-pages"
        SP[ Profile<br/>/dashboard/settings/profile ]
        SN[ Notifications<br/>/dashboard/settings/notifications ]
        SB[ Billing<br/>/dashboard/settings/billing ]
        SK[ API Keys<br/>/dashboard/settings/api-keys ]
        ST[ Team<br/>/dashboard/settings/team ]
    end
    
    subgraph "Supabase"
        DB[( PostgreSQL )]
        AUTH[ Auth Service ]
        STG[ Storage<br/>/file uploads ]
    end
    
    L --> A
    A --> D
    D --> O
    O --> C
    D --> S
    S --> SP
    S --> SN
    S --> SB
    S --> SK
    S --> ST
    
    A --> AUTH
    O --> DB
    C --> DB
    S --> DB
```

### Database Schema

```mermaid
erDiagram
    users {
        uuid id PK
        string email
        string full_name
        string avatar_url
        enum role "client|admin"
        timestamp created_at
        timestamp updated_at
    }
    
    user_profiles {
        uuid id PK
        uuid user_id FK
        string company_name
        string phone
        text bio
        json notification_preferences
        timestamp created_at
        timestamp updated_at
    }
    
    orders {
        uuid id PK
        uuid user_id FK
        uuid created_by FK
        string title
        text description
        enum content_type "blog|product_description|social_media|email|whitepaper|case_study|other"
        enum status "pending|in_progress|ready_for_review|approved|completed|revision_requested"
        int word_count
        string target_url
        json keywords
        text turnaround_time
        decimal price
        timestamp due_date
        text admin_notes
        timestamp created_at
        timestamp updated_at
    }
    
    order_attachments {
        uuid id PK
        uuid order_id FK
        string file_name
        string file_url
        string file_type
        timestamp created_at
    }
    
    order_revisions {
        uuid id PK
        uuid order_id FK
        text notes
        string status "pending|completed"
        timestamp created_at
    }
    
    billing_info {
        uuid id PK
        uuid user_id FK
        string billing_email
        string address_line1
        string address_line2
        string city
        string state
        string postal_code
        string country
        timestamp created_at
        timestamp updated_at
    }
    
    api_keys {
        uuid id PK
        uuid user_id FK
        string key_name
        string key_hash
        string key_prefix
        timestamp last_used
        timestamp created_at
    }
    
    team_members {
        uuid id PK
        uuid owner_id FK
        uuid user_id FK
        string role "admin|editor|viewer"
        timestamp created_at
    }

    users ||--o| user_profiles : "has one"
    users ||--o{ orders : "creates"
    users ||--o| billing_info : "has one"
    users ||--o{ api_keys : "owns"
    users ||--o{ team_members : "has"
    orders ||--o{ order_attachments : "has"
    orders ||--o{ order_revisions : "has"
```

---

## Pages & Features

### 1. Landing Page (`/`)
- Hero section with value proposition
- Features overview
- Pricing/Plans section
- Testimonials
- CTA to sign up
- Footer with links

### 2. Authentication Pages

#### Login (`/login`)
- Email/password form
- "Remember me" checkbox
- "Forgot password" link
- Sign up link
- Social auth buttons (Google)

#### Register (`/signup`)
- Full name
- Email
- Password
- Confirm password
- Company name (optional)
- Terms acceptance checkbox
- Sign in link

#### Forgot Password (`/forgot-password`)
- Email input
- Reset link email

#### Reset Password (`/reset-password`)
- New password
- Confirm password

### 3. Dashboard (`/dashboard`)
- Welcome message with user name
- Quick stats cards:
  - Total Orders
  - Pending Orders
  - In Progress
  - Completed
- Recent orders table (last 5)
- Quick action buttons

### 4. Orders List (`/dashboard/orders`)
- Filterable by status
- Searchable by title
- Sortable columns
- Table columns:
  - Order ID
  - Title
  - Content Type
  - Status (with badge)
  - Due Date
  - Price
- Pagination
- "New Order" button

### 5. Order Detail (`/dashboard/orders/[id]`)
- Order information display
- Status timeline/progress
- Description
- Attachments
- Revision history
- Action buttons (based on status)

### 6. Create Order (`/dashboard/orders/new`)
Multi-step form:

**Step 1: Basic Info**
- Order title
- Content type dropdown
- Description (rich text)

**Step 2: Requirements**
- Word count (slider/input)
- Target URL (optional)
- Keywords (tags input)
- Target audience

**Step 3: Timeline**
- Turnaround time selection
- Due date (auto-calculated)

**Step 4: Review & Submit**
- Summary of all inputs
- Price estimate
- Submit button

### 7. Settings (`/dashboard/settings`)

#### Profile (`/dashboard/settings/profile`)
- Avatar upload
- Full name
- Email
- Company name
- Phone number
- Bio/description
- Save button

#### Notifications (`/dashboard/settings/notifications`)
- Email notifications toggle:
  - Order status changes
  - New messages
  - Order completed
  - Weekly digest
- Push notifications toggle
- SMS notifications toggle
- Save button

#### Billing (`/dashboard/settings/billing`)
- Billing email
- Billing address
- Payment method display (read-only)
- Invoice history table
- Download invoice buttons

#### API Keys (`/dashboard/settings/api-keys`)
- List of existing keys
- Create new key button
- Key name input
- Show/hide key (one time)
- Copy to clipboard
- Delete key button

#### Team (`/dashboard/settings/team`)
- Team members list
- Invite new member button
- Role badges (admin, editor, viewer)
- Remove member option

---

## Component Library

### Navigation
- Sidebar (collapsible)
- Top header with user menu
- Breadcrumbs

### Data Display
- Tables with sorting/filtering
- Cards
- Stats components
- Badges/Tags
- Timeline

### Forms
- Input fields
- Select dropdowns
- Checkboxes/Radio buttons
- Toggle switches
- Date pickers
- File upload
- Rich text editor
- Tags input

### Feedback
- Toast notifications
- Loading spinners
- Empty states
- Error states
- Confirmation modals

---

## API Routes (Next.js)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/callback` | Auth callback handler |
| GET | `/api/orders` | List orders |
| POST | `/api/orders` | Create order |
| GET | `/api/orders/[id]` | Get order details |
| PATCH | `/api/orders/[id]` | Update order |
| DELETE | `/api/orders/[id]` | Delete order |
| GET | `/api/settings/profile` | Get profile |
| PUT | `/api/settings/profile` | Update profile |
| GET | `/api/settings/keys` | List API keys |
| POST | `/api/settings/keys` | Create API key |
| DELETE | `/api/settings/keys/[id]` | Delete API key |
| GET | `/api/team` | List team members |
| POST | `/api/team/invite` | Invite team member |
| DELETE | `/api/team/[id]` | Remove team member |

---

## Security Requirements

1. **Authentication**
   - Supabase Auth with email/password
   - JWT tokens stored in httpOnly cookies
   - Session expiry handling

2. **Authorization**
   - Role-based access control (RBAC)
   - Client users can only see their own orders
   - Admin users can see all orders
   - Team members see owner's data

3. **API Security**
   - Rate limiting
   - Input validation (Zod schemas)
   - SQL injection prevention (via Supabase)

4. **Data Protection**
   - RLS (Row Level Security) policies in Supabase
   - Sensitive data encryption
   - API key hashing

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Auth
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Netlify
NETLIFY_URL=your_netlify_url
```

---

## File Structure

```
/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   │   ├── orders/
│   │   │   │   │   ├── [id]/
│   │   │   │   │   └── new/
│   │   │   │   └── settings/
│   │   │   │       ├── profile/
│   │   │   │       ├── notifications/
│   │   │   │       ├── billing/
│   │   │   │       ├── api-keys/
│   │   │   │       └── team/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── orders/
│   │   │   └── settings/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   ├── dashboard/
│   │   └── layout/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── utils/
│   │   └── constants/
│   ├── types/
│   └── hooks/
├── public/
├── supabase/
│   └── migrations/
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## Development Phases

### Phase 1: Foundation
1. Initialize Next.js project with Tailwind
2. Set up project structure
3. Configure Supabase client

### Phase 2: Authentication
1. Create Supabase Auth tables and policies
2. Build login/register pages
3. Implement auth middleware

### Phase 3: Dashboard Core
1. Create dashboard layout
2. Build main dashboard page with stats
3. Add sidebar navigation

### Phase 4: Orders Feature
1. Create orders table in Supabase
2. Build orders list page
3. Build order detail page
4. Build create order form

### Phase 5: Settings Feature
1. Build all settings sub-pages
2. Implement team management
3. Add API key management

### Phase 6: Landing Page
1. Design and build landing page
2. Connect CTA to registration

### Phase 7: Polish & Deploy
1. Add loading states
2. Implement error handling
3. Add toast notifications
4. Deploy to Netlify
5. Test end-to-end

---

## Acceptance Criteria

### Authentication
- [ ] Users can register with email/password
- [ ] Users can log in and log out
- [ ] Password reset flow works
- [ ] Protected routes redirect to login

### Dashboard
- [ ] Stats cards show correct counts
- [ ] Recent orders display properly
- [ ] Quick actions work

### Orders
- [ ] Orders list loads with filters
- [ ] Can create new order through multi-step form
- [ ] Order detail shows all information
- [ ] Status updates reflect in UI
- [ ] Can upload attachments

### Settings
- [ ] Profile updates save correctly
- [ ] Notification preferences persist
- [ ] Billing info displays correctly
- [ ] API keys can be created and deleted
- [ ] Team members can be added/removed

### General
- [ ] Responsive on mobile/tablet
- [ ] Loading states display
- [ ] Error states handled gracefully
- [ ] Deployed version works on Netlify
