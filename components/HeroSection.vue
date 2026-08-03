<template>
  <section
    id="home"
    ref="heroRef"
    class="relative min-h-screen flex flex-col justify-center overflow-hidden"
  >
    <!-- Grid bg -->
    <div class="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />

    <!-- Radial glow -->
    <div
      class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
      style="
        background: radial-gradient(
          ellipse at center,
          rgba(0, 229, 255, 0.07) 0%,
          transparent 70%
        );
      "
      aria-hidden="true"
    />

    <!-- Connecting SVG Lines -->
    <svg
      class="absolute inset-0 w-full h-full pointer-events-none z-0 hidden lg:block"
      aria-hidden="true"
    >
      <line
        v-for="(tech, i) in floatingTechs"
        :key="`line-${i}`"
        :ref="
          (el) => {
            if (el) lineRefs[i] = el as any;
          }
        "
        stroke="var(--color-primary)"
        stroke-width="1.5"
        stroke-dasharray="6 6"
        style="opacity: 0.1"
      />
    </svg>

    <!-- Floating Tech Icons -->
    <div
      class="absolute inset-0 overflow-hidden pointer-events-none z-10 hidden lg:block"
      aria-hidden="true"
    >
      <div
        v-for="(tech, i) in floatingTechs"
        :key="i"
        :ref="
          (el) => {
            if (el) techRefs[i] = el as any;
          }
        "
        class="absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold glass-card"
        :style="[tech.style, { color: 'var(--color-text-muted)' }]"
      >
        <span :style="{ color: tech.color + '90' }">{{ tech.icon }}</span>
        {{ tech.name }}
      </div>
    </div>

    <!-- Hero Content -->
    <div class="container relative z-20 py-24 lg:py-32">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- ── Left: Text ── -->
        <div
          ref="leftContentRef"
          class="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 mt-8 lg:mt-0"
        >
          <!-- Badge -->
          <div
            class="reveal-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-mono mb-8"
          >
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Available for opportunities
          </div>

          <!-- Headline -->
          <h1 class="reveal-up font-black tracking-tight leading-[1.05] mb-5">
            <span
              class="block text-xl sm:text-2xl font-semibold font-mono mb-3 tracking-widest"
              style="color: var(--color-text-muted)"
            >
              Hello, I'm
            </span>
            <span
              class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl gradient-text"
            >
              Nay Ba La
            </span>
          </h1>

          <!-- Role -->
          <p
            class="reveal-up text-xl sm:text-2xl font-semibold mb-4"
            style="color: var(--color-text)"
          >
            Full Stack Web Developer
          </p>

          <!-- Typing -->
          <div
            class="reveal-up flex items-center justify-center lg:justify-start gap-2 text-base sm:text-lg mb-10 h-8"
            style="color: var(--color-text-muted)"
          >
            <span class="text-primary font-mono">&gt;</span>
            <span class="font-mono" style="color: var(--color-text)">{{
              displayText
            }}</span>
            <span class="typing-cursor" aria-hidden="true" />
          </div>

          <!-- CTA -->
          <div
            class="reveal-up flex flex-wrap justify-center lg:justify-start items-center gap-4 mb-10"
          >
            <button class="btn-primary magnetic" @click="scrollTo('projects')">
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
              View Projects
            </button>
            <a
              href="https://drive.google.com/file/d/19FlE8LaVo5NQ59y60DSn0B3-Ya2t01E0/view?usp=sharing"
              target="_blank"
              download
              class="btn-outline magnetic"
              aria-label="Download Resume PDF"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Resume
            </a>
          </div>

          <!-- Socials -->
          <div
            class="reveal-up flex flex-wrap justify-center lg:justify-start items-center gap-3"
          >
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.label"
              class="w-10 h-10 flex items-center justify-center rounded-xl hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 cursor-pointer glass-card"
              :style="{ color: 'var(--color-text-muted)' }"
            >
              <svg
                class="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path :d="social.icon" />
              </svg>
            </a>
            <span
              class="hidden sm:block w-px h-6 bg-white/10"
              aria-hidden="true"
              :style="{ background: 'var(--color-border)' }"
            />
            <div
              class="flex items-center gap-4 text-xs font-mono w-full sm:w-auto justify-center sm:justify-start mt-2 sm:mt-0"
              style="color: var(--color-text-muted)"
            >
              <span><span class="text-primary font-bold">4+</span> yrs</span>
              <span
                ><span class="text-primary font-bold">20+</span> projects</span
              >
            </div>
          </div>
        </div>

        <!-- ── Right: Profile Photo ── -->
        <div
          ref="rightContentRef"
          class="reveal-right flex items-center justify-center lg:justify-end order-1 lg:order-2"
        >
          <div class="relative">
            <!-- Outer ring — rotates ANTI-clockwise -->
            <div
              class="absolute -inset-8 rounded-full pointer-events-none"
              style="animation: ring-ccw 25s linear infinite;"
              aria-hidden="true"
            >
              <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
                <!-- Base dashed ring -->
                <circle
                  cx="50" cy="50" r="48"
                  stroke="var(--color-primary)"
                  stroke-width="0.4"
                  stroke-dasharray="3 4"
                  stroke-opacity="0.25"
                />
                <!-- Glowing arc segment -->
                <circle
                  cx="50" cy="50" r="48"
                  stroke="var(--color-primary)"
                  stroke-width="1.2"
                  stroke-dasharray="18 82"
                  stroke-dashoffset="0"
                  stroke-linecap="round"
                  stroke-opacity="0.9"
                  style="filter: drop-shadow(0 0 4px var(--color-primary));"
                />
              </svg>
            </div>

            <!-- Inner ring — rotates CLOCKWISE -->
            <div
              class="absolute -inset-4 rounded-full pointer-events-none"
              style="animation: ring-cw 18s linear infinite;"
              aria-hidden="true"
            >
              <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
                <!-- Base dashed ring -->
                <circle
                  cx="50" cy="50" r="48"
                  stroke="var(--color-secondary)"
                  stroke-width="0.4"
                  stroke-dasharray="2 5"
                  stroke-opacity="0.2"
                />
                <!-- Glowing arc segment (secondary color) -->
                <circle
                  cx="50" cy="50" r="48"
                  stroke="var(--color-secondary)"
                  stroke-width="1.2"
                  stroke-dasharray="12 88"
                  stroke-dashoffset="40"
                  stroke-linecap="round"
                  stroke-opacity="0.85"
                  style="filter: drop-shadow(0 0 4px var(--color-secondary));"
                />
              </svg>
            </div>

            <!-- Photo wrapper (Target for SVG lines) -->
            <div
              ref="photoRef"
              class="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden"
            >
              <div
                class="absolute inset-0 rounded-full"
                style="
                  background: radial-gradient(
                    ellipse at center,
                    rgba(0, 229, 255, 0.15) 0%,
                    transparent 70%
                  );
                "
                aria-hidden="true"
              />
              <!-- Gradient border -->
              <div
                class="absolute inset-0 rounded-full p-[3px]"
                style="
                  background: linear-gradient(
                    135deg,
                    #00e5ff,
                    #6366f1,
                    #22c55e
                  );
                "
                aria-hidden="true"
              >
                <div
                  class="w-full h-full rounded-full"
                  style="background: var(--color-bg)"
                />
              </div>
              <!-- Photo -->
              <img
                src="/myProfile.png"
                alt="Nay Ba La — Full Stack Web Developer"
                class="absolute inset-[3px] w-[calc(100%-6px)] h-[calc(100%-6px)] rounded-full object-cover object-top"
                loading="eager"
                fetchpriority="high"
              />
            </div>

            <!-- Floating badges -->
            <div
              class="absolute bottom-4 -right-4 flex items-center gap-2 px-3 py-2 rounded-xl glass-card shadow-glow-primary"
            >
              <span
                class="w-2 h-2 rounded-full bg-accent animate-pulse flex-shrink-0"
              />
              <span
                class="text-xs font-semibold whitespace-nowrap"
                style="color: var(--color-text)"
                >Open to work</span
              >
            </div>
            <div
              class="absolute -top-2 -left-6 flex items-center gap-1.5 px-3 py-2 rounded-xl glass-card"
            >
              <span class="text-primary text-xs font-mono font-bold">4+</span>
              <span class="text-xs" style="color: var(--color-text-muted)"
                >Years Exp.</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      class="absolute bottom-8 left-1/3 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono z-10"
      style="color: var(--color-text-muted)"
    >
      <span>scroll</span>
      <div
        class="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent animate-pulse"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useTypingAnimation } from "~/composables/useTypingAnimation";

