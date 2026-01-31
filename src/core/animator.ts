import { SVGParser } from './svg-parser';
import { EffectGenerator } from '../effects/effects';
import { AnimationType, AnimationConfig, AnimationEffect, AnimatedIconOptions } from './types';

export class AnimatedIcon {
  private svgElement: SVGSVGElement | null = null;
  private container: HTMLElement | null = null;
  private parser = new SVGParser();
  private effectGenerator = new EffectGenerator();
  private effects: AnimationEffect[] = [];
  private uniqueId = `icon-${Math.random().toString(36).substr(2, 9)}`;

  constructor(iconNameOrSvg: string) {
    this.svgElement = this.parser.parseSVG(iconNameOrSvg);
  }

  /**
   * Add animation effect to the icon
   */
  addEffect(
    type: AnimationType,
    config?: AnimationConfig,
    selector?: string
  ): this {
    const defaultConfig = this.effectGenerator.getDefaultConfig(type);
    const mergedConfig = { ...defaultConfig, ...config };

    this.effects.push({
      type,
      config: mergedConfig,
      selector
    });

    return this;
  }

  /**
   * Remove animation effect
   */
  removeEffect(type: AnimationType): this {
    this.effects = this.effects.filter(effect => effect.type !== type);
    return this;
  }

  /**
   * Clear all effects
   */
  clearEffects(): this {
    this.effects = [];
    return this;
  }

  /**
   * Apply all configured animations to the SVG
   */
  private applyEffects(): void {
    if (!this.svgElement) return;

    this.effects.forEach((effect, index) => {
      const uniqueId = `${this.uniqueId}-${index}`;
      let selector = effect.selector || 'svg';

      if (effect.selector && !effect.selector.includes('svg')) {
        selector = `#${this.uniqueId} ${effect.selector}`;
      } else if (!effect.selector) {
        selector = `#${this.uniqueId}`;
      }

      const css = this.effectGenerator.generateAnimationCSS(
        effect.type,
        effect.config,
        selector,
        uniqueId
      );

      this.effectGenerator.injectStyles(css);
    });
  }

  /**
   * Render the animated icon to a container
   */
  render(container: HTMLElement): void {
    if (!this.svgElement) {
      throw new Error('SVG element not initialized');
    }

    this.container = container;
    this.svgElement.id = this.uniqueId;
    this.parser.ensureDimensions(this.svgElement);

    container.innerHTML = '';
    container.appendChild(this.svgElement);

    this.applyEffects();
  }

  /**
   * Destroy the animated icon and clean up
   */
  destroy(): void {
    if (this.svgElement && this.container) {
      this.svgElement.remove();
    }
    this.clearEffects();
  }

  /**
   * Get the SVG element
   */
  getSVGElement(): SVGSVGElement | null {
    return this.svgElement;
  }

  /**
   * Animate specific element within the SVG
   */
  animateElement(
    selector: string,
    type: AnimationType,
    config?: AnimationConfig
  ): this {
    return this.addEffect(type, config, selector);
  }

  /**
   * Get all effects
   */
  getEffects(): AnimationEffect[] {
    return [...this.effects];
  }
}
