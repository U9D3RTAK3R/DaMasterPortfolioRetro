export const welcomeMessage = 'Welcome to DaMasterOS Terminal v1.0';
export const helpHint = 'Type "help" for available commands.';
export const promptSymbol = 'visitor@damasteros';

export const helpText = [
  '',
  'Available commands:',
  '  ls              - List desktop files',
  '  cat <file>      - Open a desktop app',
  '  cd <dir>        - Change directory',
  '  pwd             - Print working directory',
  '  ssh <host>      - SSH to remote host',
  '  clear           - Clear terminal',
  '  exit / logout   - Close terminal',
  '  help            - Show this message',
  '',
];

export const errorMessages = {
  catMissingOperand: 'cat: missing operand',
  catNoSuchFile: (file: string) => `cat: ${file}: No such file or directory`,
  cdNoSuchDir: (dir: string) => `cd: ${dir}: No such directory`,
  sshRefused: (host: string) => `ssh: connect to host ${host} port 22: Connection refused`,
  commandNotFound: (cmd: string) => `bash: ${cmd}: command not found`,
};

export const tuiStrings = {
  version: '> DaMasterStroke v0.1 Terminal Portfolio',
  backHint: 'Press Esc/Backspace to return',
  navHint: '\u2191/\u2193 Navigate \u00b7 Enter Select \u00b7 q/ctrl+c Quit',
  connectionClosed: 'Connection to da-master-portfolio closed.',
  tuiCatPrefix: (item: string) => `$ cat ${item.toLowerCase().replace(' ', '-')}.md`,
};
