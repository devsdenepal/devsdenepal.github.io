import { useEffect } from 'react';

/**
 * Sets the document title per route.
 * Call once per page component: useDocumentMeta(title);
 */
export function useDocumentMeta(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
