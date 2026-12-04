<template>
  <div
    ref="fanContainerRef"
    class="relative flex flex-col items-center will-change-transform"
    :class="isDragging ? 'z-40' : 'z-20'"
    :style="{ transform: `translate3d(${posX}px, ${posY}px, 0)` }"
  >
    <!-- Draggable Fan Assembly (grab anywhere on head/stand; clicks toggle or use button) -->
    <div
      ref="dragHandleRef"
      role="button"
      tabindex="0"
      aria-label="Draggable air fan. Drag anywhere with pointer or use arrow keys to move up, down, left, or right. Press R or Home to reset position."
      class="drag-handle relative flex flex-col items-center rounded-2xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
      :class="{ 'is-dragging': isDragging }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @lostpointercapture="onLostPointerCapture"
      @keydown="onKeyDown"
    >
      <!-- Aimed Fan Head + Wind Streamlines -->
      <div
        class="relative z-10 flex flex-col items-center"
        :class="{ 'fan-running': modelValue && !isDragging }"
      >
        <!-- Aimed wrapper flips horizontally when fan is right of card and pitches toward card -->
        <div
          class="relative transition-transform duration-200 ease-out"
          :style="headAimStyle"
        >
          <!-- Wind Streamlines blowing from fan grille toward the card -->
          <div
            class="pointer-events-none absolute left-[74%] top-2 sm:top-4 w-28 sm:w-44 h-36 overflow-visible z-0 transition-opacity duration-500"
            :class="modelValue ? 'opacity-100' : 'opacity-0'"
            aria-hidden="true"
          >
            <svg class="w-full h-full overflow-visible" viewBox="0 0 180 140" fill="none">
              <path
                v-for="(stream, idx) in windStreams"
                :key="idx"
                :d="stream.d"
                stroke="var(--color-primary)"
                :stroke-opacity="Math.min(0.95, stream.opacity * streamOpacityScale)"
                :stroke-width="stream.width * streamWidthScale"
                stroke-linecap="round"
                stroke-dasharray="28 18"
                class="wind-stream"
                :style="{
                  animationDuration: `${(stream.duration * streamDurationScale).toFixed(2)}s`,
                  animationDelay: `${stream.delay}s`,
                  animationPlayState: modelValue ? 'running' : 'paused',
                }"
              />
            </svg>
          </div>

          <!-- Fan Head / Grille Cage -->
          <div
            class="group relative w-[96px] h-[96px] sm:w-[144px] sm:h-[144px] rounded-full transition-transform duration-200"
            :class="isDragging ? 'scale-[1.04]' : 'hover:scale-[1.03]'"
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
          </div>
        </div>

        <!-- Fan Neck -->
        <div
          class="w-3 sm:w-4 h-7 sm:h-10 -mt-1 border-x border-slate-600/50"
          style="background: linear-gradient(90deg, #1e293b, #475569, #1e293b)"
          aria-hidden="true"
        />

        <!-- Fan Pedestal Base + Power Toggle + Speed 1/2/3 + Optional Reset -->
        <div
          class="px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-2xl border shadow-lg flex flex-wrap items-center justify-center gap-1.5 backdrop-blur-md"
          style="
            background: var(--color-surface);
            border-color: var(--color-border);
          "
        >
          <button
            type="button"
            data-fan-control
            class="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase cursor-pointer transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
            :aria-label="modelValue ? 'Turn fan off' : 'Turn fan on'"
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
            <span>{{ modelValue ? "On" : "Off" }}</span>
          </button>

          <!-- Speed Selector: 1 | 2 | 3 -->
          <div
            class="inline-flex items-center rounded-xl p-0.5 border"
            style="
              background: var(--color-surface-2);
              border-color: var(--color-border);
            "
            role="group"
            aria-label="Fan speed"
          >
            <button
              v-for="lvl in ([1, 2, 3] as const)"
              :key="lvl"
              type="button"
              data-fan-control
              class="w-5 h-5 sm:w-6 sm:h-6 rounded-lg text-[10px] sm:text-[11px] font-mono font-bold flex items-center justify-center cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :style="
                speed === lvl && modelValue
                  ? {
                      background: 'var(--color-primary)',
                      color: '#050816',
                      boxShadow: '0 0 10px color-mix(in srgb, var(--color-primary) 45%, transparent)',
                    }
                  : speed === lvl
                    ? {
                        background: 'color-mix(in srgb, var(--color-primary) 20%, transparent)',
                        color: 'var(--color-primary)',
                      }
                    : {
                        color: 'var(--color-text-muted)',
                      }
              "
              :aria-pressed="speed === lvl"
              :aria-label="`Fan speed ${lvl}`"
              :title="`Speed ${lvl}`"
              @click="selectSpeed(lvl)"
            >
              {{ lvl }}
            </button>
          </div>

          <button
            v-if="hasMoved"
            type="button"
            data-fan-control
            class="w-6 h-6 rounded-lg flex items-center justify-center border cursor-pointer transition-colors duration-200 hover:text-primary"
            style="
              background: var(--color-surface-2);
              border-color: var(--color-border);
              color: var(--color-text-muted);
            "
            aria-label="Reset fan position"
            title="Reset fan position"
            @click="resetPosition"
          >
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Subtle drag hint -->
    <p
      class="mt-2 text-[10px] font-mono tracking-wider uppercase transition-opacity duration-300 pointer-events-none"
      :class="isDragging ? 'opacity-30' : 'opacity-60'"
      style="color: var(--color-text-muted)"
    >
      Move fan
    </p>

    <div class="sr-only" aria-live="polite">{{ announcement }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    speed?: 1 | 2 | 3;
    aimX?: number;
    aimY?: number;
  }>(),
  {
    speed: 2,
    aimX: 1,
    aimY: 0,
  },
);

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "update:speed", value: 1 | 2 | 3): void;
  (e: "moved", rect: { centerX: number; centerY: number }): void;
}>();

