import { useEffect } from 'react';

/**
 * Sets document title and description per route. Note this runs client-side —
 * for crawlable meta tags the app needs prerendering (see README).
 */
export default function Meta({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | LiveGreen International` : 'LiveGreen International';
  }, [title]);

  useEffect(() => {
    if (!description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', description);
  }, [description]);

  return null;
}
