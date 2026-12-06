import React, { useState, useEffect } from 'react';
import { 
  Building, 
  HardHat, 
  Users, 
  Briefcase, 
  Package, 
  Wrench, 
  Truck, 
  Phone,
  X,
  Search,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  MapPin,
  ExternalLink,
  Lock
} from 'lucide-react';
import { UserRole } from '../../types';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { openContactPopup } from '../../services/contactLogs';

interface ConstructionSectionProps {
  currentRole?: UserRole | null;
  constructionPart: 'part_a' | 'part_b';
  setConstructionPart: (part: 'part_a' | 'part_b') => void;
  constructionSubTab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles';
  setConstructionSubTab: (tab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles') => void;
  constructionMaterialMode: 'new' | 'rented';
  setConstructionMaterialMode: (mode: 'new' | 'rented') => void;
  constructionMachineMode: 'new' | 'rented';
  setConstructionMachineMode: (mode: 'new' | 'rented') => void;
  filteredConstructionEngineers: any[];
  filteredConstructionLabours: any[];
  filteredConstructionVendors: any[];
  filteredConstructionMaterials: any[];
  filteredConstructionMachines: any[];
  filteredConstructionVehicles: any[];
  showFeedback: (msg: string, type: 'success' | 'info') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  appliedSearchQuery: string;
  setAppliedSearchQuery: (q: string) => void;
}

export const ConstructionSection: React.FC<ConstructionSectionProps> = ({
  currentRole,
  constructionPart,
  setConstructionPart,
  constructionSubTab,
  setConstructionSubTab,
  constructionMaterialMode,
  setConstructionMaterialMode,
  constructionMachineMode,
  setConstructionMachineMode,
  filteredConstructionEngineers,
  filteredConstructionLabours,
  filteredConstructionVendors,
  filteredConstructionMaterials,
  filteredConstructionMachines,
  filteredConstructionVehicles,
  showFeedback,
  searchQuery,
  setSearchQuery,
  appliedSearchQuery,
  setAppliedSearchQuery
}) => {
  const { user } = useAuth();
  // Modal overlay state: opens full-screen overlay for the clicked service
  const [activeModalTab, setActiveModalTab] = useState<'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles' | null>(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalTab(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openServiceModal = (tabId: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles') => {
    setConstructionSubTab(tabId);
    setActiveModalTab(tabId);
  };

  const closeServiceModal = () => {
    setActiveModalTab(null);
    setSearchQuery('');
    setAppliedSearchQuery('');
  };

  const CATEGORY_CARDS = [
    { 
      id: 'engineers' as const, 
      roman: 'I)',
      title: 'ENGINEER / STAFF', 
      desc: 'Civil, Structural, Site QA/QC, Billing & BBS Engineers',
      count: `${filteredConstructionEngineers.length} Available`,
      icon: HardHat, 
      accentColor: 'from-orange-500 to-amber-600',
      badgeBg: 'bg-orange-50 text-orange-700 border-orange-200',
      iconBg: 'bg-orange-100 text-orange-600'
    },
    { 
      id: 'labours' as const, 
      roman: 'II)',
      title: 'LABOURS', 
      desc: 'Masons, Carpenters, Fitters, Bar Benders, Plumbers & Crews',
      count: `${filteredConstructionLabours.length} Verified Crews`,
      icon: Users, 
      accentColor: 'from-teal-500 to-emerald-600',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
      iconBg: 'bg-teal-100 text-teal-600'
    },
    { 
      id: 'vendors' as const, 
      roman: 'III)',
      title: 'VENDORS', 
      desc: 'Turnkey Civil, High-Rise RCC & Foundation Contracting Firms',
      count: `${filteredConstructionVendors.length} Contractors`,
      icon: Briefcase, 
      accentColor: 'from-sky-500 to-blue-600',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      iconBg: 'bg-sky-100 text-sky-600'
    },
    { 
      id: 'materials' as const, 
      roman: 'IV)',
      title: 'MATERIALS', 
      desc: 'TMT Fe550D Steel, Cement, Sand, Aggregates & Scaffolding',
      count: `${filteredConstructionMaterials.length} Items Listed`,
      icon: Package, 
      accentColor: 'from-amber-500 to-yellow-600',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-100 text-amber-600'
    },
    { 
      id: 'machines' as const, 
      roman: 'V)',
      title: 'MACHINES', 
      desc: 'Batching Plants, Concrete Mixers, Soil Compactors & Hoists',
      count: `${filteredConstructionMachines.length} Machinery Units`,
      icon: Wrench, 
      accentColor: 'from-indigo-500 to-violet-600',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      iconBg: 'bg-indigo-100 text-indigo-600'
    },
    { 
      id: 'vehicles' as const, 
      roman: 'VI)',
      title: 'VEHICLES', 
      desc: 'JCB Backhoe Loaders, Transit Mixers, Hydra Cranes & Dumpers',
      count: `${filteredConstructionVehicles.length} Standby Units`,
      icon: Truck, 
      accentColor: 'from-rose-500 to-red-600',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-100 text-rose-600'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Catalog Header & Part A / Part B Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-900 p-4 sm:p-5 rounded-2xl text-white shadow-sm border border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-600 rounded-xl text-white shrink-0 shadow-sm">
            <Building size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-black tracking-tight text-white">
                Construction Services Catalog
              </h3>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                Single Click Modal View
              </span>
            </div>
            <p className="text-xs text-neutral-300 mt-0.5">
              Click any category below to open its dedicated full-screen marketplace modal (Part A & Part B).
            </p>
          </div>
        </div>

        {/* Part A & Part B Switcher */}
        <div className="flex bg-neutral-800/90 p-1.5 rounded-xl border border-neutral-700 shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setConstructionPart('part_a')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              constructionPart === 'part_a'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <span>🏗️</span> Part A (Civil & Finishing)
          </button>
          <button
            onClick={() => setConstructionPart('part_b')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              constructionPart === 'part_b'
                ? 'bg-orange-600 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <span>🚜</span> Part B (Heavy Site & Infra)
          </button>
        </div>
      </div>

      {/* The 6 Category Cards Grid - Each opens the Modal Overlay directly. NO inline list below! */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORY_CARDS.map(card => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => openServiceModal(card.id)}
              className="group bg-white hover:bg-orange-50/20 border border-gray-200 hover:border-orange-400 rounded-2xl p-5 text-left transition-all duration-200 shadow-xs hover:shadow-lg flex flex-col justify-between relative overflow-hidden cursor-pointer"
            >
              <div className="w-full">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2.5 rounded-xl ${card.iconBg} group-hover:scale-110 transition-transform`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">
                        {card.roman}
                      </span>
                      <h4 className="text-sm font-black text-gray-900 group-hover:text-orange-600 transition-colors">
                        {card.title}
                      </h4>
                    </div>
                  </div>
                  <span className={`text-[11px] font-black px-2.5 py-1 rounded-full border ${card.badgeBg}`}>
                    {card.count}
                  </span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {card.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-black text-orange-600 group-hover:text-orange-700">
                <span className="flex items-center gap-1">Open Full Catalog</span>
                <div className="w-7 h-7 rounded-lg bg-orange-50 group-hover:bg-orange-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowRight size={14} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* FULL-SCREEN / HIGH Z-INDEX MODAL OVERLAY */}
      {activeModalTab !== null && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) closeServiceModal();
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden animate-in fade-in duration-200"
        >
          <div className="bg-slate-50 w-full max-w-6xl rounded-3xl shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95 duration-150">
            
            {/* Modal Top Header Bar */}
            <div className="px-5 py-4 bg-gradient-to-r from-slate-950 via-neutral-900 to-orange-950 text-white flex items-center justify-between sticky top-0 z-20 shadow-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 bg-orange-600 rounded-xl text-white shrink-0 shadow-sm">
                  {activeModalTab === 'engineers' && <HardHat size={22} />}
                  {activeModalTab === 'labours' && <Users size={22} />}
                  {activeModalTab === 'vendors' && <Briefcase size={22} />}
                  {activeModalTab === 'materials' && <Package size={22} />}
                  {activeModalTab === 'machines' && <Wrench size={22} />}
                  {activeModalTab === 'vehicles' && <Truck size={22} />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-sm sm:text-base md:text-lg font-black tracking-tight text-white uppercase truncate">
                      {activeModalTab === 'engineers' && 'AVAILABLE CIVIL, STRUCTURAL & SITE ENGINEERS'}
                      {activeModalTab === 'labours' && `AVAILABLE ARTISANS & CREWS (${constructionPart === 'part_a' ? 'PART A: CIVIL & FINISHING' : 'PART B: HEAVY & INFRA'})`}
                      {activeModalTab === 'vendors' && 'CLASS-A STRUCTURAL & FOUNDATION CONTRACTORS'}
                      {activeModalTab === 'materials' && 'HEAVY CONSTRUCTION MATERIALS & CENTERING'}
                      {activeModalTab === 'machines' && 'HEAVY EQUIPMENT & MACHINERY CATALOG'}
                      {activeModalTab === 'vehicles' && 'CONSTRUCTION LOGISTICS & HEAVY VEHICLES'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-orange-600 text-white shadow-sm shrink-0">
                      {activeModalTab === 'engineers' && `${filteredConstructionEngineers.length} Engineers Available`}
                      {activeModalTab === 'labours' && `${filteredConstructionLabours.length} Verified Crews`}
                      {activeModalTab === 'vendors' && `${filteredConstructionVendors.length} Registered Firms`}
                      {activeModalTab === 'materials' && `${filteredConstructionMaterials.length} Items Listed`}
                      {activeModalTab === 'machines' && `${filteredConstructionMachines.length} Units Available`}
                      {activeModalTab === 'vehicles' && `${filteredConstructionVehicles.length} Standby Units`}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-300 truncate">
                    {activeModalTab === 'engineers' && 'Verified profiles with current CTC, expected CTC, designation, experience & joining period.'}
                    {activeModalTab === 'labours' && 'Daily shift deployable artisans & bar benders with transparent wages.'}
                    {activeModalTab === 'vendors' && 'RERA registered turnkey contractors and structural engineers.'}
                    {activeModalTab === 'materials' && 'Direct wholesale manufacturer rates and scaffolding rentals.'}
                    {activeModalTab === 'machines' && 'Heavy earthmoving & concrete machineries with trained operators.'}
                    {activeModalTab === 'vehicles' && 'Instant logistics dispatch for JCBs, transit mixers & cranes.'}
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={closeServiceModal}
                className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all active:scale-95 cursor-pointer shrink-0 ml-3"
                title="Close Modal"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Controls / Toolbar INSIDE Modal */}
            <div className="p-4 bg-white border-b border-gray-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-xs">
              {/* Left Side: Part A / Part B Switcher or Mode Toggle */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                  <button
                    onClick={() => setConstructionPart('part_a')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                      constructionPart === 'part_a'
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>🏗️</span> Part A (Civil)
                  </button>
                  <button
                    onClick={() => setConstructionPart('part_b')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                      constructionPart === 'part_b'
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>🚜</span> Part B (Heavy Site)
                  </button>
                </div>

                {/* Materials Mode Toggle */}
                {activeModalTab === 'materials' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setConstructionMaterialMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        constructionMaterialMode === 'new'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy New
                    </button>
                    <button
                      onClick={() => setConstructionMaterialMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        constructionMaterialMode === 'rented'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Rented Scaffolding
                    </button>
                  </div>
                )}

                {/* Machines Mode Toggle */}
                {activeModalTab === 'machines' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setConstructionMachineMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        constructionMachineMode === 'new'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy Asset
                    </button>
                    <button
                      onClick={() => setConstructionMachineMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        constructionMachineMode === 'rented'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Heavy Rental
                    </button>
                  </div>
                )}

                {/* Sub-header badge for Engineers */}
                {activeModalTab === 'engineers' && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                    <Sparkles size={13} className="text-amber-600" />
                    Day Rate / Consulting Reference & Full-Time Recruitment
                  </span>
                )}
              </div>

              {/* Search Bar specific to this service inside the modal */}
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                  <input
                    type="text"
                    placeholder={
                      activeModalTab === 'engineers' 
                        ? 'Search in Engineers (name, designation, CTC, exp)...' 
                        : `Search in ${activeModalTab}...`
                    }
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setAppliedSearchQuery(e.target.value);
                    }}
                    className="w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all text-gray-800"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setAppliedSearchQuery('');
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Scrollable List of Candidate Cards - Full Height Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
              
              {/* 1. ENGINEERS MODAL VIEW */}
              {activeModalTab === 'engineers' && (
                <div className="space-y-4">
                  {filteredConstructionEngineers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredConstructionEngineers.map((eng: any) => (
                        <div 
                          key={eng.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-orange-400 transition-all flex flex-col justify-between group"
                        >
                          <div>
                            {/* Card Header: Name, Rating & Location */}
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-black text-gray-900 text-base group-hover:text-orange-600 transition-colors flex items-center gap-1.5">
                                  {eng.name}
                                  <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                                </h4>
                                {eng.location && (
                                  <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                                    <MapPin size={12} className="text-gray-400" />
                                    {eng.location}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 shrink-0">
                                <Star size={12} className="text-amber-500 fill-amber-500" />
                                <span className="text-xs font-black text-amber-900">{eng.rating}</span>
                              </div>
                            </div>

                            {/* DESIGNATION Highlight Block */}
                            <div className="mt-3 p-2.5 bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-200/90 rounded-xl">
                              <span className="text-[9px] font-black uppercase tracking-wider text-amber-800 block">
                                DESIGNATION
                              </span>
                              <p className="text-xs sm:text-sm font-black text-gray-900 leading-snug">
                                {eng.designation || eng.specialty}
                              </p>
                            </div>

                            {/* Specialty / Core Scope */}
                            <p className="text-xs text-gray-600 mt-2 font-medium leading-relaxed">
                              {eng.specialty}
                            </p>

                            {/* 4-Metric Grid: Current CTC, Expected CTC, Experience, Joining Period */}
                            <div className="grid grid-cols-2 gap-2 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-150 text-xs">
                              <div>
                                <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">
                                  Current CTC
                                </span>
                                <span className="font-mono font-black text-gray-800 text-xs">
                                  {eng.currentCtc || '₹10.0 LPA'}
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] text-emerald-600 font-bold uppercase block tracking-wider">
                                  Expected CTC
                                </span>
                                <span className="font-mono font-black text-emerald-700 text-xs">
                                  {eng.expectedCtc || '₹14.0 LPA'}
                                </span>
                              </div>
                              <div className="pt-2 border-t border-gray-200/80">
                                <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider">
                                  Experience
                                </span>
                                <span className="font-bold text-gray-900 text-xs">
                                  {eng.experience}
                                </span>
                              </div>
                              <div className="pt-2 border-t border-gray-200/80">
                                <span className="text-[10px] text-orange-600 font-bold uppercase block tracking-wider">
                                  Joining Period
                                </span>
                                <span className="font-bold text-orange-700 text-xs">
                                  {eng.joiningPeriod || 'Immediate'}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Footer with Daily Consulting Rate & Action Buttons */}
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[10px] text-gray-400 uppercase font-bold block">
                                Day Consulting:
                              </span>
                              <span className="text-sm font-black text-gray-900 font-mono">
                                ₹{eng.dailyRate}/day
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  if (!user) {
                                    requestLoginPrompt(currentRole, 'login');
                                    return;
                                  }
                                  showFeedback(`Engineering consultation & recruitment request sent to ${eng.name}!`, 'success');
                                }}
                                className="px-4 py-2 text-xs font-black text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
                              >
                                Book Now
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: eng.id,
                                      targetName: eng.name,
                                      targetRole: 'Civil Engineer',
                                      targetPhone: eng.phone || '+91 98765 43210',
                                      city: eng.location,
                                      context: `Construction Portal · Engineers (${eng.specialty})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2.5 py-2 border border-gray-200 hover:bg-orange-50 rounded-xl text-gray-700 hover:text-orange-700 text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="View Engineer Contact"
                                >
                                  <Phone size={12} />
                                  <span>Contact</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => requestLoginPrompt(currentRole, 'login')}
                                  className="px-2.5 py-2 border border-orange-200 bg-orange-50 hover:bg-orange-100 rounded-xl text-orange-700 text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="Login to view contact details"
                                >
                                  <Lock size={12} />
                                  <span>Contact</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching construction engineers found.</p>
                      <p className="text-xs text-gray-400 mt-1">Try clearing your search query or switching between Part A and Part B.</p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. LABOURS MODAL VIEW */}
              {activeModalTab === 'labours' && (
                <div className="space-y-4">
                  {filteredConstructionLabours.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredConstructionLabours.map((lab: any) => (
                        <div key={lab.id} className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-md border border-gray-200 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-extrabold text-gray-900 text-sm">{lab.name}</h4>
                                <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full mt-1.5 inline-block">
                                  {lab.specialty}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                <Star size={11} className="text-amber-500 fill-amber-500" />
                                <span className="text-xs font-bold text-amber-900">{lab.rating}</span>
                              </div>
                            </div>
                            <div className="text-xs text-gray-500 mt-3 space-y-1">
                              <p>Experience: <strong className="text-gray-800">{lab.experience}</strong></p>
                              <p className="text-[11px] text-gray-400">Shift Timing: 08:30 AM - 05:30 PM (Daily)</p>
                            </div>
                          </div>
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 uppercase block">Daily Shift Wage:</span>
                              <span className="text-base font-black text-gray-900 font-mono">₹{lab.dailyRate}/day</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  if (!user) {
                                    requestLoginPrompt(currentRole, 'login');
                                    return;
                                  }
                                  showFeedback(`Direct shift reservation inquiry sent for ${lab.name}`, 'success');
                                }}
                                className="px-3.5 py-2 text-xs font-black bg-teal-600 hover:bg-teal-700 text-white rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
                              >
                                Book Crew
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: lab.id,
                                      targetName: lab.name,
                                      targetRole: 'Labour Crew',
                                      targetPhone: lab.phone || '+91 98765 43210',
                                      context: `Construction Portal · Labour (${lab.specialty})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2.5 py-2 border border-gray-200 hover:bg-teal-50 rounded-xl text-gray-700 hover:text-teal-700 text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="View Crew Contact"
                                >
                                  <Phone size={12} />
                                  <span>Contact</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => requestLoginPrompt(currentRole, 'login')}
                                  className="px-2.5 py-2 border border-orange-200 bg-orange-50 hover:bg-orange-100 rounded-xl text-orange-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                  title="Login to view contact details"
                                >
                                  <Lock size={12} />
                                  <span>Contact</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching construction crews found.</p>
                      <p className="text-xs text-gray-400 mt-1">Try clearing your search query or switching between Part A and Part B.</p>
                    </div>
                  )}
                </div>
              )}

              {/* 3. VENDORS MODAL VIEW */}
              {activeModalTab === 'vendors' && (
                <div className="space-y-4">
                  {filteredConstructionVendors.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredConstructionVendors.map((v: any) => (
                        <div key={v.id} className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-sky-400 transition-all shadow-xs hover:shadow-md flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="font-black text-gray-900 text-sm flex items-center gap-2">
                                {v.name}
                                <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 font-bold px-2 py-0.5 rounded-md">
                                  RERA Registered
                                </span>
                              </h5>
                              <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                <Star size={11} className="text-amber-500 fill-amber-500" />
                                <span className="text-xs font-bold text-amber-900">{v.rating}</span>
                              </div>
                            </div>
                            <p className="text-xs text-gray-600 mt-2 font-medium">Specialists in: {v.specialist}</p>
                            <p className="text-[11px] text-gray-400 mt-1">Location: {v.location} | Completed Projects: {v.completed}</p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <span className="text-xs text-gray-500 font-medium">Direct Developer BOQ Quotation</span>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  if (!user) {
                                    requestLoginPrompt(currentRole, 'login');
                                    return;
                                  }
                                  showFeedback(`Request for tenders sent to ${v.name}. They will respond with estimation rates.`, 'success');
                                }}
                                className="py-2 px-4 bg-sky-600 text-white font-black text-xs rounded-xl hover:bg-sky-700 transition-colors shadow-sm cursor-pointer"
                              >
                                Request Structural Bid
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: v.id,
                                      targetName: v.name,
                                      targetRole: 'Contractor / Vendor',
                                      targetPhone: v.phone || '+91 98765 43210',
                                      city: v.location,
                                      context: `Construction Portal · Contractors (${v.specialist})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2.5 py-2 border border-gray-200 hover:bg-sky-50 rounded-xl text-gray-700 hover:text-sky-700 text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                                  title="View Contractor Contact"
                                >
                                  <Phone size={12} />
                                  <span>Contact</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => requestLoginPrompt(currentRole, 'login')}
                                  className="px-2.5 py-2 border border-orange-200 bg-orange-50 hover:bg-orange-100 rounded-xl text-orange-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                  title="Login to view contact details"
                                >
                                  <Lock size={12} />
                                  <span>Contact</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching construction contractors found.</p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. MATERIALS MODAL VIEW */}
              {activeModalTab === 'materials' && (
                <div className="space-y-4">
                  {filteredConstructionMaterials.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filteredConstructionMaterials.map((m: any) => (
                        <div key={m.id} className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-amber-400 transition-all shadow-xs flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest block mb-1">
                              {constructionMaterialMode === 'new' ? '💎 Direct From Yard' : '📐 Retained Hire'}
                            </span>
                            <h5 className="font-bold text-gray-900 text-xs line-clamp-2 h-9">{m.name}</h5>
                            <div className="flex justify-between items-center mt-3 text-[10px] text-gray-400">
                              <span>Unit: {m.unit}</span>
                              <span className="text-emerald-600 font-bold">{m.stock}</span>
                            </div>
                          </div>
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                            <div>
                              <p className="font-mono text-sm font-black text-gray-900">₹{m.price.toLocaleString()}</p>
                              <span className="text-[9px] text-gray-400 block -mt-0.5">per {m.unit}</span>
                            </div>
                            <button 
                              onClick={() => showFeedback(
                                currentRole === UserRole.CLIENT
                                  ? `Inquiry for ${m.name} submitted successfully!`
                                  : `Listing rates updated for ${m.name}!`, 
                                'success'
                              )}
                              className="text-[11px] bg-amber-600 hover:bg-amber-700 text-white font-black px-3 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
                            >
                              {currentRole === UserRole.CLIENT 
                                ? (constructionMaterialMode === 'new' ? 'Order Materials' : 'Hire Scaffolding')
                                : 'Update Yard'
                              }
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching materials found.</p>
                    </div>
                  )}
                </div>
              )}

              {/* 5. MACHINES MODAL VIEW */}
              {activeModalTab === 'machines' && (
                <div className="space-y-4">
                  {filteredConstructionMachines.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredConstructionMachines.map((mac: any) => (
                        <div key={mac.id} className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-indigo-400 transition-all shadow-xs flex flex-col justify-between">
                          <div>
                            <h5 className="font-bold text-gray-900 text-xs line-clamp-2 h-9">{mac.name}</h5>
                            <span className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-md inline-block mt-2 ${
                              constructionMachineMode === 'new' ? 'text-emerald-700 bg-emerald-50' : 'text-indigo-700 bg-indigo-50'
                            }`}>
                              {constructionMachineMode === 'new' ? 'Purchase Equipment' : 'Heavy Rental'}
                            </span>
                            <p className="font-mono text-xs font-black text-gray-800 mt-3">
                              Price: ₹{mac.price.toLocaleString()} {constructionMachineMode === 'new' ? '' : `/ ${mac.unit}`}
                            </p>
                          </div>
                          <button 
                            onClick={() => showFeedback(
                              currentRole === UserRole.CLIENT
                                ? `Commercial quotation requested for ${mac.name}!`
                                : `Logistics status updated for ${mac.name}.`,
                              'success'
                            )}
                            className={`w-full mt-4 text-[11px] font-black py-2.5 text-white rounded-xl transition-all shadow-sm cursor-pointer ${
                              constructionMachineMode === 'new' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-900 hover:bg-black'
                            }`}
                          >
                            {currentRole === UserRole.CLIENT 
                              ? (constructionMachineMode === 'new' ? 'Enquire Purchase Price' : 'Book Heavy Rental')
                              : 'Manage Allocation'
                            }
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching machines found.</p>
                    </div>
                  )}
                </div>
              )}

              {/* 6. VEHICLES MODAL VIEW */}
              {activeModalTab === 'vehicles' && (
                <div className="space-y-4">
                  {filteredConstructionVehicles.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredConstructionVehicles.map((vh: any) => (
                        <div key={vh.id} className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-rose-400 transition-all shadow-xs flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
                                <Truck size={15} />
                              </div>
                              <span className="text-[10px] uppercase font-black text-emerald-600 tracking-wider">
                                {vh.availability}
                              </span>
                            </div>
                            <h5 className="font-bold text-gray-900 text-xs line-clamp-2 h-9">{vh.name}</h5>
                          </div>
                          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                            <span className="font-mono text-gray-900 font-bold text-xs">₹{vh.rate} / {vh.unit}</span>
                            <button 
                              onClick={() => {
                                if (!user) {
                                  requestLoginPrompt(currentRole, 'login');
                                  return;
                                }
                                showFeedback(`Requested booking details for vehicle: ${vh.name}`, 'success');
                              }}
                              className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-xl transition-all shadow-sm cursor-pointer"
                            >
                              Book Now
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-6">
                      <p className="text-sm font-bold text-gray-600">No matching vehicles found.</p>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Modal Bottom Bar */}
            <div className="px-6 py-3.5 bg-white border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck size={16} className="text-emerald-600" />
                Verified profiles with guaranteed escrow payout safety and 0% brokerage.
              </span>
              <button 
                onClick={closeServiceModal}
                className="px-4 py-2 bg-gray-150 hover:bg-gray-200 text-gray-800 rounded-xl font-bold transition-all cursor-pointer"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
