# @eyob/ui — React Component Library

A lightweight, accessible **React component library** built with TypeScript and documented with Storybook. Zero external runtime dependencies.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-007ACC?style=flat-square&logo=typescript)
![Storybook](https://img.shields.io/badge/Storybook-7-FF4785?style=flat-square&logo=storybook)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)

---

## Components

| Component | Description |
|-----------|-------------|
| `Button`  | 4 variants · 3 sizes · loading state · icon slots · `forwardRef` |
| `Input`   | Label · helper text · error state · left/right icon addons |
| `Badge`   | 5 colour variants · dot indicator · 2 sizes |
| `Avatar`  | Image with initials fallback · 5 sizes · status dot · group-ready |
| `Spinner` | Animated SVG loader · 4 sizes · custom colour |
| `Card`    | Header / body / footer slots · clickable variant |

---

## Getting Started

```bash
git clone https://github.com/EyobTemesgen/react-component-library.git
cd react-component-library
npm install
npm run dev        # Start Storybook on http://localhost:6006
npm run build      # Build library to dist/
```

---

## Usage

```tsx
import { Button, Input, Badge, Avatar, Spinner, Card } from '@eyob/ui';

function App() {
  return (
    <Card header="User Profile" footer="Last updated 2 hours ago">
      <Avatar name="Eyob Temesgen" size="md" status="online" />
      <Input label="Email" placeholder="you@example.com" helperText="We'll never share your email." />
      <Badge variant="success" dot>Active</Badge>
      <Button variant="primary" leftIcon="🚀">Launch</Button>
    </Card>
  );
}
```

---

## Design Decisions

- **Zero runtime dependencies** — no MUI, no styled-components. Pure React + TypeScript + CSS variables
- **Design tokens** — all colours, radii, shadows defined in `tokens.css` for easy theming
- **`forwardRef` on all inputs** — integrates cleanly with React Hook Form and other form libraries
- **Accessibility first** — `aria-invalid`, `aria-describedby`, `role="alert"` on error messages, `role="status"` on spinner
- **Tree-shakeable** — each component is a named export, unused components are dropped from your bundle
- **Library mode build** — Vite outputs both ESM and CJS via `vite-plugin-dts`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI | React 18 + TypeScript 5 |
| Build | Vite 5 (library mode) + vite-plugin-dts |
| Docs | Storybook 7 with autodocs |
| Styling | CSS variables (design tokens) + inline styles |

---

## Author

**Eyob Temesgen** — Senior Software Engineer  
[LinkedIn](https://www.linkedin.com/in/eyob-temesgen) · [GitHub](https://github.com/EyobTemesgen)
