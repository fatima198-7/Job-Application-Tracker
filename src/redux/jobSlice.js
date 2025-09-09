import { createAsyncThunk } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const savedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
      resolve(savedJobs);
    }, 1000);
  });
});

const initialState = {
  applications: [],
  status: "idle",
  error: null,
  searchTerm: "",
  statusFilter: "All",
};

const jobSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    addJob: (state, action) => {
      state.applications.push(action.payload);
      localStorage.setItem("jobs", JSON.stringify(state.applications));
    },
    updateJob: (state, action) => {
      const index = state.applications.findIndex(
        (job) => job.id === action.payload.id
      );
      if (index !== -1) {
        state.applications[index] = action.payload;
        localStorage.setItem("jobs", JSON.stringify(state.applications));
      }
    },
    deleteJob: (state, action) => {
      state.applications = state.applications.filter(
        (job) => job.id !== action.payload
      );
      localStorage.setItem("jobs", JSON.stringify(state.applications));
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.applications = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addJob, updateJob, deleteJob, setSearchTerm, setStatusFilter } =
  jobSlice.actions;

export default jobSlice.reducer;
