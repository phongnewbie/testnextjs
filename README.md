# Learner Dashboard - Edtronaut Job Simulation Platform

A modern, user-centric dashboard for learners to track their progress, skills, and simulations on Edtronaut's Job Simulation platform.

## 🎯 Project Overview

This dashboard helps learners understand:
- **Where am I now?** - Current progress, completed simulations, and skill levels
- **How am I progressing?** - Visual tracking of skills and performance over time
- **What should I do next?** - Personalized recommendations based on skill gaps and career goals

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 📁 Project Structure

```
learner-dashboard/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── HeaderSnapshot.tsx      # Top section with KPIs
│   ├── SimulationList.tsx      # Active & completed simulations
│   ├── SkillsChart.tsx         # Skills visualization
│   └── RecommendationsPanel.tsx # What to do next
├── data/
│   └── mockData.ts         # Mock data and helper functions
├── types/
│   └── index.ts            # TypeScript type definitions
├── __tests__/
│   ├── skillFilter.test.ts           # Skill filtering logic tests
│   ├── recommendationLogic.test.ts   # Recommendation logic tests
│   └── SimulationCard.test.tsx       # Component tests
└── README.md
```

## 🎨 Features Implemented

### ✅ Must-Have Features

1. **Header Snapshot**
   - Learner name & avatar
   - Encouraging tagline
   - Summary KPIs (Started, Completed, Avg Score, Completion Rate, Streak, Learning Days)
   - Career Activation Rate display

2. **Active & Completed Simulations**
   - Grouped by status (In Progress, Completed, Not Started)
   - Shows title, company, role, difficulty, progress, last activity
   - Clickable cards with visual feedback
   - Empty states for each category

3. **Skills Radar/Bar Chart**
   - Visual representation of 8 skill buckets (0-100 scale)
   - Bar chart format (also supports radar chart)
   - Clickable skills to filter simulations
   - Clear filter functionality

4. **Recommendations Panel**
   - Simulation recommendations based on lowest skills
   - Job recommendations (bonus)
   - "Why recommended" explanations
   - Clear call-to-action buttons

### 🎁 Bonus Features

- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Accessibility**: Semantic HTML, keyboard navigation, ARIA labels
- **Error & Empty States**: Graceful handling of missing data
- **TypeScript**: Full type safety throughout the application

## 🏗️ Architecture & Design Decisions

### Technology Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Charts**: Recharts
- **Testing**: Jest + React Testing Library

### Design Principles

1. **Component-Based Architecture**
   - Reusable, composable components
   - Clear separation of concerns
   - Props-based communication

2. **Data Flow**
   - Mock data structure mirrors real API expectations
   - Helper functions for filtering and recommendations
   - State managed at dashboard level

3. **User Experience**
   - Clear visual hierarchy
   - Actionable insights (skills filter simulations)
   - Progressive disclosure (grouped simulations)
   - Responsive layouts

4. **Performance**
   - Server-side rendering with Next.js
   - Optimized images with Next.js Image component
   - Efficient re-renders with React

## 📊 Data Model

### Core Types

```typescript
Simulation {
  id, title, company, role
  difficulty: Beginner | Intermediate | Advanced
  status: in-progress | completed | not-started
  progress: 0-100
  skills: string[]
  score?: 0-100
}

Skill {
  id, name
  score: 0-100
  proficiency: Beginner | Intermediate | Advanced
}

Recommendation {
  type: simulation | job
  title, company, role
  reason: string
  requiredSkills: string[]
}
```

## 🧪 Testing

### Test Coverage

- ✅ Unit tests for skill filtering logic
- ✅ Unit tests for recommendation logic
- ✅ Component tests for SimulationCard

Run tests with:
```bash
npm test
```

### Test Strategy

- **Logic Tests**: Pure functions for filtering and recommendations
- **Component Tests**: UI rendering and interactions
- **Integration**: Manual testing of full user flows

## 🎯 Key Design Decisions

### 1. Skill-Based Filtering
Instead of just visualizing skills, clicking a skill filters simulations that use that skill. This makes the chart actionable and directly answers "which simulations improved this skill?"

### 2. Recommendation Logic
Recommendations are based on lowest-scoring skills, encouraging learners to improve weaknesses. This aligns with the learning-analytics best practice of providing actionable feedback.

### 3. Grouped Simulations
Simulations are grouped by status rather than just listed. This reduces cognitive load and helps learners focus on what needs attention.

### 4. KPI Cards
Using icon + number format for KPIs makes them scannable at a glance, supporting the "how am I doing?" use case.

## 🔄 What I'd Build Next (Given More Time)

### High Priority
1. **Real API Integration**
   - Replace mock data with API calls
   - Add loading states and error handling
   - Implement data caching with React Query

2. **Navigation & Routing**
   - Simulation detail pages
   - Skill detail pages
   - User settings/profile page

3. **Data Visualization Enhancements**
   - Time-series charts for progress over time
   - Comparison with peers/benchmarks
   - Heatmap for learning activity (bonus feature mentioned)

4. **Portfolio & Certificates**
   - Certificate generation/download
   - LinkedIn sharing integration
   - Portfolio showcase page

### Medium Priority
5. **Advanced Filtering**
   - Filter by company, role, difficulty
   - Sort by score, date, progress
   - Search functionality

6. **Gamification**
   - Achievement badges
   - Leaderboards (optional)
   - Milestone celebrations

7. **Accessibility Improvements**
   - Screen reader optimization
   - Keyboard shortcuts
   - High contrast mode

### Nice to Have
8. **Analytics Integration**
   - Track dashboard usage
   - A/B test different layouts
   - User behavior analytics

9. **Social Features**
   - Share progress with peers
   - Study groups
   - Mentorship connections

## 🚧 Trade-offs & Limitations

### Current Limitations

1. **Mock Data Only**: All data is hardcoded. Real implementation would require API integration.

2. **No Authentication**: Assumes user is already logged in. Real app would need auth flow.

3. **Static Recommendations**: Recommendation algorithm is simple. Production would use ML/analytics.

4. **No Real Interactions**: Clicking simulations doesn't navigate anywhere. Would need full simulation player integration.

5. **Limited Error Handling**: Basic error states, but no retry logic or advanced error recovery.

### Time Constraints

- Focused on core features over polish
- Skipped advanced animations and transitions
- Basic responsive design (works, but could be more refined)
- Limited test coverage (key logic only)

## 📝 Environment Variables

No environment variables required for the current implementation. Future additions might include:
- API base URL
- Analytics keys
- Feature flags

## 🤝 Contributing

This is a take-home assignment, but if you want to extend it:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project was created as part of a take-home assignment for Edtronaut.

## 👤 Author

Built as a front-end take-home assignment demonstrating:
- React/Next.js proficiency
- Component design and architecture
- TypeScript best practices
- Testing approach
- UX thinking

---

**Note**: This dashboard is designed to be learner-centric, focusing on actionable insights rather than just data visualization. Every feature answers a specific learner question and supports their career development journey.
