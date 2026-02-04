const terminalLines = [
  "> System initialized...",
  "> Loading security protocols...",
  "> Establishing encrypted connection...",
  "> Access granted: ELITE_USER",
  "> All systems operational."
];

const terminal = document.getElementById("terminal-text");
let line = 0;

function typeLine() {
  if (line >= terminalLines.length) return;

  let text = terminalLines[line];
  let i = 0;
  terminal.innerHTML += "\n";

  const interval = setInterval(() => {
    terminal.innerHTML += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      line++;
      setTimeout(typeLine, 500);
    }
  }, 40);
}

typeLine();
