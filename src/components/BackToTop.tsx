import { useEffect, useState } from 'react';
import Icon from './Icon';

/** Floating button that appears after scrolling down and scrolls back to the top. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button type="button" className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Icon size={22} strokeWidth={2.2}>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </Icon>
    </button>
  );
}
