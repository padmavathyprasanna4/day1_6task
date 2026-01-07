/**
 * Task 6 (Connect Store to React App):
 * In the UI, we use:
 * - useSelector to read state from Redux store
 * - useDispatch to send actions (increment/decrement)
 */

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../features/TaskSlice";

export default function Task() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={{ marginTop: 0 }}>Redux Counter Task</h1>

        <p style={{ margin: "8px 0 16px", color: "#555" }}>
          This counter value is managed by Redux Store.
        </p>

        <div style={styles.count}>{count}</div>

        <div style={styles.row}>
          <button style={styles.btn} onClick={() => dispatch(decrement())}>
            Decrement
          </button>

          <button style={styles.btn} onClick={() => dispatch(increment())}>
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 24,
    fontFamily: "Arial",
  },
  card: {
    width: "min(520px, 100%)",
    border: "1px solid #ddd",
    borderRadius: 16,
    padding: 24,
  },
  count: {
    fontSize: 56,
    fontWeight: 800,
    margin: "10px 0 18px",
  },
  row: {
    display: "flex",
    gap: 10,
  },
  btn: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ccc",
    background: "white",
    cursor: "pointer",
  },
};
