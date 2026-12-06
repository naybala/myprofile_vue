<template>
  <section
    id="projects"
    ref="stageRef"
    role="region"
    aria-roledescription="carousel"
    aria-label="Featured projects showcase"
    class="relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-between bg-[#050816] select-none"
    @mouseenter="isHoverPaused = true"
    @mouseleave="isHoverPaused = false"
  >
    <!-- Top Timed Progress Indicator -->
    <div
      class="absolute top-0 left-0 right-0 h-1 z-40 bg-white/10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="h-full transition-none"
        :style="{
          width: `${timerProgress * 100}%`,
          background:
            'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
        }"
      />
    </div>

    <!-- Base Full-Bleed Background Image -->
    <img
      :src="settledBgImage"
      :alt="activeProject.title"
      class="absolute inset-0 w-full h-full object-cover z-0"
    />

    <!-- Expanding Card-Opening Overlay Image (animated via GSAP) -->
    <div
      v-if="openingBgImage"
      ref="openingBgRef"
      class="pointer-events-none absolute z-[5] overflow-hidden shadow-2xl"
      aria-hidden="true"
    >
      <img
        :src="openingBgImage"
        alt=""
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Cinematic Dark Scrim for High Text Contrast -->
    <div
      class="pointer-events-none absolute inset-0 z-10"
      style="
        background:
          linear-gradient(90deg, rgba(5, 8, 22, 0.94) 0%, rgba(5, 8, 22, 0.78) 44%, rgba(5, 8, 22, 0.35) 100%),
          linear-gradient(180deg, rgba(5, 8, 22, 0.45) 0%, rgba(5, 8, 22, 0.15) 45%, rgba(5, 8, 22, 0.9) 100%);
      "
      aria-hidden="true"
    />

    <!-- Top Stage Meta Strip (padded clear of fixed navbar) -->
    <div class="container relative z-20 pt-20 sm:pt-24 lg:pt-28">
      <div class="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-slate-300">
        <span class="inline-flex items-center gap-2.5">
          <span class="glow-line" />
          <span
            class="w-2 h-2 rounded-full"
            :class="isAutoPlaying && !isHoverPaused ? 'animate-pulse' : ''"
            style="background: var(--color-primary)"
          />
          <span>Featured Work</span>
        </span>
        <span class="text-slate-300/90 tabular-nums">
          {{ String(activeIndex + 1).padStart(2, "0") }} /
          {{ String(projects.length).padStart(2, "0") }}
        </span>
      </div>
    </div>

    <!-- Main Showcase Split: Active Info (Left) + Upcoming Card Queue (Right) -->
    <div
      class="container relative z-20 flex-1 grid lg:grid-cols-12 gap-6 lg:gap-8 items-end pb-8 sm:pb-12 lg:pb-14 pt-6 sm:pt-10"
    >
      <!-- Left: Active Project Editorial Info -->
      <div ref="contentRef" class="lg:col-span-5 space-y-3 sm:space-y-5">
        <div class="flex items-center gap-3">
          <span
            class="w-6 h-0.5 rounded-full"
            style="background: var(--color-primary)"
          />
          <span
            class="text-xs sm:text-sm font-mono font-semibold uppercase tracking-widest"
            style="color: var(--color-primary)"
          >
            {{ activeProject.category }}
          </span>
        </div>

        <h2
          class="text-3xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[1.03] text-white"
        >
          {{ activeProject.title }}
        </h2>

        <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md line-clamp-3">
          {{ activeProject.description }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            class="btn-primary text-xs sm:text-sm py-2.5 px-5"
            @click="openModal(activeProject)"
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
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            Explore Project
          </button>

          <a
            v-if="activeProject.demo"
            :href="activeProject.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-white border border-white/25 hover:border-white/60 hover:bg-white/10 transition-all duration-200"
          >
            Live Demo
          </a>
        </div>
      </div>

      <!-- Right: Infinite Upcoming Cards Queue + Controls -->
      <div class="lg:col-span-7 flex flex-col gap-4 sm:gap-5 min-w-0">
        <!-- Peeking Infinite Cards Strip (clipped on left edge, peeks to right viewport edge) -->
        <div
          class="relative py-2"
          style="clip-path: inset(-24px -100vw -24px 0px)"
        >
          <TransitionGroup
            name="queue-card"
            tag="div"
            class="relative flex items-stretch gap-3.5 sm:gap-4"
          >
            <button
              v-for="(item, qIdx) in upcomingProjects"
              :key="item.project.id"
              type="button"
              :ref="(el) => setCardRef(item.project.id, el as HTMLElement | null)"
              role="group"
              aria-roledescription="slide"
              :aria-label="`Open ${item.project.title} (${item.originalIndex + 1} of ${projects.length})`"
              class="queue-card group relative shrink-0 w-[132px] sm:w-[164px] lg:w-[178px] h-[168px] sm:h-[222px] lg:h-[252px] rounded-2xl overflow-hidden border border-white/15 text-left cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :class="qIdx === 0 ? 'ring-1 ring-white/30' : 'opacity-90 hover:opacity-100'"
              @click="selectProject(item.originalIndex, item.project.id)"
            >
              <img
                :src="item.project.image"
                :alt="item.project.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                aria-hidden="true"
              />

              <!-- Card Number Badge -->
              <span
                class="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded bg-black/55 backdrop-blur-sm text-[10px] font-mono text-white/80 border border-white/10"
              >
                {{ String(item.originalIndex + 1).padStart(2, "0") }}
              </span>

              <!-- Card Label -->
              <div class="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                <span
                  class="block w-4 h-0.5 rounded-full mb-1.5"
                  style="background: var(--color-primary)"
                />
                <p
                  class="text-[10px] font-mono uppercase tracking-wider text-slate-300 truncate"
                >
                  {{ item.project.category }}
                </p>
                <p
                  class="text-xs sm:text-sm font-extrabold uppercase tracking-tight text-white leading-tight line-clamp-2 mt-0.5 group-hover:text-primary transition-colors"
                >
                  {{ item.project.title }}
                </p>
              </div>
            </button>
          </TransitionGroup>
        </div>

        <!-- Controls Row: Prev / Next / Pause / Progress / Slide Number -->
        <div class="flex items-center gap-3 sm:gap-4">
          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              class="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 hover:border-primary/70 text-white flex items-center justify-center transition-all duration-200 cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Previous project"
              @click="prevProject"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              class="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 hover:border-primary/70 text-white flex items-center justify-center transition-all duration-200 cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Next project"
              @click="nextProject"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              class="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 hover:border-primary/70 text-white flex items-center justify-center transition-all duration-200 cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :aria-label="isAutoPlaying ? 'Pause automatic project rotation' : 'Play automatic project rotation'"
              :title="isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'"
              @click="toggleAutoPlay"
            >
              <svg v-if="isAutoPlaying" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
              <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>

          <!-- Slide Progress Track -->
          <div class="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden" aria-hidden="true">
            <div
              class="h-full rounded-full transition-all duration-500"
              :style="{
                width: `${((activeIndex + 1) / projects.length) * 100}%`,
                background: 'var(--color-primary)',
              }"
            />
          </div>

          <!-- Active Slide Index -->
          <span class="text-xl sm:text-2xl font-black font-mono text-white shrink-0 tabular-nums">
            {{ String(activeIndex + 1).padStart(2, "0") }}
          </span>
        </div>
      </div>
    </div>

    <!-- Screen reader announcement -->
    <p class="sr-only" role="status" aria-live="polite">{{ statusMessage }}</p>

    <!-- Detail Modal -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div
          v-if="selectedProject"
          class="fixed inset-0 z-[9990] flex items-center justify-center p-4 sm:p-6"
          aria-modal="true"
          role="dialog"
          :aria-label="selectedProject.title"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-black/80 backdrop-blur-sm"
            @click="closeModal"
          />

          <!-- Modal Content -->
          <div
            class="relative w-full max-w-4xl bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <!-- Close Button -->
            <button
              type="button"
              @click="closeModal"
              class="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors backdrop-blur-md cursor-pointer"
              aria-label="Close modal"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div class="overflow-y-auto custom-scrollbar">
              <!-- Large Image -->
              <div class="relative w-full h-64 sm:h-80 md:h-[470px]">
                <img
                  :src="selectedProject.image"
                  :alt="selectedProject.title"
                  class="w-full h-full object-cover"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-[var(--color-surface)]/40 to-transparent opacity-100"
                />

                <div class="absolute bottom-6 left-6 right-6">
                  <span
                    class="inline-block tech-badge shadow-lg mb-3"
                    style="
                      background: rgba(15, 23, 42, 0.7);
                      backdrop-filter: blur(4px);
                    "
                    >{{ selectedProject.category }}</span
                  >
                  <h2 class="text-3xl md:text-4xl font-black gradient-text">
                    {{ selectedProject.title }}
                  </h2>
                </div>
              </div>

              <!-- Content Body -->
              <div class="p-6 md:p-8 space-y-8">
                <div>
                  <h3
                    class="text-lg font-bold mb-3"
                    style="color: var(--color-text)"
                  >
                    Project Overview
                  </h3>
                  <p
                    class="text-base leading-relaxed"
                    style="color: var(--color-text-muted)"
                  >
                    {{ selectedProject.description }}
                  </p>
                </div>

                <div
                  v-if="selectedProject.github || selectedProject.demo"
                  class="pt-4 flex flex-wrap items-center gap-4"
                >
                  <a
                    v-if="selectedProject.github"
                    :href="selectedProject.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-outline"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                      />
                    </svg>
                    View Source Code
                  </a>
                  <a
                    v-if="selectedProject.demo"
                    :href="selectedProject.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-primary"
                  >
                    <svg
                      class="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Live Preview
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from "vue";
import imgAccounting from "~/assets/images/Accounting_system.jpg";
import imgFinTech from "~/assets/images/Fin_tech_system.jpg";
import imgPos from "~/assets/images/POS_system.jpg";
import imgGarment from "~/assets/images/Garment_factory.jpg";
import imgLoyalty from "~/assets/images/Loyalty_point_system.jpg";
import imgMedia from "~/assets/images/Media_web_system.jpg";
import imgRealEstate from "~/assets/images/Real_estate_system.jpg";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tech?: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    id: "accounting",
    title: "Accounting System",
    category: "Finance / ERP",
    image: imgAccounting,
    description:
      "A comprehensive accounting system designed to streamline financial workflows, manage ledger transactions, generate balance sheets, and automate tax compliance processing.",
  },
  {
    id: "fintech",
    title: "Fin Tech System",
    category: "FinTech",
    image: imgFinTech,
    description:
      "An advanced fintech platform featuring real-time wallet tracking, secure peer-to-peer transfers, interactive balance charts, and multi-currency payment processing.",
  },
  {
    id: "pos",
    title: "POS System",
    category: "Retail",
    image: imgPos,
    description:
      "A high-performance retail POS system supporting automated barcode scanning, dynamic product search, real-time inventory alerts, and instant invoice billing receipt creation.",
  },
  {
    id: "garment",
    title: "Garment System",
    category: "Manufacturing",
    image: imgGarment,
    description:
      "A specialized system for managing garment manufacturing processes, handling raw material inventory, production line scheduling, and order tracking.",
  },
  {
    id: "loyalty",
    title: "Loyalty Point System",
    category: "Marketing",
    image: imgLoyalty,
    description:
      "A customized customer loyalty program designed to track member reward points, process reward redemptions, and manage discount voucher lifecycle.",
  },
  {
    id: "media",
    title: "Media Web System",
    category: "Media",
    image: imgMedia,
    description:
      "A media publishing and resource management platform featuring structured layout directories, rapid upload tools, and multi-user subscription profiles.",
  },
  {
    id: "realestate",
    title: "Real Estate System",
    category: "Platform",
    image: imgRealEstate,
    description:
      "A comprehensive listing portal matching home buyers with properties, supporting advanced keyword filters, agent profiles, and property maps.",
  },
];

const stageRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const openingBgRef = ref<HTMLElement | null>(null);
const cardRefs = new Map<string, HTMLElement>();

const activeIndex = ref(0);
const settledBgImage = ref(projects[0].image);
const openingBgImage = ref<string | null>(null);
const selectedProject = ref<Project | null>(null);
const statusMessage = ref("");

// Timed auto-play state
const AUTOPLAY_MS = 5500;
const isAutoPlaying = ref(true);
const isHoverPaused = ref(false);
const timerProgress = ref(0);

let lastTickTime = 0;
let elapsedMs = 0;
let timerRafId: number | null = null;
let prefersReducedMotion = false;
let gsapModule: typeof import("gsap").gsap | null = null;

const setCardRef = (id: string, el: HTMLElement | null) => {
  if (el) {
    cardRefs.set(id, el);
  } else {
    cardRefs.delete(id);
  }
};

const activeProject = computed(() => projects[activeIndex.value]);

// Infinite cyclic queue of all remaining projects starting after activeIndex
const upcomingProjects = computed(() => {
  const total = projects.length;
  return Array.from({ length: total - 1 }, (_, i) => {
    const idx = (activeIndex.value + i + 1) % total;
    return {
      originalIndex: idx,
      project: projects[idx],
    };
  });
});

const getGsap = async () => {
  if (!gsapModule && import.meta.client) {
    const mod = await import("gsap");
    gsapModule = mod.gsap;
  }
  return gsapModule;
};

