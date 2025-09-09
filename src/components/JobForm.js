import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import { addJob, updateJob } from "../redux/jobSlice"; // ✅ اپنی slice کا path ڈالیں

const initialForm = {
  jobTitle: "",
  company: "",
  status: "Applied",
  dateApplied: "",
  notes: "",
};

function JobForm({ editingJob, setEditingJob }) {
  // ✅ props کے ذریعے handle کریں
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (editingJob) setFormData(editingJob);
  }, [editingJob]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingJob) {
      dispatch(updateJob(formData));
      setEditingJob(null); // ✅ parent state reset کریں
    } else {
      dispatch(addJob({ ...formData, id: uuidv4() }));
    }
    setFormData(initialForm);
  };

  return (
    <form className="myform" onSubmit={handleSubmit}>
      <div className="row">
        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          required
        />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <input
          type="date"
          name="dateApplied"
          value={formData.dateApplied}
          onChange={handleChange}
        />
      </div>
      <textarea
        name="notes"
        placeholder="Notes"
        value={formData.notes}
        onChange={handleChange}
      />
      <button className="addbtn" type="submit">
        {editingJob ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default JobForm;
