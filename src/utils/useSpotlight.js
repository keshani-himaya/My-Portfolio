/**
 * Cursor spotlight for `.spotlight-card` surfaces.
 * Writes the pointer position to CSS variables instead of state,
 * so hovering never triggers a React re-render.
 */
export default function useSpotlight() {
  const handlePointerMove = (event) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return { onPointerMove: handlePointerMove };
}
