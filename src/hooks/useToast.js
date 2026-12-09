import { useCallback, useMemo, useState } from 'react';
import { useAutoResetFlag } from './useAutoResetFlag';

export function useToast(duration = 3000) {
  const [message, setMessage] = useState('');
  const [visible, triggerVisible] = useAutoResetFlag(duration);

  const showToast = useCallback(
    (nextMessage) => {
      setMessage(nextMessage);
      triggerVisible();
    },
    [triggerVisible]
  );

  const toast = useMemo(() => ({ message, visible }), [message, visible]);

  return { toast, showToast };
}
