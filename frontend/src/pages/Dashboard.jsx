import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Upload states
  const [patientName, setPatientName] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      const response = await api.get('/cases/list');
      if (response.data.success) {
        setCases(response.data.cases);
      }
    } catch (err) {
      console.error("Failed to fetch cases", err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleCreateCase = async (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      alert("Please select at least one slide image.");
      return;
    }
    
    setUploading(true);
    const formData = new FormData();
    formData.append('patient_name', patientName);
    selectedFiles.forEach(file => {
      formData.append('slides', file);
    });

    try {
      const response = await api.post('/cases/create', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (response.data.success) {
        setPatientName('');
        setSelectedFiles([]);
        fetchCases();
      }
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to create case.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline-md text-on-surface">Case Management</h1>
          <p className="font-body-base text-on-surface-variant">Create new cases and upload histopathology slides</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Upload Section */}
        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant flex flex-col gap-4">
          <h2 className="font-title-lg text-primary border-b border-outline-variant pb-2">New Case</h2>
          <form onSubmit={handleCreateCase} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-label-md text-on-surface">Patient Name / ID</label>
              <input 
                type="text" 
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full h-10 px-3 bg-surface border border-outline rounded text-body-base"
                placeholder="e.g., PT-8829"
                required
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="font-label-md text-on-surface">Upload Slides</label>
              <input 
                type="file" 
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-outline-variant file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-on-primary hover:file:opacity-90 cursor-pointer"
                required
              />
              {selectedFiles.length > 0 && (
                <p className="text-sm text-primary mt-1">{selectedFiles.length} file(s) selected</p>
              )}
            </div>

            <button 
              type="submit" 
              disabled={uploading}
              className="mt-2 w-full h-10 bg-primary text-on-primary font-label-large rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {uploading ? 'Creating...' : 'Create Case & Upload'}
            </button>
          </form>
        </div>

        {/* Existing Cases List */}
        <div className="lg:col-span-2 bg-surface-container rounded-xl border border-outline-variant overflow-hidden">
          <div className="p-4 border-b border-outline-variant bg-surface-container-high flex justify-between items-center">
            <h2 className="font-title-lg text-on-surface">Recent Cases</h2>
            <span className="material-symbols-outlined text-outline-variant cursor-pointer" onClick={fetchCases}>refresh</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container">
                  <th className="p-4 font-label-md text-on-surface-variant">Case ID</th>
                  <th className="p-4 font-label-md text-on-surface-variant">Patient</th>
                  <th className="p-4 font-label-md text-on-surface-variant">Slides</th>
                  <th className="p-4 font-label-md text-on-surface-variant">Max DOI (mm)</th>
                  <th className="p-4 font-label-md text-on-surface-variant">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="p-4 text-center text-outline-variant">Loading...</td></tr>
                ) : cases.length === 0 ? (
                  <tr><td colSpan="5" className="p-4 text-center text-outline-variant">No cases found. Upload a slide to begin.</td></tr>
                ) : (
                  cases.map(c => (
                    <tr key={c.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
                      <td className="p-4 font-body-base text-primary font-medium">{c.case_id}</td>
                      <td className="p-4 font-body-base text-on-surface">{c.patient_name}</td>
                      <td className="p-4 font-body-base text-on-surface-variant">{c.slide_count}</td>
                      <td className="p-4 font-body-base text-on-surface">
                        {c.max_doi_mm ? c.max_doi_mm.toFixed(2) : <span className="text-warning">Pending</span>}
                      </td>
                      <td className="p-4">
                        <button 
                          onClick={() => navigate(`/case-detail/${c.id}`)} 
                          className="px-3 py-1 bg-secondary text-on-secondary rounded text-sm hover:opacity-90"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
