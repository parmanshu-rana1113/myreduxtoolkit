// A simple Redux-like store implementation.
export function MyCreateStore(rootReducer) {
  let currentState;
  const listeners = [];

  // Dispatch an action to update state.
  // Calls rootReducer(currentState, action), saves the result as new state,
  // and notifies subscribers.
  function dispatch(action) {
    currentState = rootReducer(currentState, action);
    // Notify all subscribers about the update.
    listeners.forEach(listener => listener());
    return action;
  }

  // Get the current state.
  function getState() {
    return currentState;
  }

  // Subscribe to state changes. Returns an unsubscribe function.
  function subscribe(listener) {
    listeners.push(listener);
    return () => {
      // Remove this listener.
      const index = listeners.indexOf(listener);
      if (index > -1) listeners.splice(index, 1);
    };
  }

  // Initialize the state by dispatching a dummy action.
  dispatch({ type: '__MY_REDUX_TOOLKIT_INIT__' });

  // The store object.
  return { dispatch, getState, subscribe };
}
