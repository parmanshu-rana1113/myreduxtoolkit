import { MyCreateStore } from './myCreateStore';
import { MyCombineReducers } from './myCombineReducers';

// Configures and returns a Redux-like store.
// Accepts a config object like { reducer: rootReducerOrMap }.
export function MyConfigureStore({ reducer }) {
  // If reducer is an object (slice name -> reducer), combine them.
  const rootReducer = typeof reducer === 'object'
    ? MyCombineReducers(reducer)
    : reducer;

  // Create the store with our root reducer.
  const store = MyCreateStore(rootReducer);
  return store;
}

// Purpose: Mimics Redux Toolkit’s configureStore. You pass an object with a reducer property. If you pass an object (multiple slices), it calls MyCombineReducers; if you pass a single function, it uses that as root reducer.