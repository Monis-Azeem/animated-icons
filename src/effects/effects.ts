import { AnimationType, AnimationConfig } from '../core/types';

const speedMap = {
  slow: '2s',
  normal: '1s',
  fast: '0.5s'
};

const defaultConfigs: Record<AnimationType, AnimationConfig> = {
  bounce: {
    speed: 'normal',
    intensity: 10,
    repeat: 'infinite'
  },
  rotate: {
    speed: 'normal',
    intensity: 360,
    repeat: 'infinite'
  },
  pulse: {
    speed: 'normal',
    intensity: 1,
    repeat: 'infinite'
  },
  glow: {
    speed: 'normal',
    color: '#ffff00',
    repeat: 'infinite'
  },
  fade: {
    speed: 'normal',
    repeat: 'infinite'
  },
  'bounce-in-box': {
    speed: 'normal',
    intensity: 20,
    repeat: 'infinite'
  },
  wobble: {
    speed: 'normal',
    intensity: 8,
    repeat: 'infinite'
  },
  heartbeat: {
    speed: 'slow',
    intensity: 1.2,
    repeat: 'infinite'
  },
  rainbow: {
    speed: 'normal',
    colors: ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'],
    repeat: 'infinite'
  },
  float: {
    speed: 'normal',
    intensity: 8,
    repeat: 'infinite'
  }
};

export class EffectGenerator {
  private styleId = `animated-icons-${Date.now()}`;

  getSpeed(speed?: 'slow' | 'normal' | 'fast'): string {
    return speedMap[speed || 'normal'];
  }

  generateBounceKeyframes(intensity: number, id: string): string {
    const offset = intensity;
    return `
      @keyframes bounce-${id} {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-${offset}px); }
      }
    `;
  }

  generateRotateKeyframes(id: string): string {
    return `
      @keyframes rotate-${id} {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;
  }

  generatePulseKeyframes(id: string): string {
    return `
      @keyframes pulse-${id} {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
    `;
  }

  generateGlowKeyframes(color: string, id: string): string {
    return `
      @keyframes glow-${id} {
        0%, 100% { filter: drop-shadow(0 0 0px ${color}); }
        50% { filter: drop-shadow(0 0 10px ${color}); }
      }
    `;
  }

  generateFadeKeyframes(id: string): string {
    return `
      @keyframes fade-${id} {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.3; }
      }
    `;
  }

  generateBounceInBoxKeyframes(id: string): string {
    return `
      @keyframes bounce-in-box-${id} {
        0% { transform: translate(0, 0); }
        25% { transform: translate(8px, -12px); }
        50% { transform: translate(-8px, 8px); }
        75% { transform: translate(6px, -6px); }
        100% { transform: translate(0, 0); }
      }
    `;
  }

  generateWobbleKeyframes(id: string): string {
    return `
      @keyframes wobble-${id} {
        0%, 100% { transform: translateX(0) rotateZ(0deg); }
        25% { transform: translateX(-6px) rotateZ(-1deg); }
        50% { transform: translateX(6px) rotateZ(1deg); }
        75% { transform: translateX(-6px) rotateZ(-1deg); }
      }
    `;
  }

  generateHeartbeatKeyframes(id: string): string {
    return `
      @keyframes heartbeat-${id} {
        0%, 100% { transform: scale(1); }
        10%, 30% { transform: scale(1.1); }
        20%, 40%, 60%, 80% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
    `;
  }

  generateRainbowKeyframes(colors: string[], id: string): string {
    const stops = colors
      .map((color, index) => {
        const percent = (index / colors.length) * 100;
        return `${percent}% { filter: hue-rotate(${(index / colors.length) * 360}deg); }`;
      })
      .join('\n');

    return `
      @keyframes rainbow-${id} {
        ${stops}
        100% { filter: hue-rotate(360deg); }
      }
    `;
  }

  generateFloatKeyframes(intensity: number, id: string): string {
    const offset = intensity;
    return `
      @keyframes float-${id} {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-${offset}px); }
      }
    `;
  }

  generateAnimationCSS(
    type: AnimationType,
    config: AnimationConfig,
    selector: string,
    uniqueId: string
  ): string {
    const speed = this.getSpeed(config.speed);
    const repeat = config.repeat === 'infinite' ? 'infinite' : config.repeat || 1;
    const easing = config.easing || 'ease-in-out';

    let keyframes = '';
    let animationName = '';

    switch (type) {
      case 'bounce':
        animationName = `bounce-${uniqueId}`;
        keyframes = this.generateBounceKeyframes(config.intensity || 10, uniqueId);
        break;
      case 'rotate':
        animationName = `rotate-${uniqueId}`;
        keyframes = this.generateRotateKeyframes(uniqueId);
        break;
      case 'pulse':
        animationName = `pulse-${uniqueId}`;
        keyframes = this.generatePulseKeyframes(uniqueId);
        break;
      case 'glow':
        animationName = `glow-${uniqueId}`;
        keyframes = this.generateGlowKeyframes(config.color || '#ffff00', uniqueId);
        break;
      case 'fade':
        animationName = `fade-${uniqueId}`;
        keyframes = this.generateFadeKeyframes(uniqueId);
        break;
      case 'bounce-in-box':
        animationName = `bounce-in-box-${uniqueId}`;
        keyframes = this.generateBounceInBoxKeyframes(uniqueId);
        break;
      case 'wobble':
        animationName = `wobble-${uniqueId}`;
        keyframes = this.generateWobbleKeyframes(uniqueId);
        break;
      case 'heartbeat':
        animationName = `heartbeat-${uniqueId}`;
        keyframes = this.generateHeartbeatKeyframes(uniqueId);
        break;
      case 'rainbow':
        animationName = `rainbow-${uniqueId}`;
        keyframes = this.generateRainbowKeyframes(config.colors || [], uniqueId);
        break;
      case 'float':
        animationName = `float-${uniqueId}`;
        keyframes = this.generateFloatKeyframes(config.intensity || 8, uniqueId);
        break;
    }

    const delay = config.delay ? `${config.delay}ms` : '0s';
    const duration = config.duration ? `${config.duration}ms` : speed;

    return `
      ${keyframes}
      ${selector} {
        animation: ${animationName} ${duration} ${easing} ${delay} ${repeat};
      }
    `;
  }

  injectStyles(css: string): void {
    let styleElement = document.getElementById(this.styleId) as HTMLStyleElement;
    
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = this.styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent += css;
  }

  getDefaultConfig(type: AnimationType): AnimationConfig {
    return { ...defaultConfigs[type] };
  }
}
