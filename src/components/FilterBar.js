import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm, setStatusFilter } from "../redux/jobSlice";

function FilterBar() {
  const dispatch = useDispatch();
  const { searchTerm, statusFilter } = useSelector((state) => state.jobs);

  return (
    <div>
      <div className="row2">
        <div className="row">
          <input
            placeholder="Search by job/company"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          />
          <select
            value={statusFilter}
            onChange={(e) => dispatch(setStatusFilter(e.target.value))}
          >
            <option value="All">All</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
