// Combines multiple slice reducers into one root reducer.
// Takes an object mapping slice names to reducer functions.
// Returns a function that calls each slice reducer and assembles the state.
export function MyCombineReducers(reducers) {
  return function rootReducer(state = {}, action) {
    const newState = {};
    // For each slice key, call its reducer with its slice of state.
    for (const [key, sliceReducer] of Object.entries(reducers)) {
      // Pass the slice's state and the action to its reducer.
      newState[key] = sliceReducer(state[key], action);
    }
    return newState;
  };
}
