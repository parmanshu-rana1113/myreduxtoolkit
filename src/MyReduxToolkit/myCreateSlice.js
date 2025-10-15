import { MyCreateAction } from './myCreateAction';
import { MyCreateReducer } from './myCreateReducer';

// Create a slice: given a name, initial state, and an object of case reducers,
// it returns an object with { actions, reducer }.
// Example usage in counterSlice.js (below).
export function MyCreateSlice({ name, initialState, reducers }) {
  const actions = {};
  const handlers = {};

  // For each case reducer (key -> function) in the slice definition:
  for (const [caseName, caseReducer] of Object.entries(reducers)) {
    // Generate an action type like "sliceName/caseName".
    const type = `${name}/${caseName}`;
    // Create an action creator and save it under actions[caseName].
    // e.g. actions.increment = () => ({ type: 'counter/increment', payload: ... })
    actions[caseName] = MyCreateAction(type);
    // Save the handler function under the full action type.
    // We'll call this in our createReducer.
    handlers[type] = caseReducer;
  }

  // Create the slice reducer using our MyCreateReducer helper.
  const reducer = MyCreateReducer(initialState, handlers);

  // Return the generated action creators and reducer.
  return { actions, reducer };
}

// Similar to Redux Toolkit’s createSlice. You provide a name, an initialState, and a reducers object where each key is a case name. We auto-generate action creators (actions) and a combined reducer (reducer).
