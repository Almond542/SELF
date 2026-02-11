# SELF Project Roadmap

## Milestone 1: Bootstrap + PWA + UI Shell [DONE]
- [x] Initialize Next.js project (App Router, TS, Tailwind)
- [x] Install shadcn/ui and basic components
- [x] Create layout with bottom navigation
- [x] Create placeholder pages (Home, Transactions, Insights, Settings)
- [x] Verify `npm run dev` and basic UX


## Milestone 2: DB (PGlite) + Schema + Repos + Seed [DONE]
- [x] Set up PGlite in-browser SQLite
- [x] Define Zod schemas and database types
- [x] Implement repository pattern for Transactions and Categories
- [x] Seed default categories


## Milestone 3: Auth (local) + Session
- [ ] Create login/registration UI
- [ ] Implement local-only hashing and session management
- [ ] Secure routes (client-side protection)

## Milestone 4: Transactions CRUD
- [ ] Add transaction form (Zod + React Hook Form)
- [ ] Transaction list with filtering and search
- [ ] Edit/Delete functionality

## Milestone 5: Dashboard + Charts
- [ ] Monthly summary calculations
- [ ] Recharts integration (Pie/Bar for breakdown, Line for trend)

## Milestone 6: Insights
- [ ] Monthly trend analytics
- [ ] Category breakdown ranking
- [ ] Top merchants view

## Milestone 7: CSV import/export
- [ ] PapaParse integration for CSV import
- [ ] Data validation and bulk insert
- [ ] CSV/JSON export functionality
