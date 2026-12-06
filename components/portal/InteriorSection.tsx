import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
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

interface InteriorSectionProps {
  currentRole?: UserRole | null;
  interiorSubTab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles';
  setInteriorSubTab: (tab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles') => void;
  interiorMaterialMode: 'new' | 'rented';
  setInteriorMaterialMode: (mode: 'new' | 'rented') => void;
  interiorMachineMode: 'new' | 'rented';
  setInteriorMachineMode: (mode: 'new' | 'rented') => void;
  filteredInteriorEngineers: any[];
  filteredInteriorLabours: any[];
  filteredInteriorVendors: any[];
  filteredInteriorMaterials: any[];
  filteredInteriorMachines: any[];
  filteredInteriorVehicles?: any[];
  showFeedback: (msg: string, type: 'success' | 'info') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  appliedSearchQuery: string;
  setAppliedSearchQuery: (q: string) => void;
}

export const InteriorSection: React.FC<InteriorSectionProps> = ({
  currentRole,
  interiorSubTab,
  setInteriorSubTab,
  interiorMaterialMode,
  setInteriorMaterialMode,
  interiorMachineMode,
  setInteriorMachineMode,
  filteredInteriorEngineers,
  filteredInteriorLabours,
  filteredInteriorVendors,
  filteredInteriorMaterials,
  filteredInteriorMachines,
  filteredInteriorVehicles = [],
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
    setInteriorSubTab(tabId);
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
      desc: 'Interior Architects, Fit-Out Leads, Acoustic & MEP Layout Engineers',
      count: `${filteredInteriorEngineers.length} Available`,
      icon: HardHat, 
      accentColor: 'from-amber-500 to-orange-600',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-100 text-amber-600'
    },
    { 
      id: 'labours' as const, 
      roman: 'II)',
      title: 'LABOURS', 
      desc: 'Carpenters, POP False Ceiling, Painters, Tile Masons & Fitters',
      count: `${filteredInteriorLabours.length} Verified Crews`,
      icon: Users, 
      accentColor: 'from-teal-500 to-emerald-600',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
      iconBg: 'bg-teal-100 text-teal-600'
    },
    { 
      id: 'vendors' as const, 
      roman: 'III)',
      title: 'VENDORS', 
      desc: 'Modular Kitchen Studios, Bespoke Furniture & Wallpaper Contractors',
      count: `${filteredInteriorVendors.length} Studios`,
      icon: Briefcase, 
      accentColor: 'from-sky-500 to-blue-600',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      iconBg: 'bg-sky-100 text-sky-600'
    },
    { 
      id: 'materials' as const, 
      roman: 'IV)',
      title: 'MATERIALS', 
      desc: 'CenturyPly Plywood, Asian Paints, Gypsum Boards & Toughened Glass',
      count: `${filteredInteriorMaterials.length} Items Listed`,
      icon: Package, 
      accentColor: 'from-yellow-500 to-amber-600',
      badgeBg: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      iconBg: 'bg-yellow-100 text-yellow-600'
    },
    { 
      id: 'machines' as const, 
      roman: 'V)',
      title: 'MACHINES', 
      desc: 'Precision Impact Drills, Airless Sprayers, Sanders & Miter Saws',
      count: `${filteredInteriorMachines.length} Precision Tools`,
      icon: Wrench, 
      accentColor: 'from-indigo-500 to-violet-600',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      iconBg: 'bg-indigo-100 text-indigo-600'
    },
    { 
      id: 'vehicles' as const, 
      roman: 'VI)',
      title: 'VEHICLES', 
      desc: 'Tata Ace Glass Carriers, Closed Container Trucks & Tail-Lift Vans',
      count: `${filteredInteriorVehicles.length} Standby Units`,
      icon: Truck, 
      accentColor: 'from-rose-500 to-red-600',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-100 text-rose-600'
    }
  ];

