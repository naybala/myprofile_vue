<template>
  <section id="skills" class="section">
    <div class="container">
      <div class="text-center mb-10">
        <span class="section-label">
          <span class="glow-line" />Technical Skills
        </span>
        <h2 class="section-title">
          My Tech<span class="gradient-text"> Arsenal</span>
        </h2>
        <p class="section-subtitle mx-auto">
          A curated set of technologies I use to build robust, scalable
          applications.
        </p>
      </div>

      <!-- Category Tabs + Marquee Pause/Play Control -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-10">
        <div
          class="flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            type="button"
            :class="['skill-tab', activeCategory === tab.id ? 'active' : '']"
            role="tab"
            :aria-selected="activeCategory === tab.id"
            @click="activeCategory = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <button
          type="button"
          class="skill-tab inline-flex items-center gap-1.5 text-xs font-mono"
          :aria-label="isPaused ? 'Play skills marquee' : 'Pause skills marquee'"
          @click="isPaused = !isPaused"
        >
          <svg
            v-if="isPaused"
            class="w-3.5 h-3.5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg
            v-else
            class="w-3.5 h-3.5"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </svg>
          <span>{{ isPaused ? "Play" : "Pause" }}</span>
        </button>
      </div>
    </div>

    <!-- Full-Bleed Edge-Masked Infinite Marquee Tracks -->
    <div
      class="marquee-viewport container relative space-y-5"
      :class="{ 'is-paused': isPaused }"
    >
      <div
        v-for="(row, rowIndex) in marqueeRows"
        :key="`${activeCategory}-${rowIndex}`"
        class="marquee-row overflow-hidden py-2"
      >
        <div
          class="marquee-track flex w-max"
          :class="row.direction === 'right' ? 'marquee-right' : 'marquee-left'"
          :style="{ '--marquee-duration': `${row.duration}s` }"
        >
          <!-- Primary (1) and seamless clone (2) track halves -->
          <div
            v-for="copyIndex in 2"
            :key="`track-${rowIndex}-${copyIndex}`"
            class="marquee-group flex items-stretch gap-4 pr-4"
            :class="{ 'marquee-clone': copyIndex === 2 }"
            :aria-hidden="copyIndex === 2 ? 'true' : undefined"
          >
            <div
              v-for="(item, idx) in row.repeatedItems"
              :key="`${copyIndex}-${rowIndex}-${idx}-${item.name}`"
              :aria-hidden="copyIndex === 1 && idx >= row.baseLength ? 'true' : undefined"
              class="glass-card w-[195px] sm:w-[215px] shrink-0 p-4 flex flex-col justify-between group hover:-translate-y-1.5 transition-transform duration-300 cursor-default"
            >
              <div class="flex items-center gap-3 mb-3">
                <div
                  class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs transition-transform duration-300 group-hover:scale-110"
                  :style="{
                    background: `linear-gradient(135deg, ${item.color}30, ${item.color}10)`,
                    border: `1px solid ${item.color}35`,
                  }"
                >
                  <span :style="{ color: item.color }">{{ item.abbr }}</span>
                </div>
                <div class="min-w-0 flex-1">
                  <p
                    class="text-sm font-semibold truncate"
                    style="color: var(--color-text)"
                  >
                    {{ item.name }}
                  </p>
                  <div class="flex items-center justify-between gap-2 mt-0.5">
                    <span
                      class="text-[10px] font-mono uppercase tracking-wider truncate"
                      style="color: var(--color-text-muted)"
                    >
                      {{ item.categoryLabel }}
                    </span>
                    <span
                      class="text-[10px] font-mono font-semibold shrink-0"
                      :style="{ color: item.color }"
                    >
                      {{ item.level }}%
                    </span>
                  </div>
                </div>
              </div>

              <div
                class="h-1 rounded-full overflow-hidden"
                style="background: var(--color-border)"
              >
                <div
                  class="h-full rounded-full"
                  :style="{
                    width: `${item.level}%`,
                    background: `linear-gradient(90deg, ${item.color}, ${item.color}80)`,
                  }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

interface SkillItem {
  name: string;
  abbr: string;
  color: string;
  level: number;
  categoryLabel: string;
}

