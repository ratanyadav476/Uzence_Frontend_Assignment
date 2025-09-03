# Uzence Frontend Assignment

Tech: **React + TypeScript + TailwindCSS + Storybook + Vitest + Testing Library**

## Setup

```bash
# install
npm i

# run demo app
npm run dev

# run tests
npm test

# run storybook
npm run storybook

# build storybook
npm run build-storybook
```

## Structure

- `src/components/InputField` – flexible input with label, helper, error, variants (outlined/filled/ghost), sizes (sm/md/lg), states (disabled/invalid/loading), optional clear button & password toggle, a11y attributes.
- `src/components/DataTable` – table with sortable columns, multi-row selection (checkbox), loading & empty states.
- `src/App.tsx` – simple demo usage.
- `.storybook/*` – Storybook configuration & stories.
- `*.test.tsx` – basic tests.

## Notes

- No UI libraries were used; styling is Tailwind-only.
- Components are typed with TypeScript, responsive, and include basic ARIA labels.
