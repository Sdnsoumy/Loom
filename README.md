# Loom

Loom is an aesthetic, low-pressure task manager and day tracker for Gen Z. It prioritizes a calm dashboard and a home-screen-widget-first experience.

## Tech Stack

- **React Native + Expo**
- **TypeScript**
- **NativeWind (Tailwind CSS)** for modern, minimal styling
- **Zustand + AsyncStorage** for local task persistence

## Project Structure

```text
/src
  /components
    AddTaskCard.tsx
    DayVisualizerCard.tsx
    TaskListCard.tsx
  /screens
    DashboardScreen.tsx
  /store
    useTaskStore.ts
  /types
    task.ts
  /widgets
    WidgetPreviewCard.tsx
```

Core root setup files:

- `App.tsx` – app entry screen
- `package.json` – dependencies and scripts
- `tsconfig.json` – TypeScript config
- `tailwind.config.js` + `babel.config.js` – NativeWind integration
- `.gitignore` – standard Expo/Node ignores

## Architecture

- `DashboardScreen` composes a bento-style layout with:
  - **Day pulse visualizer**
  - **Widget snapshot card**
  - **Task composer**
  - **Task list**
- `useTaskStore` (Zustand) handles:
  - Add task
  - Toggle completion
  - Clear completed
  - Persistence via AsyncStorage (`loom-daily-tasks` key)

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Run app

```bash
npm run start
```

Or platform shortcuts:

```bash
npm run android
npm run ios
npm run web
```

## Styling & Dark Mode

- NativeWind utility classes are used across components.
- Dark mode is supported using `useColorScheme()` + `dark:` classes.
- UI follows Loom’s low-pressure vibe: rounded cards, pastel accents, uncluttered hierarchy.

## Home Screen Widget Integration (Starter Steps)

This starter includes a `WidgetPreviewCard` in `/src/widgets` as the UI baseline for a future native widget.

To ship real widgets:

1. Keep widget UI/data contract aligned with `WidgetPreviewCard` and store selectors.
2. Add native widget implementation:
   - **iOS**: WidgetKit extension via Expo prebuild + native module
   - **Android**: App Widget provider + update service
3. Expose shared task summary data (`tasks left`, completion ratio) from persisted store.
4. Trigger widget refreshes when task state changes.

## Notes

- No test harness was present in the starter repository; type-check/build validation is the primary verification baseline.
