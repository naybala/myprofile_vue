<template>
  <div class="relative flex flex-col items-center select-none">
    <!-- Wind Streamlines blowing rightward toward the employee card -->
    <div
      class="pointer-events-none absolute left-[72%] top-6 sm:top-8 w-28 sm:w-44 h-40 overflow-visible z-0 transition-opacity duration-500"
      :class="modelValue ? 'opacity-100' : 'opacity-0'"
      aria-hidden="true"
    >
      <svg class="w-full h-full overflow-visible" viewBox="0 0 180 140" fill="none">
        <path
          v-for="(stream, idx) in windStreams"
          :key="idx"
          :d="stream.d"
          stroke="var(--color-primary)"
          :stroke-opacity="stream.opacity"
          :stroke-width="stream.width"
          stroke-linecap="round"
          stroke-dasharray="28 18"
          class="wind-stream"
          :style="{
            animationDuration: `${stream.duration}s`,
            animationDelay: `${stream.delay}s`,
            animationPlayState: modelValue ? 'running' : 'paused',
          }"
        />
      </svg>
    </div>

    <!-- Fan Assembly (clickable cage + stand) -->
    <div
      class="relative z-10 flex flex-col items-center"
      :class="{ 'fan-running': modelValue }"
    >
      <!-- Fan Head / Grille Cage -->
      <button
        type="button"
        class="group relative w-[96px] h-[96px] sm:w-[144px] sm:h-[144px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
        :aria-pressed="modelValue"
        :aria-label="modelValue ? 'Turn air fan off' : 'Turn air fan on'"
        :title="modelValue ? 'Click to turn fan OFF' : 'Click to turn fan ON'"
        @click="toggle"
      >
        <!-- Soft aura behind fan when ON -->
        <span
          class="pointer-events-none absolute -inset-2 rounded-full blur-xl transition-opacity duration-500"
          :class="modelValue ? 'opacity-35' : 'opacity-0'"
          style="background: var(--color-primary)"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 160 160"
          class="w-full h-full overflow-visible drop-shadow-xl"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="fanHousingGrad" cx="45%" cy="38%" r="65%">
              <stop offset="0%" stop-color="#334155" />
              <stop offset="65%" stop-color="#1e293b" />
              <stop offset="100%" stop-color="#0f172a" />
            </radialGradient>
            <linearGradient id="fanBladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.95" />
              <stop offset="55%" stop-color="#cbd5e1" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#64748b" stop-opacity="0.85" />
            </linearGradient>
            <linearGradient id="cageMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e2e8f0" />
              <stop offset="50%" stop-color="#94a3b8" />
              <stop offset="100%" stop-color="#475569" />
            </linearGradient>
          </defs>

          <!-- Outer fan rim -->
          <circle
            cx="80"
            cy="80"
            r="74"
            fill="url(#fanHousingGrad)"
            stroke="url(#cageMetal)"
            stroke-width="4"
          />

          <!-- Inner recessed shroud -->
          <circle
            cx="80"
            cy="80"
            r="66"
            fill="#0b1120"
            stroke="rgba(255,255,255,0.08)"
            stroke-width="1.5"
          />

          <!-- Spinning Rotor Blades -->
          <g :transform="`rotate(${bladeAngle.toFixed(1)} 80 80)`">
            <g v-for="deg in [0, 90, 180, 270]" :key="deg" :transform="`rotate(${deg} 80 80)`">
              <path
                d="M80 80 C72 60, 56 32, 74 22 C90 14, 102 36, 92 60 C89 68, 84 75, 80 80 Z"
                fill="url(#fanBladeGrad)"
                stroke="rgba(255,255,255,0.28)"
                stroke-width="1"
              />
            </g>
            <!-- Motion blur ring when spinning fast -->
            <circle
              cx="80"
              cy="80"
              r="54"
              fill="none"
              stroke="var(--color-primary)"
              stroke-width="12"
              :stroke-opacity="blurOpacity"
              stroke-dasharray="40 24"
            />
          </g>

          <!-- Protective Wire Grille Spokes -->
          <g stroke="rgba(203, 213, 225, 0.32)" stroke-width="1.2">
            <line x1="80" y1="10" x2="80" y2="150" />
            <line x1="10" y1="80" x2="150" y2="80" />
            <line x1="30" y1="30" x2="130" y2="130" />
            <line x1="130" y1="30" x2="30" y2="130" />
          </g>

          <!-- Concentric Grille Rings -->
          <circle cx="80" cy="80" r="54" fill="none" stroke="rgba(226, 232, 240, 0.28)" stroke-width="1.4" />
          <circle cx="80" cy="80" r="38" fill="none" stroke="rgba(226, 232, 240, 0.28)" stroke-width="1.4" />
          <circle cx="80" cy="80" r="22" fill="none" stroke="rgba(226, 232, 240, 0.35)" stroke-width="1.4" />

          <!-- Center Motor Cap -->
          <circle
            cx="80"
            cy="80"
            r="16"
            fill="#0f172a"
            stroke="url(#cageMetal)"
            stroke-width="2.5"
          />
          <circle
            cx="80"
            cy="80"
            r="7"
            :fill="modelValue ? 'var(--color-primary)' : '#475569'"
            class="transition-colors duration-300"
          />
        </svg>
      </button>

      <!-- Fan Neck -->
      <div
        class="w-3 sm:w-4 h-7 sm:h-10 -mt-1 border-x border-slate-600/50"
        style="background: linear-gradient(90deg, #1e293b, #475569, #1e293b)"
        aria-hidden="true"
      />

      <!-- Fan Pedestal Base + Tactile Power Toggle Switch -->
      <div
        class="px-2.5 sm:px-3.5 py-2 rounded-2xl border shadow-lg flex flex-col items-center gap-1.5 backdrop-blur-md"
        style="
          background: var(--color-surface);
          border-color: var(--color-border);
        "
      >
        <button
          type="button"
          class="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-xl text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase cursor-pointer transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          :style="
            modelValue
              ? {
                  background: 'color-mix(in srgb, var(--color-primary) 16%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--color-primary) 55%, transparent)',
                  color: 'var(--color-primary)',
                }
              : {
                  background: 'var(--color-surface-2)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }
          "
          :aria-pressed="modelValue"
          @click="toggle"
        >
          <span
            class="w-2 h-2 rounded-full transition-all duration-300"
            :class="modelValue ? 'animate-pulse' : ''"
            :style="{
              background: modelValue ? 'var(--color-primary)' : '#64748b',
              boxShadow: modelValue ? '0 0 8px var(--color-primary)' : 'none',
            }"
          />
          <span>{{ modelValue ? "Fan On" : "Fan Off" }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from "vue";

const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();

const toggle = () => {
  emit("update:modelValue", !props.modelValue);
};

const bladeAngle = ref(18);
const spinVelocity = ref(0);
let rafId: number | null = null;
let prefersReducedMotion = false;

const MAX_SPIN_SPEED = 18; // degrees per frame at 60fps

const windStreams = [
  { d: "M 0 22 Q 45 12, 95 24 T 175 18", opacity: 0.45, width: 2, duration: 1.15, delay: 0 },
  { d: "M 4 54 Q 52 44, 102 58 T 180 48", opacity: 0.6, width: 2.4, duration: 0.95, delay: -0.35 },
  { d: "M 0 86 Q 48 96, 98 82 T 176 92", opacity: 0.45, width: 2, duration: 1.25, delay: -0.7 },
  { d: "M 8 118 Q 56 108, 108 118 T 172 110", opacity: 0.3, width: 1.6, duration: 1.4, delay: -0.5 },
];

const blurOpacity = computed(() =>
  Math.min(0.22, (spinVelocity.value / MAX_SPIN_SPEED) * 0.22).toFixed(3),
);

const stepSpin = () => {
  if (prefersReducedMotion) {
    spinVelocity.value = props.modelValue ? 1.5 : 0;
    if (props.modelValue) {
      bladeAngle.value = (bladeAngle.value + 1.2) % 360;
      rafId = requestAnimationFrame(stepSpin);
    } else {
      rafId = null;
    }
    return;
  }

  const targetSpeed = props.modelValue ? MAX_SPIN_SPEED : 0;
  // Smooth motor ramp-up & coast-down inertia
  const accel = props.modelValue ? 0.06 : 0.032;
  spinVelocity.value += (targetSpeed - spinVelocity.value) * accel;

  if (!props.modelValue && spinVelocity.value < 0.08) {
    spinVelocity.value = 0;
    rafId = null;
    return;
  }

  bladeAngle.value = (bladeAngle.value + spinVelocity.value) % 360;
  rafId = requestAnimationFrame(stepSpin);
};

const ensureSpinLoop = () => {
  if (rafId === null) {
    rafId = requestAnimationFrame(stepSpin);
  }
};

watch(
  () => props.modelValue,
  (on) => {
    if (!import.meta.client) return;
    if (on || spinVelocity.value > 0) {
      ensureSpinLoop();
    }
  },
);

onMounted(() => {
  if (!import.meta.client) return;
  prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (props.modelValue) {
    ensureSpinLoop();
  }
});

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
});
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .wind-stream {
    animation-name: wind-flow;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }

  .fan-running {
    animation: fan-hum 0.16s ease-in-out infinite alternate;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wind-stream {
    stroke-dasharray: 10 8;
  }
}

@keyframes wind-flow {
  0% {
    stroke-dashoffset: 92;
    transform: translateX(-6px);
  }
  100% {
    stroke-dashoffset: 0;
    transform: translateX(16px);
  }
}

@keyframes fan-hum {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(0.6px, -0.6px, 0);
  }
}
</style>