const activeCategory = ref("all");
const isPaused = ref(false);

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML5", abbr: "H", color: "#E34F26", level: 95 },
      { name: "CSS3", abbr: "C", color: "#1572B6", level: 90 },
      { name: "Tailwind", abbr: "TW", color: "#38BDF8", level: 92 },
      { name: "JavaScript", abbr: "JS", color: "#F7DF1E", level: 88 },
      { name: "TypeScript", abbr: "TS", color: "#3178C6", level: 85 },
      { name: "Vue.js", abbr: "V", color: "#42B883", level: 90 },
      { name: "Nuxt.js", abbr: "N", color: "#00DC82", level: 88 },
      { name: "React", abbr: "R", color: "#61DAFB", level: 78 },
      { name: "Next.js", abbr: "NX", color: "#6366F1", level: 72 },
      { name: "Svelte.js", abbr: "SV", color: "#FF3E00", level: 72 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "PHP", abbr: "PHP", color: "#777BB4", level: 92 },
      { name: "Laravel", abbr: "Laravel", color: "#FF2D20", level: 95 },
      { name: "Node.js", abbr: "Node", color: "#339933", level: 85 },
      { name: "NestJS", abbr: "Nest", color: "#E0234E", level: 80 },
      { name: "ExpressJs", abbr: "Express", color: "#339933", level: 90 },
    ],
  },
  {
    id: "database",
    label: "Database",
    skills: [
      { name: "MySQL", abbr: "MySQL", color: "#4479A1", level: 92 },
      { name: "PostgreSQL", abbr: "Postgres", color: "#336791", level: 88 },
      { name: "MongoDB", abbr: "Mongoose", color: "#4479A1", level: 92 },
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    skills: [
      { name: "Docker", abbr: "Docker", color: "#2496ED", level: 88 },
      { name: "Nginx", abbr: "Nginx", color: "#009639", level: 85 },
      { name: "Linux", abbr: "Linux", color: "#FCC624", level: 82 },
      { name: "GitHub Actions", abbr: "GA", color: "#2088FF", level: 78 },
      { name: "PM2", abbr: "PM2", color: "#2B037A", level: 85 },
      { name: "Supervisor", abbr: "SUP", color: "#00B0FF", level: 80 },
    ],
  },
];

const filterTabs = computed(() => [
  { id: "all", label: "All Stack" },
  ...categories.map((c) => ({ id: c.id, label: c.label })),
]);

const toItems = (cats: typeof categories): SkillItem[] =>
  cats.flatMap((cat) =>
    cat.skills.map((s) => ({
      ...s,
      categoryLabel: cat.label,
    })),
  );

// Ensure each marquee half is wide enough for ultra-wide screens before looping
const buildRow = (
  items: SkillItem[],
  direction: "left" | "right",
  secondsPerCard = 2.8,
) => {
  const minCardsPerHalf = 10;
  const repeats = Math.max(1, Math.ceil(minCardsPerHalf / items.length));
  const repeatedItems: SkillItem[] = [];
  for (let i = 0; i < repeats; i++) {
    repeatedItems.push(...items);
  }
  return {
    direction,
    baseLength: items.length,
    repeatedItems,
    duration: Math.max(18, Math.round(repeatedItems.length * secondsPerCard)),
  };
};

const marqueeRows = computed(() => {
  if (activeCategory.value === "all") {
    // Two counter-scrolling rows covering Frontend and Backend/Database/DevOps
    const rowOne = toItems(categories.filter((c) => c.id === "frontend"));
    const rowTwo = toItems(categories.filter((c) => c.id !== "frontend"));
    return [
      buildRow(rowOne, "left", 3.2),
      buildRow(rowTwo, "right", 2.9),
    ];
  }

  const selected = categories.filter((c) => c.id === activeCategory.value);
  return [buildRow(toItems(selected), "left", 3.0)];
});
</script>

<style scoped>
.marquee-viewport {
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 7%,
    black 93%,
    transparent
  );
  mask-image: linear-gradient(
    to right,
    transparent,
    black 7%,
    black 93%,
    transparent
  );
}

@media (prefers-reduced-motion: no-preference) {
  .marquee-left {
    animation: marquee-scroll-left var(--marquee-duration, 32s) linear infinite;
  }

  .marquee-right {
    animation: marquee-scroll-right var(--marquee-duration, 34s) linear infinite;
  }

  .marquee-row:hover .marquee-track,
  .marquee-row:focus-within .marquee-track,
  .marquee-viewport.is-paused .marquee-track {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-viewport {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    width: 100%;
  }

  .marquee-clone {
    display: none;
  }

  .marquee-group {
    flex-wrap: wrap;
    justify-content: center;
    padding-right: 0;
    width: 100%;
  }

  /* Hide repeated filler cards when static */
  .marquee-group > [aria-hidden="true"] {
    display: none;
  }
}

@keyframes marquee-scroll-left {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marquee-scroll-right {
  0% {
    transform: translate3d(-50%, 0, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}
</style>
