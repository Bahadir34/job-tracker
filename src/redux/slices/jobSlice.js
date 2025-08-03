import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: true,
  error: null,
  jobs: [],
};

const jobSlice = createSlice({
  name: "job",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = true;
    },
    setError: (state, action) => {
      state.error = action.payload.message;
      state.isLoading = false;
    },
    setJobs: (state, action) => {
      state.isLoading = false;
      state.jobs = action.payload;
    },
    deleteJob: (state, action) => {
      const index = state.jobs.findIndex((item) => item.id === action.payload);
      state.jobs.splice(index, 1);
      state.isLoading = false;
    },
    createJob: (state, action) => {
      state.jobs.push(action.payload);
    },
    updateJob: (state, action) => {
      const index = state.jobs.findIndex(
        (item) => item.id === action.payload.id
      );
      state.jobs.splice(index, 1, action.payload);
    },
  },
});

export const {
  setLoading,
  setError,
  setJobs,
  deleteJob,
  createJob,
  updateJob,
} = jobSlice.actions;
export default jobSlice.reducer;
