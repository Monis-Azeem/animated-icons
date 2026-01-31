export class SVGParser {
  /**
   * Parse SVG string and return SVG element
   */
  parseSVG(svgString: string): SVGSVGElement {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, 'image/svg+xml');
    
    if (doc.documentElement.nodeName === 'parsererror') {
      throw new Error('Failed to parse SVG');
    }

    return doc.documentElement as SVGSVGElement;
  }

  /**
   * Get all elements matching a selector in SVG
   */
  querySelectorAll(svg: SVGSVGElement, selector: string): SVGElement[] {
    return Array.from(svg.querySelectorAll(selector));
  }

  /**
   * Get specific element by selector
   */
  querySelector(svg: SVGSVGElement, selector: string): SVGElement | null {
    return svg.querySelector(selector);
  }

  /**
   * Get all paths in SVG
   */
  getAllPaths(svg: SVGSVGElement): SVGPathElement[] {
    return Array.from(svg.querySelectorAll('path'));
  }

  /**
   * Get all groups in SVG
   */
  getAllGroups(svg: SVGSVGElement): SVGGElement[] {
    return Array.from(svg.querySelectorAll('g'));
  }

  /**
   * Add ID to element if it doesn't have one
   */
  ensureId(element: SVGElement, prefix = 'svg-elem'): string {
    if (element.id) {
      return element.id;
    }
    const id = `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
    element.id = id;
    return id;
  }

  /**
   * Set attributes on element
   */
  setAttributes(element: SVGElement, attrs: Record<string, string>): void {
    Object.entries(attrs).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }

  /**
   * Ensure SVG has proper dimensions
   */
  ensureDimensions(svg: SVGSVGElement, width?: number, height?: number): void {
    if (width) svg.setAttribute('width', width.toString());
    if (height) svg.setAttribute('height', height.toString());
    
    if (!svg.getAttribute('viewBox') && !svg.getAttribute('width')) {
      svg.setAttribute('width', '24');
      svg.setAttribute('height', '24');
      svg.setAttribute('viewBox', '0 0 24 24');
    }
  }
}
