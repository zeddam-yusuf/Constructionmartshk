import React, { useState, useEffect } from 'react';
import { 
  Shield, 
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
  Sparkles,
  Lock
} from 'lucide-react';
import { UserRole } from '../../types';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { openContactPopup } from '../../services/contactLogs';

interface SocietySectionProps {
  currentRole?: UserRole | null;
  societySubTab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles';
  setSocietySubTab: (tab: 'engineers' | 'labours' | 'vendors' | 'materials' | 'machines' | 'vehicles') => void;
  societyMaterialMode: 'new' | 'rented';
  setSocietyMaterialMode: (mode: 'new' | 'rented') => void;
  societyMachineMode: 'new' | 'rented';
  setSocietyMachineMode: (mode: 'new' | 'rented') => void;
  filteredSocietyEngineers: any[];
  filteredSocietyLabours: any[];
  filteredSocietyVendors: any[];
  filteredSocietyMaterials: any[];
  filteredSocietyMachines: any[];
  filteredSocietyVehicles?: any[];
  showFeedback: (msg: string, type: 'success' | 'info') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  appliedSearchQuery: string;
  setAppliedSearchQuery: (q: string) => void;
}

export const SocietySection: React.FC<SocietySectionProps> = ({
  currentRole,
  societySubTab,
  setSocietySubTab,
  societyMaterialMode,
  setSocietyMaterialMode,
  societyMachineMode,
  setSocietyMachineMode,
  filteredSocietyEngineers,
  filteredSocietyLabours,
  filteredSocietyVendors,
  filteredSocietyMaterials,
  filteredSocietyMachines,
  filteredSocietyVehicles = [],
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
    setSocietySubTab(tabId);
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
      title: 'AUDITS & STAFF', 
      desc: 'Structural Auditors, NDT Testing Experts, Fire NOC & Electrical Inspectors',
      count: `${filteredSocietyEngineers.length} Available`,
      icon: HardHat, 
      accentColor: 'from-blue-600 to-indigo-700',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      iconBg: 'bg-blue-100 text-blue-600'
    },
    { 
      id: 'labours' as const, 
      roman: 'II)',
      title: 'SPECIALISTS', 
      desc: 'CCTV Specialists, Borewell Techs, Sewer Cleaning, Welders & Housekeeping',
      count: `${filteredSocietyLabours.length} Verified Techs`,
      icon: Users, 
      accentColor: 'from-teal-500 to-emerald-600',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
      iconBg: 'bg-teal-100 text-teal-600'
    },
    { 
      id: 'vendors' as const, 
      roman: 'III)',
      title: 'VENDORS', 
      desc: 'Society Security Agencies, Zero Waste Composting & Repair Contractors',
      count: `${filteredSocietyVendors.length} Agencies`,
      icon: Briefcase, 
      accentColor: 'from-sky-500 to-blue-600',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      iconBg: 'bg-sky-100 text-sky-600'
    },
    { 
      id: 'materials' as const, 
      roman: 'IV)',
      title: 'SUPPLIES', 
      desc: 'Bullet CCTV Cameras, Kirloskar Borewell Pumps & Compost Bins',
      count: `${filteredSocietyMaterials.length} Items Listed`,
      icon: Package, 
      accentColor: 'from-amber-500 to-yellow-600',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-100 text-amber-600'
    },
    { 
      id: 'machines' as const, 
      roman: 'V)',
      title: 'EQUIPMENT', 
      desc: 'Organic Waste Composters, Borewell Scanners & Floor Scrubbers',
      count: `${filteredSocietyMachines.length} Heavy Units`,
      icon: Wrench, 
      accentColor: 'from-indigo-500 to-violet-600',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      iconBg: 'bg-indigo-100 text-indigo-600'
    },
    { 
      id: 'vehicles' as const, 
      roman: 'VI)',
      title: 'VEHICLES', 
      desc: '10KL Water Tankers, Super-Sucker Sewer Jetters & Boom Lift Trucks',
      count: `${filteredSocietyVehicles.length} Standby Units`,
      icon: Truck, 
      accentColor: 'from-rose-500 to-red-600',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      iconBg: 'bg-rose-100 text-rose-600'
    }
  ];

  return (
    <div className="space-y-6 pt-1">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-500/10 p-4 rounded-2xl border border-blue-500/20">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-xs">
            <Shield size={22} />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-black text-gray-900 tracking-tight flex items-center gap-2">
              Society Services Catalog & Dispatch
              <span className="text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                Marketplace
              </span>
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Select a service category card below to open its dedicated full catalog overlay.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-blue-800 bg-blue-100/70 border border-blue-300/60 px-3 py-1 rounded-lg">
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
              className="group bg-white hover:bg-blue-50/20 border border-gray-200 hover:border-blue-500 rounded-2xl p-5 text-left transition-all duration-200 shadow-xs hover:shadow-lg flex flex-col justify-between relative overflow-hidden cursor-pointer"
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
                      <h4 className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">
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

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-black text-blue-600 group-hover:text-blue-700">
                <span className="flex items-center gap-1">Open Full Catalog</span>
                <div className="w-7 h-7 rounded-lg bg-blue-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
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
            <div className="px-5 py-4 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 text-white flex items-center justify-between sticky top-0 z-20 shadow-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 bg-blue-600 rounded-xl text-white shrink-0 shadow-sm">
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
                      {activeModalTab === 'engineers' && 'AVAILABLE STRUCTURAL AUDITORS & TECHNICAL STAFF'}
                      {activeModalTab === 'labours' && 'AVAILABLE SOCIETY TECHNICIANS & SPECIALISTS'}
                      {activeModalTab === 'vendors' && 'VERIFIED SOCIETY MAINTENANCE FIRMS & VENDORS'}
                      {activeModalTab === 'materials' && 'SOCIETY SUPPLIES, PUMPS & UTILITY MATERIALS'}
                      {activeModalTab === 'machines' && 'SOCIETY EQUIPMENT & HEAVY ASSET MACHINERY'}
                      {activeModalTab === 'vehicles' && 'EMERGENCY WATER TANKERS & UTILITY VEHICLES'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-600 text-white shadow-sm shrink-0">
                      {activeModalTab === 'engineers' && `${filteredSocietyEngineers.length} Auditors Available`}
                      {activeModalTab === 'labours' && `${filteredSocietyLabours.length} Verified Techs`}
                      {activeModalTab === 'vendors' && `${filteredSocietyVendors.length} Registered Agencies`}
                      {activeModalTab === 'materials' && `${filteredSocietyMaterials.length} Items Listed`}
                      {activeModalTab === 'machines' && `${filteredSocietyMachines.length} Units Available`}
                      {activeModalTab === 'vehicles' && `${filteredSocietyVehicles.length} Standby Units`}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-300 truncate">
                    {activeModalTab === 'engineers' && 'Verified profiles with current CTC, expected CTC, designation, experience & joining period.'}
                    {activeModalTab === 'labours' && 'CCTV technicians, borewell drillers, sewer line cleaning crews with transparent daily wages.'}
                    {activeModalTab === 'vendors' && 'RERA compliant structural repair contractors, security agencies & waste solutions.'}
                    {activeModalTab === 'materials' && 'Kirloskar pumps, outdoor bullet CCTV, LED lighting & compost units with bulk discounts.'}
                    {activeModalTab === 'machines' && 'Waste composters, borewell scanners, heavy boring rigs & floor scrubbers.'}
                    {activeModalTab === 'vehicles' && 'Emergency potable water tankers (10KL), super-sucker sewer jetting & cherry picker boom vans.'}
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
                {/* Supplies / Materials Mode Toggle */}
                {activeModalTab === 'materials' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setSocietyMaterialMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        societyMaterialMode === 'new'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy New
                    </button>
                    <button
                      onClick={() => setSocietyMaterialMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        societyMaterialMode === 'rented'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Retained Hire
                    </button>
                  </div>
                )}

                {/* Machines Mode Toggle */}
                {activeModalTab === 'machines' && (
                  <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setSocietyMachineMode('new')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        societyMachineMode === 'new'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🛒</span> Buy Asset
                    </button>
                    <button
                      onClick={() => setSocietyMachineMode('rented')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black flex items-center gap-1 transition-all cursor-pointer ${
                        societyMachineMode === 'rented'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <span>🔑</span> Heavy Rental
                    </button>
                  </div>
                )}

                {/* Sub-header badge for Engineers */}
                {activeModalTab === 'engineers' && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200">
                    <Sparkles size={13} className="text-blue-600" />
                    Audit Rate Reference & Annual Maintenance Contract (AMC)
                  </span>
                )}

                {/* Sub-header badge for Labours */}
                {activeModalTab === 'labours' && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-xl border border-teal-200">
                    <CheckCircle2 size={13} className="text-teal-600" />
                    Verified Skilled Society Technicians with Direct Rates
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
                        ? 'Search in Society Auditors (name, designation, CTC, exp)...' 
                        : `Search in ${activeModalTab}...`
                    }
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setAppliedSearchQuery(e.target.value);
                    }}
                    className="w-full pl-9 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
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
              
              {/* 1. AUDITORS / ENGINEERS MODAL VIEW */}
              {activeModalTab === 'engineers' && (
                <div className="space-y-4">
                  {filteredSocietyEngineers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredSocietyEngineers.map((eng: any) => (
                        <div 
                          key={eng.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-blue-500 transition-all flex flex-col justify-between group"
                        >
                          <div>
                            {/* Card Top: Name + Rating + Location */}
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-black text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                                    {eng.name}
                                  </h4>
                                  <span className="inline-flex items-center gap-0.5 text-[9px] font-black bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">
                                    <ShieldCheck size={11} /> Verified Auditor
                                  </span>
                                </div>
                                {eng.location && (
                                  <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                                    <MapPin size={11} /> {eng.location}
                                  </p>
                                )}
                              </div>
                              <span className="flex items-center gap-1 text-xs font-black text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-200 shrink-0">
                                <Star size={12} className="fill-blue-500 text-blue-500" />
                                {eng.rating || 4.9}
                              </span>
                            </div>

                            {/* DESIGNATION BADGE */}
                            <div className="mt-3 p-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
                              <span className="text-[9px] font-black uppercase tracking-wider text-blue-700 block">
                                DESIGNATION
                              </span>
                              <p className="text-xs font-black text-gray-900 mt-0.5">
                                {eng.designation || 'Building Structural Audit Consultant'}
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
                                  {eng.currentCtc || '₹16.0 LPA'}
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide block">Expected CTC</span>
                                <span className="font-mono font-black text-emerald-700 text-xs">
                                  {eng.expectedCtc || '₹20.0 LPA'}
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
                              <span className="text-[11px] text-gray-400 font-bold">Audit / Daily Rate:</span>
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
                                  showFeedback(`Successfully booked structural audit appointment with ${eng.name}!`, 'success');
                                }}
                                className="flex-1 text-xs font-black py-2.5 px-3 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-xl shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                              >
                                <span>Book Audit / Consultant</span>
                              </button>
                              {user ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    openContactPopup({
                                      targetId: eng.id,
                                      targetName: eng.name,
                                      targetRole: 'Society Structural Auditor',
                                      targetPhone: eng.phone || '+91 98401 22334',
                                      city: eng.location,
                                      context: `Society Portal · Auditors (${eng.specialty})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2.5 py-2.5 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                  title="View Auditor Contact"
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
                      <p className="text-sm font-bold text-gray-600">No matching society auditors found</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setAppliedSearchQuery('');
                        }}
                        className="mt-4 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-black rounded-xl border border-blue-200 transition-all"
                      >
                        Clear Search Filter
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* 2. SPECIALISTS / LABOURS MODAL VIEW */}
              {activeModalTab === 'labours' && (
                <div className="space-y-4">
                  {filteredSocietyLabours.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredSocietyLabours.map((lab: any) => (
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
                              <span className="flex items-center gap-1 text-xs font-black text-blue-700 bg-blue-50 px-2 py-1 rounded-lg border border-blue-200 shrink-0">
                                <Star size={12} className="fill-blue-500 text-blue-500" />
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
                                showFeedback(`Direct quote check requested for ${lab.name}!`, 'success');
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
                                    targetRole: 'Society Maintenance Technician',
                                    targetPhone: lab.phone || '+91 98661 11001',
                                    context: `Society Portal · Specialists (${lab.specialty})`,
                                    fallbackLoginRole: currentRole,
                                  })
                                }
                                className="px-2.5 py-2.5 bg-gray-100 hover:bg-teal-50 text-gray-700 hover:text-teal-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                title="View Technician Contact"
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
                      <p className="text-sm font-bold text-gray-600">No matching society specialists found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 3. VENDORS MODAL VIEW */}
              {activeModalTab === 'vendors' && (
                <div className="space-y-4">
                  {filteredSocietyVendors.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredSocietyVendors.map((v: any) => (
                        <div 
                          key={v.id} 
                          className="bg-white p-5 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-blue-400 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-black text-gray-900 text-sm flex items-center gap-2">
                                  {v.name}
                                  <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 font-black px-2 py-0.5 rounded">
                                    Verified Agency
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
                              <span>Completed: <strong>{v.completed} Societies</strong></span>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                            <button
                              onClick={() => {
                                if (!user) {
                                  requestLoginPrompt(currentRole, 'login');
                                  return;
                                }
                                showFeedback(`Request for tenders sent to ${v.name}. They will respond with proposal.`, 'success');
                              }}
                              className="flex-1 text-xs font-black py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition-all cursor-pointer text-center"
                            >
                              Request Society Quote / Tender
                            </button>
                            {user ? (
                              <button
                                type="button"
                                onClick={() =>
                                  openContactPopup({
                                    targetId: v.id,
                                    targetName: v.name,
                                    targetRole: 'Society Maintenance Agency',
                                    targetPhone: v.phone || '+91 98555 12001',
                                    city: v.location,
                                    context: `Society Portal · Agencies (${v.specialist})`,
                                    fallbackLoginRole: currentRole,
                                  })
                                }
                                className="px-2.5 py-2.5 bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                title="View Agency Contact"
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
                      <p className="text-sm font-bold text-gray-600">No matching society vendors found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 4. SUPPLIES / MATERIALS MODAL VIEW */}
              {activeModalTab === 'materials' && (
                <div className="space-y-4">
                  {filteredSocietyMaterials.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filteredSocietyMaterials.map((m: any) => (
                        <div 
                          key={m.id} 
                          className="bg-white p-4 rounded-2xl shadow-xs hover:shadow-lg border border-gray-200 hover:border-blue-400 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest block mb-1">
                              {societyMaterialMode === 'new' ? '💎 Direct Purchase' : '📐 Retained Hire'}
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
                              <span className="font-mono text-sm font-black text-gray-900">₹{m.price.toLocaleString()}</span>
                              <span className="text-[10px] text-gray-400 block -mt-1">per {m.unit}</span>
                            </div>
                            <button
                              onClick={() => showFeedback(
                                currentRole === UserRole.CLIENT
                                  ? `Inquiry for bulk supply of ${m.name} submitted successfully!`
                                  : `Listing rates updated for ${m.name}!`, 
                                'success'
                              )}
                              className="bg-blue-600 hover:bg-blue-700 text-white font-black px-3 py-2 rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
                            >
                              {currentRole === UserRole.CLIENT 
                                ? (societyMaterialMode === 'new' ? 'Order Supplies' : 'Hire Service')
                                : 'Update Listing'
                              }
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Package size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching society supplies found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 5. EQUIPMENT / MACHINES MODAL VIEW */}
              {activeModalTab === 'machines' && (
                <div className="space-y-4">
                  {filteredSocietyMachines.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {filteredSocietyMachines.map((mac: any) => (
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
                                societyMachineMode === 'new' ? 'text-green-700 bg-green-50 border border-green-200' : 'text-blue-700 bg-blue-50 border border-blue-200'
                              }`}>
                                {societyMachineMode === 'new' ? 'Buy Asset' : 'Heavy Rental'}
                              </span>
                            </div>
                            <h5 className="font-bold text-gray-900 text-xs h-10 line-clamp-2">{mac.name}</h5>
                            <p className="font-mono text-xs font-black text-gray-800 mt-2">
                              ₹{mac.price.toLocaleString()} {societyMachineMode === 'new' ? '' : `/ ${mac.unit}`}
                            </p>
                          </div>

                          <button 
                            onClick={() => showFeedback(
                              currentRole === UserRole.CLIENT
                                ? `Commercial quote requested for ${mac.name}!`
                                : `Logistics status updated for ${mac.name}.`,
                              'success'
                            )}
                            className={`w-full mt-4 text-xs font-black py-2.5 rounded-xl text-center text-white transition-all cursor-pointer ${
                              societyMachineMode === 'new' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-black'
                            }`}
                          >
                            {currentRole === UserRole.CLIENT 
                              ? (societyMachineMode === 'new' ? 'Enquire Purchase' : 'Book Heavy Rental')
                              : 'Manage Equipment'
                            }
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300 p-8">
                      <Wrench size={36} className="mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-bold text-gray-600">No matching equipment found</p>
                    </div>
                  )}
                </div>
              )}

              {/* 6. VEHICLES MODAL VIEW */}
              {activeModalTab === 'vehicles' && (
                <div className="space-y-4">
                  {filteredSocietyVehicles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredSocietyVehicles.map((veh: any) => (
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
                                <span className="font-black text-gray-800">{veh.capacity || 'Society Standby'}</span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase block">Location</span>
                                <span className="font-bold text-gray-800">{veh.location || 'Mumbai & Thane'}</span>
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
                                  showFeedback(`Emergency dispatch order confirmed for ${veh.name}! Dispatching nearest unit.`, 'success');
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
                                      targetRole: 'Society Emergency Vehicle Dispatch',
                                      targetPhone: veh.phone || '+91 98777 33001',
                                      city: veh.location || 'Mumbai & Thane',
                                      context: `Society Portal · Vehicles (${veh.availability})`,
                                      fallbackLoginRole: currentRole,
                                    })
                                  }
                                  className="px-2 py-2 bg-gray-100 hover:bg-rose-50 text-gray-700 hover:text-rose-700 rounded-xl border border-gray-200 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                                  title="View Emergency Dispatch Contact"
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
                      <p className="text-sm font-bold text-gray-600">No matching society vehicles found</p>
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
