import { useEffect, useRef, type DependencyList } from "react";

// This solution is different from exercise 11i because we made it reusable.
// The dependencies parameter accepts a dependency array,
// so we use DependencyList to define its type.

export default function useAutoScroll(dependencies: DependencyList) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerElem = containerRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [dependencies]);

  return containerRef;
}
