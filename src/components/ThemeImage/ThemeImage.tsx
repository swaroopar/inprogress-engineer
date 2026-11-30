import React from 'react';

interface ThemeImageProps {
    src: string;
    alt: string;
    className?: string;
}

/**
 * A theme-aware image component that uses CSS filters to adapt to dark mode.
 * This preserves the exact rendering of the original image while inverting colors for dark mode.
 *
 * Diagrams are saved at 2x pixel scale (Excalidraw plugin setting "PNG save scale").
 * `srcSet ... 2x` tells the browser so, which keeps them at their normal size but sharp.
 *
 * @example
 * <ThemeImage
 *   src="/img/diagram.png"
 *   alt="Diagram"
 * />
 */
export function ThemeImage({ src, alt, className }: ThemeImageProps): React.JSX.Element {
    return (
        <>
            <div className={`theme-image-wrapper ${className || ''}`}>
                <img src={src} srcSet={`${src} 2x`} alt={alt} className='theme-image' loading='lazy' />
            </div>
            <style>{`
                .theme-image-wrapper {
                    display: inline-block;
                    max-width: 100%;
                }
                .theme-image {
                    max-width: 100%;
                    height: auto;
                    display: block;
                    /* Light mode: multiply makes the white background see-through,
                       so the diagram takes the page's off-white color. */
                    mix-blend-mode: multiply;
                }
                /* Dark mode: invert colors. The white background turns black, and the
                   screen blend makes black see-through, so the diagram takes the color
                   of whatever is behind it (page or callout box). */
                html[data-theme='dark'] .theme-image {
                    filter: invert(1) hue-rotate(180deg);
                    mix-blend-mode: screen;
                }
            `}</style>
        </>
    );
}

export default ThemeImage;
