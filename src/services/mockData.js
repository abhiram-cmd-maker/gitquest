/**
 * Mock GitHub Issues Dataset for offline previewing & fallback when API rate limit is reached.
 */
export const MOCK_ISSUES = [
  {
    id: 101,
    title: "Fix responsive navbar overflow on mobile screens in documentation",
    html_url: "https://github.com/facebook/react/issues/28001",
    number: 28001,
    state: "open",
    created_at: "2026-08-06T14:32:00Z",
    updated_at: "2026-08-07T09:15:00Z",
    comments: 2,
    body: "### Description\nOn mobile viewport (<480px), the top navigation bar items overflow horizontally without wrapping or hamburger toggle.\n\n### Steps to reproduce\n1. Open docs page on iPhone 13 width\n2. Inspect top navigation bar\n\n### Expected Behavior\nNavigation items should collapse into a menu or scroll smoothly.\n\nGood first issue for CSS/React layout fixes!",
    user: {
      login: "gaearon",
      avatar_url: "https://avatars.githubusercontent.com/u/697637?v=4"
    },
    repository_url: "https://api.github.com/repos/facebook/react",
    repo_name: "facebook/react",
    repo_stars: 224000,
    language: "JavaScript",
    labels: [
      { name: "good first issue", color: "70c24a" },
      { name: "documentation", color: "0075ca" },
      { name: "Component: Docs", color: "e99695" }
    ]
  },
  {
    id: 102,
    title: "Add TypeScript types export for custom chart theme configuration",
    html_url: "https://github.com/recharts/recharts/issues/4120",
    number: 4120,
    state: "open",
    created_at: "2026-08-05T18:20:00Z",
    updated_at: "2026-08-07T11:00:00Z",
    comments: 1,
    body: "Currently `ThemeConfig` is internal and not exported in the index.d.ts file. Developers using TypeScript are forced to declare custom ambient modules.\n\n### Suggested Fix\nExport `ThemeConfig` interface from `src/index.ts`.",
    user: {
      login: "ts-enthusiast",
      avatar_url: "https://avatars.githubusercontent.com/u/1988828?v=4"
    },
    repository_url: "https://api.github.com/repos/recharts/recharts",
    repo_name: "recharts/recharts",
    repo_stars: 23500,
    language: "TypeScript",
    labels: [
      { name: "good first issue", color: "70c24a" },
      { name: "typescript", color: "3178c6" },
      { name: "help wanted", color: "008672" }
    ]
  },
  {
    id: 103,
    title: "Improve CLI error message when invalid configuration path is provided",
    html_url: "https://github.com/python/mypy/issues/16540",
    number: 16540,
    state: "open",
    created_at: "2026-08-04T10:11:00Z",
    updated_at: "2026-08-06T15:40:00Z",
    comments: 0,
    body: "When passing `--config-file non_existent.ini`, mypy currently throws a generic `FileNotFoundError` stack trace instead of a friendly CLI message like `Error: Config file 'non_existent.ini' not found`.\n\nGreat beginner Python task to enhance argument parsing error handling!",
    user: {
      login: "gvanrossum",
      avatar_url: "https://avatars.githubusercontent.com/u/4502?v=4"
    },
    repository_url: "https://api.github.com/repos/python/mypy",
    repo_name: "python/mypy",
    repo_stars: 17200,
    language: "Python",
    labels: [
      { name: "good first issue", color: "70c24a" },
      { name: "topic-cli", color: "bfd4f2" },
      { name: "easy", color: "006b75" }
    ]
  },
  {
    id: 104,
    title: "Add dark mode toggle keyboard shortcut (Cmd/Ctrl + Shift + L)",
    html_url: "https://github.com/vercel/next.js/issues/62110",
    number: 62110,
    state: "open",
    created_at: "2026-08-07T08:00:00Z",
    updated_at: "2026-08-08T02:10:00Z",
    comments: 4,
    body: "Users requested a quick global shortcut to toggle theme mode in the preview bar.\n\nNeed to add a keydown event listener in `src/client/dev-overlay` component.",
    user: {
      login: "timneutkens",
      avatar_url: "https://avatars.githubusercontent.com/u/6324199?v=4"
    },
    repository_url: "https://api.github.com/repos/vercel/next.js",
    repo_name: "vercel/next.js",
    repo_stars: 121000,
    language: "React",
    labels: [
      { name: "good first issue", color: "70c24a" },
      { name: "area: DX", color: "c5def5" }
    ]
  },
  {
    id: 105,
    title: "Optimize async cargo cache cleanup command performance in Rust CLI",
    html_url: "https://github.com/rust-lang/cargo/issues/13500",
    number: 13500,
    state: "open",
    created_at: "2026-08-03T16:00:00Z",
    updated_at: "2026-08-05T14:20:00Z",
    comments: 3,
    body: "`cargo clean --cache` iterates synchronously through nested directory trees. Replacing with rayon parallel iterator will boost performance by 3x on multi-core systems.",
    user: {
      login: "alexcrichton",
      avatar_url: "https://avatars.githubusercontent.com/u/64996?v=4"
    },
    repository_url: "https://api.github.com/repos/rust-lang/cargo",
    repo_name: "rust-lang/cargo",
    repo_stars: 12800,
    language: "Rust",
    labels: [
      { name: "help wanted", color: "008672" },
      { name: "A-cli", color: "f7ca18" },
      { name: "E-easy", color: "006b75" }
    ]
  },
  {
    id: 106,
    title: "Update Go SDK documentation for OAuth2 refresh token auto-rotation",
    html_url: "https://github.com/golang/go/issues/68900",
    number: 68900,
    state: "open",
    created_at: "2026-08-02T12:45:00Z",
    updated_at: "2026-08-04T10:00:00Z",
    comments: 1,
    body: "The docstrings in `x/oauth2` package do not mention automatic token refresh retry logic introduced in v1.8. Add code example to `example_test.go`.",
    user: {
      login: "rsc",
      avatar_url: "https://avatars.githubusercontent.com/u/104030?v=4"
    },
    repository_url: "https://api.github.com/repos/golang/go",
    repo_name: "golang/go",
    repo_stars: 123000,
    language: "Go",
    labels: [
      { name: "good first issue", color: "70c24a" },
      { name: "Documentation", color: "0075ca" }
    ]
  }
];
