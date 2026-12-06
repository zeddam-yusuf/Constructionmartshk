import React, { useState } from 'react';
import { saveSubmission } from '../../services/supabase';
import { useAuth, maskPhone, requestLoginPrompt } from '../../services/auth';
import { openContactPopup } from '../../services/contactLogs';
import { 
  Wrench, 
  ShieldCheck, 
  Sun, 
  Droplet, 
  Flame, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Clock, 
  AlertTriangle, 
  Calendar, 
  Building, 
  FileCheck, 
  Calculator,
  Send,
  Zap,
  Sparkles,
  Camera,
  Lock
} from 'lucide-react';

interface AMCServiceItem {
  id: string;
  title: string;
  category: string;
  standardRate: string;
  scope: string;
  icon: any;
  frequency: string;
  isPopular?: boolean;
}

const AMC_SERVICES: AMCServiceItem[] = [
  {
    id: 'amc-1',
    title: 'Elevator / Lift Comprehensive AMC',
    category: 'Lifts & Mobility',
    standardRate: '₹3,500 - ₹5,500 / lift / month',
    scope: 'Monthly servicing, 24/7 breakdown attendance within 30 mins, free motor parts & rope replacement (Otis, Schindler, Kone, Johnson).',
    icon: Building,
    frequency: 'Monthly Checks + 24/7 Breakdown',
    isPopular: true,
  },
  {
    id: 'amc-2',
    title: 'Fire Fighting System & Form B NOC',
    category: 'Safety & Compliance',
    standardRate: '₹2,500 / month (Up to 15 floors)',
    scope: 'Fire hydrant pressure testing, smoke detector checks, diesel pump test runs, annual Form-B Fire NOC certification for municipal compliance.',
    icon: Flame,
    frequency: 'Bi-Monthly + Bi-Annual NOC',
    isPopular: true,
  },
  {
    id: 'amc-3',
    title: 'On-Grid Rooftop Solar Power Setup',
    category: 'Energy & Sustainability',
    standardRate: 'Slash Common Bills by 85%',
    scope: 'Net-metering installation for common lifts, water pumps, and podium lights. 25-Year panel warranty with MNRE govt subsidy assistance.',
    icon: Sun,
    frequency: 'One-Time Setup + 5-Yr Free AMC',
    isPopular: true,
  },
  {
    id: 'amc-4',
    title: 'Mechanized Tank & Borewell Cleaning',
    category: 'Water & Hygiene',
    standardRate: '₹800 / 10,000L tank capacity',
    scope: 'High-pressure rotary jet de-sludging, UV germicidal irradiation, sludge removal, antibacterial spray, and water potability lab test certificate.',
    icon: Droplet,
    frequency: 'Quarterly Servicing',
    isPopular: false,
  },
  {
    id: 'amc-5',
    title: 'CCTV Surveillance & Boom Barrier AMC',
    category: 'Security Automation',
    standardRate: '₹150 / camera / month',
    scope: 'Hikvision / CP Plus NVR backup checks, fiber optic cable maintenance, automatic RFID boom barrier servicing, and gate security intercom.',
    icon: Camera,
    frequency: 'Monthly Audit',
    isPopular: false,
  },
  {
    id: 'amc-6',
    title: 'Society Security & Housekeeping Agency',
    category: 'Manpower & Facility',
    standardRate: '₹14,500 / guard / shift',
    scope: 'Ex-servicemen verified security guards, biometric visitor logging via MyGate/NoBrokerHood, daily podium sweeping, and lobby marble polishing.',
    icon: Users,
    frequency: 'Daily Deployment',
    isPopular: true,
  },
];

