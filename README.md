# GitHub User Finder

A lightweight front-end project for searching GitHub usernames and building a clean profile lookup experience.

This repository is currently in an early development stage. The UI is in place and the search flow is scaffolded, with full GitHub API profile rendering planned next.

## Table of Contents

- [Overview](#overview)
- [Current Status](#current-status)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Overview

GitHub User Finder is a browser-based app designed to help users quickly search for GitHub accounts by username. The project focuses on simplicity, clean UI, and practical API integration with the GitHub Users API.

## Current Status

This project is a work in progress.

- Search input and button are implemented.
- User search interaction is wired up in JavaScript.
- Username entry is currently captured and logged to the console.
- Profile rendering and API-driven user data display are planned.

## Features

### Implemented

- Responsive search interface.
- Click-to-search interaction.
- Base styling for layout and readability.

### Planned

- Fetch user data from the GitHub API.
- Display profile details such as avatar, name, bio, followers, and repositories.
- Handle invalid usernames and API errors.
- Add loading and empty-state feedback.
- Improve accessibility and mobile polish.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6)

## Project Structure

```text
github-user-finder/
|- index.html      # App markup and structure
|- style.css       # App styling
|- script.js       # Search logic and event handling
|- README.md       # Project documentation
`- LICENSE         # MIT license
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/github-user-finder.git
cd github-user-finder
```

### 2. Run the project

Because this is a static front-end project, you can run it by opening `index.html` in your browser.

For a better development experience, use a local server (for example, VS Code Live Server).

## How to Use

1. Open the app in your browser.
2. Enter a GitHub username in the input field.
3. Click **Search**.
4. Check the browser console to see the captured username (current behavior).

## Roadmap

- Connect to `https://api.github.com/users/{username}`.
- Render user profile cards in the UI.
- Add clear user-facing error messages.
- Add keyboard support and improved accessibility.
- Introduce optional unit tests for search and rendering logic.

## Contributing

Contributions are welcome.

1. Fork the project.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request with a clear description.

## License

Distributed under the MIT License. See the [LICENSE](LICENSE) file for full details.

## Author

Gary H
