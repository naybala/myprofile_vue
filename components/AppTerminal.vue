<template>
  <Teleport to="body">
    <Transition name="fade-scale">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[9990] flex items-end sm:items-center justify-center p-0 sm:p-6"
        @click.self="closeTerminal"
      >
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="closeTerminal"
        ></div>

        <div
          class="relative w-full sm:max-w-4xl rounded-t-2xl sm:rounded-xl overflow-hidden border-t sm:border shadow-2xl flex flex-col terminal-window"
          style="
            background-color: rgba(5, 8, 22, 0.97);
            border-color: rgba(0, 229, 255, 0.3);
            height: 80svh;
            max-height: 90svh;
          "
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between px-4 py-3 border-b border-primary/20 bg-black/40 cursor-default select-none shrink-0"
          >
            <!-- Traffic lights (hidden on mobile, replaced by close btn) -->
            <div class="flex items-center gap-2">
              <button
                @click="closeTerminal"
                class="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors hidden sm:block"
                aria-label="Close"
              ></button>
              <button
                class="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors hidden sm:block"
                aria-label="Minimize"
              ></button>
              <button
                class="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors hidden sm:block"
                aria-label="Maximize"
              ></button>
              <!-- Mobile close button -->
              <button
                @click="closeTerminal"
                class="sm:hidden flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-xs"
                aria-label="Close terminal"
              >✕</button>
            </div>

            <div
              class="text-primary font-semibold flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest font-mono"
            >
              <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span class="hidden sm:inline">Portfolio </span>Terminal v1.0
            </div>
            <div class="w-8 sm:w-16"></div>
          </div>

          <!-- Body -->
          <div
            class="flex-1 overflow-y-auto p-3 sm:p-6 custom-scrollbar font-mono text-xs sm:text-sm text-gray-300"
            ref="terminalBody"
            @click="focusInput"
          >
            <!-- Output History -->
            <div
              v-for="(line, index) in history"
              :key="index"
              class="mb-3 whitespace-pre-wrap leading-relaxed"
              v-html="line"
            ></div>

            <!-- Current Input Line -->
            <div class="flex items-center mt-2 gap-1.5">
              <!-- Shorter prompt on mobile, full on desktop -->
              <span class="text-secondary shrink-0 sm:hidden">~$</span>
              <span class="text-secondary shrink-0 hidden sm:inline">visitor@portfolio:~$</span>
              <input
                ref="cmdInput"
                v-model="currentInput"
                @keydown.enter="executeCommand"
                @keydown.up="historyUp"
                @keydown.down="historyDown"
                type="text"
                inputmode="text"
                enterkeyhint="done"
                class="flex-1 bg-transparent border-none outline-none text-white font-mono shadow-none focus:ring-0 p-0 min-w-0"
                spellcheck="false"
                autocomplete="off"
              />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>


<script setup lang="ts">
import { ref, watch, nextTick } from "vue";

const { isOpen, closeTerminal } = useTerminal();
const terminalBody = ref<HTMLElement | null>(null);
const cmdInput = ref<HTMLInputElement | null>(null);
const currentInput = ref("");
const history = ref<string[]>([]);
const commandHistory = ref<string[]>([]);
const historyIndex = ref(-1);
const isInitialized = ref(false);

const banner = `
<div class="text-primary border border-primary/30 p-4 inline-block mb-2 mt-2 rounded relative">
  <div class="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-primary"></div>
  <div class="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-primary"></div>
  <h2 class="text-lg font-bold text-yellow-400 mb-1">NAY BA LA <span class="text-primary">· PORTFOLIO INTERFACE</span></h2>
  <p class="text-gray-400 text-xs sm:text-sm">interactive terminal · v1.0</p>
</div>
<br/>
<span class="text-gray-300">type <span class="text-primary font-bold">help</span> to see available commands, or <span class="text-primary font-bold">banner</span> to show this again.</span>
`;

