import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { applicationService } from '../api';

const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [comment, setComment] = useState('');

  const fetchApp = () => applicationService.get(id).then(res => setApp(res.data));
  
  useEffect(() => { 
    fetchApp(); 
  }, [id]);

  const handleAction = async (actionFn, data = null) => {
    try {
      if (data) {
        await actionFn(id, data);
      } else {
        await actionFn(id);
      }
      fetchApp(); // Refresh data after action
      setComment(''); // Clear comment field
    } catch (err) { 
      alert(err.response?.data?.message || "Action failed"); 
    }
  };

  if (!app) return <div className="p-10 text-center">Loading details...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-6">
      {/* Header Card */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Application Details</h2>
            <p className="text-sm font-mono text-gray-500">Tracking: {app.tracking_number}</p>
          </div>
          <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-gray-100 text-gray-800 border border-gray-200">
            Status: {app.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Applicant Info</h4>
            <p className="text-lg font-medium text-gray-900">{app.applicant_name}</p>
            <p className="text-gray-600">{app.applicant_email}</p>
            <p className="text-gray-600 mt-2"><span className="font-medium text-gray-700">Company:</span> {app.company_name}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Application Info</h4>
            <p className="text-gray-800"><span className="font-medium text-gray-700">Type:</span> {app.application_type}</p>
            <p className="text-gray-800 mt-2"><span className="font-medium text-gray-700">Description:</span><br/>{app.description}</p>
          </div>
        </div>
      </div>

      {/* Reviewer Comment Alert */}
      {app.reviewer_comment && (
        <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
          <h4 className="font-bold text-yellow-800 mb-1">Reviewer Feedback</h4>
          <p className="text-yellow-700">{app.reviewer_comment}</p>
        </div>
      )}

      {/* Action Area (State Machine) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Available Actions</h4>
        <div className="flex gap-3">
          
          {/* Draft or Need Info actions */}
          {(app.status === 'DRF' || app.status === 'NFI') && (
            <>
              <Link to={`/edit/${app.id}`} className="bg-gray-800 text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-900 transition">Edit Details</Link>
              <button onClick={() => handleAction(applicationService.submit)} className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition">Submit Application</button>
            </>
          )}

          {/* Submitted action */}
          {app.status === 'SUB' && (
            <button onClick={() => handleAction(applicationService.startReview)} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition">Start Review</button>
          )}

          {/* In Review actions */}
          {app.status === 'REV' && (
            <div className="w-full space-y-4">
              <textarea className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500" rows="3" placeholder="Add a comment (Required for Need More Info or Rejection)"
                value={comment} onChange={e => setComment(e.target.value)} />
              <div className="flex gap-3">
                <button onClick={() => handleAction(applicationService.recordDecision, { status: 'APP', reviewer_comment: comment })} className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition">Approve</button>
                <button onClick={() => handleAction(applicationService.recordDecision, { status: 'NFI', reviewer_comment: comment })} className="bg-yellow-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-yellow-600 transition">Need More Info</button>
                <button onClick={() => handleAction(applicationService.recordDecision, { status: 'REJ', reviewer_comment: comment })} className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition">Reject</button>
              </div>
            </div>
          )}

          {/* Approved/Rejected */}
          {(app.status === 'APP' || app.status === 'REJ') && (
            <p className="text-gray-500 italic">No further actions available. Application is closed.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;