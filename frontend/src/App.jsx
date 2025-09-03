import React, { useState, useRef } from "react";
import LeadForm from "./components/LeadForm";
import LeadTable from "./components/LeadTable";

const App = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterQualification, setFilterQualification] = useState("");
  const leadTableRef = useRef();

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  const handleLeadAdded = () => {
    if (leadTableRef.current) {
      leadTableRef.current.fetchLeads();
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row justify-between items-center mb-6">
        <div className="mb-4 md:mb-0">
          <h1 className="text-3xl font-bold text-gray-800">Leads</h1>
          <p className="text-gray-500">Manage and track your leads</p>
        </div>
        <button
          onClick={handleOpenForm}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md shadow-md transition-colors duration-200 w-full md:w-auto"
        >
          + Add Lead
        </button>
      </header>

      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-grow px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border rounded-md hover:bg-gray-100"
          >
            Filters
          </button>
        </div>
        {showFilters && (
          <div className="mt-4 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Unqualified">Unqualified</option>
            </select>
            <select
              value={filterQualification}
              onChange={(e) => setFilterQualification(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="">All Qualifications</option>
              <option value="High School">High School</option>
              <option value="Associate Degree">Associate Degree</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
              <option value="Doctorate">Doctorate</option>
            </select>
          </div>
        )}
      </div>

      <LeadTable
        ref={leadTableRef}
        searchQuery={searchQuery}
        filterStatus={filterStatus}
        filterQualification={filterQualification}
      />

      {isFormOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-h-[90vh] overflow-y-auto w-full md:w-auto">
            <LeadForm onClose={handleCloseForm} onLeadAdded={handleLeadAdded} />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
