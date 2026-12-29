export type ParsedCommand = {
  raw: string;
  cmd: string;
  args: string[];
  flags: Record<string, string | boolean>;
  positional: string[];
};

export function parseCommandInput(rawInput: string): ParsedCommand {
  const raw = rawInput.trim();
  if (!raw) {
    return { raw: "", cmd: "", args: [], flags: {}, positional: [] };
  }

  // Respect single/double quotes safely without eval.
  const tokens: string[] = [];
  let current = "";
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
    } else {
      current += ch;
    }
  }
  if (current) tokens.push(current);

  const cmd = (tokens[0] ?? "").toLowerCase();
  const args = tokens.slice(1);
  const flags: Record<string, string | boolean> = {};
  const positional: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith("--")) {
      const eqIdx = arg.indexOf("=");
      if (eqIdx > 2) {
        flags[arg.slice(2, eqIdx).toLowerCase()] = arg.slice(eqIdx + 1);
      } else {
        const key = arg.slice(2).toLowerCase();
        const next = args[i + 1];
        if (next && !next.startsWith("--") && /^-?\d+(\.\d+)?$/.test(next)) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positional.push(arg);
    }
  }

  return { raw, cmd, args, flags, positional };
}
