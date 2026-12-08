# Devleena Das — Developer Portfolio

My personal portfolio, with two ways to explore it: a graphical site and an interactive terminal.

## Features

- **GUI and CLI modes**: switch between the visual portfolio and a terminal at any time.
- **Light and night themes**: follows your device setting and remembers your choice.
- **Portfolio chatbot**: a floating assistant that answers questions about my background, projects, skills and contact details, and politely declines anything else.
- **Project and achievement filters**: browse by category.
- **Contact form**: sends messages through EmailJS.
- **Responsive and accessible**: designed for phones through desktops, with keyboard support and reduced-motion handling.

## Terminal commands

| Command | What it does |
| --- | --- |
| `help` | Display all available commands |
| `about` | Display information about me |
| `experiences` | Show my work experiences |
| `projects` | Show all projects |
| `skills` | Display my technical skills |
| `get-github` | Open my GitHub profile |
| `get-linkedin` | Open my LinkedIn profile |
| `clear` | Clear the terminal screen |

Use the arrow keys to recall earlier commands and `Tab` to autocomplete.

## About the chatbot

The chatbot does not use a language model or any API. It runs entirely in the browser: it matches the words in a question to a topic, then builds a reply from the portfolio data. It needs no key or server and only states what is in this portfolio. The trade-off is that unusual phrasing or typos may not be understood.

## Tech stack

- React 19, TypeScript and Vite
- Tailwind CSS 4 with Radix UI primitives
- Framer Motion for animation
- EmailJS for the contact form
- Lucide and React Icons
- tsParticles for the terminal background

## Getting started

You need Node.js 20 or later.

```bash
git clone https://github.com/Devleena2003/Devleena-Portfolio.git
cd Devleena-Portfolio
npm install
npm run dev
```

### Contact form setup

Create a `.env` file in the project root with your own [EmailJS](https://www.emailjs.com/) values:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The rest of the site works without it.

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── data/                 # Portfolio content: edit here
├── components/
│   ├── sections/         # Page sections and the terminal
│   ├── chat/             # Chatbot window and answer engine
│   ├── layout/           # Header, toggles, timeline, shared section shell
│   └── ui/               # Base UI components
├── context/              # GUI / CLI mode state
└── index.css             # Colours, fonts and shared styles
```

## Updating content

Experience, projects, skills, education, achievements and profile details live in `src/data/`. The page and the chatbot both read from there.

The terminal keeps its own short copy in `src/components/sections/Terminal.tsx`, and the About text is in `src/components/sections/About.tsx`.

## Contact

- [LinkedIn](https://www.linkedin.com/in/devleenadas/)
- [GitHub](https://github.com/Devleena2003)
- [Twitter](https://twitter.com/Das_Devleena)
