import { useCallback, useEffect, useRef, useState } from 'react';

export function useStepNavigation(initialScreen = 'purpose', initialParams = null) {
  const [history, setHistory] = useState([{ screenId: initialScreen, params: initialParams }]);
  const [direction, setDirection] = useState('forward');
  const [animState, setAnimState] = useState('entered');
  const transitionTimerRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const historyLengthRef = useRef(1);

  const currentEntry = history[history.length - 1];

  useEffect(() => {
    historyLengthRef.current = history.length;
  }, [history.length]);

  const runTransition = useCallback((dir, updater, onComplete) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    setDirection(dir);
    setAnimState('exiting');

    transitionTimerRef.current = setTimeout(() => {
      updater();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setAnimState('entered');
      isTransitioningRef.current = false;
      transitionTimerRef.current = null;
      if (onComplete) {
        onComplete();
      }
    }, 220);
  }, []);

  const navigateTo = useCallback(
    (screenId, params = null, onComplete) => {
      runTransition(
        'forward',
        () => {
          setHistory((prev) => {
            const next = [...prev, { screenId, params }];
            historyLengthRef.current = next.length;
            return next;
          });
        },
        onComplete
      );
    },
    [runTransition]
  );

  const goBack = useCallback(() => {
    if (historyLengthRef.current <= 1) return;
    runTransition('backward', () => {
      setHistory((prev) => {
        const next = prev.length > 1 ? prev.slice(0, -1) : prev;
        historyLengthRef.current = next.length;
        return next;
      });
    });
  }, [runTransition]);

  const resetToHome = useCallback(() => {
    if (historyLengthRef.current <= 1) return;
    runTransition('backward', () => {
      historyLengthRef.current = 1;
      setHistory([{ screenId: initialScreen, params: initialParams }]);
    });
  }, [initialParams, initialScreen, runTransition]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        clearTimeout(transitionTimerRef.current);
      }
      isTransitioningRef.current = false;
    };
  }, []);

  return {
    currentScreen: currentEntry.screenId,
    screenParams: currentEntry.params,
    canGoBack: history.length > 1,
    isTransitioning: animState === 'exiting',
    direction,
    animState,
    navigateTo,
    goBack,
    resetToHome,
  };
}