const selectProject = async (targetIndex: number, sourceCardId?: string) => {
  const total = projects.length;
  const normalized = ((targetIndex % total) + total) % total;
  if (normalized === activeIndex.value) return;

  const targetProject = projects[normalized];
  const stageEl = stageRef.value;
  const sourceEl = sourceCardId ? cardRefs.get(sourceCardId) : undefined;
  const sourceRect = sourceEl?.getBoundingClientRect();
  const stageRect = stageEl?.getBoundingClientRect();

  // Commit any in-flight opening image so rapid clicks never flash back
  if (openingBgImage.value) {
    settledBgImage.value = openingBgImage.value;
  }

  // Reset timed progress bar
  elapsedMs = 0;
  timerProgress.value = 0;

  activeIndex.value = normalized;
  statusMessage.value = `Project ${normalized + 1} of ${total}: ${targetProject.title}`;

  if (prefersReducedMotion || !import.meta.client) {
    settledBgImage.value = targetProject.image;
    openingBgImage.value = null;
    return;
  }

  const gsap = await getGsap();
  if (!gsap) {
    settledBgImage.value = targetProject.image;
    return;
  }

  // Animate text content reveal
  if (contentRef.value) {
    gsap.killTweensOf(contentRef.value.children);
    gsap.fromTo(
      contentRef.value.children,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
      },
    );
  }

  // Expand the clicked card's bounds into the full-bleed background stage
  if (sourceRect && stageRect) {
    openingBgImage.value = targetProject.image;
    await nextTick();

    const overlay = openingBgRef.value;
    if (overlay) {
      gsap.killTweensOf(overlay);
      gsap.fromTo(
        overlay,
        {
          left: sourceRect.left - stageRect.left,
          top: sourceRect.top - stageRect.top,
          width: sourceRect.width,
          height: sourceRect.height,
          borderRadius: "16px",
          opacity: 1,
        },
        {
          left: 0,
          top: 0,
          width: stageRect.width,
          height: stageRect.height,
          borderRadius: "0px",
          duration: 0.72,
          ease: "power3.inOut",
          onComplete: () => {
            settledBgImage.value = targetProject.image;
            openingBgImage.value = null;
          },
        },
      );
      return;
    }
  }

  settledBgImage.value = targetProject.image;
};

