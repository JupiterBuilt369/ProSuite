import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function useGsapFadeIn(deps = []) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const elements = ref.current.querySelectorAll('.fade-in');
    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
    );
  }, deps);

  return ref;
}

export function useStaggerReveal() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const children = ref.current.children;
    gsap.fromTo(children,
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
    );
  }, []);

  return ref;
}
