/**
 * Task 1 (Introduction to Redux):
 * Redux is a predictable state management library.
 * It stores app state in a single place called the "store".
 * State changes happen by dispatching "actions", and "reducers" decide how state updates.
 * This makes apps easier to scale, debug, and manage shared state across components.
 *
 * Task 4 (Action Creators) + Task 5 (Reducers):
 * Below we create action creators (increment, decrement)
 * and reducer logic that updates the counter state.
 */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0, // Task 3: Initial state
};

const taskSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    // Task 4: Action creator "increment" (auto-generated)
    // Task 5: Reducer logic to handle increment
    increment: (state) => {
      state.value += 1;
    },

    // Task 4: Action creator "decrement" (auto-generated)
    // Task 5: Reducer logic to handle decrement
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = taskSlice.actions; // Task 4: action creators
export default taskSlice.reducer; // Task 5: reducer export
