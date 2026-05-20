import React from 'react';
import { useNavigate } from 'react-router-dom';

const RiskScore = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full relative">
      
      
{/*  SideNavBar  */}

{/*  Main Content Wrapper  */}
<div className=" flex flex-col flex-1 overflow-hidden">
{/*  TopAppBar  */}

{/*  Workspace Canvas  */}
<main className="flex-1 overflow-y-auto p-margin-page bg-surface-container-low">
<div className="max-w-[1400px] mx-auto">
<div className="mb-6">
<h2 className="font-display-lg text-display-lg text-on-background">Clinical Risk Assessment</h2>
<p className="text-on-surface-variant">Comprehensive staging and prognostic analysis using histological markers and patient history.</p>
</div>
<div className="grid grid-cols-12 gap-gutter">
{/*  Left Column: Inputs  */}
<div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter">
<section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
<h3 className="font-headline-md text-headline-md mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-primary">person_search</span>
                                Patient Demographics
                            </h3>
<div className="grid grid-cols-2 gap-6">
<div className="flex flex-col gap-2">
<label className="font-label-caps text-label-caps text-on-surface-variant">Patient Age (Years)</label>
<input className="w-full border border-outline-variant bg-surface-bright px-3 py-2 text-body-base focus:border-primary focus:ring-0 active:border-primary outline-none transition-all" placeholder="Enter age" type="number"/>
</div>
<div className="flex flex-col gap-2">
<label className="font-label-caps text-label-caps text-on-surface-variant">Biological Sex</label>
<select className="w-full border border-outline-variant bg-surface-bright px-3 py-2 text-body-base focus:border-primary focus:ring-0 outline-none">
<option>Select</option>
<option>Male</option>
<option>Female</option>
<option>Other</option>
</select>
</div>
</div>
</section>
<section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
<h3 className="font-headline-md text-headline-md mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-primary">smoking_rooms</span>
                                Lifestyle Factors
                            </h3>
<div className="flex flex-col gap-8">
<div className="flex flex-col gap-3">
<div className="flex justify-between items-center">
<label className="font-label-caps text-label-caps text-on-surface-variant">Tobacco Consumption (Cigarettes/Day)</label>
<span className="font-mono-data text-mono-data text-primary font-bold">12</span>
</div>
<input max="40" min="0" step="1" type="range" value="12"/>
<div className="flex justify-between text-[10px] text-outline">
<span>Non-smoker</span>
<span>Heavy (40+)</span>
</div>
</div>
<div className="flex flex-col gap-3">
<div className="flex justify-between items-center">
<label className="font-label-caps text-label-caps text-on-surface-variant">Alcohol consumption (Units/Week)</label>
<span className="font-mono-data text-mono-data text-primary font-bold">8</span>
</div>
<input max="50" min="0" step="1" type="range" value="8"/>
<div className="flex justify-between text-[10px] text-outline">
<span>None</span>
<span>High (50+)</span>
</div>
</div>
</div>
</section>
<section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-lg">
<h3 className="font-headline-md text-headline-md mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-primary">history_edu</span>
                                Clinical History &amp; Lesions
                            </h3>