  return (
    <div className="space-y-6 pt-1">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500 text-white shadow-xs">
            <Sparkles size={22} />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-gray-900 tracking-tight flex items-center gap-2">
              Interior Services Catalog & Dispatch
              <span className="text-[10px] font-black bg-amber-600 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                Marketplace
              </span>
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Select a service category card below to open its dedicated full catalog overlay.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-amber-800 bg-amber-100/70 border border-amber-300/60 px-3 py-1 rounded-lg">
            6 Specialized Categories
          </span>
        </div>
      </div>

      {/* 6 SERVICE CARDS - MODAL TRIGGER GRID (NO EMPTY GAPS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATEGORY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => openServiceModal(card.id)}
              className="group bg-white hover:bg-amber-50/20 border border-gray-200 hover:border-amber-400 rounded-2xl p-5 text-left transition-all duration-200 shadow-xs hover:shadow-lg flex flex-col justify-between relative overflow-hidden cursor-pointer"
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
                      <h4 className="text-sm font-black text-gray-900 group-hover:text-amber-600 transition-colors">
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

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-black text-amber-600 group-hover:text-amber-700">
                <span className="flex items-center gap-1">Open Full Catalog</span>
                <div className="w-7 h-7 rounded-lg bg-amber-50 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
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
            <div className="px-5 py-4 bg-gradient-to-r from-stone-950 via-neutral-900 to-amber-950 text-white flex items-center justify-between sticky top-0 z-20 shadow-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 bg-amber-600 rounded-xl text-white shrink-0 shadow-sm">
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
                      {activeModalTab === 'engineers' && 'AVAILABLE INTERIOR FIT-OUT ENGINEERS & DESIGNERS'}
                      {activeModalTab === 'labours' && 'AVAILABLE ARTISANS & INTERIOR SPECIALIST CREWS'}
                      {activeModalTab === 'vendors' && 'VERIFIED INTERIOR STUDIOS & TURNKEY VENDORS'}
                      {activeModalTab === 'materials' && 'INTERIOR MATERIALS, PLYWOOD & FIXTURES'}
                      {activeModalTab === 'machines' && 'PRECISION TOOLS & INTERIOR MACHINERY'}
                      {activeModalTab === 'vehicles' && 'INTERIOR LOGISTICS & SAFE CARGO VEHICLES'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-600 text-white shadow-sm shrink-0">
                      {activeModalTab === 'engineers' && `${filteredInteriorEngineers.length} Engineers Available`}
                      {activeModalTab === 'labours' && `${filteredInteriorLabours.length} Verified Crews`}
                      {activeModalTab === 'vendors' && `${filteredInteriorVendors.length} Registered Studios`}
                      {activeModalTab === 'materials' && `${filteredInteriorMaterials.length} Items Listed`}
                      {activeModalTab === 'machines' && `${filteredInteriorMachines.length} Units Available`}
                      {activeModalTab === 'vehicles' && `${filteredInteriorVehicles.length} Standby Units`}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-300 truncate">
                    {activeModalTab === 'engineers' && 'Verified profiles with current CTC, expected CTC, designation, experience & joining period.'}
                    {activeModalTab === 'labours' && 'Carpenters, POP artisans, painters and modular kitchen specialists with transparent daily rates.'}
                    {activeModalTab === 'vendors' && 'Verified interior turnkey studios and architectural execution agencies.'}
                    {activeModalTab === 'materials' && 'Waterproof plywood, designer emulsions, gypsum boards & tempered glass with bulk dispatch.'}
                    {activeModalTab === 'machines' && 'Certified impact drills, orbital sanders, miter saws & airless sprayers.'}
                    {activeModalTab === 'vehicles' && 'Closed container logistics dispatch for delicate glass, furniture & interior panels.'}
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
              {/* Left Side: Mode Toggle if applicable */}
              <div className="flex items-center gap-2 flex-wrap">
                {/* Materials Mode Toggle */}
                {activeModalTab === 'materials' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setInteriorMaterialMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        interiorMaterialMode === 'new'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy New
                    </button>
                    <button
                      onClick={() => setInteriorMaterialMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        interiorMaterialMode === 'rented'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Rented / Scaffolding
                    </button>
                  </div>
                )}

                {/* Machines Mode Toggle */}
                {activeModalTab === 'machines' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setInteriorMachineMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        interiorMachineMode === 'new'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy Tool
                    </button>
                    <button
                      onClick={() => setInteriorMachineMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        interiorMachineMode === 'rented'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Rented Tools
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

                {/* Sub-header badge for Labours */}
                {activeModalTab === 'labours' && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-xl border border-teal-200">
                    <CheckCircle2 size={13} className="text-teal-600" />
                    Verified Skilled Artisans with Direct Wage Rate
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
                        ? 'Search in Interior Engineers (name, designation, CTC, exp)...' 
                        : `Search in ${activeModalTab}...`
                    }
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setAppliedSearchQuery(e.target.value);
                    }}
                    className="w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-gray-800"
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
                  {filteredInteriorEngineers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredInteriorEngineers.map((eng: any) => (
                        <div 
                          key={eng.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-amber-400 transition-all flex flex-col justify-between group"
                        >
                          <div>
                            {/* Card Top: Name + Rating + Location */}
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-black text-gray-900 text-sm group-hover:text-amber-600 transition-colors">
                                    {eng.name}
                                  </h4>
                                  <span className="inline-flex items-center gap-0.5 text-[9px] font-black bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">
                                    <ShieldCheck size={11} /> Verified
                                  </span>
                                </div>
                                {eng.location && (
                                  <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                                    <MapPin size={11} /> {eng.location}
                                  </p>
                                )}
                              </div>
                              <span className="flex items-center gap-1 text-xs font-black text-amber-700 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 shrink-0">
                                <Star size={12} className="fill-amber-500 text-amber-500" />
                                {eng.rating || 4.9}
                              </span>
                            </div>

                            {/* DESIGNATION BADGE */}
                            <div className="mt-3 p-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl">
                              <span className="text-[9px] font-black uppercase tracking-wider text-amber-700 block">
                                DESIGNATION
                              </span>
                              <p className="text-xs font-black text-gray-900 mt-0.5">
                                {eng.designation || 'Interior Design & Fit-Out Specialist'}
                              </p>
                            </div>

                            {/* Specialty description */}
                            <p className="text-[11px] text-gray-600 font-medium mt-2.5 leading-relaxed">
                              {eng.specialty}
                            </p>

                            {/* Metrics Grid: Current CTC, Expected CTC, Experience, Joining Period */}
                            <div className="grid grid-cols-2 gap-2 mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200 text-[11px]">
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block">Current CTC</span>
                                <span className="font-mono font-black text-gray-900 text-xs">
                                  {eng.currentCtc || '₹10.5 LPA'}
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide block">Expected CTC</span>
                                <span className="font-mono font-black text-emerald-700 text-xs">
                                  {eng.expectedCtc || '₹13.5 LPA'}
                                </span>
                              </div>
                              <div className="pt-1.5 border-t border-gray-200">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block">Experience</span>
                                <span className="font-black text-gray-900 text-xs">
                                  {eng.experience}
                                </span>
                              </div>
                              <div className="pt-1.5 border-t border-gray-200">
                                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wide block">Joining Period</span>
                                <span className="font-black text-orange-700 text-xs">
                                  {eng.joiningPeriod || 'Immediate'}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Card Footer: Day Rate & Action Buttons */}
                          <div className="mt-4 pt-3 border-t border-gray-100">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[11px] text-gray-400 font-bold">Consulting / Day Rate:</span>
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
                                  showFeedback(`Successfully scheduled an interview / booking with ${eng.name}!`, 'success');
                                }}
                                className="flex-1 text-xs font-black py-2.5 px-3 bg-amber-600 hover:bg-amber-700 active:scale-98 text-white rounded-xl shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                              >
                                <span>Book Consultant / Hire</span>
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: eng.id,
                                      targetName: eng.name,
                                      targetRole: 'Interior Designer / Engineer',
                                      targetPhone: eng.phone || '+91 98201 12345',
                                      city: eng.location,
                                      context: `Interior Portal · Designers (${eng.specialty})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2.5 py-2.5 bg-gray-100 hover:bg-amber-50 text-gray-700 hover:text-amber-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                  title="View Contact"
                                >
                                  <Phone size={13} />
                                  <span>Contact</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => requestLoginPrompt(currentRole, 'login')}
                                  className="px-2.5 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-xl border border-orange-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                  title="Login to view contact details"
                                >
                                  <Lock size={13} />
                                  <span>Contact</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <HardHat size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior engineers found</p>
                      <p className="text-xs text-gray-400 mt-1">Try clearing your search query to see all candidates.</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setAppliedSearchQuery('');
                        }}
                        className="mt-4 px-4 py-2 bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-black rounded-xl border border-amber-200 transition-all"
                      >
                        Clear Search Filter
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 2. LABOURS MODAL VIEW */}
              {activeModalTab === 'labours' && (
                <div className="space-y-4">
                  {filteredInteriorLabours.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredInteriorLabours.map((lab: any) => (
                        <div 
                          key={lab.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-teal-400 transition-all flex flex-col justify-between group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-black text-gray-900 text-sm group-hover:text-teal-600 transition-colors">
                                  {lab.name}
                                </h4>
                                <span className="inline-block mt-1 text-[11px] font-black text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-lg">
                                  {lab.specialty}
                                </span>
                              </div>
                              <span className="flex items-center gap-1 text-xs font-black text-amber-700 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 shrink-0">
                                <Star size={12} className="fill-amber-500 text-amber-500" />
                                {lab.rating || 4.8}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 mt-3 p-2.5 bg-gray-50 rounded-xl border border-gray-150 text-[11px]">
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase block">Experience</span>
                                <span className="font-bold text-gray-800">{lab.experience}</span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase block">Daily Shift Rate</span>
                                <span className="font-mono font-black text-gray-900">₹{lab.dailyRate}/day</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                            <button
                              onClick={() => {
                                if (!user) {
                                  requestLoginPrompt(currentRole, 'login');
                                  return;
                                }
                                showFeedback(`Deployment request sent for ${lab.name}! Team dispatched.`, 'success');
                              }}
                              className="flex-1 text-xs font-black py-2.5 px-3 bg-teal-600 hover:bg-teal-700 active:scale-98 text-white rounded-xl shadow-xs transition-all cursor-pointer text-center"
                            >
                              Book / Request Quote
                            </button>
                            {user ? (
                              <button
                                type="button"
                                onClick={() =>
                                  openContactPopup({
                                    targetId: lab.id,
                                    targetName: lab.name,
                                    targetRole: 'Interior Artisan Crew',
                                    targetPhone: lab.phone || '+91 98111 00001',
                                    context: `Interior Portal · Artisans (${lab.specialty})`,
                                    fallbackLoginRole: currentRole,
                                  })
                                }
                                className="px-2.5 py-2.5 bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                title="View Crew Contact"
                              >
                                <Phone size={13} />
                                <span>Contact</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => requestLoginPrompt(currentRole, 'login')}
                                className="px-2.5 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-xl border border-orange-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                title="Login to view contact details"
                              >
                                <Lock size={13} />
                                <span>Contact</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Users size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior artisans found</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setAppliedSearchQuery('');
                        }}
                        className="mt-4 px-4 py-2 bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-black rounded-xl border border-teal-200 transition-all"
                      >
                        Clear Search Filter
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 3. VENDORS MODAL VIEW */}
              {activeModalTab === 'vendors' && (
                <div className="space-y-4">
                  {filteredInteriorVendors.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredInteriorVendors.map((v: any) => (
                        <div 
                          key={v.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-sky-400 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-black text-gray-900 text-sm flex items-center gap-2">
                                  {v.name}
                                  <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 font-black px-2 py-0.5 rounded">
                                    Verified Studio
                                  </span>
                                </h4>
                                <p className="text-xs text-gray-600 font-medium mt-1">Specialist in: {v.specialist}</p>
                              </div>
                              <span className="flex items-center gap-1 text-xs font-black text-amber-700 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 shrink-0">
                                <Star size={12} className="fill-amber-500 text-amber-500" />
                                {v.rating || 4.8}
                              </span>
                            </div>

                            <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1"><MapPin size={12} /> {v.location}</span>
                              <span>Completed: <strong>{v.completed} Projects</strong></span>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                            <button
                              onClick={() => {
                                if (!user) {
                                  requestLoginPrompt(currentRole, 'login');
                                  return;
                                }
                                showFeedback(`Inquiry forwarded to ${v.name}. They will view and reach out!`, 'success');
                              }}
                              className="flex-1 text-xs font-black py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-xs transition-all cursor-pointer text-center"
                            >
                              Request Interior Quote
                            </button>
                            {user ? (
                              <button
                                type="button"
                                onClick={() =>
                                  openContactPopup({
                                    targetId: v.id,
                                    targetName: v.name,
                                    targetRole: 'Interior Studio / Vendor',
                                    targetPhone: v.phone || '+91 98222 11101',
                                    city: v.location,
                                    context: `Interior Portal · Studios (${v.specialist})`,
                                    fallbackLoginRole: currentRole,
                                  })
                                }
                                className="px-2.5 py-2.5 bg-gray-100 hover:bg-sky-50 text-gray-700 hover:text-sky-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                title="View Vendor Contact"
                              >
                                <Phone size={13} />
                                <span>Contact</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => requestLoginPrompt(currentRole, 'login')}
                                className="px-2.5 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-xl border border-orange-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                title="Login to view contact details"
                              >
                                <Lock size={13} />
                                <span>Contact</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Briefcase size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior vendors found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. MATERIALS MODAL VIEW */}
              {activeModalTab === 'materials' && (
                <div className="space-y-4">
                  {filteredInteriorMaterials.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filteredInteriorMaterials.map((m: any) => (
                        <div 
                          key={m.id} 
                          className="bg-white p-4 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-amber-400 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest block mb-1">
                              {interiorMaterialMode === 'new' ? '✨ Brand New' : '🛠️ Rental Material'}
                            </span>
                            <h5 className="font-bold text-gray-900 text-xs h-9 line-clamp-2">{m.name}</h5>
                            <div className="flex justify-between items-center mt-3 text-xs">
                              <span className="text-gray-400">Unit: {m.unit}</span>
                              <span className="text-[10px] bg-green-50 text-green-700 font-bold px-1.5 py-0.5 rounded border border-green-200">
                                {m.stock}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-1">
                            <div>
                              <span className="font-mono text-sm font-black text-gray-900">₹{m.price}</span>
                              <span className="text-[10px] text-gray-400 block -mt-1">per {m.unit}</span>
                            </div>
                            <button
                              onClick={() => showFeedback(
                                currentRole === UserRole.CLIENT 
                                  ? `Inquiry for ${interiorMaterialMode === 'new' ? 'purchasing' : 'renting'} ${m.name} submitted!`
                                  : `Commercial proposal initiated for ${m.name}!`, 
                                'success'
                              )}
                              className="bg-amber-600 hover:bg-amber-700 text-white font-black px-3 py-2 rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
                            >
                              {currentRole === UserRole.CLIENT 
                                ? (interiorMaterialMode === 'new' ? 'Buy Now' : 'Rent Now')
                                : 'Supply B2B'
                              }
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Package size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior materials found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 5. MACHINES MODAL VIEW */}
              {activeModalTab === 'machines' && (
                <div className="space-y-4">
                  {filteredInteriorMachines.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filteredInteriorMachines.map((mac: any) => (
                        <div 
                          key={mac.id} 
                          className="bg-white p-4 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-indigo-400 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                                <Wrench size={14} />
                              </div>
                              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                                interiorMachineMode === 'new' ? 'text-green-700 bg-green-50 border border-green-200' : 'text-indigo-700 bg-indigo-50 border border-indigo-200'
                              }`}>
                                {interiorMachineMode === 'new' ? 'New Purchase' : 'Tool Rental'}
                              </span>
                            </div>
                            <h5 className="font-bold text-gray-900 text-xs h-10 line-clamp-2">{mac.name}</h5>
                            <p className="font-mono text-xs font-black text-gray-800 mt-2">
                              ₹{mac.price.toLocaleString()} {interiorMachineMode === 'new' ? '' : `/ ${mac.unit}`}
                            </p>
                          </div>

                          <button 
                            onClick={() => showFeedback(
                              currentRole === UserRole.CLIENT
                                ? `Added ${mac.name} ${interiorMachineMode === 'new' ? 'purchase' : 'rental'} to order!`
                                : `Registered tool ${mac.name} into commercial supply chain.`,
                              'success'
                            )}
                            className={`w-full mt-4 text-xs font-black py-2.5 rounded-xl text-center text-white transition-all cursor-pointer ${
                              interiorMachineMode === 'new' ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-indigo-700'
                            }`}
                          >
                            {currentRole === UserRole.CLIENT 
                              ? (interiorMachineMode === 'new' ? 'Buy Tool Now' : 'Rent This Tool')
                              : 'Manage Equipment'
                            }
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Wrench size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior tools found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 6. VEHICLES MODAL VIEW */}
              {activeModalTab === 'vehicles' && (
                <div className="space-y-4">
                  {filteredInteriorVehicles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredInteriorVehicles.map((veh: any) => (
                        <div 
                          key={veh.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-rose-400 transition-all flex flex-col justify-between group"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-black text-gray-900 text-sm group-hover:text-rose-600 transition-colors">
                                  {veh.name}
                                </h4>
                                <span className="inline-block mt-1 text-[10px] font-black text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-lg">
                                  {veh.availability}
                                </span>
                              </div>
                              <span className="p-2 bg-rose-50 text-rose-600 rounded-xl">
                                <Truck size={18} />
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 mt-3 p-2.5 bg-gray-50 rounded-xl border border-gray-150 text-[11px]">
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase block">Capacity</span>
                                <span className="font-black text-gray-800">{veh.capacity || 'Delicate Cargo'}</span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase block">Standby Location</span>
                                <span className="font-bold text-gray-800">{veh.location || 'Mumbai West'}</span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <div>
                              <span className="font-mono text-sm font-black text-gray-900">₹{veh.rate}</span>
                              <span className="text-[10px] text-gray-400 block -mt-1">per {veh.unit}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  if (!user) {
                                    requestLoginPrompt(currentRole, 'login');
                                    return;
                                  }
                                  showFeedback(`Vehicle dispatch booking initiated for ${veh.name}! Driver assigned.`, 'success');
                                }}
                                className="text-xs font-black py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition-all cursor-pointer"
                              >
                                Book Dispatch
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: veh.id,
                                      targetName: veh.name,
                                      targetRole: 'Interior Logistics Dispatch',
                                      targetPhone: veh.phone || '+91 99301 10001',
                                      city: veh.location || 'Mumbai West',
                                      context: `Interior Portal · Vehicles (${veh.availability})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2 py-2 bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                  title="View Logistics Contact"
                                >
                                  <Phone size={12} />
                                  <span>Contact</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => requestLoginPrompt(currentRole, 'login')}
                                  className="px-2 py-2 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-xl border border-orange-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                                  title="Login to view contact details"
                                >
                                  <Lock size={12} />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Truck size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching interior vehicles found</p>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
