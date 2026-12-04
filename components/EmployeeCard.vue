<template>
  <div
    ref="stageRef"
    class="relative flex flex-col items-center justify-start select-none pt-20 pb-4"
  >
    <!-- Ambient backglow synced with active theme color -->
    <div
      class="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-64 h-72 rounded-full bg-primary/15 blur-3xl -z-10"
      aria-hidden="true"
    />

    <!-- Dynamic SVG Lanyard Strap connecting top anchor to the card clip -->
    <svg
      class="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 overflow-visible z-10"
      width="320"
      height="140"
      viewBox="0 0 320 140"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lanyardFabric" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="22%" stop-color="#1e293b" />
          <stop offset="50%" stop-color="#334155" />
          <stop offset="78%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="metalClip" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f1f5f9" />
          <stop offset="50%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#475569" />
        </linearGradient>
      </defs>

      <!-- Subtle drop shadow behind strap -->
      <path
        :d="strapPath"
        fill="none"
        stroke="rgba(0, 0, 0, 0.35)"
        stroke-width="34"
        stroke-linecap="round"
        transform="translate(3, 6)"
      />

      <!-- Main woven lanyard strap -->
      <path
        :d="strapPath"
        fill="none"
        stroke="url(#lanyardFabric)"
        stroke-width="30"
        stroke-linecap="butt"
      />

      <!-- Accent side stitching lines along the strap -->
      <path
        :d="strapPath"
        fill="none"
        stroke="var(--color-primary)"
        stroke-opacity="0.45"
        stroke-width="31"
        stroke-dasharray="2 6"
      />
      <path
        :d="strapPath"
        fill="none"
        stroke="url(#lanyardFabric)"
        stroke-width="25"
      />

      <!-- Lanyard brand text along the curve -->
      <path id="lanyardTextPath" :d="strapTextPath" fill="none" />
      <text
        fill="#e2e8f0"
        font-size="7.5"
        font-weight="700"
        letter-spacing="1.4"
        font-family="JetBrains Mono, monospace"
        opacity="0.9"
      >
        <textPath href="#lanyardTextPath" startOffset="50%" text-anchor="middle">
          NAY BA LA
        </textPath>
      </text>

      <!-- Top ceiling anchor clamp -->
      <rect
        x="141"
        y="-6"
        width="38"
        height="12"
        rx="4"
        fill="#1e293b"
        stroke="rgba(255,255,255,0.15)"
        stroke-width="1"
      />
    </svg>

    <!-- Draggable Hanging Card Wrapper -->
    <div
      ref="cardWrapperRef"
      class="relative z-20 will-change-transform"
      :style="wrapperStyle"
    >
      <!-- Metal Clasp & Swivel Ring attached to top of card -->
      <div
        class="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
        aria-hidden="true"
      >
        <!-- Strap crimp buckle -->
        <div
          class="w-9 h-4 rounded-t-sm border border-slate-400/50 shadow-md flex items-center justify-center"
          style="background: linear-gradient(135deg, #e2e8f0, #64748b)"
        >
          <div class="w-5 h-1 rounded-full bg-slate-800/40" />
        </div>
        <!-- Swivel collar -->
        <div
          class="w-3.5 h-2.5 border-x border-slate-500/60"
          style="background: linear-gradient(90deg, #cbd5e1, #94a3b8, #475569)"
        />
        <!-- Metal hook ring passing into card slot -->
        <div
          class="w-4 h-5 rounded-full border-[3px] border-slate-300 shadow-sm -mt-0.5"
          style="box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.5)"
        />
      </div>

      <!-- Accessible Drag Handle + Badge Body -->
      <div
        ref="cardRef"
        role="button"
        tabindex="0"
        aria-label="Draggable employee ID card for Nay Ba La. Drag with pointer or press arrow keys to tilt and move, press R or Space to reset position."
        class="employee-badge drag-handle group relative w-[232px] xs:w-[268px] sm:w-[304px] rounded-[22px] bg-[#f8fafc] text-slate-900 shadow-2xl border border-slate-200/90 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
        :class="{ 'is-dragging': isDragging }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerCancel"
        @lostpointercapture="onLostPointerCapture"
        @keydown="onKeyDown"
      >
        <!-- Dynamic holographic specular sheen -->
        <div
          class="pointer-events-none absolute inset-0 z-30 transition-opacity duration-200"
          :style="sheenStyle"
          aria-hidden="true"
        />

        <!-- Top Lanyard Punch Slot -->
        <div class="flex justify-center pt-3.5 pb-1.5">
          <div
            class="w-14 h-3 rounded-full bg-slate-800/90 border border-slate-300 shadow-inner"
            aria-hidden="true"
          />
        </div>

        <!-- Card Inner Padding -->
        <div class="px-4 pb-3 pt-1">
          <!-- Top Metadata Row -->
          <div class="flex items-center justify-between gap-2 mb-2">
            <span
              class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider uppercase text-slate-950"
              style="background: var(--color-primary)"
            >
              ID < NBL-153808 >
            </span>
            <div class="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-slate-600">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>FULL STACK</span>
            </div>
          </div>

          <!-- Heavy Editorial Role Title -->
          <div class="relative text-center mb-2">
            <p
              class="text-[26px] xs:text-[31px] sm:text-[36px] font-black tracking-tighter leading-none text-slate-900 uppercase select-none"
            >
              DEVELOPER
            </p>
          </div>

          <!-- Portrait Frame + Vertical Side Rail -->
          <div class="relative flex items-stretch gap-1.5">
            <!-- Technical Crosshair Photo Box -->
            <div
              class="relative flex-1 h-[205px] xs:h-[235px] sm:h-[268px] rounded-xl overflow-hidden border border-slate-300/90 bg-slate-100"
            >
              <!-- Studio backdrop grid + theme radial glow -->
              <div
                class="absolute inset-0"
                style="
                  background:
                    radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--color-primary) 22%, transparent) 0%, transparent 72%),
                    linear-gradient(180deg, #e2e8f0 0%, #f8fafc 55%, #e2e8f0 100%);
                "
                aria-hidden="true"
              />
              <div
                class="absolute inset-0 opacity-35"
                style="
                  background-image:
                    linear-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(15, 23, 42, 0.08) 1px, transparent 1px);
                  background-size: 20px 20px;
                "
                aria-hidden="true"
              />

              <!-- Corner registration marks -->
              <span class="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-slate-900/40 z-10" aria-hidden="true" />
              <span class="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-slate-900/40 z-10" aria-hidden="true" />
              <span class="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-slate-900/40 z-10" aria-hidden="true" />
              <span class="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-slate-900/40 z-10" aria-hidden="true" />

              <!-- Portrait Image -->
              <img
                src="/myProfile.png"
                alt="Nay Ba La — Full Stack Web Developer"
                draggable="false"
                loading="eager"
                fetchpriority="high"
                class="pointer-events-none relative z-10 w-full h-full object-cover object-[56%_14%] scale-[1.28] translate-y-2 contrast-[1.03] drop-shadow-md"
              />

              <!-- Angled Nameplate Banner -->
              <div
                class="absolute bottom-3 left-1/2 -translate-x-1/2 -rotate-2 z-20 w-[86%] bg-white/95 backdrop-blur-sm border border-slate-900/15 px-3 py-1.5 rounded-md shadow-md text-center"
              >
                <p class="text-xs sm:text-[13px] font-black tracking-[0.16em] text-slate-900 uppercase">
                  NAY BA LA
                </p>
              </div>
            </div>

            <!-- Vertical Side Specialization Strip -->
            <div
              class="w-6 rounded-lg border border-slate-200 bg-slate-100/90 flex items-center justify-center py-2"
              aria-hidden="true"
            >
              <span
                class="text-[9px] font-mono font-bold tracking-[0.22em] text-slate-700 uppercase whitespace-nowrap"
                style="writing-mode: vertical-rl; transform: rotate(180deg)"
              >
                WEB · API · DEVOPS
              </span>
            </div>
          </div>
        </div>

        <!-- Bottom Dark Footer Strip -->
        <div
          class="bg-[#0f172a] text-white px-4 py-3 flex items-center justify-between gap-3 border-t-2"
          style="border-top-color: var(--color-primary)"
        >
          <div>
            <p class="text-sm sm:text-base font-black tracking-wider uppercase leading-none">
              PORTFOLIO
            </p>
            <p class="text-[9px] font-mono text-slate-400 mt-1">
              YANGON · 4+ YRS EXP
            </p>
          </div>

          <!-- Decorative mini barcode & badge seal -->
          <div class="flex items-center gap-2" aria-hidden="true">
            <div class="flex items-end gap-[2px] h-5 opacity-75">
              <span class="w-[2px] h-5 bg-slate-300" />
              <span class="w-[1px] h-3.5 bg-slate-400" />
              <span class="w-[3px] h-5 bg-slate-200" />
              <span class="w-[1px] h-4 bg-slate-400" />
              <span class="w-[2px] h-5 bg-slate-300" />
              <span class="w-[1px] h-3 bg-slate-400" />
              <span class="w-[2px] h-5 bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Subtle Interactive Hint -->
    <div
      class="mt-5 flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase transition-opacity duration-300"
      :class="isDragging ? 'opacity-30' : 'opacity-70'"
      style="color: var(--color-text-muted)"
    >
      <svg
        class="w-3.5 h-3.5 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
        />
      </svg>
      <span>Grab &amp; drag badge</span>
    </div>

    <!-- Screen reader live announcement for keyboard movement -->
    <div class="sr-only" aria-live="polite">{{ announcement }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from "vue";

const props = withDefaults(
  defineProps<{
    windOn?: boolean;
    windDirX?: number;
    windDirY?: number;
    windPower?: number;
  }>(),
  {
    windOn: false,
    windDirX: 1,
    windDirY: 0,
    windPower: 1,
  },
);

const stageRef = ref<HTMLElement | null>(null);
const cardWrapperRef = ref<HTMLElement | null>(null);
const cardRef = ref<HTMLElement | null>(null);

// Resting tilt matches a natural hanging badge
const REST_ROTATE = -3;
const MAX_OFFSET_X = 180;
const MAX_OFFSET_Y = 140;

const posX = ref(0);
const posY = ref(0);
const rotateZ = ref(REST_ROTATE);
const rotateX = ref(0);
const rotateY = ref(0);
const isDragging = ref(false);
const announcement = ref("");

let startPointerX = 0;
let startPointerY = 0;
let dragOriginX = 0;
let dragOriginY = 0;
let targetX = 0;
let targetY = 0;
let velX = 0;
let velY = 0;
let prevX = 0;
let windStrength = 0;
let windTime = 0;
let rafId: number | null = null;
let prefersReducedMotion = false;
let announceTimer: ReturnType<typeof setTimeout> | null = null;

const clamp = (val: number, min: number, max: number) =>
  Math.max(min, Math.min(max, val));

const announce = (msg: string) => {
  announcement.value = msg;
  if (announceTimer) clearTimeout(announceTimer);
  announceTimer = setTimeout(() => {
    announcement.value = "";
  }, 1000);
};

// Damped spring animation loop for smooth pendulum swing, wind float & snap-back
const stepPhysics = () => {
  // Ramp wind strength smoothly to match fan spin-up / coast-down
  const targetWind = props.windOn ? 1 : 0;
  const windRate = props.windOn ? 0.045 : 0.03;
  windStrength += (targetWind - windStrength) * windRate;
  if (!props.windOn && windStrength < 0.005) windStrength = 0;
  windTime += 0.014 + 0.009 * Math.min(2, windStrength * props.windPower);

  if (isDragging.value) {
    // Follow cursor closely with slight lag for natural weight
    const lerp = prefersReducedMotion ? 1 : 0.38;
    const nextX = posX.value + (targetX - posX.value) * lerp;
    const nextY = posY.value + (targetY - posY.value) * lerp;

    const dx = nextX - prevX;
    prevX = nextX;
    posX.value = nextX;
    posY.value = nextY;

    if (!prefersReducedMotion) {
      // Pendulum angle from horizontal velocity + displacement from top anchor
      const desiredRot = clamp(-posX.value * 0.1 + dx * 0.75, -24, 24);
      rotateZ.value += (desiredRot - rotateZ.value) * 0.25;
      rotateY.value = clamp(posX.value * 0.08, -14, 14);
      rotateX.value = clamp(-posY.value * 0.06, -12, 12);
    }

    rafId = requestAnimationFrame(stepPhysics);
    return;
  }

  // Static reduced-motion pose when not dragging
  if (prefersReducedMotion) {
    const p = props.windOn ? props.windPower : 0;
    posX.value = targetX + 22 * p * props.windDirX;
    posY.value = targetY + (-4 + 14 * props.windDirY) * p;
    rotateZ.value = props.windOn ? REST_ROTATE - 5 * p * props.windDirX : REST_ROTATE;
    rotateX.value = 0;
    rotateY.value = props.windOn ? 6 * p * props.windDirX : 0;
    rafId = null;
    return;
  }

  // Organic wind gusts pushing along the live fan-to-card direction
  const gust =
    0.72 +
    0.24 * Math.sin(windTime * 2.1) +
    0.13 * Math.sin(windTime * 3.7 + 1.1) +
    0.07 * Math.cos(windTime * 5.3);

  const activePower = windStrength * props.windPower;
  const windOffsetX = 48 * activePower * props.windDirX * gust;
  const windOffsetY =
    (-6 + 26 * props.windDirY * gust + 7 * Math.sin(windTime * 2.7 + 0.6)) *
    activePower;
  const effectiveTargetX = targetX + windOffsetX;
  const effectiveTargetY = targetY + windOffsetY;

  const stiffness = 0.095;
  const damping = 0.8;

  const forceX = (effectiveTargetX - posX.value) * stiffness;
  const forceY = (effectiveTargetY - posY.value) * stiffness;

  velX = (velX + forceX) * damping;
  velY = (velY + forceY) * damping;

  posX.value += velX;
  posY.value += velY;

  const windFlutterZ =
    activePower *
    (-8.5 * props.windDirX * gust + 2.4 * Math.sin(windTime * 4.1));
  const desiredRot = clamp(
    REST_ROTATE - posX.value * 0.1 + velX * 0.55 + windFlutterZ * 0.45,
    -34,
    34,
  );
  const targetRotY = clamp(
    activePower * props.windDirX * (10 + 5.5 * Math.sin(windTime * 3.1)),
    -24,
    24,
  );
  const targetRotX = clamp(
    activePower * (-props.windDirY * 9 + 3.5 * Math.cos(windTime * 2.4)),
    -18,
    18,
  );

  rotateZ.value += (desiredRot - rotateZ.value) * 0.2;
  rotateY.value += (targetRotY - rotateY.value) * 0.14;
  rotateX.value += (targetRotX - rotateX.value) * 0.14;

  const settled =
    !props.windOn &&
    windStrength === 0 &&
    Math.abs(effectiveTargetX - posX.value) < 0.2 &&
    Math.abs(effectiveTargetY - posY.value) < 0.2 &&
    Math.abs(velX) < 0.15 &&
    Math.abs(velY) < 0.15 &&
    Math.abs(rotateZ.value - REST_ROTATE) < 0.15;

  if (settled) {
    posX.value = targetX;
    posY.value = targetY;
    rotateZ.value = REST_ROTATE;
    rotateX.value = 0;
    rotateY.value = 0;
    rafId = null;
  } else {
    rafId = requestAnimationFrame(stepPhysics);
  }
};

const ensureLoop = () => {
  if (rafId === null) {
    rafId = requestAnimationFrame(stepPhysics);
  }
};

watch(
  [() => props.windOn, () => props.windDirX, () => props.windDirY, () => props.windPower],
  () => {
    if (!import.meta.client) return;
    ensureLoop();
  },
);

const onPointerDown = (e: PointerEvent) => {
  if (e.button !== 0) return;
  const el = cardRef.value;
  if (!el) return;

  isDragging.value = true;
  startPointerX = e.clientX;
  startPointerY = e.clientY;
  dragOriginX = posX.value;
  dragOriginY = posY.value;
  prevX = posX.value;
  velX = 0;
  velY = 0;

  el.setPointerCapture(e.pointerId);
  ensureLoop();
};

const onPointerMove = (e: PointerEvent) => {
  const el = cardRef.value;
  if (!isDragging.value || !el?.hasPointerCapture(e.pointerId)) return;

  targetX = clamp(dragOriginX + (e.clientX - startPointerX), -MAX_OFFSET_X, MAX_OFFSET_X);
  targetY = clamp(dragOriginY + (e.clientY - startPointerY), -MAX_OFFSET_Y, MAX_OFFSET_Y);
};

const finishDrag = () => {
  if (!isDragging.value) return;
  isDragging.value = false;
  // Snap back to hanging origin
  targetX = 0;
  targetY = 0;
  ensureLoop();
};

const onPointerUp = (e: PointerEvent) => {
  const el = cardRef.value;
  if (el?.hasPointerCapture(e.pointerId)) {
    el.releasePointerCapture(e.pointerId);
  }
  finishDrag();
};

const onPointerCancel = () => {
  finishDrag();
};

const onLostPointerCapture = () => {
  finishDrag();
};

const onKeyDown = (e: KeyboardEvent) => {
  const step = 18;
  let handled = true;

  switch (e.key) {
    case "ArrowLeft":
      targetX = clamp(targetX - step, -MAX_OFFSET_X, MAX_OFFSET_X);
      announce("Badge moved left");
      break;
    case "ArrowRight":
      targetX = clamp(targetX + step, -MAX_OFFSET_X, MAX_OFFSET_X);
      announce("Badge moved right");
      break;
    case "ArrowUp":
      targetY = clamp(targetY - step, -MAX_OFFSET_Y, MAX_OFFSET_Y);
      announce("Badge moved up");
      break;
    case "ArrowDown":
      targetY = clamp(targetY + step, -MAX_OFFSET_Y, MAX_OFFSET_Y);
      announce("Badge moved down");
      break;
    case " ":
    case "Enter":
    case "r":
    case "R":
    case "Home":
      targetX = 0;
      targetY = 0;
      announce("Badge centered");
      break;
    default:
      handled = false;
  }

  if (handled) {
    e.preventDefault();
    if (prefersReducedMotion) {
      posX.value = targetX;
      posY.value = targetY;
    } else {
      ensureLoop();
    }
  }
};

// Dynamic quadratic bezier path for the lanyard strap from top anchor (160, 0) to card clip (y=60 at rest)
const strapPath = computed(() => {
  const endX = 160 + posX.value;
  const endY = 60 + posY.value;
  const ctrlX = 160 + posX.value * 0.35;
  const ctrlY = Math.max(24, endY * 0.55);
  return `M 160 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
});

const strapTextPath = computed(() => {
  const endX = 160 + posX.value;
  const endY = 54 + posY.value;
  const ctrlX = 160 + posX.value * 0.35;
  const ctrlY = Math.max(20, endY * 0.55);
  return `M 160 6 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
});

const wrapperStyle = computed(() => ({
  transform: `perspective(1000px) translate3d(${posX.value.toFixed(2)}px, ${posY.value.toFixed(2)}px, 0) rotateZ(${rotateZ.value.toFixed(2)}deg) rotateX(${rotateX.value.toFixed(2)}deg) rotateY(${rotateY.value.toFixed(2)}deg)`,
  transformOrigin: "50% -18px",
}));

const sheenStyle = computed(() => {
  const angle = 115 + posX.value * 0.25;
  const opacity = isDragging.value ? 0.35 : 0.14;
  return {
    opacity,
    background: `linear-gradient(${angle}deg, transparent 25%, rgba(255, 255, 255, 0.7) 48%, color-mix(in srgb, var(--color-primary) 25%, transparent) 54%, transparent 72%)`,
  };
});

onMounted(() => {
  if (!import.meta.client) return;
  prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (props.windOn) {
    ensureLoop();
  }
});

onUnmounted(() => {
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (announceTimer) clearTimeout(announceTimer);
});

const getRestCenter = () => {
  const el = stageRef.value;
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  return {
    centerX: rect.left + rect.width / 2,
    centerY: rect.top + rect.height * 0.52,
  };
};

defineExpose({ getRestCenter });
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

.employee-badge {
  box-shadow:
    0 24px 48px -12px rgba(2, 6, 23, 0.55),
    0 0 0 1px rgba(15, 23, 42, 0.08);
  transition: box-shadow 0.25s ease;
}

.employee-badge:hover,
.employee-badge.is-dragging {
  box-shadow:
    0 32px 64px -12px rgba(2, 6, 23, 0.7),
    0 0 32px color-mix(in srgb, var(--color-primary) 25%, transparent);
}
</style>
