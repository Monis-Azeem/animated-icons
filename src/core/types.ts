export type AnimationType = 
  | 'bounce' 
  | 'rotate' 
  | 'pulse' 
  | 'glow' 
  | 'fade'
  | 'bounce-in-box'
  | 'wobble'
  | 'heartbeat'
  | 'rainbow'
  | 'float';

export interface AnimationConfig {
  speed?: 'slow' | 'normal' | 'fast';
  intensity?: number;
  repeat?: number | 'infinite';
  delay?: number;
  duration?: number;
  color?: string;
  easing?: string;
  colors?: string[]; // For rainbow animation
}

export interface AnimationEffect {
  type: AnimationType;
  config: AnimationConfig;
  selector?: string;
}

export interface AnimatedIconOptions {
  container?: HTMLElement;
  width?: number;
  height?: number;
}
