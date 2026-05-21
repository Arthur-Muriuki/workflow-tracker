import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { applicationService } from '../api';

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    applicant_name: '',
    applicant_email: '',
    company_name: '',
    application_type: 'REC',
    description: ''
  });

  useEffect(() => {
    if (id) {
      applicationService.get(id).then(res => setFormData(res.data));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await applicationService.update(id, formData);
      } else {
        await applicationService.create(formData);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      alert("An error occurred while saving.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{id ? 'Edit Application' : 'New Application'}</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Applicant Name</label>
          <input type="text" required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            value={formData.applicant_name} onChange={e => setFormData({...formData, applicant_name: e.target.value})} />
        </div>
        
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input type="email" required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
              value={formData.applicant_email} onChange={e => setFormData({...formData, applicant_email: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Company</label>
            <input type="text" required className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
              value={formData.company_name} onChange={e => setFormData({...formData, company_name: e.target.value})} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Application Type</label>
          <select className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 bg-white"
            value={formData.application_type} onChange={e => setFormData({...formData, application_type: e.target.value})}>
            <option value="REC">Recordation</option>
            <option value="REN">Renewal</option>
            <option value="COO">Change of Ownership</option>
            <option value="CON">Change of Name</option>
            <option value="DIS">Discontinuation</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
          <textarea required rows="4" className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
            value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        </div>

        <div className="flex gap-4 pt-4 border-t border-gray-100">
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
            {loading ? 'Saving...' : 'Save as Draft'}
          </button>
          <button type="button" onClick={() => navigate('/')} className="text-gray-600 px-6 py-2.5 font-medium hover:bg-gray-100 rounded-lg transition">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;