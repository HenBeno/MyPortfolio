import { useMousePosition } from '../hooks/useMousePosition';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CursorSpotlight = () => {
  const { x, y } = useMousePosition();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block motion-reduce:hidden"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 217, 255, 0.06), transparent 40%)`,
      }}
      aria-hidden
    />
  );
};

export default CursorSpotlight;
