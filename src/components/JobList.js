import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteJob } from "../redux/jobSlice";
import JobForm from "./JobForm";

function JobList() {
  const { applications, status, error, searchTerm, statusFilter } = useSelector(
    (state) => state.jobs
  );
  const dispatch = useDispatch();
  const [editingJob, setEditingJob] = useState(null);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  const filteredJobs = applications.filter((job) => {
    const matchesSearch =
      job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <>
      {editingJob && (
        <JobForm editingJob={editingJob} setEditingJob={setEditingJob} />
      )}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Status</th>
              <th>Date Applied</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((job) => (
              <tr key={job.id} className="border">
                <td>{job.jobTitle}</td>
                <td>{job.company}</td>
                <td>{job.status}</td>
                <td>{job.dateApplied}</td>
                <td>{job.notes}</td>
                <td>
                  <button onClick={() => setEditingJob(job)}>Edit</button>
                  <button onClick={() => dispatch(deleteJob(job.id))}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredJobs.length === 0 && (
              <tr>
                <td>No jobs found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default JobList;
