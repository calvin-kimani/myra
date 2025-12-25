# MYRA

A modern task management application with time tracking and analytics, built with Svelte 5 and SvelteKit.

![Home Page](screenshots/home.png)
![Statistics Dashboard](screenshots/stats.png)
![Time Logs](screenshots/logs.png)

## Features

### Task Management
- Create, edit, and delete tasks with descriptions
- Add subtasks to break down complex tasks
- Set task durations and deadlines
- Mark tasks as complete
- Search and filter tasks
- Calendar view for date-based organization

### Time Tracking
- Built-in timer for each task and subtask
- Set target durations for tasks
- Track time logs for all work sessions
- View detailed time tracking history
- Prevent timer conflicts (one timer at a time)

### Statistics & Analytics

- Comprehensive statistics dashboard with visual gauges
- Total tasks, completed tasks, and unfinished tasks
- Task completion rate
- Total time tracking sessions
- Cumulative time logged across all tasks

### Time Logs

- View all time tracking sessions
- Organized by date with session summaries
- Detailed breakdown of time spent per task
- Total time and session count statistics

### Additional Features
- Responsive design for mobile, tablet, and desktop
- Data persistence using localStorage
- Auto-complete parent tasks when all subtasks are done
- No time logging for completed tasks
- Task overview for daily productivity

## Tech Stack

- **Framework**: SvelteKit with Svelte 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide Svelte
- **Build Tool**: Vite
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Git

### Installation

1. Clone the repository:
```sh
git clone <repository-url>
cd myra
```

2. Install dependencies:
```sh
bun install
# or
npm install
```

3. Start the development server:
```sh
bun run dev
# or
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Building for Production

To create a production build:

```sh
bun run build
# or
npm run build
```

Preview the production build:

```sh
bun run preview
# or
npm run preview
```

## Project Structure

```
myra/
├── src/
│   ├── lib/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # Svelte contexts for state management
│   │   ├── forms/          # Form components
│   │   ├── types/          # TypeScript type definitions
│   │   └── utils/          # Utility functions
│   └── routes/             # SvelteKit routes
│       ├── (app)/          # Main application routes
│       │   ├── logs/       # Time logs page
│       │   └── stats/      # Statistics page
│       └── +layout.svelte  # Root layout
├── static/                 # Static assets
└── screenshots/            # Application screenshots
```

## Key Features Explained

### Subtask Auto-Completion
When a task has subtasks, the parent task is automatically marked as complete when all subtasks are finished. The parent task checkbox is disabled and can only be controlled through its subtasks.

### Task Counting
Only leaf tasks (tasks without subtasks) are counted toward completion statistics. This ensures accurate progress tracking.

### Timer Management
- Only one timer can run at a time within a task tree (parent or subtasks)
- Timers are automatically paused when switching between tasks
- Completed tasks cannot have timers started
- Time is only logged for active tasks

## License

MIT

### Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on development workflow.