<div className="space-y-4">
<label className="flex items-center gap-4 p-3 border border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors group">
<input className="w-4 h-4 rounded-sm border-outline text-primary focus:ring-0" type="checkbox"/>
<div className="flex flex-col">
<span className="text-body-base font-semibold">Squamous Cell Carcinoma (SCC)</span>
<span className="text-body-sm text-on-surface-variant">Previous malignancy confirmed in primary site</span>
</div>
</label>
<label className="flex items-center gap-4 p-3 border border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors group">
<input className="w-4 h-4 rounded-sm border-outline text-primary focus:ring-0" type="checkbox"/>
<div className="flex flex-col">
<span className="text-body-base font-semibold">Leukoplakia</span>
<span className="text-body-sm text-on-surface-variant">White patch or plaque that cannot be characterized</span>
</div>
</label>
<label className="flex items-center gap-4 p-3 border border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors group">
<input className="w-4 h-4 rounded-sm border-outline text-primary focus:ring-0" type="checkbox"/>
<div className="flex flex-col">
<span className="text-body-base font-semibold">Erythroplakia</span>
<span className="text-body-sm text-on-surface-variant">Red velvety patch on the mucous membrane</span>
</div>
</label>
</div>
</section>
</div>
{/*  Right Column: Staging Output  */}
<div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter">
<section className="bg-surface-container-lowest border border-outline-variant p-8 rounded-lg flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden min-h-[400px]">
<div className="absolute top-0 right-0 p-4">
<span className="bg-secondary-container text-on-secondary-container px-2 py-1 text-[10px] font-bold rounded">PREDICTION ACTIVE</span>
</div>
<div className="w-full mb-8">
<h4 className="font-label-caps text-label-caps text-on-surface-variant mb-4">Predicted Clinical Staging</h4>
<div className="font-display-lg text-[48px] leading-tight text-primary font-extrabold tracking-tight mb-2">pT2 N0 M0</div>
<div className="inline-block px-3 py-1 bg-primary-fixed text-on-primary-fixed rounded-full text-body-sm font-semibold">Stage II Early Detection</div>
</div>
<div className="w-full grid grid-cols-2 gap-4 mb-8">
<div className="bg-surface p-4 border border-outline-variant text-left">
<div className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">DOI Value</div>
<div className="text-headline-md font-mono-data text-primary">6.42 mm</div>
</div>
<div className="bg-surface p-4 border border-outline-variant text-left">
<div className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Confidence</div>
<div className="text-headline-md font-mono-data text-primary">94.8%</div>
</div>
</div>
<div className="w-full bg-surface-container border border-outline-variant p-4 mb-8 text-left">
<div className="flex items-center gap-2 mb-2">
<span className="material-symbols-outlined text-secondary text-sm">info</span>
<span className="text-body-sm font-semibold text-secondary">Diagnostic Note</span>
</div>
<p className="text-body-sm text-on-surface-variant">Depth of Invasion (DOI) &gt; 5mm suggests a significant risk of lymph node metastasis. Evaluation of level I-III recommended.</p>
</div>
<button className="w-full py-4 bg-primary text-on-primary font-headline-md text-headline-md hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-md" onClick={() => alert('Feature coming soon - Backend pending')}>
<span className="material-symbols-outlined">analytics</span>
                                Generate Risk Score
                            </button>
</section>
<div className="bg-surface-container-high border border-outline-variant p-4 rounded-lg">
<div className="flex gap-4">
<img alt="Scan Preview" className="w-32 h-32 object-cover border border-outline-variant grayscale-[30%]" data-alt="A microscopic histopathology view of oral tissue showing squamous cell carcinoma with deep infiltration. The slide features vibrant purple and pink hematoxylin and eosin staining, showing cellular structure at high magnification. The lighting is crisp and even, suitable for medical analysis in a clinical software interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtKcqoMHxJHB2ECFWfWKF2osPAcnd9WP_CRsIW07EklW1gB5SRs4i95YxDPdoNe39y0aELa_GkyU4OQqCUZHWTiEejWAdnd-2_1GcpQVbglMq3uZd1wpkl8dQroIl90Spf2sT2uME1Yu8j6NXV1qBO0f0ypW5XrmTcifvqfMHT9LOSgJRrwSqj9KYEv5duXCADt45Ult7pSJNCr7p1tArc_l75icrM_O8yLgH7Va2i81988Gm6LNLqpCmU3b3djRGE1GwgYda7_CSQ"/>
<div className="flex flex-col justify-center gap-1">
<span className="font-label-caps text-label-caps text-on-surface-variant">Source scan preview</span>
<span className="text-body-base font-bold text-on-surface">Region of Interest: A-4</span>
<span className="text-body-sm text-on-surface-variant">Processed: 2024-05-12 14:30 GMT</span>
<a className="text-body-sm text-primary font-semibold flex items-center gap-1 mt-2" href="#/">
                                        View full slide <span className="material-symbols-outlined text-xs">open_in_new</span>
</a>
</div>
</div>
</div>
</div>
</div>
</div>
</main>
</div>

      
    </div>
  );
};

export default RiskScore;
