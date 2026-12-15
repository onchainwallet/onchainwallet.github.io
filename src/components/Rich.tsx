import { Fragment } from 'react';
import { Link } from 'react-router-dom';

/**
 * Renders a string with light inline markup:
 *   [[text]]       -> highlighted placeholder
 *   **text**       -> bold
 *   [label](url)   -> link (in-app route if url starts with "/", else a normal link)
 * Everything else is plain text (React escapes it).
 */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[\[.+?\]\]|\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          return (
            <span key={i} className="placeholder">
              {part.slice(2, -2)}
            </span>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <b key={i}>{part.slice(2, -2)}</b>;
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          const [, label, url] = link;
          if (url.startsWith('/')) return <Link key={i} to={url}>{label}</Link>;
          const external = url.startsWith('http');
          return (
            <a key={i} href={url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
