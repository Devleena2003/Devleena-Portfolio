// src/components/cli/Terminal.tsx
import { lazy, Suspense, useState, useRef, useEffect } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

const BackgroundAnimation = lazy(() => import('../layout/Bg'));

// --- DATA IS NOW HARDCODED INSIDE THIS FILE ---
// This makes the Terminal component fully self-contained.

const cliExperiences = [
  {
    date: "October 2025 - November 2025",
    title: "Full Stack Developer Intern",
    company: "Aarish Technologies",
  },
  {
    date: "August 2023 - September 2025",
    title: "Co-Founder",
    company: "SHEvolution",
  },
  {
    date: "May 2022 - August 2024",
    title: "Core Team Member",
    company: "Google Developer Students Club",
  }

];

const cliProjects = [
  {
    title: "Vibe",
    tech: "OpenAI, NextJS, Convex, Sandpack-react, Google OAuth, GitHub API",
  },
  {
    title: "Kanvas",
    tech: "TypeScript, NextJS, Liveblocks, Convex, Clerk, TailwindCSS, Shadcn UI, Zustand",
  },
  {
    title: "Depth-Aware Image Captioning",
    tech: "Python, Gradio, Depth Anything V2, GQA, Kosmos-2, Hugging Face Transformers",
  },
  {
    title: "Splitr",
    tech: "NextJS, Convex, Clerk, Inngest, TailwindCSS, Shadcn UI",
  },
  {
    title: "AccessRide",
    tech: "React Native, Expo, Firebase, Google Maps API",
  },
  {
    title: "AI Resume Analyzer",
    tech: "ReactJS, TypeScript, PuterJS, React Router, TailwindCSS, Zustand, Claude AI",
  },
  {
    title: "Reloop",
    tech: "React.js, Node.js, Express, MongoDB, Machine Learning, Chart.js",
  },
  {
    title: "MERNgpt-AI Chatbot",
    tech: "OpenAI, MongoDB, ReactJS, TailwindCSS",
  },
  {
    title: "Zephyr",
    tech: "ReactJS, Vite, TailwindCSS, Framer Motion",
  },
];

const cliSkills = [
    { category: "Languages", skills: "Python, JavaScript, TypeScript,C++, SQL" },
    { category: "Web Dev", skills: "React, NextJS, Node.js, Express, TailwindCSS, Bootstrap, FastAPI" },
    { category: "App Dev", skills: "React Native, Expo" },
    { category: "Tools", skills: "Git, GitHub, GenAI, MCP, n8n, Postman,Vite,Figma,AdobeXD" },
    { category: "Databases", skills: "MongoDB, MySQL, Firebase, Prisma, PostgreSQL" },
    { category: "AI/ML", skills: "TensorFlow, Pandas, NumPy" },
];

const commands: { [key: string]: string } = {
  help: 'Display all available commands',
  about: 'Display information about me',
  experiences: 'Show my work experiences',
  projects: 'Show all projects',
  skills: 'Display my technical skills',
  'get-github': 'Get my GitHub profile URL',
  'get-linkedin': 'Get my LinkedIn profile URL',
  clear: 'Clear the terminal screen',
};

const Prompt = () => (
  <span className="whitespace-nowrap">
    <span className="font-bold text-lime">devleena@portfolio</span>
    <span className="text-subtle">:</span>
    <span className="text-brand">~</span>
    <span className="text-subtle">$</span>
  </span>
);

// The command word is highlighted according to whether the shell knows it
const Echo = ({ command }: { command: string }) => {
  const [cmd, ...args] = command.trim().split(' ');
  const known = cmd.toLowerCase() in commands;
  return (
    <p className="mt-4 break-all">
      <Prompt />{' '}
      <span className={known ? 'font-bold' : 'text-[#ff9d8a]'}>{cmd}</span>
      {args.length > 0 && <span className="text-soft"> {args.join(' ')}</span>}
    </p>
  );
};

const welcome: ReactNode[] = [
  <p className="term-type">Welcome to Devleena's Portfolio Terminal! 🖋️</p>,
  <p className="term-type text-soft [animation-delay:0.5s]">Type "help" to see available commands.</p>,
];