export const SocietyMaintenancePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  // Budget Estimator state
  const [flatCount, setFlatCount] = useState<number>(48);
  const [elevatorsCount, setElevatorsCount] = useState<number>(2);
  const [hasSwimmingPool, setHasSwimmingPool] = useState<boolean>(false);
  const [hasGym, setHasGym] = useState<boolean>(true);
  const [hasGardens, setHasGardens] = useState<boolean>(true);
  const [flatAvgAreaSqft, setFlatAvgAreaSqft] = useState<number>(850);

  // Inquiry form state
  const [societyName, setSocietyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [city, setCity] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['amc-1', 'amc-2']);
  const [emergencyIssue, setEmergencyIssue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Calculations
  // Base staff & security
  const guardsCostMonthly = Math.ceil(flatCount / 30) * 16500 * 2; // 2 shifts
  const housekeepingCostMonthly = Math.ceil(flatCount / 25) * 12500;
  const liftCostMonthly = elevatorsCount * 4500;
  const fireAndWaterMonthly = 5500;
  const amenitiesCostMonthly = (hasSwimmingPool ? 12000 : 0) + (hasGym ? 4500 : 0) + (hasGardens ? 6000 : 0);
  const commonElectricityEst = flatCount * 650;

  const totalMonthlySocietyCost = guardsCostMonthly + housekeepingCostMonthly + liftCostMonthly + fireAndWaterMonthly + amenitiesCostMonthly + commonElectricityEst;
  const totalSocietyCarpet = flatCount * flatAvgAreaSqft;
  const recommendedRatePerSqft = (totalMonthlySocietyCost / totalSocietyCarpet).toFixed(2);
  const costPerFlatMonthly = Math.round(totalMonthlySocietyCost / flatCount);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('SOCIETY_MAINTENANCE', 'login');
      return;
    }
    setSubmitting(true);
    const payload = {
      type: 'society_maintenance_booking',
      societyName,
      contactName,
      contactPhone,
      city,
      flatCount,
      elevatorsCount,
      selectedServices: selectedServices.map(id => AMC_SERVICES.find(s => s.id === id)?.title || id),
      emergencyIssue: emergencyIssue || undefined,
      recommendedMaintenanceSqft: `₹${recommendedRatePerSqft}/sqft`,
      estimatedMonthlyBudget: `₹${totalMonthlySocietyCost.toLocaleString()}`,
      created_at: new Date().toISOString(),
    };

    try {
      await saveSubmission('society_maintenance_inquiries', payload);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSocietyName('');
        setContactName('');
        setContactPhone('');
        setCity('');
        setEmergencyIssue('');
      }, 4000);
    } catch (err) {
      alert('Error submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-sky-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-sky-500/20 text-sky-300 border border-sky-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
            <Wrench size={13} />
            Housing Society Facility Management & Annual Maintenance (AMC) Hub
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3">
            Hassle-Free Society Operations, Safety Audits & AMC Marketplace
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-medium">
            One-stop verified vendor contracts for Cooperative Housing Societies (CHS) & Resident Welfare Associations (RWA). Comprehensive Elevator AMCs, Fire Safety NOC Form-B audits, 85% solar power bill cuts, mechanized water tank disinfection, and 24/7 emergency breakdown rescue.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Active CHS Contracts</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">420+ Societies</p>
              <span className="text-[10px] text-emerald-400 font-bold">✓ Rated 4.9/5 Stars</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Breakdown Response</p>
              <p className="text-xl sm:text-2xl font-black text-sky-400 mt-0.5">&lt; 30 Mins</p>
              <span className="text-[10px] text-slate-400 font-medium">Emergency Lift Rescue</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Vendor Verification</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">100% Audited</p>
              <span className="text-[10px] text-slate-400 font-medium">GST, Police & Insurance</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Solar Savings</p>
              <p className="text-xl sm:text-2xl font-black text-amber-300 mt-0.5">85% Off</p>
              <span className="text-[10px] text-slate-400 font-medium">Common Area Power</span>
            </div>
          </div>
        </div>
      </div>

      {/* SOS Emergency Breakdown Floating Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-red-600 to-orange-600 rounded-2xl p-4 sm:p-5 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-xl shrink-0 animate-bounce">
            <AlertTriangle size={24} className="text-white" />
          </div>
          <div>
            <h4 className="font-black text-base tracking-tight flex items-center gap-2">
              🚨 24/7 Society Emergency Breakdown Helpdesk
            </h4>
            <p className="text-xs text-rose-100 font-medium mt-0.5">
              Immediate technician dispatch for Lift Entrapment, Borewell Pump Failure, Main Pipe Burst, or Phase Outage.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {authUser ? (
            <button
              type="button"
              onClick={() =>
                openContactPopup({
                  targetId: 'society-sos-helpdesk',
                  targetName: '24/7 Society Emergency Breakdown Helpdesk',
                  targetRole: 'SOCIETY_MAINTENANCE',
                  targetPhone: '9326294480',
                  context: 'Society Maintenance · Emergency SOS Desk',
                  fallbackLoginRole: 'SOCIETY_MAINTENANCE',
                })
              }
              className="px-4 py-2 bg-white text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            >
              <Phone size={14} />
              <span>{maskPhone('9326294480')} · View SOS Contact</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => requestLoginPrompt('SOCIETY_MAINTENANCE', 'login')}
              className="px-4 py-2 bg-white text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-md active:scale-95"
            >
              <Lock size={14} />
              <span>{maskPhone('9326294480')} · Login for SOS Contact</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Society Maintenance Budget & Per-Flat Estimator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-150">
          <div>
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <Calculator className="text-sky-600" size={22} />
              Annual Society Maintenance Budget & Per-Flat Estimator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Benchmark your housing society&apos;s maintenance rate per square foot against audited city standards.
            </p>
          </div>
          <span className="text-xs font-bold bg-sky-50 text-sky-800 px-3 py-1.5 rounded-xl border border-sky-200 self-start sm:self-auto">
            CHS Bye-Laws Formula
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Number of Flats / Units
                </label>
                <input
                  type="number"
                  min={10}
                  max={600}
                  value={flatCount}
                  onChange={(e) => setFlatCount(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Average Flat Area (Sq Ft)
                </label>
                <input
                  type="number"
                  min={350}
                  max={3000}
                  step={50}
                  value={flatAvgAreaSqft}
                  onChange={(e) => setFlatAvgAreaSqft(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                Number of Elevators / Lifts
              </label>
              <div className="flex gap-2">
                {[1, 2, 4, 6, 8].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setElevatorsCount(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      elevatorsCount === num
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-slate-50 text-gray-700 border-gray-200 hover:bg-sky-50'
                    }`}
                  >
                    {num} {num === 1 ? 'Lift' : 'Lifts'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase">
                Active Society Amenities
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setHasSwimmingPool(!hasSwimmingPool)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                    hasSwimmingPool ? 'bg-sky-50 text-sky-800 border-sky-400 ring-1 ring-sky-300' : 'bg-slate-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <span>Swimming Pool</span>
                  {hasSwimmingPool && <CheckCircle2 size={14} className="text-sky-600" />}
                </button>

                <button
                  type="button"
                  onClick={() => setHasGym(!hasGym)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                    hasGym ? 'bg-sky-50 text-sky-800 border-sky-400 ring-1 ring-sky-300' : 'bg-slate-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <span>Clubhouse / Gym</span>
                  {hasGym && <CheckCircle2 size={14} className="text-sky-600" />}
                </button>

                <button
                  type="button"
                  onClick={() => setHasGardens(!hasGardens)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                    hasGardens ? 'bg-sky-50 text-sky-800 border-sky-400 ring-1 ring-sky-300' : 'bg-slate-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <span>Podium Gardens</span>
                  {hasGardens && <CheckCircle2 size={14} className="text-sky-600" />}
                </button>
              </div>
            </div>

            <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 text-xs text-sky-950 space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-sky-900">
                <Sparkles size={14} className="text-sky-600" /> Transparent Monthly Breakdown:
              </p>
              <p>• Security (2 shifts) & Housekeeping: ₹{(guardsCostMonthly + housekeepingCostMonthly).toLocaleString()} / mo</p>
              <p>• Lift Comprehensive AMC ({elevatorsCount} lifts): ₹{liftCostMonthly.toLocaleString()} / mo</p>
              <p>• Fire NOC & Water Tank Servicing: ₹{fireAndWaterMonthly.toLocaleString()} / mo</p>
            </div>
          </div>

          {/* Results Summary Box (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <span className="text-xs font-bold text-slate-300 uppercase">Recommended Billing</span>
                <span className="text-xs font-black text-sky-400 bg-sky-950/80 border border-sky-500/50 px-2.5 py-0.5 rounded-full">
                  ₹{recommendedRatePerSqft} / sq ft / mo
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[11px] text-slate-400 uppercase font-semibold">Average Maintenance Per Flat</p>
                  <p className="text-3xl font-black text-sky-300 mt-0.5">
                    ₹{costPerFlatMonthly.toLocaleString()} <span className="text-sm font-bold text-slate-300">/ month</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Society Monthly Budget</p>
                    <p className="text-base font-black text-emerald-400 mt-0.5">
                      ₹{totalMonthlySocietyCost.toLocaleString()}
                    </p>
                    <span className="text-[9px] text-slate-400">All Operations</span>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Annual Facility Budget</p>
                    <p className="text-base font-black text-amber-300 mt-0.5">
                      ₹{((totalMonthlySocietyCost * 12) / 100000).toFixed(1)} Lakhs
                    </p>
                    <span className="text-[9px] text-slate-400">12 Months Operation</span>
                  </div>
                </div>

                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 text-[11px] text-slate-300 space-y-1">
                  <p className="font-bold text-sky-300">⚡ Solar Net-Metering Opportunity:</p>
                  <p>Installing a 15kW Rooftop Solar saves your society approx. ₹42,000 every single month in common electricity!</p>
                </div>
              </div>
            </div>

            <a
              href="#amc-booking-form"
              className="mt-6 w-full py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Request Free Multi-Vendor AMC Quotes</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* AMC Marketplace Cards Grid */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <ShieldCheck className="text-sky-600" size={20} />
            Verified Housing Society AMC & Facility Packages
          </h3>
          <p className="text-xs text-gray-500">
            Select the services your society requires to request comparative quotations from top-rated agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AMC_SERVICES.map((s) => {
            const isSelected = selectedServices.includes(s.id);
            return (
              <div
                key={s.id}
                onClick={() => toggleService(s.id)}
                className={`rounded-2xl p-5 border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-sky-500 bg-sky-50/40 ring-2 ring-sky-200 shadow-md'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded uppercase">
                      {s.category}
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="w-4 h-4 accent-sky-600 rounded cursor-pointer"
                    />
                  </div>

                  <h4 className="font-black text-gray-900 text-sm mt-1">{s.title}</h4>
                  <p className="text-xs font-bold text-emerald-700 mt-1">{s.standardRate}</p>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{s.scope}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-150 flex items-center justify-between text-[11px] font-semibold text-gray-500">
                  <span>{s.frequency}</span>
                  <span className="text-sky-600 font-bold">{isSelected ? '✓ Selected' : '+ Add to Quote'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AMC Quote Request Form */}
      <div id="amc-booking-form" className="bg-gradient-to-r from-sky-500/10 via-blue-50 to-sky-50 rounded-3xl p-6 sm:p-8 border-2 border-sky-300">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-800 bg-sky-100 px-3 py-1 rounded-full">
              Free Society AMC Quotation
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
              Get 3 Comparative AMC Proposals for Your Committee
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              We present 3 vetted, insured vendor quotations with SLA penalty clauses directly to your Society Management Committee.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
              <h4 className="text-base font-black">AMC Request Dispatched!</h4>
              <p className="text-xs">
                Our Society Relationship Manager will call you with comparative quotations and schedule a site inspection for your building.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Society Name *</label>
                  <input
                    type="text"
                    required
                    value={societyName}
                    onChange={(e) => setSocietyName(e.target.value)}
                    placeholder="e.g. Palm Meadows CHS Ltd"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City / Area *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Vashi, Navi Mumbai"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Secretary / Committee Member *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Anil Deshmukh"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98765-43210"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Specific Requirements or Ongoing Issues (Optional)
                </label>
                <textarea
                  rows={2}
                  value={emergencyIssue}
                  onChange={(e) => setEmergencyIssue(e.target.value)}
                  placeholder="e.g. Need elevator modernization quote, current AMC ending next month, fire pipe leakage..."
                  className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-sky-500 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <Send size={14} />
                <span>{submitting ? 'Dispatching Request...' : `Request Comparative Quotes for ${selectedServices.length} Selected Services`}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