const heroRef = ref<HTMLElement | null>(null);
const photoRef = ref<HTMLElement | null>(null);
const leftContentRef = ref<HTMLElement | null>(null);
const rightContentRef = ref<HTMLElement | null>(null);
const techRefs = ref<HTMLElement[]>([]);
const lineRefs = ref<SVGLineElement[]>([]);

let rafId: number;

const typingWords = [
  "PHP Developer",
  "JavaScript Developer",
  "Backend Engineer",
  "Full Stack Engineer",
];
const { displayText } = useTypingAnimation(typingWords, {
  speed: 90,
  deleteSpeed: 55,
  pauseTime: 2200,
});
const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const floatingTechs = [
  {
    name: "HTML",
    icon: "⬡",
    color: "#E34F26",
    style: {
      top: "15%",
      left: "45%",
      animation: "float 7s ease-in-out infinite",
    },
  },
  {
    name: "CSS",
    icon: "⬡",
    color: "#1572B6",
    style: {
      top: "25%",
      left: "42%",
      animation: "float 8s ease-in-out 1s infinite",
    },
  },
  {
    name: "JavaScript",
    icon: "⬡",
    color: "#F7DF1E",
    style: {
      top: "60%",
      left: "46%",
      animation: "float 6.5s ease-in-out 0.5s infinite",
    },
  },
  {
    name: "TypeScript",
    icon: "⬡",
    color: "#3178C6",
    style: {
      top: "75%",
      left: "44%",
      animation: "float 9s ease-in-out 2s infinite",
    },
  },
  {
    name: "PHP",
    icon: "⬡",
    color: "#777BB4",
    style: {
      top: "40%",
      left: "48%",
      animation: "float 7.5s ease-in-out 1.5s infinite",
    },
  },
  {
    name: "Laravel",
    icon: "⬡",
    color: "#FF2D20",
    style: {
      top: "88%",
      left: "45%",
      animation: "float 8s ease-in-out 3s infinite",
    },
  },
  {
    name: "Node.js",
    icon: "⬡",
    color: "#339933",
    style: {
      top: "10%",
      right: "8%",
      animation: "float 7s ease-in-out 0.8s infinite",
    },
  },
  {
    name: "Nuxt.js",
    icon: "⬡",
    color: "#00DC82",
    style: {
      top: "22%",
      right: "4%",
      animation: "float 8.5s ease-in-out 1.8s infinite",
    },
  },
  {
    name: "Vue.js",
    icon: "⬡",
    color: "#42B883",
    style: {
      top: "55%",
      right: "5%",
      animation: "float 6s ease-in-out 2.5s infinite",
    },
  },
  {
    name: "MySQL",
    icon: "⬡",
    color: "#4479A1",
    style: {
      top: "70%",
      right: "8%",
      animation: "float 9.5s ease-in-out 0.3s infinite",
    },
  },
  {
    name: "PostgreSQL",
    icon: "⬡",
    color: "#336791",
    style: {
      top: "38%",
      right: "2%",
      animation: "float 7.2s ease-in-out 2.2s infinite",
    },
  },
  {
    name: "Docker",
    icon: "⬡",
    color: "#2496ED",
    style: {
      top: "85%",
      right: "12%",
      animation: "float 8s ease-in-out 1s infinite",
    },
  },
  {
    name: "React.js",
    icon: "⬡",
    color: "#DC382D",
    style: {
      top: "50%",
      left: "43%",
      animation: "float 6.8s ease-in-out 3.5s infinite",
    },
  },
  {
    name: "Git",
    icon: "⬡",
    color: "#F05032",
    style: {
      top: "10%",
      left: "47%",
      animation: "float 7.3s ease-in-out 0.6s infinite",
    },
  },
  {
    name: "Next.js",
    icon: "⬡",
    color: "#FCC624",
    style: {
      top: "92%",
      right: "35%",
      animation: "float 8.8s ease-in-out 2.8s infinite",
    },
  },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/naybala",
    icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nay-ba-la-davion-02045529a/",
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    label: "Email",
    href: "mailto:naybala.personal@gmail.com",
    icon: "M0 4a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v.217l-12 7.857L0 4.217V4zm0 2.383v11.234l7.84-7.84L0 6.383zm22 11.234V6.383l-7.84 3.394 7.84 7.84zM8.617 10.794L.217 18h23.566l-8.4-7.206L12 13.143l-3.383-2.349z",
  },
];

