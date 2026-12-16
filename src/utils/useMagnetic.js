/**
 * Magnetic hover: nudges an element a few pixels toward the pointer.
 * Uses direct style writes so pointer tracking never re-renders React.
 */
export default function useMagnetic(strength = 6) {
  const handlePointerMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    element.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.transform = '';
  };

  return { onPointerMove: handlePointerMove, onPointerLeave: handlePointerLeave };
}
