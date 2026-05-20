import React from 'react';
import { useNavigate } from 'react-router-dom';

const CaseHistory = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full relative">
      
      
{/*  SideNavBar (Shared Component)  */}

{/*  Main Content Area  */}
<div className=" flex-grow flex flex-col h-full">
{/*  TopAppBar (Shared Component)  */}

{/*  Case History Workspace  */}
<main className="flex-grow p-margin-page overflow-hidden flex flex-col gap-6">
{/*  Header & Search Bar  */}
<section className="flex flex-col gap-4">
<div className="flex justify-between items-end">
<div>
<h2 className="font-display-lg text-display-lg text-on-surface">Case History Archive</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Comprehensive diagnostic log for histopathology analysis</p>
</div>
</div>
<div className="flex gap-4 items-center">
<div className="relative flex-grow">
<span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" data-icon="search">search</span>
<input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-0 text-body-base font-body-base outline-none transition-all" placeholder="Search by Patient ID, Slide ID, or Pathologist..." type="text"/>
</div>
<button className="flex items-center gap-2 px-6 py-3 bg-surface-container-high border border-outline-variant hover:bg-surface-container-highest transition-colors font-label-caps text-label-caps text-on-surface" onClick={() => alert('Feature coming soon - Backend pending')}>
<span className="material-symbols-outlined text-[18px]" data-icon="filter_list">filter_list</span>
                        Filters
                    </button>
</div>
</section>
{/*  Data Table Container  */}
<section className="flex-grow bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col rounded-lg shadow-sm">
<div className="flex-grow overflow-auto">
<table className="w-full text-left border-collapse">
<thead className="sticky top-0 bg-surface-container-high z-10">
<tr className="border-b border-outline-variant">
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">Date</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">Patient ID</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">Slide ID</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">DOI (mm)</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">T-Stage</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant">Status</th>
<th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant font-mono-data text-mono-data">
{/*  Row 1  */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4">2024-05-12</td>
<td className="px-6 py-4 font-semibold">PT-8829</td>
<td className="px-6 py-4">H-2024-X</td>
<td className="px-6 py-4">4.28</td>
<td className="px-6 py-4">
<span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold">T2</span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-100 text-green-800 text-[11px] font-semibold uppercase">
<span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Finalized
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
<button title="View" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="visibility">visibility</span></button>
<button title="Edit" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
{/*  Row 2  */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4">2024-05-12</td>
<td className="px-6 py-4 font-semibold">PT-9102</td>
<td className="px-6 py-4">H-2024-Y</td>
<td className="px-6 py-4">1.15</td>
<td className="px-6 py-4">
<span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold">T1</span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-100 text-blue-800 text-[11px] font-semibold uppercase">
<span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span> In Review
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
<button title="View" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="visibility">visibility</span></button>
<button title="Edit" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
{/*  Row 3  */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4">2024-05-11</td>
<td className="px-6 py-4 font-semibold">PT-7741</td>
<td className="px-6 py-4">S-2024-A</td>
<td className="px-6 py-4">--</td>
<td className="px-6 py-4">
<span className="px-2 py-0.5 bg-surface-container-highest text-on-surface-variant rounded text-[10px] font-bold">N/A</span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-100 text-amber-800 text-[11px] font-semibold uppercase animate-pulse">
<span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span> Processing
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
<button title="View" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="visibility">visibility</span></button>
<button title="Edit" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
{/*  Row 4  */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4">2024-05-11</td>
<td className="px-6 py-4 font-semibold">PT-8223</td>
<td className="px-6 py-4">H-2024-L</td>
<td className="px-6 py-4">7.82</td>
<td className="px-6 py-4">
<span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold">T3</span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-100 text-green-800 text-[11px] font-semibold uppercase">
<span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Finalized
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
<button title="View" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="visibility">visibility</span></button>
<button title="Edit" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
{/*  Row 5  */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4">2024-05-11</td>
<td className="px-6 py-4 font-semibold">PT-1109</td>
<td className="px-6 py-4">H-2024-B</td>
<td className="px-6 py-4">3.90</td>
<td className="px-6 py-4">
<span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold">T2</span>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-100 text-green-800 text-[11px] font-semibold uppercase">
<span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Finalized
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
<button title="View" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="visibility">visibility</span></button>
<button title="Edit" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined hover:text-primary" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
{/*  Pagination  */}
<div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex justify-between items-center">
<span className="font-body-sm text-body-sm text-on-surface-variant">Showing 1 to 5 of 124 cases</span>
<div className="flex items-center gap-2">
<button className="p-1 hover:bg-surface-container-high transition-colors rounded-full" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span></button>
<span className="font-label-caps text-label-caps px-2 py-1 bg-primary text-on-primary">1</span>
<span className="font-label-caps text-label-caps px-2 py-1 text-on-surface-variant cursor-pointer hover:bg-surface-container-high">2</span>
<span className="font-label-caps text-label-caps px-2 py-1 text-on-surface-variant cursor-pointer hover:bg-surface-container-high">3</span>
<span className="font-label-caps text-label-caps px-2 py-1 text-on-surface-variant">...</span>
<span className="font-label-caps text-label-caps px-2 py-1 text-on-surface-variant cursor-pointer hover:bg-surface-container-high">25</span>
<button className="p-1 hover:bg-surface-container-high transition-colors rounded-full" onClick={() => alert('Feature coming soon - Backend pending')}><span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span></button>
</div>
</div>
</section>
{/*  Footer Stats  */}

</main>
</div>

      
    </div>
  );
};

export default CaseHistory;
