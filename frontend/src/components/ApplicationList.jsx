import React, { useEffect, useState } from 'react';
import { applicationService } from '../api';
import { Link } from 'react-router-dom';
import { PlusCircle, FileText, Search, Filter } from 'lucide-react';

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    applicationService.list()
      .then(res => {
        setApplications(res.data);
        setFilteredApps(res.data);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  // Handle Filtering Logic
  useEffect(() => {
    let result = applications;

    if (statusFilter !== 'ALL') {
      result = result.filter(app => app.status === statusFilter);
    }

    if (searchTerm) {
      result = result.filter(app => 
        app.applicant_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.company_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredApps(result);
  }, [searchTerm, statusFilter, applications]);

  if (loading) return <div className="p-10 text-center font-medium">Loading applications...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Workflow Tracker</h1>
        <Link to="/create" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 transition-all">
          <PlusCircle size={20} /> New Application
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or company..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select 
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="DRF">Draft</option>
            <option value="SUB">Submitted</option>
            <option value="REV">In Review</option>
            <option value="APP">Approved</option>
            <option value="REJ">Rejected</option>
            <option value="NFI">Need More Info</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Tracking #</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Applicant</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredApps.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-blue-600">{app.tracking_number.slice(0, 8)}...</td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">{app.applicant_name}</div>
                  <div className="text-xs text-gray-500">{app.company_name}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold 
                    ${app.status === 'APP' ? 'bg-green-100 text-green-800' : 
                      app.status === 'REJ' ? 'bg-red-100 text-red-800' : 
                      app.status === 'NFI' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link to={`/application/${app.id}`} className="text-blue-600 hover:text-blue-900 font-medium text-sm flex items-center justify-end gap-1">
                    Details <FileText size={14} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredApps.length === 0 && (
          <div className="p-20 text-center text-gray-500 italic">No matching applications found.</div>
        )}
      </div>
    </div>
  );
};

export default ApplicationList;