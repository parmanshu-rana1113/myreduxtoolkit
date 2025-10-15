import { MyConfigureStore } from '../MyReduxToolkit/myConfigureStore';
import counterReducer from '../feature/counterSlice';

// Configure the Redux store. Here we only have one slice 'counter'.
const store = MyConfigureStore({
  // You can pass a single reducer or an object of reducers. 
  // For demonstration, we’ll show it as an object so it's easy to expand.
  reducer: { counter: counterReducer }
});

export default store;
