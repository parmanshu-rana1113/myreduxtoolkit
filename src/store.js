import { MyCombineReducers } from "./MyReduxToolkit/myCombineReducers";
import { MyConfigureStore } from "./MyReduxToolkit/myConfigureStore";
import { myCounterSlice } from "./features/myCounterSlice";



// ✅ RIGHT
const rootReducer = MyCombineReducers({
  counter: myCounterSlice.reducer,
});

export const store = MyConfigureStore({ reducer: rootReducer });