const fanContainerRef = ref<HTMLElement | null>(null);
const dragHandleRef = ref<HTMLElement | null>(null);

const posX = ref(0);
const posY = ref(0);
const isDragging = ref(false);
const announcement = ref("");

let startPointerX = 0;
let startPointerY = 0;
let dragOriginX = 0;
let dragOriginY = 0;
let didMoveDrag = false;
let announceTimer: ReturnType<typeof setTimeout> | null = null;

const bladeAngle = ref(18);
const spinVelocity = ref(0);
let rafId: number | null = null;
let prefersReducedMotion = false;

const MAX_SPIN_BY_SPEED: Record<1 | 2 | 3, number> = {
  1: 9,
  2: 17,
  3: 26,
};

const streamDurationScale = computed(() =>
  props.speed === 1 ? 1.45 : props.speed === 3 ? 0.62 : 1,
);
const streamOpacityScale = computed(() =>
  props.speed === 1 ? 0.65 : props.speed === 3 ? 1.35 : 1,
);
const streamWidthScale = computed(() =>
  props.speed === 1 ? 0.85 : props.speed === 3 ? 1.25 : 1,
);

const windStreams = [
  { d: "M 0 22 Q 45 12, 95 24 T 175 18", opacity: 0.45, width: 2, duration: 1.15, delay: 0 },
  { d: "M 4 54 Q 52 44, 102 58 T 180 48", opacity: 0.6, width: 2.4, duration: 0.95, delay: -0.35 },
  { d: "M 0 86 Q 48 96, 98 82 T 176 92", opacity: 0.45, width: 2, duration: 1.25, delay: -0.7 },
  { d: "M 8 118 Q 56 108, 108 118 T 172 110", opacity: 0.3, width: 1.6, duration: 1.4, delay: -0.5 },
];

const hasMoved = computed(() => Math.abs(posX.value) > 2 || Math.abs(posY.value) > 2);

// Aim the fan head horizontally & vertically toward the card while staying upright
const headAimStyle = computed(() => {
  const facingLeft = props.aimX < 0;
  const absX = Math.max(24, Math.abs(props.aimX));
  const pitchDeg = Math.max(-32, Math.min(32, (Math.atan2(props.aimY, absX) * 180) / Math.PI));
  return {
    transform: `${facingLeft ? "scaleX(-1) " : ""}rotate(${pitchDeg.toFixed(1)}deg)`,
  };
});

const blurOpacity = computed(() =>
  Math.min(0.28, (spinVelocity.value / MAX_SPIN_BY_SPEED[3]) * 0.28).toFixed(3),
);

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

const announce = (msg: string) => {
  announcement.value = msg;
  if (announceTimer) clearTimeout(announceTimer);
  announceTimer = setTimeout(() => {
    announcement.value = "";
  }, 1000);
};

