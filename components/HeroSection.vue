<template>
  <section
    id="home"
    ref="heroRef"
    class="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 lg:pt-20 pb-16 lg:pb-0 transition-colors duration-400"
    style="background-color: var(--color-bg); color: var(--color-text)"
  >
    <!-- ── 1. BACKGROUND WATERMARK TEXT (Theme-aware, reduced font size) ── -->
    <div
      class="absolute left-4 sm:left-8 lg:left-16 top-24 sm:top-28 lg:top-32 z-0 select-none pointer-events-none"
      aria-hidden="true"
    >
      <h1
        class="text-[8vw] sm:text-[7vw] lg:text-[5.5vw] xl:text-[5vw] font-black tracking-tighter uppercase leading-none font-sans transition-colors duration-400"
        style="color: var(--color-text); opacity: 0.08"
      >
        NAY BA LA
      </h1>
    </div>

    <!-- ── 2. Top-Right Decorative Geometric Accent (Theme-aware) ── -->
    <div
      class="absolute top-28 right-8 sm:right-16 lg:right-24 z-0 pointer-events-none hidden md:flex items-center gap-3 opacity-60"
      aria-hidden="true"
    >
      <!-- Geometric Triangle -->
      <div
        class="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[28px]"
        style="
          border-bottom-color: color-mix(
            in srgb,
            var(--color-text) 20%,
            transparent
          );
        "
      />
      <!-- Primary Accent Circle Dot -->
      <div class="w-4 h-4 rounded-full bg-primary animate-pulse" />
    </div>

    <!-- ── 3. MAIN HERO CONTENT GRID ── -->
    <div class="container relative z-10 my-auto">
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-4 items-center">
        <!-- ── Left/Center: Portrait Cutout (Enlarged Photo) (7 cols) ── -->
        <div
          ref="leftContentRef"
          class="lg:col-span-6 xl:col-span-7 flex flex-col items-center lg:items-start relative order-1"
        >
          <!-- Enlarged Portrait Container -->
          <div
            class="relative w-full max-w-[400px] sm:max-w-[520px] lg:max-w-[600px] xl:max-w-[660px] mx-auto lg:mx-0"
          >
            <!-- Soft ambient backglow -->
            <div
              class="absolute inset-0 rounded-full bg-primary/15 blur-3xl -z-10"
              aria-hidden="true"
            />

            <!-- Portrait Photo Cutout -->
            <img
              src="/myProfile.png"
              alt="Nay Ba La — Full Stack Web Developer"
              class="w-full h-auto object-cover object-top drop-shadow-2xl relative z-10 filter brightness-[0.98] contrast-[1.02]"
              loading="eager"
              fetchpriority="high"
            />
          </div>

          <!-- Bottom Left Social Links Bar -->
          <div
            class="hidden lg:flex items-center gap-5 mt-6 z-20 font-mono text-xs tracking-wider"
            style="color: var(--color-text-muted)"
          >
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary transition-colors duration-200 uppercase font-semibold"
            >
              {{ social.shortLabel }}
            </a>
          </div>
        </div>

        <!-- ── Right Column: Editorial Bio, Role & Contact (5 cols) ── -->
        <div
          ref="rightContentRef"
          class="lg:col-span-6 xl:col-span-5 flex flex-col justify-center text-center lg:text-left order-2"
        >
          <!-- Role Category Label + Horizontal Rule -->
          <div
            class="reveal-up inline-flex items-center justify-center lg:justify-start gap-3 text-primary text-xs sm:text-sm font-mono font-bold tracking-widest uppercase mb-4"
          >
            <span>Full Stack Web Developer</span>
            <span
              class="w-10 sm:w-14 h-0.5 bg-primary rounded-full inline-block"
            />
          </div>

          <!-- Editorial Main Headline -->
          <h2
            class="reveal-up text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight mb-5"
            style="color: var(--color-text)"
          >
            Based in Yangon,<br class="hidden sm:inline" />
            I'm a developer & software engineer.
          </h2>

          <!-- Sub-paragraph -->
          <p
            class="reveal-up text-sm sm:text-base leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0"
            style="color: var(--color-text-muted)"
          >
            Crafting high-performance web applications with Vue 3, Nuxt 3,
            React, Next.js, Svelte, Laravel, NestJS, ExpressJS, and PHP with
            clean and scalable architectural standards.
          </p>

          <!-- Quick Contact Metadata (Light & Dark mode compatible) -->
          <div
            class="reveal-up flex flex-col gap-2 font-mono text-xs sm:text-sm mb-8 items-center lg:items-start"
            style="color: var(--color-text-muted)"
          >
            <div>
              <span class="text-primary font-bold mr-2">Email : </span>
              <a
                href="mailto:naybala.personal@gmail.com"
                class="hover:text-primary transition-colors duration-200 font-medium"
                style="color: var(--color-text)"
              >
                naybala.personal@gmail.com
              </a>
            </div>
            <div>
              <span class="text-primary font-bold mr-2">Location : </span>
              <span style="color: var(--color-text)"
                >Yangon, Myanmar • Available Worldwide</span
              >
            </div>
          </div>

          <!-- Action Buttons (CTAs) -->
          <div
            class="reveal-up flex flex-wrap justify-center lg:justify-start items-center gap-4 mb-6"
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
              View Works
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

          <!-- Mobile Social Links (Only visible on small screens) -->
          <div
            class="lg:hidden flex items-center justify-center gap-6 mt-4 font-mono text-xs uppercase font-semibold"
          >
            <a
              v-for="social in socials"
              :key="`mob-${social.label}`"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-primary hover:underline"
            >
              {{ social.shortLabel }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const heroRef = ref<HTMLElement | null>(null);
const leftContentRef = ref<HTMLElement | null>(null);
const rightContentRef = ref<HTMLElement | null>(null);

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const socials = [
  {
    label: "GitHub",
    shortLabel: "GitHub",
    href: "https://github.com/naybala",
  },
  {
    label: "LinkedIn",
    shortLabel: "LinkedIn",
    href: "https://www.linkedin.com/in/nay-ba-la-davion-02045529a/",
  },
  {
    label: "Email",
    shortLabel: "Email",
    href: "mailto:naybala.personal@gmail.com",
  },
];

onMounted(async () => {
  if (!import.meta.client) return;

  const { gsap } = await import("gsap");
  const elements = rightContentRef.value?.querySelectorAll(".reveal-up");
  if (elements?.length) {
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.1,
      },
    );
  }
  if (leftContentRef.value) {
    gsap.fromTo(
      leftContentRef.value,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2 },
    );
  }
});
</script>

<style scoped></style>
