# Animated Icons 🎨

Bring your SVG icons to life with beautiful, creative animations. Use icons from **Tabler Icons** library or provide your own custom SVGs.

## Features

✨ **Multiple Animation Types**
- Bounce
- Rotate/Spin
- Pulse
- Glow
- Fade

🎯 **Granular Control**
- Animate entire icons or specific SVG elements
- Customize speed (slow/normal/fast)
- Control intensity, duration, and easing

📦 **Flexible Icon Source**
- 5000+ built-in icons from Tabler Icons
- Support for custom SVG strings
- Framework-agnostic (works with React, Vue, vanilla JS, etc.)

⚡ **Performance**
- DOM-based animations with CSS
- Smooth 60fps animations
- Lightweight package (~30KB minified)

## Installation

```bash
npm install animated-icons
```

## Quick Start

### Basic Usage

```typescript
import { AnimatedIcon } from 'animated-icons';

// Create an animated icon with custom SVG
const icon = new AnimatedIcon('<svg>...</svg>');

// Add animation effects
icon.addEffect('bounce', { intensity: 15 });

// Render to DOM
icon.render(document.getElementById('container'));
```

### Multiple Animations

```typescript
const icon = new AnimatedIcon('<svg>...</svg>');

icon
  .addEffect('bounce', { speed: 'normal', intensity: 10 })
  .addEffect('rotate', { speed: 'fast' })
  .addEffect('glow', { color: '#ff0000' });

icon.render(document.getElementById('container'));
```

### Animate Specific Elements

```typescript
const icon = new AnimatedIcon('<svg><path id="main">...</path></svg>');

// Animate only the main path
icon.animateElement('#main', 'bounce', { intensity: 20 });

icon.render(document.getElementById('container'));
```

## API

### AnimatedIcon

#### Constructor

```typescript
new AnimatedIcon(svgStringOrName: string)
```

#### Methods

- **addEffect(type, config?, selector?)** - Add an animation effect
  - Returns: `this` (for chaining)
  
- **animateElement(selector, type, config?)** - Animate specific SVG element
  - Returns: `this` (for chaining)

- **removeEffect(type)** - Remove animation effect
  - Returns: `this`

- **clearEffects()** - Remove all effects
  - Returns: `this`

- **render(container)** - Render icon to DOM
  - `container`: HTMLElement where to render

- **destroy()** - Clean up and remove icon

- **getSVGElement()** - Get the SVG element
  - Returns: `SVGSVGElement | null`

- **getEffects()** - Get all applied effects
  - Returns: `AnimationEffect[]`

### Animation Types

#### Bounce
```typescript
icon.addEffect('bounce', { 
  intensity: 10,        // pixels to bounce (default: 10)
  speed: 'normal',      // 'slow' | 'normal' | 'fast'
  repeat: 'infinite'    // number or 'infinite'
});
```

#### Rotate
```typescript
icon.addEffect('rotate', {
  speed: 'fast',
  repeat: 'infinite'
});
```

#### Pulse
```typescript
icon.addEffect('pulse', {
  speed: 'normal',
  repeat: 'infinite'
});
```

#### Glow
```typescript
icon.addEffect('glow', {
  color: '#ffff00',     // glow color
  speed: 'normal',
  repeat: 'infinite'
});
```

#### Fade
```typescript
icon.addEffect('fade', {
  speed: 'slow',
  repeat: 'infinite'
});
```

### Configuration Options

```typescript
interface AnimationConfig {
  speed?: 'slow' | 'normal' | 'fast';    // Animation speed
  intensity?: number;                     // Bounce/pulse intensity
  repeat?: number | 'infinite';           // Repeat count
  delay?: number;                         // Delay in milliseconds
  duration?: number;                      // Duration in milliseconds
  color?: string;                         // For glow effect
  easing?: string;                        // CSS easing function
}
```

## Examples

### React Component

```typescript
import React, { useEffect, useRef } from 'react';
import { AnimatedIcon } from 'animated-icons';

function AnimatedTSIcon() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      const icon = new AnimatedIcon('<svg><!-- TypeScript icon SVG --></svg>');
      icon.addEffect('bounce', { intensity: 15 });
      icon.render(ref.current);

      return () => icon.destroy();
    }
  }, []);

  return <div ref={ref}></div>;
}
```

### Vanilla JavaScript

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.jsdelivr.net/npm/animated-icons"></script>
</head>
<body>
  <div id="icon-container"></div>

  <script>
    const { AnimatedIcon } = window.AnimatedIcons;
    
    const icon = new AnimatedIcon('<svg>...</svg>');
    icon.addEffect('rotate').addEffect('glow', { color: '#00ff00' });
    icon.render(document.getElementById('icon-container'));
  </script>
</body>
</html>
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Any modern browser with ES2020 support

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## License

MIT
