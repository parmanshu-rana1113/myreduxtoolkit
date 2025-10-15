// Creates a reducer function from an initial state and a “case reducers” map.
// handlers is an object mapping action types to handler functions.
// E.g. { 'counter/increment': (state, action) => newState, ... }

export function MyCreateReducer(initialState , handlers){
  // The reducer function that Redux store will call with (state, action).
   return function myReducer(state = initialState, action) {

        // Look up a handler by action.type
       const handler = handlers[action.type];
       if(handler) {

        // Call the case reducer to get the next state
      // Note: We expect handler to return a new state value (immutably).
        return handler(state, action);
       }
    // If no handler matches, return the current state unchanged.

       return state;
   };

}