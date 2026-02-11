# SELF — Feature Todo List

> Derived from: `SELF_PRD.docx`, `SELF_Design_Document.docx`, `SELF_Tech_Stack_Document.docx`

---

## 1. Project Setup & Infrastructure

- [ ] Initialize Next.js project with App Router + TypeScript
- [ ] Configure Tailwind CSS
- [ ] Install and configure shadcn/ui component library
- [ ] Install lucide-react icons
- [ ] Set up PGlite (in-browser SQLite) for local database
- [ ] Define database schema (User, Category, Transaction tables)
- [ ] Run initial migrations / seed default categories
- [ ] Configure PWA support (service worker, manifest, offline caching)
- [ ] Set up Vitest for unit testing
- [ ] (Optional) Set up Playwright for E2E testing

---

## 2. Design System & Visual Identity

- [ ] Define color palette tokens (`#1D1F41`, `#118B9D`, `#D62E10`, `#6F6F70`, `#FCFCFC`)
- [ ] Configure typography scale (32pt headings, 14–16pt body, 12pt metadata)
- [ ] Build 4-column mobile grid with 8px base spacing
- [ ] Ensure minimum 48px tap targets
- [ ] Build reusable component library:
  - [ ] App Bar
  - [ ] Bottom Navigation (Home, Transactions, Insights, Profile)
  - [ ] Cards (summary cards, transaction cards, notification cards)
  - [ ] Buttons (Primary / Secondary)
  - [ ] Text Inputs (with validation states)
  - [ ] Notification Toasts
- [ ] Add interaction/motion:
  - [ ] Subtle screen transitions
  - [ ] Button press feedback animation
  - [ ] Toast confirmation animations
- [ ] Implement accessibility (high contrast, screen reader labels, min 14pt text)

---

## 3. Authentication & Security

- [ ] Create authentication screen UI (username + password fields, login button)
- [ ] Add clear validation and error states to login form
- [ ] Implement local-only user registration (store in PGlite)
- [ ] Hash passwords using Web Crypto PBKDF2 (or argon2-browser)
- [ ] Implement session-based authentication (local session management)
- [ ] Add logout functionality
- [ ] Add session expiration support
- [ ] (Future) WebAuthn / Passkey support (Face ID / Fingerprint)

---

## 4. Splash / Welcome Screen

- [ ] Design splash screen with centered SELF logo
- [ ] Implement fade-in animation
- [ ] Apply dark gradient background
- [ ] Route to auth screen or dashboard based on session state

---

## 5. Transactions

### 5.1 Add Transaction
- [ ] Build "Add Transaction" form using React Hook Form + Zod validation
- [ ] Implement required fields: Amount, Type (Expense/Income), Category, Date
- [ ] Implement optional fields: Merchant, Notes
- [ ] Save transaction to PGlite database
- [ ] Show toast confirmation on successful add

### 5.2 Transaction History
- [ ] Build scrollable transaction list (paginated)
- [ ] Color-code amounts (expense vs income)
- [ ] Add date, category, and type filters
- [ ] Add search by merchant or notes
- [ ] Implement edit transaction functionality
- [ ] Implement delete transaction functionality

---

## 6. Categories

- [ ] Seed default categories (Rent, Groceries, Dining, Transport, Shopping, Subscriptions, Entertainment, Travel, Utilities, Health, Other)
- [ ] Build category management UI
- [ ] Implement "Add custom category" functionality
- [ ] Implement "Rename category" functionality
- [ ] Link categories to transaction form (dropdown selector)

---

## 7. Dashboard

### 7.1 Monthly Summary Cards
- [ ] Calculate and display **Total Spending** (sum of expenses for selected month)
- [ ] Calculate and display **Total Income** (sum of income for selected month)
- [ ] Calculate and display **Net Savings** (Income − Spending)
- [ ] Calculate and display **Largest Spending Category**
- [ ] Display **5 Most Recent Transactions**

### 7.2 Charts (using Recharts)
- [ ] Implement **Spending Breakdown** chart (Pie or Bar)
- [ ] Implement **6-Month Spending Trend** chart (Line)
- [ ] Add animated chart loading
- [ ] Ensure charts reflect correct data from PGlite queries
- [ ] Ensure dashboard loads in < 1 second

---

## 8. Insights Screen

- [ ] Build monthly trend analytics view
- [ ] Build category breakdown ranking view
- [ ] Build top merchants view
- [ ] Use date-fns for month grouping and formatting

---

## 9. CSV Import

- [ ] Install and configure PapaParse
- [ ] Build CSV upload UI (accept `.csv` files)
- [ ] Parse CSV with required columns: `date`, `amount`
- [ ] Handle optional columns: `merchant`, `category`
- [ ] Default missing category to "Other"
- [ ] Validate all data before saving
- [ ] Display validation errors to the user
- [ ] Bulk-insert valid rows into PGlite

---

## 10. CSV / Data Export

- [ ] Implement CSV export of transactions
- [ ] Implement JSON full backup export
- [ ] (Optional) Encrypted backup using Web Crypto API (AES)

---

## 11. Notifications

- [ ] Build slide-down notification card component
- [ ] Color-code alerts (info, warning, alert)
- [ ] Integrate toast notifications for user actions

---

## 12. Profile / Settings Screen

- [ ] Build profile/settings UI
- [ ] Add logout button
- [ ] (Future) Add biometric login toggle
- [ ] (Future) Theme toggle (dark/light mode with `#FCFCFC` light background)

---

## 13. Navigation

- [ ] Implement Bottom Navigation Bar with 4 items:
  - [ ] Home (Dashboard)
  - [ ] Transactions
  - [ ] Insights
  - [ ] Profile / Settings
- [ ] Highlight active tab
- [ ] Ensure responsive layout across screen sizes

---

## 14. Deployment

- [ ] Build production bundle
- [ ] Deploy to Vercel or Netlify (static hosting)
- [ ] Verify offline functionality after initial load
- [ ] Verify PWA install prompt works

---

## 15. Testing & Validation (MVP Criteria)

- [ ] Secure login works end-to-end
- [ ] Transaction can be added in < 10 seconds
- [ ] Dashboard calculations are accurate
- [ ] Charts reflect correct data
- [ ] CSV import works reliably with valid and invalid data
- [ ] Layout is mobile responsive
- [ ] All pages meet accessibility requirements

---

## 16. Future Enhancements (Post-MVP)

- [ ] Budgets per category
- [ ] Month-to-month comparison
- [ ] Recurring transaction detection
- [ ] Biometric login (WebAuthn / Passkeys)
- [ ] Smart auto-categorization
- [ ] Subscription tracking
