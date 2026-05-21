import React, { useEffect, useState } from 'react';
import { applicationService } from '../api';
import { Link } from 'react-router-dom';
import { PlusCircle, FileText } from 'lucide-react';

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationService.list()
      .then(res => {
        setApplications(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center font-medium">Loading applications...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">Workflow Tracker</h1>
        <Link to="/create" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 transition-all">
          <PlusCircle size={20} /> New Application
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tracking #</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applicant</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-mono text-sm text-blue-600 font-medium">
                  {app.tracking_number.slice(0, 8)}...
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">{app.applicant_name}</div>
                  <div className="text-xs text-gray-500">{app.company_name}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{app.application_type}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold 
                    ${app.status === 'APP' ? 'bg-green-100 text-green-800' : 
                      app.status === 'REJ' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(app.created_at).toLocaleDateString()}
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
        {applications.length === 0 && (
          <div className="p-20 text-center text-gray-500 italic">No applications found yet.</div>
        )}
      </div>
    </div>
  );
};

export default ApplicationList;