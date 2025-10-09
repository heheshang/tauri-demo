<template>
  <div 
    :class="[
      'glass-card',
      variant,
      { 'hoverable': hoverable, 'interactive': interactive }
    ]"
    :style="cardStyle"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <div v-if="$slots.header" class="card-header">
      <slot name="header" />
    </div>
    
    <div v-if="$slots.default" class="card-body">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
    
    <!-- Glassmorphism layers -->
    <div class="glass-layer glass-backdrop"></div>
    <div class="glass-layer glass-reflection"></div>
    <div class="glass-layer glass-border"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Props {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'primary';
  hoverable?: boolean;
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  hoverable: false,
  interactive: false
});

const mouseX = ref(0);
const mouseY = ref(0);
const isHovered = ref(false);

const cardStyle = computed(() => {
  if (!props.interactive || !isHovered.value) return {};
  
  const rotateX = (mouseY.value - 0.5) * 20;
  const rotateY = (mouseX.value - 0.5) * -20;
  
  return {
    transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    '--mouse-x': `${mouseX.value * 100}%`,
    '--mouse-y': `${mouseY.value * 100}%`
  };
});

function handleMouseMove(event: MouseEvent) {
  if (!props.interactive) return;
  
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  mouseX.value = (event.clientX - rect.left) / rect.width;
  mouseY.value = (event.clientY - rect.top) / rect.height;
  isHovered.value = true;
}

function handleMouseLeave() {
  isHovered.value = false;
}
</script>

<style scoped>
.glass-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  transform-style: preserve-3d;
  will-change: transform;
}

.glass-card.hoverable:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Glassmorphism layers */
.glass-layer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}

.glass-backdrop {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 1;
}

.glass-reflection {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(255, 255, 255, 0.05) 50%,
    transparent 100%
  );
  z-index: 2;
}

.glass-border {
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 8px 32px rgba(0, 0, 0, 0.1);
  z-index: 3;
}

/* Variant styles */
.glass-card.default {
  --accent-color: #667eea;
  --accent-glow: rgba(102, 126, 234, 0.3);
}

.glass-card.primary {
  --accent-color: #764ba2;
  --accent-glow: rgba(118, 75, 162, 0.3);
}

.glass-card.success {
  --accent-color: #10b981;
  --accent-glow: rgba(16, 185, 129, 0.3);
}

.glass-card.warning {
  --accent-color: #f59e0b;
  --accent-glow: rgba(245, 158, 11, 0.3);
}

.glass-card.danger {
  --accent-color: #ef4444;
  --accent-glow: rgba(239, 68, 68, 0.3);
}

.glass-card.info {
  --accent-color: #3b82f6;
  --accent-glow: rgba(59, 130, 246, 0.3);
}

/* Card sections */
.card-header {
  position: relative;
  z-index: 4;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.card-body {
  position: relative;
  z-index: 4;
  padding: 1.5rem;
}

.card-footer {
  position: relative;
  z-index: 4;
  padding: 1rem 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

/* Interactive glow effect */
.glass-card.interactive::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: radial-gradient(
    circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
    var(--accent-glow) 0%,
    transparent 50%
  );
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 0;
}

.glass-card.interactive:hover::before {
  opacity: 1;
}

/* Responsive design */
@media (max-width: 768px) {
  .glass-card {
    border-radius: 20px;
  }
  
  .card-header,
  .card-body,
  .card-footer {
    padding: 1.25rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .glass-backdrop {
    background: rgba(0, 0, 0, 0.2);
  }
  
  .glass-reflection {
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.05) 0%,
      rgba(255, 255, 255, 0.02) 50%,
      transparent 100%
    );
  }
  
  .glass-border {
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
}
</style>
