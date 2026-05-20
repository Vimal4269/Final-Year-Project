import React from 'react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full relative">
      
      
{/*  SideNavBar (The Anchor)  */}

{/*  TopAppBar  */}

{/*  Main Workspace  */}
<main className="  min-h-full">
<div className="p-margin-page max-w-6xl mx-auto">

<div className="grid grid-cols-12 gap-gutter">
{/*  Profile Section  */}
<section className="col-span-12 lg:col-span-8 bg-white border border-outline-variant p-6 rounded-sm shadow-sm">
<div className="flex items-start gap-6 mb-6">
<div className="w-24 h-24 bg-surface-container-highest rounded-sm overflow-hidden flex-shrink-0">
<img alt="Pathologist Profile" className="w-full h-full object-cover" data-alt="A professional headshot of a middle-aged male pathologist wearing a crisp white medical coat and a subtle stethoscope. He has a calm, confident expression, set against a clean, softly lit clinical office background. The lighting is bright and professional, adhering to a minimalist, high-contrast medical aesthetic with a cool-toned color palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHrANYsuxEUBcn1n8Z-YExJtdtKvaZX-IiBkOYZNkGF1i3aGs3XpjQpQNAfsrV7XwzA-7kE0UZMFjzr4uxexESo-6uJkpx0cJBw6CmtfAKRkDKdhjMs57KMVgjXJ9s42iIAVMTdx9SAwmBCu4OcgvFHmwtPx-6xbsGawIXw3T7B4CWnnHSejVNr1PHPeMXcME6sNu6KsH9z_-fDnfA_j-AD6qPnJVY2NEM5cs-Yd3_SviMBjZih17L0iUvJfMj0QZ-jPxpLPrRKuUW"/>
</div>
<div className="flex-grow">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md text-on-surface">Dr. Julian Pierce</h3>
<p className="font-body-base text-body-base text-primary font-medium">Chief Histopathologist</p>
</div>
<span className="bg-surface-container-high px-2 py-1 font-mono-data text-mono-data text-on-surface-variant rounded">ID: HP-110492</span>
</div>
<div className="mt-4 grid grid-cols-2 gap-4">
<div>
<p className="font-label-caps text-label-caps text-on-surface-variant mb-1">Hospital / Lab</p>
<p className="font-body-base text-body-base">St. Jude Medical Research Center</p>
</div>
<div>
<p className="font-label-caps text-label-caps text-on-surface-variant mb-1">Specialization</p>
<p className="font-body-base text-body-base">Dermatopathology &amp; Cytology</p>
</div>
</div>
</div>
</div>
</section>
{/*  System Info Card  */}
<section className="col-span-12 lg:col-span-4 bg-surface-container text-on-surface-variant p-6 rounded-sm border border-outline-variant flex flex-col justify-between">
<div>
<div className="flex items-center gap-2 mb-4">
<span className="material-symbols-outlined text-primary">info</span>
<span className="font-label-caps text-label-caps uppercase">System Version</span>
</div>
<p className="font-mono-data text-mono-data text-on-surface">v2.4.1-Stable (Build 8829)</p>
<p className="font-body-sm text-body-sm mt-2">Last updated: Oct 24, 2024</p>
</div>
<div className="mt-6 pt-6 border-t border-outline-variant">
<p className="font-label-caps text-label-caps mb-2">Hardware Status</p>
<div className="flex items-center gap-2">
<div className="w-2 h-2 bg-primary rounded-full"></div>
<span className="font-mono-data text-mono-data text-on-surface">GPU Acceleration Active</span>
</div>
</div>
</section>
{/*  Magnification Presets  */}
<section className="col-span-12 bg-white border border-outline-variant p-6 rounded-sm">
<h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase">Magnification Presets</h3>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
{/*  4x  */}
<div className="border border-outline-variant p-4 rounded-sm hover:bg-surface-variant transition-colors cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="font-display-lg text-display-lg">4<span className="text-on-surface-variant text-xl">x</span></span>
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">check_circle</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Scanning View</p>
</div>
{/*  10x  */}
<div className="border border-outline-variant p-4 rounded-sm hover:bg-surface-variant transition-colors cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="font-display-lg text-display-lg">10<span className="text-on-surface-variant text-xl">x</span></span>
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">check_circle</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Low Power</p>
</div>
{/*  40x (DEFAULT)  */}
<div className="border-2 border-primary bg-primary-container/10 p-4 rounded-sm cursor-pointer relative overflow-hidden">
<div className="absolute top-0 right-0 bg-primary text-white text-[9px] px-2 py-0.5 font-bold uppercase tracking-widest">Default</div>
<div className="flex justify-between items-start mb-4">
<span className="font-display-lg text-display-lg text-primary">40<span className="text-primary text-xl">x</span></span>
<span className="material-symbols-outlined text-primary" style={{"fontVariationSettings":"'FILL' 1"}}>check_circle</span>
</div>
<p className="font-body-sm text-body-sm text-primary font-bold">Diagnostic Power</p>
</div>
{/*  100x  */}
<div className="border border-outline-variant p-4 rounded-sm hover:bg-surface-variant transition-colors cursor-pointer group">
<div className="flex justify-between items-start mb-4">
<span className="font-display-lg text-display-lg">100<span className="text-on-surface-variant text-xl">x</span></span>
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">check_circle</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Oil Immersion</p>
</div>
</div>
</section>
{/*  Display Toggles & Database  */}
<section className="col-span-12 lg:col-span-6 bg-white border border-outline-variant p-6 rounded-sm">
<h3 className="font-label-caps text-label-caps text-on-surface-variant mb-6 uppercase">Interface &amp; Performance</h3>
<div className="space-y-6">
<div className="flex items-center justify-between">
<div>
<p className="font-body-base text-body-base font-bold">Interface Theme</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Use dark mode for low-light lab environments.</p>
</div>
<div className="w-12 h-6 bg-outline-variant rounded-full p-1 relative cursor-pointer">
<div className="w-4 h-4 bg-white rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between">
<div>
<p className="font-body-base text-body-base font-bold">Hardware Acceleration</p>
<p className="font-body-sm text-body-sm text-on-surface-variant">Use local GPU for WSI rendering (Recommended).</p>
</div>
<div className="w-12 h-6 bg-primary rounded-full p-1 flex justify-end cursor-pointer">
<div className="w-4 h-4 bg-white rounded-full"></div>
</div>
</div>
</div>
</section>
<section className="col-span-12 lg:col-span-6 bg-white border border-outline-variant p-6 rounded-sm">
<h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 uppercase">Data Management</h3>
<div className="space-y-4">
<div>
<label className="block font-label-caps text-label-caps text-on-surface-variant mb-2">LOCAL DATABASE PATH</label>
<div className="flex gap-2">
<input className="flex-grow bg-surface-container border border-outline-variant px-3 py-2 font-mono-data text-mono-data rounded-sm focus:outline-none focus:border-primary transition-colors" type="text" value="C:/ProgramData/DOI_AI/local_db/v2/archives"/>
<button className="bg-surface-container-highest px-4 border border-outline-variant rounded-sm flex items-center" onClick={() => alert('Feature coming soon - Backend pending')}>
<span className="material-symbols-outlined text-on-surface-variant">folder_open</span>
</button>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Storage must have at least 500GB free for slide caching.</p>
</div>
</div>
</section>
{/*  Footer Actions  */}

</div>
</div>
</main>

      
    </div>
  );
};

export default Settings;
