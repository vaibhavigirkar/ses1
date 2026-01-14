# School Website

A modern, responsive school website built with React and Vite, showcasing the school's academics, admissions, campus, faculty, and more.

## Table of Contents

- [Project Structure](#project-structure)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies Used](#technologies-used)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## Project Structure

```
Base_Folder/
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── vite.config.js
├── .vscode/
│   └── (VS Code settings)
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── assets/
│   │   ├── Art.jpg
│   │   ├── campuse.jpg
│   │   ├── Dance.jpg
│   │   ├── Foundation_years.jpg
│   │   ├── lab.jpg
│   │   ├── Middle_school.jpg
│   │   ├── Primary_years.jpg
│   │   ├── Principal.jpg
│   │   ├── Secondary_school.jpg
│   │   └── Sport.jpg
│   └── pages/
│       ├── AboutUs.jsx
│       ├── Academics.jsx
│       ├── Admissions.jsx
│       ├── Beyond_academics.jsx
│       ├── Contact_us.jsx
│       ├── Footer.jsx
│       ├── Home.jsx
│       ├── Navbar.jsx
│       ├── News_and_events.jsx
│       ├── Our_campus.jsx
│       ├── Our_faculty.jsx
│       ├── Testimonials.jsx
│       └── theme.js
```

### Directory Descriptions

- **src/**: Contains the main source code for the React application.
  - **App.jsx**: Main application component, likely handling routing.
  - **main.jsx**: Entry point for the React app.
  - **index.css**: Global styles, including Tailwind CSS imports.
  - **assets/**: Static assets like images for the website (art, campus, dance, school levels, principal, sports, etc.).
  - **pages/**: Individual page components for different sections of the website.
    - **Home.jsx**: Landing page.
    - **AboutUs.jsx**: About the school.
    - **Academics.jsx**: Academic programs.
    - **Admissions.jsx**: Admission information.
    - **Beyond_academics.jsx**: Extracurricular activities.
    - **Contact_us.jsx**: Contact details.
    - **Footer.jsx**: Site footer.
    - **Navbar.jsx**: Navigation bar.
    - **News_and_events.jsx**: Latest news and events.
    - **Our_campus.jsx**: Campus information.
    - **Our_faculty.jsx**: Faculty details.
    - **Testimonials.jsx**: Student/parent testimonials.
    - **theme.js**: Theme configuration (possibly for styling).

- **Root Files**:
  - **index.html**: Main HTML template.
  - **vite.config.js**: Vite configuration.
  - **tailwind.config.js**: Tailwind CSS configuration.
  - **postcss.config.js**: PostCSS configuration.
  - **eslint.config.js**: ESLint configuration.
  - **package.json**: Project dependencies and scripts.
  - **.gitignore**: Git ignore rules.

## Features

- **Responsive Design**: Built with Tailwind CSS for mobile-first, responsive layouts.
- **Smooth Animations**: Uses Framer Motion for engaging animations and transitions.
- **Interactive Maps**: Integrates Leaflet for campus or location mapping.
- **Icon Library**: Lucide React for consistent, scalable icons.
- **Routing**: React Router DOM for client-side navigation between pages.
- **Modular Components**: Organized page components for easy maintenance and updates.
- **Asset Management**: Dedicated assets folder for images and media.

## Installation

1. Ensure you have Node.js (version 16 or higher) and npm installed.

2. Clone the repository:
   ```
   git clone <repository-url>
   cd Base_Folder
   ```

3. Install dependencies:
   ```
   npm install --legacy-peer-deps
   ```
   Note: Use `--legacy-peer-deps` to resolve potential peer dependency conflicts.

## Usage

1. Start the development server:
   ```
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173` to view the website.

3. The website will automatically reload when you make changes to the source code.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Vite**: Fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Framer Motion**: Animation library for React.
- **React Router DOM**: Declarative routing for React.
- **Leaflet**: Open-source JavaScript library for interactive maps.
- **Lucide React**: Beautiful & consistent icon toolkit.
- **React Icons**: Popular icons as React components.
- **ESLint**: Tool for identifying and fixing problems in JavaScript code.
- **PostCSS**: Tool for transforming CSS with JavaScript.
- **Autoprefixer**: PostCSS plugin to parse CSS and add vendor prefixes.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the project for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint to check for code issues.

## Contributing

1. Fork the repository.
2. Create a new branch for your feature (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.