import { useEffect, useRef } from "react";
import { loadAnimation } from "lottie-web";
import { defineLordIconElement } from "lord-icon-element";

defineLordIconElement(loadAnimation);

export default function LordIcon({ src, ...attributes }) {
  const icon = useRef(null);

  useEffect(() => {
    const request = new AbortController();
    const element = icon.current;

    fetch(src, { signal: request.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data && !request.signal.aborted) element.icon = data;
      })
      .catch(() => {
        // The text and links remain available if a decorative animation fails.
      });

    return () => request.abort();
  }, [src]);

  return <lord-icon ref={icon} {...attributes} aria-hidden="true" />;
}
