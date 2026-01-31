export class IconLoader {
  private static iconsCache: Record<string, string> = {};

  /**
   * Get SVG string from Tabler Icons library by icon name
   * @param iconName - Icon name (e.g., 'typescript', 'brand-react', 'javascript')
   * @returns SVG string
   */
  static async getTablerIcon(iconName: string): Promise<string> {
    const normalizedName = iconName.toLowerCase().trim();

    // Check cache first
    if (this.iconsCache[normalizedName]) {
      return this.iconsCache[normalizedName];
    }

    try {
      // Try to fetch from tabler-icons package in node_modules
      // This works in Node.js and some bundlers
      const response = await fetch(
        `/node_modules/@tabler/icons/icons/${normalizedName}.svg`
      );

      if (response.ok) {
        const svgString = await response.text();
        this.iconsCache[normalizedName] = svgString;
        return svgString;
      }
    } catch (e) {
      console.warn(`Could not load ${iconName} from network`);
    }

    // Fallback: return a placeholder message
    throw new Error(
      `Icon "${iconName}" could not be loaded. ` +
      `Make sure you're using this in a Node.js environment or with proper path configuration. ` +
      `Check available icons at https://tabler-icons.io/`
    );
  }

  /**
   * Get SVG synchronously (for pre-bundled icons)
   * Note: This requires the icons to be bundled with your application
   */
  static getTablerIconSync(iconName: string): string {
    // This is a placeholder that can be extended when icons are bundled
    throw new Error(
      `Synchronous icon loading requires icons to be bundled. ` +
      `Please use getTablerIcon() (async) instead, or provide custom SVG strings.`
    );
  }

  /**
   * List available icons count
   */
  static listAvailableIcons(): string {
    return `Available: 5000+ icons from Tabler Icons (https://tabler-icons.io/)`;
  }
}
