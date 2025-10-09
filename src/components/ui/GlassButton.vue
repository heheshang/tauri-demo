<template>
  <button 
    :class="[
      'glass-button',
      variant,
      size,
      { 
        'loading': loading,
        'disabled': disabled,
        'block': block,
        'full-width': fullWidth,
        'animated': animated
      }
    ]"
    :disabled="disabled || loading"
    @click="$emit('click')"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <!-- Loading spinner -->
    <span v-if="loading" class="loading-spinner">
      <svg viewBox="0 0 24 24" class="spinner">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
      </svg>
    </span>
    
    <!-- Icon -->
    <span v-if="icon && !loading" class="button-icon">{{ icon }}</span>
    
    <!-- Text content -->
    <span class="button-text">
      <slot />
    </span>
    
    <!-- Gradient shine effect -->
    <span v-if="animated && !disabled && !loading" class="shine-effect"></span>
    
    <!-- Ripple effect -->
    <span v-if="animated" class="ripple-effect" :style="rippleStyle"></span>
  </button>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'ghost' | 'glass';
  size?: 'mini' | 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
  fullWidth?: boolean;
  icon?: string;
  animated?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  loading: false,
  disabled: false,
  block: false,
  fullWidth: false,
  icon: '',
  animated: true
});

const rippleX = ref(0);
const rippleY = ref(0);
const isHovered = ref(false);

const rippleStyle = computed(() => ({
  left: `${rippleX.value}px`,
  top: `${rippleY.value}px`
}));

function handleMouseEnter(event: MouseEvent) {
  if (!props.animated) return;
  isHovered.value = true;
}

function handleMouseLeave() {
  if (!props.animated) return;
  isHovered.value = false;
}

function handleClick(event: MouseEvent) {
  if (!props.animated || props.disabled || props.loading) return;
  
  const button = event.currentTarget as HTMLElement;
  const rect = button.getBoundingClientRect();
  rippleX.value = event.clientX - rect.left;
  rippleY.value = event.clientY - rect.top;
  
  // Trigger ripple animation
  const ripple = button.querySelector('.ripple-effect') as HTMLElement;
  if (ripple) {
    ripple.style.animation = 'none';
    ripple.offsetHeight; // Force reflow
    ripple.style.animation = 'ripple 0.6s ease-out';
  }
}

defineEmits(['click']);
</script>

<style scoped>
.glass-button {
  position: relative;
  padding: 0.875rem 1.75rem;
  border: none;
  border-radius: 16px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 48px;
  overflow: hidden;
  transform-style: preserve-3d;
  will-change: transform;
}

.glass-button:hover:not(.disabled):not(.loading) {
  transform: translateY(-2px) scale(1.02);
}

.glass-button:active:not(.disabled):not(.loading) {
  transform: translateY(0) scale(0.98);
}

.glass-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.glass-button.block,
.glass-button.full-width {
  width: 100%;
}

/* Size variants */
.glass-button.mini {
  padding: 0.4rem 0.8rem;
  font-size: 0.75rem;
  min-height: 28px;
  gap: 0.25rem;
}

.glass-button.small {
  padding: 0.625rem 1.25rem;
  font-size: 0.875rem;
  min-height: 36px;
  gap: 0.5rem;
}

.glass-button.large {
  padding: 1.125rem 2.25rem;
  font-size: 1.125rem;
  min-height: 56px;
  gap: 0.875rem;
}

/* Color variants */
.glass-button.primary {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%);
  color: white;
  box-shadow: 
    0 8px 32px rgba(102, 126, 234, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.glass-button.secondary {
  background: rgba(243, 244, 246, 0.8);
  color: #374151;
  border: 1px solid rgba(229, 231, 235, 0.5);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.glass-button.success {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.8) 0%, rgba(5, 150, 105, 0.8) 100%);
  color: white;
  box-shadow: 
    0 8px 32px rgba(16, 185, 129, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.glass-button.danger {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.8) 0%, rgba(220, 38, 38, 0.8) 100%);
  color: white;
  box-shadow: 
    0 8px 32px rgba(239, 68, 68, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.glass-button.ghost {
  background: transparent;
  color: #667eea;
  border: 2px solid rgba(102, 126, 234, 0.5);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.glass-button.ghost:hover {
  background: rgba(102, 126, 234, 0.1);
  border-color: rgba(102, 126, 234, 0.8);
}

/* Glassmorphism variant */
.glass-button.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.glass-button.glass:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

/* Loading state */
.loading-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner {
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;
}

.spinner circle {
  stroke-dasharray: 60;
  stroke-dashoffset: 20;
  animation: dash 1.5s ease-in-out infinite;
}

/* Icon and text */
.button-icon {
  font-size: 1.3rem;
  transition: transform 0.3s ease;
}

.glass-button:hover .button-icon {
  transform: scale(1.1);
}

.button-text {
  line-height: 1;
  font-weight: 600;
}

/* Shine effect */
.shine-effect {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  transition: left 0.6s ease;
  pointer-events: none;
}

.glass-button:hover .shine-effect {
  left: 100%;
}

/* Ripple effect */
.ripple-effect {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  transform: translate(-50%, -50%);
  pointer-events: none;
  opacity: 0;
}

@keyframes ripple {
  0% {
    width: 20px;
    height: 20px;
    opacity: 1;
  }
  100% {
    width: 200px;
    height: 200px;
    opacity: 0;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes dash {
  0% { stroke-dashoffset: 60; }
  50% { stroke-dashoffset: 20; }
  100% { stroke-dashoffset: 60; }
}

/* Responsive design */
@media (max-width: 768px) {
  .glass-button {
    padding: 0.75rem 1.5rem;
    font-size: 0.95rem;
    min-height: 44px;
  }
  
  .glass-button.large {
    padding: 1rem 2rem;
    font-size: 1.05rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .glass-button.secondary {
    background: rgba(31, 41, 55, 0.8);
    color: #f9fafb;
    border-color: rgba(75, 85, 99, 0.5);
  }
  
  .glass-button.glass {
    background: rgba(0, 0, 0, 0.2);
    border-color: rgba(255, 255, 255, 0.1);
  }
}
</style>
