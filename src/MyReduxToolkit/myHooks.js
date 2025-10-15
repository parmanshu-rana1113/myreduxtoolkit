import { useContext, useEffect, useState } from 'react';
import { MyStoreContext } from './myStoreContext';

// Hook to get the dispatch function from context.
export function useMyDispatch() {
  const store = useContext(MyStoreContext);
  return store.dispatch;
}

// Hook to select a piece of state from the store.
// selectorFn is a function like state => state.counter.value.
export function useMySelector(selectorFn) {
  const store = useContext(MyStoreContext);
  const [selectedState, setSelectedState] = useState(() =>
    selectorFn(store.getState())
  );

  useEffect(() => {
    // Subscribe to store updates and update local state when it changes.
    const unsubscribe = store.subscribe(() => {
      const newSelectedState = selectorFn(store.getState());
      setSelectedState(newSelectedState);
    });
    // Cleanup subscription on unmount.
    return unsubscribe;
  }, [store, selectorFn]);

  return selectedState;
}
