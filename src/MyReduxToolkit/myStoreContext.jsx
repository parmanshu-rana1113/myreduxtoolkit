import React from 'react';

// Create a Context to hold our store.
export const MyStoreContext = React.createContext(null);

// Provider component to wrap the app.
export function MyStoreProvider({ store, children }) {
  return (
    <MyStoreContext.Provider value={store}>
      {children}
    </MyStoreContext.Provider>
  );
}
