# Candidate Registration – CESAR UI Developer Challenge

This project is a design and implementation proposal for an internal system page, developed as part of the **Senior UI Developer** challenge.

The goal is to translate the provided wireframe into a **scalable, accessible, and consistent UI**, considering that other internal services may share the same visual identity in the future.

---

## Design & Technical Decisions

### System Font
- Uses **system UI fonts** (SF Pro, Roboto, Segoe UI, etc.)
- Ensures native look and feel, performance, and platform consistency

### Design System Approach
- **Design tokens** implemented using CSS variables
- Tokens are consumed by Tailwind via semantic names (`bg`, `primary`, `danger`, etc.)
- Enables visual consistency, easier maintenance, and future theming across internal products

### Component Architecture
- Built on **Radix UI primitives** to handle accessibility and interaction behavior
- Custom UI components (`Input`, `Field`, `Button`, `Dropzone`) implemented on top
- Avoids opinionated visual libraries to preserve full control over the design language

### Styling
- **Tailwind CSS v3**
- Utility-first approach combined with semantic design tokens

---

## Accessibility

Accessibility was treated as a first-class concern throughout the project:

- Visible labels for all fields
- Full keyboard navigation support
- Clear focus management
- Inline validation messages connected via `aria-describedby`
- `aria-invalid` and `role="alert"` used for error feedback
- Dropzone fully accessible via keyboard and screen readers

---

## Form Validation

- Text fields rely on the HTML5 Constraint Validation API
- Custom validation messages ensure consistent UX
- File upload (CV) validates:
  - required state
  - allowed file types (`.pdf`, `.doc`, `.odt`)
- Validation feedback is non-blocking (no native browser popups)

---

## Tech Stack

- **React + TypeScript**
- **Vite**
- **Tailwind CSS v3**
- **Radix UI**
- **ESLint + Prettier**

---

## Project Structure

```
src/
  components/
    layout/        # Header, Container
    ui/            # Design system components
  pages/
    candidate-registration.page.tsx
  styles/
    tokens.css     # Design tokens
  lib/
    cn.ts          # className helper
    validation.ts  # HTML5 validation helpers
```

---

## Getting Started

### Requirements
- Node.js 18+ (recommended: Node 20)

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

---

## Code Quality

- ESLint for static analysis
- Prettier for consistent formatting

```bash
npm run lint
npm run lint:fix
npm run format
```

---

## Notes

This project emphasizes:
- clarity of architecture
- scalability of UI patterns
- accessibility as part of the UX
- clean separation between design decisions and implementation

The solution is intentionally framework-agnostic at the design level, allowing future internal services to reuse the same tokens and components without refactoring.

---

Thank you for reviewing this project.

**Camila Lins**  
hello@camilalins.co