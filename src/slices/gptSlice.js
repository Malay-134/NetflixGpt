import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    toggleBtn: false,
  },
  reducers: {
    toggleGptBtn: (state, action) => {
      state.toggleBtn = !state.toggleBtn;
    },
  },
});

export const { toggleGptBtn } = gptSlice.actions;
export default gptSlice.reducer;