const Terminal = () => {
  const [input, setInput] = useState('');
  const [caret, setCaret] = useState(0);
  const [focused, setFocused] = useState(false);
  const [history, setHistory] = useState<ReactNode[]>(welcome);
  const [entered, setEntered] = useState<string[]>([]);
  const [recall, setRecall] = useState<number | null>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const processCommand = (command: string) => {
    if (!command.trim()) {
      setHistory((prev) => [...prev, <Echo command="" />]);
      return;
    }
    setEntered((prev) => [...prev, command]);

    const [cmd] = command.trim().split(' ');
    let output: ReactNode = '';

    switch (cmd.toLowerCase()) {
      case 'help':
        output = (
          <div>
            <p className="mb-2">Available Commands:</p>
            <ul>
              {Object.entries(commands).map(([key, value]) => (
                <li key={key} className="sm:grid sm:grid-cols-[10rem_1fr]">
                  <span className="font-bold text-lime">{key}</span>
                  <span className="sr-only"> - </span>
                  <span className="block text-soft">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        );
        break;
      case 'about':
        output = (
          <div>
            <p>👋 Hi! I'm Devleena.</p>
            <p className="mt-2">Final Year Undergraduate in Computer Science with a passion for building innovative solutions. I focus on creating high-quality digital experiences through clean code and creative problem-solving.</p>
          </div>
        );
        break;
      case 'experiences':
        output = (
          <div>
            {cliExperiences.map((exp, i) => (
              <div key={i} className="mb-2">
                <p><span className="font-bold text-brand">{exp.title}</span> @ {exp.company} ({exp.date})</p>
              </div>
            ))}
          </div>
        );
        break;
      case 'projects':
        output = (
          <div>
            {cliProjects.map((proj, i) => (
              <div key={i} className="mb-1">
                <p>- <span className="font-bold text-brand">{proj.title}</span> [{proj.tech}]</p>
              </div>
            ))}
          </div>
        );
        break;
      case 'skills':
         output = (
           <div>
            {cliSkills.map((cat, i) => (
              <div key={i} className="mb-2">
                <p className="font-bold text-brand">{cat.category}:</p>
                <p>{cat.skills}</p>
              </div>
            ))}
           </div>
         )
        break;
      case 'get-github':
        output = <p>Navigating to GitHub... <a href="https://github.com/Devleena2003" target="_blank" rel="noopener noreferrer" className="break-all text-lime underline underline-offset-4">https://github.com/Devleena2003</a></p>;
        window.open('https://github.com/Devleena2003', '_blank');
        break;
      case 'get-linkedin':
        output = <p>Navigating to LinkedIn... <a href="https://www.linkedin.com/in/devleenadas/" target="_blank" rel="noopener noreferrer" className="break-all text-lime underline underline-offset-4">https://www.linkedin.com/in/devleenadas/</a></p>;
        window.open('https://www.linkedin.com/in/devleenadas/', '_blank');
        break;
      case 'clear':
        setHistory([]);
        return;
      default:
        output = <p className="text-[#ff9d8a]">Command not found: {cmd}. Type 'help' to see all available commands.</p>;
    }

    setHistory((prev) => [
      ...prev,
      <Echo command={command} />,
      <div className="term-rise mt-1">{output}</div>,
    ]);
  };

  const replaceInput = (value: string) => {
    setInput(value);
    setCaret(value.length);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      processCommand(input);
      replaceInput('');
      setRecall(null);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      // Walk through previously entered commands
      e.preventDefault();
      if (entered.length === 0) return;
      const from = recall ?? entered.length;
      const next = Math.max(0, Math.min(entered.length, from + (e.key === 'ArrowUp' ? -1 : 1)));
      setRecall(next);
      replaceInput(entered[next] ?? '');
    } else if (e.key === 'Tab' && input && !e.shiftKey) {
      const match = Object.keys(commands).find((c) => c.startsWith(input.toLowerCase()));
      if (match && match !== input) {
        e.preventDefault();
        replaceInput(match);
      }
    }
  };

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight);
  }, [history, input]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <main className="night relative flex h-[calc(100dvh-4rem)] flex-col items-center justify-center overflow-hidden bg-bg p-2 text-fg sm:p-6">
      <h1 className="sr-only">Devleena Das, terminal mode</h1>
      {!reduceMotion && (
        <Suspense fallback={null}>
          <BackgroundAnimation />
        </Suspense>
      )}

      <div className="relative flex h-full max-h-[46rem] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-line bg-[#0f0919] font-mono shadow-[0_30px_80px_rgb(0_0_0/0.55)]">
        <div className="grid grid-cols-[4rem_1fr] items-center border-b sm:grid-cols-[4rem_1fr_4rem] border-line bg-surface px-4 py-3">
          <div className="flex gap-2" aria-hidden>
            <span className="size-3 rounded-full bg-[#ff6b5e]" />
            <span className="size-3 rounded-full bg-[#ffc53d]" />
            <span className="size-3 rounded-full bg-lime" />
          </div>
          <p className="truncate text-center text-xs text-soft sm:text-sm">devleena@portfolio: ~/portfolio</p>
        </div>

        <div
          ref={terminalRef}
          onClick={() => {
            // Don't steal focus while someone is selecting output to copy
            if (!window.getSelection()?.toString()) inputRef.current?.focus();
          }}
          className="flex-1 overflow-y-auto overscroll-contain p-4 text-[13px] leading-relaxed [scrollbar-color:var(--line)_transparent] sm:p-6 sm:text-sm"
        >
          <div role="log" aria-live="polite">
            {history.map((line, index) => <div key={index}>{line}</div>)}
          </div>

          <label className="mt-4 flex items-start gap-2">
            <Prompt />
            <span className="relative min-w-0 flex-1">
              <span className="block break-all whitespace-pre-wrap" aria-hidden>
                {input.slice(0, caret)}
                <span className={focused ? 'term-cursor term-cursor-focused' : 'inline-block min-w-[0.6em] outline outline-lime'}>
                  {input[caret] ?? '\u00a0'}
                </span>
                {input.slice(caret + 1)}
              </span>
              {/* Real input sits on top, invisible, so typing and mobile keyboards behave natively */}
              <input
                ref={inputRef}
                type="text"
                aria-label="Terminal command"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setCaret(e.target.selectionStart ?? e.target.value.length);
                }}
                onSelect={(e) => setCaret(e.currentTarget.selectionStart ?? 0)}
                onKeyDown={handleKeyDown}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                autoFocus
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
                className="absolute inset-0 w-full border-0 bg-transparent p-0 text-base text-transparent caret-transparent outline-none"
              />
            </span>
          </label>
        </div>

        {/* Tap-to-run shortcuts, handy on touch screens */}
        <div className="flex gap-2 overflow-x-auto border-t border-line bg-surface p-3 sm:flex-wrap" role="group" aria-label="Quick commands">
          {Object.entries(commands).map(([name, description]) => (
            <button
              key={name}
              type="button"
              title={description}
              onClick={() => {
                processCommand(name);
                replaceInput('');
                setRecall(null);
              }}
              className="shrink-0 rounded border border-line px-2.5 py-1.5 text-xs text-soft transition-colors hover:border-lime hover:text-lime"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Terminal;
