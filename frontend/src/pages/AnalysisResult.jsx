import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';

const AnalysisResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCaseDetails();
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      const response = await api.get(`/cases/${id}`);
      if (response.data.success) {
        setCaseData(response.data.case);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load case details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-on-surface-variant">Loading Case Data...</div>;
  }

  if (!caseData) {
    return <div className="p-8 text-danger">Case not found.</div>;
  }

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline-md text-on-surface">Case Details: {caseData.case_id}</h1>
          <p className="font-body-base text-on-surface-variant">Patient: {caseData.patient_name}</p>
        </div>
        <div className="flex gap-4">
          <button 
            className="px-4 py-2 bg-surface-container border border-outline rounded text-primary hover:bg-surface-container-high transition-colors"
            onClick={() => fetchCaseDetails()}
          >
            Refresh
          </button>
          <button 
            className="px-4 py-2 bg-primary text-on-primary rounded font-label-large hover:opacity-90"
            onClick={() => navigate(`/report-preview/${caseData.id}`)}
          >
            Generate Final Report
          </button>
        </div>
      </div>

      {/* Case Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant flex flex-col items-center justify-center text-center">
          <span className="font-label-md text-on-surface-variant mb-2">Maximum DOI</span>
          <span className="font-display-md text-primary font-bold">
            {caseData.max_doi_mm ? `${caseData.max_doi_mm.toFixed(2)} mm` : 'Pending'}
          </span>
        </div>
        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant flex flex-col items-center justify-center text-center">
          <span className="font-label-md text-on-surface-variant mb-2">AJCC T-Stage</span>
          <span className={`font-display-md font-bold ${caseData.t_stage ? 'text-on-surface' : 'text-outline-variant'}`}>
            {caseData.t_stage || 'Pending'}
          </span>
        </div>
        <div className="bg-surface-container rounded-xl p-6 border border-outline-variant flex flex-col items-center justify-center text-center">
          <span className="font-label-md text-on-surface-variant mb-2">Clinical Risk</span>
          <span className={`font-display-md font-bold ${
            caseData.risk_classification === 'High' ? 'text-danger' : 
            caseData.risk_classification === 'Moderate' ? 'text-warning' : 
            caseData.risk_classification === 'Low' ? 'text-success' : 'text-outline-variant'
          }`}>
            {caseData.risk_classification || 'Pending'}
          </span>
        </div>
      </div>

      {/* Slides Grid */}
      <div>
        <h2 className="font-title-lg text-on-surface mb-4">Uploaded Slides ({caseData.slides.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseData.slides.map((slide, index) => (
            <div key={slide.id} className="bg-surface rounded-xl border border-outline-variant overflow-hidden flex flex-col">
              <div className="h-48 bg-surface-container flex items-center justify-center overflow-hidden">
                <img 
                  src={`http://127.0.0.1:5000/api/doi/slide_image/${slide.id}`} 
                  alt={`Slide ${index + 1}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<span class="material-symbols-outlined text-4xl text-outline-variant">image_not_supported</span>';
                  }}
                />
              </div>
              <div className="p-4 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-label-lg text-on-surface">Slide #{index + 1}</span>
                  {slide.doi_mm ? (
                    <span className="px-2 py-1 bg-success/10 text-success text-xs font-bold rounded">
                      DOI: {slide.doi_mm.toFixed(2)} mm
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-surface-container-high text-on-surface-variant text-xs font-bold rounded">
                      Unannotated
                    </span>
                  )}
                </div>
                <button 
                  onClick={() => navigate(`/annotate/${slide.id}`)}
                  className={`w-full py-2 rounded font-label-md transition-colors ${
                    slide.doi_mm 
                      ? 'border border-primary text-primary hover:bg-primary/5' 
                      : 'bg-primary text-on-primary hover:opacity-90'
                  }`}
                >
                  {slide.doi_mm ? 'Re-Annotate' : 'Annotate Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
