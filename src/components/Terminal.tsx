import { useEffect, useRef, useState, type FormEvent } from "react";
import { TbTerminal2 } from "react-icons/tb";

interface TerminalEntry {
  command: string;
  output: string[];
}

const MAX_INPUT_LENGTH = 100;
const MAX_HISTORY = 50;

function getCommandOutput(command: string): string[] {
  const cmd = command.toLowerCase().trim();

  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  help      - Show available commands",
        "  whoami    - Display user information",
        "  about     - About me",
        "  skills    - Show technical skills",
        "  projects  - Show my projects",
        "  contact   - Contact information",
        "  pwd       - Show current directory",
        "  ls        - List directories",
        "  clear     - Clear terminal",
      ];
    case "whoami":
      return ["alvantrino", "Developer & Technology Enthusiast"];
    case "about":
      return [
        "Hello! I'm Alvantrino Zeva.",
        "I'm learning web development and cybersecurity.",
        "I enjoy building projects and exploring technology.",
      ];
    case "skills":
      return [
        "Frontend: HTML, CSS, JavaScript, TypeScript, React",
        "Backend: Node.js, Express.js, Go",
        "Database: MySQL",
        "Cybersecurity: Linux, Kali Linux",
      ];
    case "projects":
      return [
        "My Projects:",
        "1. Personal Portfolio",
        "2. Linux Home Server",
        "3. Data Analysis",
      ];
    case "contact":
      return [
        "Contact me:",
        "GitHub: github.com/username",
        "Email: your-email@example.com",
      ];
    case "pwd":
      return ["/home/alvantrino/portfolio"];
    case "ls":
      return ["about/  skills/  projects/  contact/"];
    default:
      if (cmd.startsWith("echo ")) {
        return [command.slice(5)];
      }
      return [
        `Command not found: ${command}`,
        "Type 'help' to see available commands.",
      ];
  }
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const terminalContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const terminal = terminalContentRef.current;

    if (terminal) {
      terminal.scrollTop = terminal.scrollHeight;
    }
  }, [history]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim();

    if (!command) return;

    if (command.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let output: string[];

    if (command.length > MAX_INPUT_LENGTH) {
      output = ["Error: Maximum command length is 100 characters."];
    } else {
      output = getCommandOutput(command);
    }
    setHistory((previous) =>
      [...previous, { command, output }].slice(-MAX_HISTORY),
    );
    setInput("");
  }

  return (
    <div className="flex w-full max-w-150 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090D18] shadow-2xl shadow-blue-950/20">
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#111827] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <span className="ml-2 text-xs text-gray-400">
            alvantrino@portfolio: ~
          </span>
        </div>
        <TbTerminal2 className="text-gray-400" size={18} />
      </div>
      <div
        ref={terminalContentRef}
        className="max-h-88 overflow-y-auto p-4 font-mono text-xs leading-6 sm:text-sm"
      >
        <p className="text-green-400">
          Welcome to Alvantrino's Interactive Terminal!
        </p>
        <p className="mb-3 text-gray-500">
          Type 'help' to see available commands.
        </p>
        {history.map((entry, index) => (
          <div key={index} className="mb-2">
            <p className="wrap-break-word">
              <span className="text-green-400">alvantrino@portfolio:~$</span>{" "}
              <span className="text-white">{entry.command}</span>
            </p>
            {entry.output.map((line, lineIndex) => (
              <p key={lineIndex} className="wrap-break-word text-gray-300">
                {line}
              </p>
            ))}
          </div>
        ))}
        <form onSubmit={handleSubmit} className="mt-1 flex items-center gap-2">
          <span className="shrink-0 text-green-400">
            alvantrino@portfolio:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type a command..."
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
            maxLength={MAX_INPUT_LENGTH}
            className="min-w-0 flex-1 border-none bg-transparent text-white outline-none placeholder:text-gray-600"
          />
        </form>
      </div>
    </div>
  );
}
