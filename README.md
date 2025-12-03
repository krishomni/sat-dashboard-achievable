# SAT Dashboard - Achievable Vibe Coding Project

A Next.js dashboard mockup for SAT test preparation, designed for learners halfway through their study journey.

## Live Preview & Repository

- **Live Preview**: [Deploy to Vercel/Netlify to generate live URL]
- **Repository**: [Your GitHub URL here]

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Technology Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **CSS-in-JS** (styled-jsx for component-scoped styling)

## Product Design Decisions

### 1. **User-Centered Information Architecture**

**Decision**: Created two main views (Overview & Practice Tests) accessible via header tabs.

**Rationale**: Learners halfway through prep have two distinct mental modes:
- **Daily study mode**: Needs quick access to what to study next, progress tracking, and weak areas
- **Assessment mode**: Needs to review test performance and track score improvements

Rather than cramming everything into one view, the dual-tab structure respects these different contexts and reduces cognitive load.

### 2. **Progress Visualization Philosophy**

**Decision**: Multiple progress indicators at different granularities (overall %, section %, module-level mastery).

**Rationale**: 
- **Motivation through progress**: Research shows that visualizing progress increases motivation and completion rates
- **Actionable granularity**: Overall progress (58%) shows macro achievement, but module-level detail (e.g., "Algebra: 64% mastery") tells learners *where* to focus
- **Trend over snapshot**: The three-score comparison (initial → current → target) helps learners see trajectory, not just current state

### 3. **Gamification Without Gimmicks**

**Decision**: Study streak counter with visual emphasis (fire emoji, large numerals) but no badges or points.

**Rationale**:
- Streaks are proven motivators for habit formation (see: Duolingo, GitHub)
- Kept simple to avoid feeling juvenile or overwhelming
- The congratulatory message only appears after 7+ days to feel earned, not patronizing

### 4. **Intelligent "Focus Areas" Instead of "Weak Areas"**

**Decision**: Reframed low-accuracy topics as "Focus Areas" with clear visual hierarchy and actionable prompts.

**Rationale**:
- Language matters: "Focus Areas" feels empowering, "Weak Areas" feels demotivating
- Color-coded by urgency (red < 50%, orange < 60%, yellow < 70%) provides instant visual prioritization
- Hover states and "Start Practice" CTAs create clear next actions
- Pro tip educates learners that improving these specific topics = measurable score gains

### 5. **"Up Next" Recommendation System**

**Decision**: Dedicated, visually prominent card showing the next recommended study session.

**Rationale**:
- **Reduces decision fatigue**: Halfway through a course, learners often feel overwhelmed by remaining content
- **Creates momentum**: A clear next step reduces friction to starting a study session
- **Builds trust in the system**: If recommendations are good, learners develop confidence in the platform's guidance

### 6. **Practice Test Progression Visualization**

**Decision**: Both visual chart and detailed breakdown in the Practice Tests view.

**Rationale**:
- **Visual chart**: Quick pattern recognition—is the trend upward? By how much?
- **Detailed breakdown**: Section scores help identify whether to focus on R&W vs Math
- **Hover tooltips**: Progressive disclosure keeps the UI clean while allowing power users to dig deeper
- **Next test CTA**: Converts insight into action

### 7. **Contextual Micro-Copy**

**Decision**: Added strategic educational hints (e.g., "Improving these topics could add 50-80 points to your score").

**Rationale**:
- Educates learners on *why* certain actions matter
- Builds trust by showing the platform understands test-taking strategy
- Keeps tone encouraging but realistic (quantified improvement, not vague promises)

### 8. **Visual Design Choices**

**Decision**: 
- Blue as primary accent (trust, focus, calm)
- Gradient cards for interactive elements (Up Next, Current Score)
- Subtle animations on card hover and progress bars
- Generous white space with clear visual hierarchy

**Rationale**:
- **Avoid overstimulation**: Studying is already mentally taxing; the UI should feel calm and organized
- **Gradients on CTAs**: Draws eye to high-priority actions without being aggressive
- **Hover states**: Provide feedback that elements are interactive without cluttering the default view
- **Animation timing**: Staggered entrance (0.1s delays) creates a sense of the page "building itself" which feels polished

### 9. **Data Realism**

**Decision**: Mock data represents a realistic learner profile (58% progress, +180 point improvement, mixed mastery levels).

**Rationale**:
- Too perfect = unrelatable
- Too struggling = demoralizing
- This profile shows meaningful progress while still having clear improvement areas, which mirrors the "halfway through" scenario

### 10. **Mobile-First Responsive Considerations** *(Not fully implemented due to time, but designed with mobile in mind)*

**Decision**: Grid layouts with `lg:` breakpoints and component structure that would stack naturally on mobile.

**Rationale**:
- Many students study on tablets/phones during commutes
- Component modularity makes responsive adaptation straightforward
- In production, would prioritize touch-friendly tap targets and simplified mobile navigation

## Technical Implementation Notes

### Component Structure
- **Modular components**: Each card is a separate component for maintainability
- **Props-based data flow**: All components receive data via props, making them easily testable
- **TypeScript interfaces**: Ensures type safety and serves as documentation

### Styling Strategy
- **CSS-in-JS with styled-jsx**: Component-scoped styles prevent conflicts
- **CSS variables**: Centralized color system for easy theming
- **Utility-first approach**: Common patterns like `.card` reduce repetition

### Performance Considerations
- **Client-side rendering**: Used `'use client'` directive since this is an interactive dashboard
- **Minimal dependencies**: No UI libraries to keep bundle small
- **Optimized re-renders**: State management kept simple with `useState` at top level

## What Would Come Next (In Production)

1. **Real data integration**: Connect to backend API for actual learner data
2. **Persistent state**: Store progress in database, not mock data
3. **Analytics**: Track which components users interact with most
4. **Adaptive recommendations**: Use ML to personalize "Up Next" based on performance patterns
5. **Accessibility audit**: Add ARIA labels, keyboard navigation, screen reader testing
6. **Mobile optimization**: Dedicated mobile layouts with simplified views
7. **A/B testing framework**: Test variations of progress visualizations for engagement

## Design Tradeoffs

### Chosen: Clarity over Density
- Could have fit more metrics per screen, but prioritized scanability
- Better to have users understand 70% of the info than be overwhelmed by 100%

### Chosen: Prescriptive over Exploratory
- "Up Next" tells users what to do rather than letting them browse all content
- Works well for halfway-through learners who benefit from guidance
- Might need an "Explore All" option for self-directed learners

### Chosen: Score-Focused over Time-Focused
- Emphasized point improvements over hours studied
- SAT prep is outcome-driven; showing score progression is more motivating than time invested
- Could add "study efficiency" metrics in future iterations

## Conclusion

This dashboard balances **motivation** (progress bars, streaks, score improvements) with **actionability** (focus areas, up next, clear CTAs). It respects learners' time by surfacing the most important information prominently while keeping detailed data accessible.

The design philosophy: **Show progress, guide next steps, build confidence.**

---

Built with ❤️ for Achievable
