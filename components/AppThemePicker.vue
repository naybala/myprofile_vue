<template>
  <div class="relative" ref="pickerRef">
    <!-- Trigger Button: shows active color swatch -->
    <button
      class="theme-toggle flex items-center justify-center"
      :title="`Theme: ${activeTheme?.name}`"
      aria-label="Change accent color"
      @click="isOpen = !isOpen"
    >
      <!-- Animated color ring -->
      <span
        class="block w-5 h-5 rounded-full border-2 border-white/30 shadow-lg transition-all duration-300"
        :style="{ background: activeTheme?.primary, boxShadow: `0 0 8px ${activeTheme?.primary}80` }"
      ></span>
    </button>

    <!-- Popover Panel -->
    <Transition name="popover">
      <div
        v-if="isOpen"
        class="absolute right-0 top-full mt-3 w-72 rounded-2xl border shadow-2xl p-4 z-50"
        style="background: rgba(10, 15, 35, 0.96); backdrop-filter: blur(20px); border-color: rgba(255,255,255,0.1);"
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-3">
          <span class="text-xs font-mono font-semibold uppercase tracking-widest" style="color: var(--color-text-muted)">
            Accent Theme
          </span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border truncate max-w-[120px]" style="color: var(--color-primary); border-color: var(--color-primary); opacity: 0.8;">
            {{ activeTheme?.name }}
          </span>
        </div>

        <!-- Color Swatches Grid (3 columns × 3 rows = 9 themes) -->
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="theme in themes"
            :key="theme.id"
            class="group relative flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all duration-200 hover:scale-105"
            :class="activeThemeId === theme.id
              ? 'border-white/30 bg-white/10'
              : 'border-transparent hover:border-white/10 hover:bg-white/5'"
            :title="theme.name"
            @click="selectTheme(theme)"
          >
            <!-- Gradient color dot -->
            <span
              class="block w-9 h-9 rounded-full transition-all duration-300 flex items-center justify-center"
              :style="{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: activeThemeId === theme.id ? `0 0 14px ${theme.primary}90` : 'none'
              }"
            >
              <span
                v-if="activeThemeId === theme.id"
                class="text-white text-sm font-bold drop-shadow-md"
              >✓</span>
            </span>
            <!-- Full name truncated -->
            <span class="text-[8.5px] font-mono text-center leading-tight w-full px-0.5 truncate" style="color: var(--color-text-muted)">
              {{ theme.name }}
            </span>
          </button>
        </div>

        <!-- Footer hint -->
        <p class="mt-3 text-[9px] font-mono text-center" style="color: var(--color-text-muted); opacity: 0.45">
          Saved automatically to browser
        </p>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const { activeThemeId, applyTheme, themes } = useAccentColor()

const isOpen = ref(false)
const pickerRef = ref<HTMLElement | null>(null)

const activeTheme = computed(() => themes.find(t => t.id === activeThemeId.value))

const selectTheme = (theme: typeof themes[0]) => {
  applyTheme(theme)
}

// Close on outside click
const handleOutsideClick = (e: MouseEvent) => {
  if (pickerRef.value && !pickerRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('mousedown', handleOutsideClick))
onUnmounted(() => document.removeEventListener('mousedown', handleOutsideClick))
</script>

<style scoped>
.popover-enter-active,
.popover-leave-active {
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.popover-enter-from,
.popover-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
}
</style>