const nextProject = () => {
  const nextIdx = (activeIndex.value + 1) % projects.length;
  selectProject(nextIdx, projects[nextIdx].id);
};

const prevProject = () => {
  const prevIdx = (activeIndex.value - 1 + projects.length) % projects.length;
  selectProject(prevIdx, projects[prevIdx].id);
};

const shouldRunTimer = () =>
  isAutoPlaying.value &&
  !isHoverPaused.value &&
  !selectedProject.value &&
  !prefersReducedMotion;

const ensureTimer = () => {
  if (timerRafId === null && shouldRunTimer()) {
    lastTickTime = performance.now();
    timerRafId = requestAnimationFrame(stepTimer);
  }
};

const toggleAutoPlay = () => {
  isAutoPlaying.value = !isAutoPlaying.value;
  if (isAutoPlaying.value) {
    ensureTimer();
  }
};

const stepTimer = (now: number) => {
  if (!shouldRunTimer()) {
    timerRafId = null;
    return;
  }

  const delta = now - lastTickTime;
  lastTickTime = now;
  elapsedMs += delta;
  timerProgress.value = Math.min(1, elapsedMs / AUTOPLAY_MS);

  if (elapsedMs >= AUTOPLAY_MS) {
    elapsedMs = 0;
    timerProgress.value = 0;
    nextProject();
  }

  timerRafId = requestAnimationFrame(stepTimer);
};