const emitCenter = () => {
  const el = fanContainerRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  // Head center is roughly upper 45% of container
  emit("moved", {
    centerX: rect.left + rect.width / 2,
    centerY: rect.top + rect.height * 0.4,
  });
};

// Clamp fan translation so it stays reachable anywhere inside the viewport
const moveToClamped = (nextX: number, nextY: number) => {
  const el = fanContainerRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const restLeft = rect.left - posX.value;
  const restTop = rect.top - posY.value;

  const minX = 8 - restLeft;
  const maxX = Math.max(minX, window.innerWidth - rect.width - 8 - restLeft);
  const minY = 72 - restTop;
  const maxY = Math.max(minY, window.innerHeight - rect.height - 8 - restTop);

  posX.value = clamp(nextX, minX, maxX);
  posY.value = clamp(nextY, minY, maxY);

  nextTick(emitCenter);
};

const toggle = () => {
  emit("update:modelValue", !props.modelValue);
};

const selectSpeed = (lvl: 1 | 2 | 3) => {
  emit("update:speed", lvl);
  if (!props.modelValue) {
    emit("update:modelValue", true);
  }
  announce(`Fan speed ${lvl}`);
};

const resetPosition = () => {
  posX.value = 0;
  posY.value = 0;
  announce("Fan returned to default position");
  nextTick(emitCenter);
};

const onPointerDown = (e: PointerEvent) => {
  if (e.button !== 0) return;
  const target = e.target as HTMLElement | null;
  if (target?.closest("[data-fan-control]")) return;

  const handle = dragHandleRef.value;
  if (!handle) return;

  isDragging.value = true;
  didMoveDrag = false;
  startPointerX = e.clientX;
  startPointerY = e.clientY;
  dragOriginX = posX.value;
  dragOriginY = posY.value;
  handle.setPointerCapture(e.pointerId);
};

const onPointerMove = (e: PointerEvent) => {
  const handle = dragHandleRef.value;
  if (!isDragging.value || !handle?.hasPointerCapture(e.pointerId)) return;

  const dx = e.clientX - startPointerX;
  const dy = e.clientY - startPointerY;
  if (Math.hypot(dx, dy) > 4) {
    didMoveDrag = true;
  }
  moveToClamped(dragOriginX + dx, dragOriginY + dy);
};

const finishDrag = () => {
  if (!isDragging.value) return;
  isDragging.value = false;
  if (!didMoveDrag) {
    toggle();
  }
};

const onPointerUp = (e: PointerEvent) => {
  const handle = dragHandleRef.value;
  if (handle?.hasPointerCapture(e.pointerId)) {
    handle.releasePointerCapture(e.pointerId);
  }
  finishDrag();
};

const onPointerCancel = () => {
  isDragging.value = false;
};

const onLostPointerCapture = () => {
  isDragging.value = false;
};

const onKeyDown = (e: KeyboardEvent) => {
  const target = e.target as HTMLElement | null;
  if (target?.closest("[data-fan-control]")) return;

  const step = 20;
  let handled = true;

  switch (e.key) {
    case "ArrowLeft":
      moveToClamped(posX.value - step, posY.value);
      announce("Fan moved left");
      break;
    case "ArrowRight":
      moveToClamped(posX.value + step, posY.value);
      announce("Fan moved right");
      break;
    case "ArrowUp":
      moveToClamped(posX.value, posY.value - step);
      announce("Fan moved up");
      break;
    case "ArrowDown":
      moveToClamped(posX.value, posY.value + step);
      announce("Fan moved down");
      break;
    case "r":
    case "R":
    case "Home":
      resetPosition();
      break;
    case "1":
      selectSpeed(1);
      break;
    case "2":
      selectSpeed(2);
      break;
    case "3":
      selectSpeed(3);
      break;
    case " ":
    case "Enter":
      toggle();
      break;
    default:
      handled = false;
  }

  if (handled) e.preventDefault();
};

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

  const targetSpeed = props.modelValue ? MAX_SPIN_BY_SPEED[props.speed] : 0;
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

const onResize = () => {
  moveToClamped(posX.value, posY.value);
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
  window.addEventListener("resize", onResize, { passive: true });
  emitCenter();
});

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (announceTimer) clearTimeout(announceTimer);
  if (import.meta.client) {
    window.removeEventListener("resize", onResize);
  }
});

defineExpose({ emitCenter });
</script>

<style scoped>
.drag-handle {
  cursor: grab;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
}

.drag-handle.is-dragging {
  cursor: grabbing;
}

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
