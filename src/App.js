import React, { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { fetchJobs } from "./redux/jobSlice";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import FilterBar from "./components/FilterBar";

function App() {
  return (
    <>
      <div className="box">
        <h1 className="heading">Job Application Tracker</h1>
        <JobForm />
        <FilterBar />
        <JobList />
      </div>
    </>
  );
}

export default App;
