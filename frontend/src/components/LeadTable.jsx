import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { getLeads } from "../api/api";

const LeadTable = forwardRef(
  ({ searchQuery, filterStatus, filterQualification }, ref) => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortConfig, setSortConfig] = useState({
      key: null,
      direction: "ascending",
    });

    const fetchLeads = async () => {
      try {
        setLoading(true);
        const response = await getLeads();
        setLeads(response.data || []);
        setError(null);
      } catch (err) {
        setError("Failed to fetch leads. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchLeads();
    }, []);

    useImperativeHandle(ref, () => ({
      fetchLeads,
    }));

    const sortLeads = (key) => {
      let direction = "ascending";
      if (sortConfig.key === key && sortConfig.direction === "ascending") {
        direction = "descending";
      }

      const sortedLeads = [...leads].sort((a, b) => {
        if (a[key] < b[key]) {
          return direction === "ascending" ? -1 : 1;
        }
        if (a[key] > b[key]) {
          return direction === "ascending" ? 1 : -1;
        }
        return 0;
      });

      setLeads(sortedLeads);
      setSortConfig({ key, direction });
    };

    const getStatusColor = (status) => {
      switch (status) {
        case "New":
          return "bg-blue-100 text-blue-800";
        case "Qualified":
          return "bg-green-100 text-green-800";
        case "Contacted":
          return "bg-yellow-100 text-yellow-800";
        case "Unqualified":
          return "bg-red-100 text-red-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    };

    const filteredLeads = leads.filter((lead) => {
      const matchesSearch = lead.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesStatus = !filterStatus || lead.status === filterStatus;
      const matchesQualification =
        !filterQualification || lead.qualification === filterQualification;
      return matchesSearch && matchesStatus && matchesQualification;
    });

    if (loading)
      return <div className="text-center py-8">Loading leads...</div>;
    if (error)
      return <div className="text-center py-8 text-red-500">{error}</div>;

    return (
      <div className="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                onClick={() => sortLeads("name")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Name
              </th>
              <th
                onClick={() => sortLeads("phone")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Contact
              </th>
              <th
                onClick={() => sortLeads("status")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Status
              </th>
              <th
                onClick={() => sortLeads("qualification")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Qualification
              </th>
              <th
                onClick={() => sortLeads("interestField")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Interest
              </th>
              <th
                onClick={() => sortLeads("source")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Source
              </th>
              <th
                onClick={() => sortLeads("assignedTo")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Assigned To
              </th>
              <th
                onClick={() => sortLeads("updatedAt")}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
              >
                Updated At
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <tr key={lead._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 hover:underline">
                    {lead.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                        lead.status
                      )}`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.qualification}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.interestField}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.source}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {lead.assignedTo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(lead.updatedAt).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }
);

export default LeadTable;