const updateLines = () => {
  if (!heroRef.value || !photoRef.value) {
    rafId = requestAnimationFrame(updateLines);
    return;
  }

  const heroRect = heroRef.value.getBoundingClientRect();
  const photoRect = photoRef.value.getBoundingClientRect();

  // Center of the profile photo relative to the section
  const pX = photoRect.left + photoRect.width / 2 - heroRect.left;
  const pY = photoRect.top + photoRect.height / 2 - heroRect.top;

  techRefs.value.forEach((techEl, i) => {
    const lineEl = lineRefs.value[i];
    if (!techEl || !lineEl) return;
    const techRect = techEl.getBoundingClientRect();
    // Center of the tech badge relative to the section
    const tX = techRect.left + techRect.width / 2 - heroRect.left;
    const tY = techRect.top + techRect.height / 2 - heroRect.top;

    lineEl.setAttribute("x1", String(pX));
    lineEl.setAttribute("y1", String(pY));
    lineEl.setAttribute("x2", String(tX));
    lineEl.setAttribute("y2", String(tY));
  });

  rafId = requestAnimationFrame(updateLines);
};

onMounted(async () => {
  if (!import.meta.client) return;

  // Start line animation loop
  rafId = requestAnimationFrame(updateLines);

  const { gsap } = await import("gsap");
  const elements = leftContentRef.value?.querySelectorAll(".reveal-up");
  if (elements?.length) {
    gsap.fromTo(
      elements,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      },
    );
  }
  if (rightContentRef.value) {
    gsap.fromTo(
      rightContentRef.value,
      { opacity: 0, x: 80 },
      { opacity: 1, x: 0, duration: 1.1, ease: "power3.out", delay: 0.4 },
    );
  }
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
});
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33%       { transform: translateY(-12px) rotate(1deg); }
  66%       { transform: translateY(-6px) rotate(-1deg); }
}
</style>
