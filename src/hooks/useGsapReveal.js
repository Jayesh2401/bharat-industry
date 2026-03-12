import { useEffect } from 'react';

const useGsapReveal = (scopeRef) => {
  useEffect(() => {
    const scope = scopeRef?.current;

    if (!scope) {
      return undefined;
    }

    const items = Array.from(scope.querySelectorAll('[data-reveal]'));
    items.forEach((item, index) => {
      item.style.opacity = '1';
      item.style.transform = 'none';
      item.style.transitionDelay = `${Math.min(index * 35, 180)}ms`;
      item.classList.add('is-visible');
    });

    return () => {
      items.forEach((item) => {
        item.style.transitionDelay = '0ms';
        item.classList.remove('is-visible');
      });
    };
  }, [scopeRef]);
};

export default useGsapReveal;