const commands: Record<string, string> = {
  help: `<br/><span class="text-primary">Available commands:</span>
  <span class="text-yellow-400">about</span>      - View my brief introduction
  <span class="text-yellow-400">skills</span>     - List my technical skills
  <span class="text-yellow-400">contact</span>    - Get my contact information
  <span class="text-yellow-400">time</span>       - Show current date &amp; time
  <span class="text-yellow-400">github</span>     - Open my GitHub profile in a new tab
  <span class="text-yellow-400">linkedin</span>   - Open my LinkedIn profile in a new tab
  <span class="text-yellow-400">banner</span>     - Display the welcome banner
  <span class="text-yellow-400">clear</span>      - Clear the terminal output<br/>`,

  about: `<br/><span class="text-primary">About Me:</span><br/>Hello, I'm Nay Ba La, a Full Stack Web Developer based in Yangon, Myanmar.<br/>I specialize in Laravel, Vue.js, Nuxt.js , React.js , Next.js , Svelte.js and modern web technologies.<br/>`,

  skills: `<br/><span class="text-primary">Core Skills:</span><br/>- Frontend: Vue.js, Nuxt.js, React.js, Next.js, Svelte.js, Tailwind CSS<br/>- Backend: Laravel, Node.js, NestJS, Express<br/>- Database: MySQL, PostgreSQL, MongoDB, Redis<br/>- Tools: Docker, Git, AWS , Vercel , Cloudflare<br/>`,

  contact: `<br/><span class="text-primary">Contact Info:</span><br/>Email: naybala.personal@gmail.com<br/>GitHub: github.com/naybala<br/>LinkedIn: linkedin.com/in/nay-ba-la-davion-02045529a<br/>`,
};

// Commands that open URLs in a new tab
const urlCommands: Record<string, string> = {
  github: "https://github.com/naybala",
  linkedin: "https://linkedin.com/in/nay-ba-la-davion-02045529a",
};

const pushToHistory = (text: string) => {
  history.value.push(text);
  scrollToBottom();
};

const executeCommand = () => {
  const cmd = currentInput.value.trim().toLowerCase();
  if (!cmd) return;

  commandHistory.value.push(cmd);
  historyIndex.value = commandHistory.value.length;

  const promptLine = `<span class="text-secondary">visitor@portfolio:~$</span> <span class="text-white">${cmd}</span>`;
  pushToHistory(promptLine);

  if (cmd === "clear") {
    history.value = [];
  } else if (cmd === "banner") {
    pushToHistory(banner);
  } else if (cmd === "time") {
    const now = new Date();
    const date = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    pushToHistory(`<br/><span class="text-primary">Current Date &amp; Time:</span><br/><span class="text-yellow-400">📅 ${date}</span><br/><span class="text-accent">🕐 ${time}</span><br/><span class="text-gray-400">🌐 ${tz}</span><br/>`);
  } else if (urlCommands[cmd]) {
    const url = urlCommands[cmd];
    window.open(url, "_blank", "noopener,noreferrer");
    pushToHistory(`<span class="text-accent">Opening <span class="text-primary font-bold">${url}</span> in a new tab...</span>`);
  } else if (commands[cmd]) {
    pushToHistory(commands[cmd]);
  } else {
    pushToHistory(
      `<span class="text-red-400">Command not found: ${cmd}. Type 'help' for available commands.</span>`,
    );
  }

  currentInput.value = "";
};

const historyUp = (e: Event) => {
  e.preventDefault();
  if (historyIndex.value > 0) {
    historyIndex.value--;
    currentInput.value = commandHistory.value[historyIndex.value];
  }
};

const historyDown = (e: Event) => {
  e.preventDefault();
  if (historyIndex.value < commandHistory.value.length - 1) {
    historyIndex.value++;
    currentInput.value = commandHistory.value[historyIndex.value];
  } else {
    historyIndex.value = commandHistory.value.length;
    currentInput.value = "";
  }
};

const focusInput = () => {
  cmdInput.value?.focus();
};

const scrollToBottom = async () => {
  await nextTick();
  if (terminalBody.value) {
    terminalBody.value.scrollTop = terminalBody.value.scrollHeight;
  }
};

// Watch for terminal open to focus input and initialize
const preventTouch = (e: Event) => e.preventDefault();

watch(isOpen, (newVal) => {
  if (!import.meta.client) return;
  if (newVal) {
    if (!isInitialized.value) {
      pushToHistory(banner);
      isInitialized.value = true;
    }
    setTimeout(() => focusInput(), 100);
    // Lock scroll — use class so it beats @layer base specificity
    document.documentElement.classList.add("scroll-locked");
    // Block iOS Safari touchmove scroll
    document.addEventListener("touchmove", preventTouch, { passive: false });
  } else {
    document.documentElement.classList.remove("scroll-locked");
    document.removeEventListener("touchmove", preventTouch);
  }
});
</script>

<style scoped>
.terminal-window {
  box-shadow: 0 25px 50px -12px rgba(0, 229, 255, 0.25);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 229, 255, 0.4);
  border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 229, 255, 0.8);
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
}
.fade-scale-enter-active .terminal-window,
.fade-scale-leave-active .terminal-window {
  transition:
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.3s ease;
}
.fade-scale-enter-from .terminal-window,
.fade-scale-leave-to .terminal-window {
  transform: scale(0.95) translateY(20px);
  opacity: 0;
}
</style>
