<template>
  <section
    id="home"
    ref="heroRef"
    class="relative min-h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0"
  >
    <!-- Ambient Radial Glow -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full pointer-events-none opacity-40 blur-3xl"
      style="
        background: radial-gradient(
          circle at center,
          var(--color-primary) 0%,
          transparent 70%
        );
      "
      aria-hidden="true"
    />

    <!-- Hero Content Container -->
    <div class="container relative z-20">
      <div class="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <!-- ── Left: Text & Bio (7 cols) ── -->
        <div
          ref="leftContentRef"
          class="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
        >
          <!-- Status Pill -->
          <div
            class="reveal-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-mono mb-6"
            style="color: var(--color-text-muted)"
          >
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span class="text-primary font-semibold">📍 Yangon, Myanmar</span>
            <span class="opacity-40">•</span>
            <span>Available for opportunities</span>
          </div>

          <!-- Main Name & Title -->
          <h1 class="reveal-up font-black tracking-tight leading-[1.08] mb-4">
            <span
              class="block text-base sm:text-lg font-semibold font-mono mb-2 tracking-widest uppercase"
              style="color: var(--color-text-muted)"
            >
              Hello, I'm
            </span>
            <span
              class="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight gradient-text"
            >
              Nay Ba La
            </span>
          </h1>

          <!-- Role -->
          <h2
            class="reveal-up text-xl sm:text-2xl font-semibold mb-5 tracking-tight"
            style="color: var(--color-text)"
          >
            Full Stack Web Developer & Software Engineer
          </h2>

          <!-- Subtext -->
          <p
            class="reveal-up text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            style="color: var(--color-text-muted)"
          >
            Crafting responsive, high-performance web applications with modern architecture, clean code, and intuitive user experiences.
          </p>

          <!-- Typing Command Line Preview -->
          <div
            class="reveal-up inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-white/10 bg-black/40 font-mono text-xs sm:text-sm mb-8 max-w-full"
            style="color: var(--color-text-muted)"
          >
            <span class="text-primary font-bold">&gt;</span>
            <span class="text-white truncate font-medium">{{ displayText }}</span>
            <span class="typing-cursor" aria-hidden="true" />
          </div>

          <!-- CTA Action Buttons -->
          <div
            class="reveal-up flex flex-wrap justify-center lg:justify-start items-center gap-4 mb-10"
          >
            <button class="btn-primary" @click="scrollTo('projects')">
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
              class="btn-outline"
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

          <!-- Socials & Experience Meta -->
          <div
            class="reveal-up flex flex-wrap justify-center lg:justify-start items-center gap-4"
          >
            <div class="flex items-center gap-2.5">
              <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="social.label"
                class="w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-200 cursor-pointer"
              >
                <svg
                  class="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path :d="social.icon" />
                </svg>
              </a>
            </div>

            <span
              class="hidden sm:block w-px h-6 bg-white/10"
              aria-hidden="true"
            />

            <div
              class="flex items-center gap-4 text-xs font-mono"
              style="color: var(--color-text-muted)"
            >
              <span><strong class="text-white">4+</strong> Years Exp.</span>
              <span class="opacity-40">•</span>
              <span><strong class="text-white">20+</strong> Projects Completed</span>
            </div>
          </div>
        </div>

        <!-- ── Right: Clean Minimalist Portrait (5 cols) ── -->
        <div
          ref="rightContentRef"
          class="lg:col-span-5 flex items-center justify-center lg:justify-end order-1 lg:order-2"
        >
          <div class="relative group">
            <!-- Single-color ambient backdrop glow -->
            <div
              class="absolute -inset-2 rounded-3xl bg-primary opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-500"
            />

            <!-- Portrait Box (Enlarged) -->
            <div
              class="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[460px] lg:h-[460px] xl:w-[500px] xl:h-[500px] rounded-3xl overflow-hidden border border-white/15 bg-black/40 backdrop-blur-md shadow-2xl"
            >
              <img
                src="/myProfile.png"
                alt="Nay Ba La — Full Stack Web Developer"
                class="w-full h-full object-cover object-top filter contrast-[1.02] brightness-[0.98] transition-transform duration-500 group-hover:scale-105"
                loading="eager"
                fetchpriority="high"
              />
            </div>

            <!-- Floating Minimalist Status Tag -->
            <div
              class="absolute -bottom-3 -right-3 flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-black/80 backdrop-blur-xl shadow-lg"
            >
              <span class="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span class="text-xs font-mono font-medium text-white">Open for hiring</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const heroRef = ref<HTMLElement | null>(null)
const leftContentRef = ref<HTMLElement | null>(null)
const rightContentRef = ref<HTMLElement | null>(null)

// Typing effect
const phrases = [
  'building responsive full-stack apps...',
  'Vue 3, Nuxt 3 & TypeScript...',
  'Laravel & Node.js backend APIs...',
  'crafting clean user interfaces...',
]

const displayText = ref('')
let phraseIdx = 0
let charIdx = 0
let isDeleting = false
let typingTimer: ReturnType<typeof setTimeout> | null = null

const type = () => {
  const currentPhrase = phrases[phraseIdx]

  if (isDeleting) {
    displayText.value = currentPhrase.substring(0, charIdx - 1)
    charIdx--
  } else {
    displayText.value = currentPhrase.substring(0, charIdx + 1)
    charIdx++
  }

  let delay = isDeleting ? 40 : 80

  if (!isDeleting && charIdx === currentPhrase.length) {
    delay = 2200
    isDeleting = true
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false
    phraseIdx = (phraseIdx + 1) % phrases.length
    delay = 400
  }

  typingTimer = setTimeout(type, delay)
}

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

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
]

onMounted(async () => {
  if (!import.meta.client) return

  type()

  const { gsap } = await import('gsap')
  const elements = leftContentRef.value?.querySelectorAll('.reveal-up')
  if (elements?.length) {
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.1,
      }
    )
  }
  if (rightContentRef.value) {
    gsap.fromTo(
      rightContentRef.value,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
    )
  }
})

onUnmounted(() => {
  if (typingTimer) clearTimeout(typingTimer)
})
</script>

<style scoped>
.typing-cursor {
  display: inline-block;
  width: 2px;
  height: 1.1em;
  background-color: var(--color-primary);
  margin-left: 2px;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>
