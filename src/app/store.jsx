/**
 * Task 3 (Create Redux Store):
 * The store holds the global state of the application.
 * We configure the store and register reducers here.
 */

import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/TaskSlice";

export const store = configureStore({
  reducer: {
    counter: taskReducer,
  },
});