const openModal = (project: Project) => {
  selectedProject.value = project;
  document.documentElement.classList.add("scroll-locked");
  const { $lenis } = useNuxtApp();
  ($lenis as { stop?: () => void } | undefined)?.stop?.();
};

const closeModal = () => {
  selectedProject.value = null;
  document.documentElement.classList.remove("scroll-locked");
  const { $lenis } = useNuxtApp();
  ($lenis as { start?: () => void } | undefined)?.start?.();
  ensureTimer();
};

const onWindowKeyDown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && selectedProject.value) {
    closeModal();
  }
};

onMounted(async () => {
  if (!import.meta.client) return;
  prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    isAutoPlaying.value = false;
  }

  window.addEventListener("keydown", onWindowKeyDown);
  ensureTimer();

  const gsap = await getGsap();
  if (gsap && stageRef.value && !prefersReducedMotion) {
    const { ScrollTrigger } = await import("gsap/ScrollTrigger");
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      stageRef.value,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: stageRef.value, start: "top 82%" },
      },
    );
  }
});

watch(isHoverPaused, (paused) => {
  if (!paused && import.meta.client) {
    ensureTimer();
  }
});

onUnmounted(() => {
  if (timerRafId !== null) cancelAnimationFrame(timerRafId);
  if (import.meta.client) {
    window.removeEventListener("keydown", onWindowKeyDown);
    document.documentElement.classList.remove("scroll-locked");
    const { $lenis } = useNuxtApp();
    ($lenis as { start?: () => void } | undefined)?.start?.();
  }
});
</script>

<style scoped>
/* Smooth FLIP movement when cards rotate in the infinite queue */
@media (prefers-reduced-motion: no-preference) {
  .queue-card-move {
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .queue-card-enter-active {
    transition:
      opacity 0.45s ease,
      transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .queue-card-enter-from {
    opacity: 0;
    transform: translateX(48px) scale(0.94);
  }

  .queue-card-leave-active {
    position: absolute;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s ease;
  }
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-active .relative {
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.4s ease;
}
.modal-fade-leave-active .relative {
  transition:
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.3s ease;
}
.modal-fade-enter-from .relative,
.modal-fade-leave-to .relative {
  transform: scale(0.95) translateY(20px);
  opacity: 0;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: var(--color-text-muted);
}
</style>
