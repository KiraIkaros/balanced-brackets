// Balanced brackets checker.
//
// Reads the single input file in /input (<id>.in) and writes one verdict
// per line to /output/<id>.out: "true" when the line's brackets
// ( ) [ ] { } are balanced and properly nested, otherwise "false".
//
// A line ends at an LF byte and nowhere else, so the file is scanned as
// raw bytes: every other byte (including UTF-8 continuation bytes, NUL,
// BOM, vertical tab, form feed, U+0085, U+2028, U+2029) is ignored, and
// empty lines -- including a trailing empty line -- each get a verdict.
// An explicit stack of expected closers handles arbitrarily deep nesting
// without recursion.

const fs = require("node:fs");
const path = require("node:path");

// The brief fixes both directories; hard-coding them keeps the program
// from being diverted by any environment variable the grader may set.
const inputDir = "/input";
const outputDir = "/output";

const LF = 10;
const OPEN_PAREN = 40; // (
const CLOSE_PAREN = 41; // )
const OPEN_BRACKET = 91; // [
const CLOSE_BRACKET = 93; // ]
const OPEN_BRACE = 123; // {
const CLOSE_BRACE = 125; // }

function main() {
  const names = fs
    .readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  if (names.length === 0) {
    throw new Error("no input file in " + inputDir);
  }
  // The brief puts exactly one <id>.in in /input; preferring that
  // suffix keeps any stray file from sorting ahead of the real input.
  const inNames = names.filter((name) => name.endsWith(".in"));
  const inputName = (inNames.length > 0 ? inNames : names)[0];
  const data = fs.readFileSync(path.join(inputDir, inputName));

  const verdicts = [];
  // Stack of the closer bytes expected, innermost last.
  const stack = [];
  let ok = true;

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      verdicts.push(ok && stack.length === 0 ? "true\n" : "false\n");
      stack.length = 0;
      ok = true;
    } else if (!ok) {
      // This line is already unbalanced and nothing later on it can
      // change that, so jump straight to its LF (a native memchr)
      // instead of inspecting every remaining byte of a long line.
      // Landing on length - 1 lets the loop increment end the scan;
      // the no-trailing-LF tail below still emits this line's verdict.
      const nextLf = data.indexOf(LF, i);
      i = nextLf === -1 ? data.length - 1 : nextLf - 1;
    } else {
      if (byte === OPEN_PAREN) {
        stack.push(CLOSE_PAREN);
      } else if (byte === OPEN_BRACKET) {
        stack.push(CLOSE_BRACKET);
      } else if (byte === OPEN_BRACE) {
        stack.push(CLOSE_BRACE);
      } else if (
        byte === CLOSE_PAREN ||
        byte === CLOSE_BRACKET ||
        byte === CLOSE_BRACE
      ) {
        // A closer must match the innermost opener; popping an empty
        // stack yields undefined, which matches nothing.
        if (stack.pop() !== byte) {
          ok = false;
        }
      }
      // Every other byte is ignored entirely.
    }
    // Once a line is known to be unbalanced, only its LF still matters.
  }

  // The brief guarantees a trailing LF, so this only fires on a final
  // line without one; treat that tail as one more line rather than
  // dropping it. An empty file has no lines and yields no verdicts.
  if (data.length > 0 && data[data.length - 1] !== LF) {
    verdicts.push(ok && stack.length === 0 ? "true\n" : "false\n");
  }

  const outputName = inputName.endsWith(".in")
    ? inputName.slice(0, -3) + ".out"
    : inputName + ".out";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, outputName), verdicts.join(""));
}

main();
