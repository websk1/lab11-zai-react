import { useCallback, useMemo, useState } from 'react';

export function usePartsList(initialParts = []) {
  const [parts, setParts] = useState(initialParts);

  const setFromServer = useCallback((serverParts) => {
    setParts(serverParts);
  }, []);

  const changeQuantity = useCallback((elementId, delta) => {
    setParts((prev) =>
      prev.map((p) =>
        p.elementId === elementId
          ? { ...p, quantity: Math.max(0, p.quantity + delta) }
          : p,
      ),
    );
  }, []);

  const setQuantity = useCallback((elementId, quantity) => {
    const qty = Math.max(0, Number(quantity) || 0);
    setParts((prev) =>
      prev.map((p) => (p.elementId === elementId ? { ...p, quantity: qty } : p)),
    );
  }, []);

  const partsWithValue = useMemo(
    () =>
      parts.map((p) => ({
        ...p,
        value: p.quantity * p.unitPrice,
      })),
    [parts],
  );

  const totalValue = useMemo(
    () => partsWithValue.reduce((sum, p) => sum + p.value, 0),
    [partsWithValue],
  );

  return {
    parts: partsWithValue,
    setFromServer,
    changeQuantity,
    setQuantity,
    totalValue,
    rawParts: parts,
    setParts,
  };
}
