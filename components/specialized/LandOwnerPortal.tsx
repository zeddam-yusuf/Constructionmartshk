import React, { useState } from 'react';
import { saveSubmission } from '../../services/supabase';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { 
  MapPin, 
  Calculator, 
  CheckCircle2, 
  ArrowRight, 
  Building, 
  ShieldCheck, 
  FileCheck, 
  Coins, 
  TrendingUp, 
  Send,
  FileText,
  Search,
  Scale,
  Handshake,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  Lock
} from 'lucide-react';

interface DeveloperLandMandate {
  id: string;
  developerName: string;
  seekingLand: string;
  preferredLocations: string[];
  preferredStructure: string;
  budgetBracket: string;
  targetUse: 'Residential High-Rise' | 'Commercial Office' | 'Plotted Layout' | 'Industrial Warehouse';
  verified: boolean;
}

const LAND_MANDATES: DeveloperLandMandate[] = [
  {
    id: 'lm-1',
    developerName: 'Lodha / Macrotech Developers Mandate',
    seekingLand: '2 to 10 Acres (Clear Title)',
    preferredLocations: ['Thane West', 'Kalyan-Shil', 'Navi Mumbai', 'Pune Baner'],
    preferredStructure: 'Joint Development (55:45 JDA)',
    budgetBracket: '₹40 Cr - ₹250 Cr GDV',
    targetUse: 'Residential High-Rise',
    verified: true,
  },
  {
    id: 'lm-2',
    developerName: 'Prestige Group Commercial Acquisition',
    seekingLand: '1 to 5 Acres (Main Road frontage > 24m)',
    preferredLocations: ['Outer Ring Road, Bengaluru', 'Whitefield', 'North Bengaluru'],
    preferredStructure: 'Joint Venture (JV) or Outright',
    budgetBracket: '₹50 Cr - ₹300 Cr',
    targetUse: 'Commercial Office',
    verified: true,
  },
  {
    id: 'lm-3',
    developerName: 'Godrej Properties Land Desk',
    seekingLand: '5 to 25 Acres',
    preferredLocations: ['Gurugram Dwarka Expressway', 'Noida Expressway', 'Bengaluru Airport Corridor'],
    preferredStructure: 'Joint Development (50:50 Revenue)',
    budgetBracket: '₹100 Cr - ₹500 Cr',
    targetUse: 'Residential High-Rise',
    verified: true,
  },
  {
    id: 'lm-4',
    developerName: 'IndoSpace Logistics & Warehousing',
    seekingLand: '15 to 60 Acres (Near NH / Expressway)',
    preferredLocations: ['Chakan Pune', 'Bhiwandi MMR', 'Hosur Road Bengaluru', 'Manesar NCR'],
    preferredStructure: 'Outright Purchase',
    budgetBracket: '₹30 Cr - ₹150 Cr',
    targetUse: 'Industrial Warehouse',
    verified: true,
  },
];

export const LandOwnerPortal: React.FC = () => {
  const { user: authUser } = useAuth();
  // Calculator state
  const [landUnit, setLandUnit] = useState<'acres' | 'gunthas' | 'sqyards'>('acres');
  const [landArea, setLandArea] = useState<number>(2.5);
  const [cityTier, setCityTier] = useState<string>('Tier-1 (Mumbai / Bengaluru / NCR)');
  const [zoneType, setZoneType] = useState<'residential' | 'commercial' | 'industrial'>('residential');
  const [roadWidthMeters, setRoadWidthMeters] = useState<number>(18);

  // Proposal request state
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [landLocation, setLandLocation] = useState('');
  const [surveyNo, setSurveyNo] = useState('');
  const [monetizationPref, setMonetizationPref] = useState('Joint Development Agreement (JDA - Area Sharing)');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Customizable Land Owner CTA Button state
  const DEFAULT_BTN_CONFIG = {
    label: 'List My Land / Request Builder Offer',
    route: 'Joint Development Agreement (JDA - Area Sharing)',
    color: 'emerald' as 'emerald' | 'amber' | 'sky' | 'rose',
  };
  const [customBtnConfig, setCustomBtnConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('cm_landowner_custom_btn');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          label: typeof parsed.label === 'string' && parsed.label.trim() ? parsed.label : DEFAULT_BTN_CONFIG.label,
          route: typeof parsed.route === 'string' ? parsed.route : DEFAULT_BTN_CONFIG.route,
          color: ['emerald', 'amber', 'sky', 'rose'].includes(parsed.color) ? parsed.color : DEFAULT_BTN_CONFIG.color,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_BTN_CONFIG;
  });
  const [isCustomizingBtn, setIsCustomizingBtn] = useState(false);

  const updateCustomBtn = (updates: Partial<typeof DEFAULT_BTN_CONFIG>) => {
    setCustomBtnConfig((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('cm_landowner_custom_btn', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCustomBtnAction = () => {
    setMonetizationPref(customBtnConfig.route);
    document.getElementById('land-proposal-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const btnColorStyles: Record<'emerald' | 'amber' | 'sky' | 'rose', string> = {
    emerald: 'from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-emerald-950/50',
    amber: 'from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 shadow-amber-950/50',
    sky: 'from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white shadow-sky-950/50',
    rose: 'from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-rose-950/50',
  };

  // Normalization to Square Feet
  let areaSqft = 0;
  if (landUnit === 'acres') areaSqft = landArea * 43560;
  else if (landUnit === 'gunthas') areaSqft = landArea * 1089;
  else areaSqft = landArea * 9; // sq yards to sqft

  // FSI Multiplier based on Road & Zone
  let fsi = 1.8;
  if (roadWidthMeters >= 24) fsi = zoneType === 'commercial' ? 3.5 : 3.0;
  else if (roadWidthMeters >= 18) fsi = zoneType === 'commercial' ? 2.8 : 2.4;
  else if (roadWidthMeters >= 12) fsi = 2.0;

  const totalConstructibleSqft = Math.round(areaSqft * fsi);

  // Rate per sqft based on city tier
  const avgSaleRatePerSqft = cityTier.includes('Tier-1') ? 9500 : 5500;
  const grossDevelopmentValueCr = ((totalConstructibleSqft * avgSaleRatePerSqft) / 10000000).toFixed(2);

  // Landowner's standard 55:45 share (45% for Landowner in JDA)
  const landownerShareCr = (Number(grossDevelopmentValueCr) * 0.45).toFixed(2);

  const handleLandProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('LAND_OWNER', 'login');
      return;
    }
    setSubmitting(true);
    const payload = {
      type: 'land_monetization_request',
      ownerName,
      ownerPhone,
      landLocation,
      surveyNo,
      landArea: `${landArea} ${landUnit}`,
      zoneType,
      cityTier,
      monetizationPref,
      estimatedGDV: `₹${grossDevelopmentValueCr} Cr`,
      estimatedOwnerShare: `₹${landownerShareCr} Cr`,
      created_at: new Date().toISOString(),
    };

    try {
      await saveSubmission('land_proposals', payload);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setOwnerName('');
        setOwnerPhone('');
        setLandLocation('');
        setSurveyNo('');
      }, 4000);
    } catch (err) {
      alert('Error submitting proposal. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-emerald-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
            <MapPin size={13} />
            Land & Plot Owner Monetization & Joint Venture Portal
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3">
            Unlock Maximum Value from Your Land Parcels & Plots
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-medium">
            Whether you own a 0.5 acre city plot or a 50 acre highway land parcel, get connected directly with Grade-A developers for Joint Ventures (JV), Joint Development Agreements (JDA), Outright Escrow Sales, or Long-Term Commercial Ground Leases. Zero broker deduction.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Land Evaluated</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">850+ Acres</p>
              <span className="text-[10px] text-emerald-400 font-bold">Across Key Corridors</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">JDA Sharing Ratio</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">Up to 48%</p>
              <span className="text-[10px] text-slate-400 font-medium">To Landowner</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Title Diligence</p>
              <p className="text-xl sm:text-2xl font-black text-amber-300 mt-0.5">100% Free</p>
              <span className="text-[10px] text-slate-400 font-medium">7/12 & Legal Search</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Active Mandates</p>
              <p className="text-xl sm:text-2xl font-black text-orange-400 mt-0.5">45+ Builders</p>
              <span className="text-[10px] text-slate-400 font-medium">Funded & Ready to Sign</span>
            </div>
          </div>

          {/* Customizable Land Owner Action Button */}
          <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCustomBtnAction}
                className={`px-5 py-2.5 bg-gradient-to-r ${btnColorStyles[customBtnConfig.color]} rounded-xl text-xs sm:text-sm font-black shadow-lg transition-all flex items-center gap-2 active:scale-95 cursor-pointer`}
              >
                <span>{customBtnConfig.label.trim() || DEFAULT_BTN_CONFIG.label}</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizingBtn((prev) => !prev)}
                className="px-3.5 py-2.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal size={13} className="text-emerald-400" />
                <span>{isCustomizingBtn ? 'Close Customizer' : 'Customize Button'}</span>
              </button>
            </div>

            {isCustomizingBtn && (
              <div className="bg-slate-950/75 border border-slate-700/80 rounded-2xl p-4 space-y-3 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                    Customize Your Land Owner Action Button
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCustomBtn(DEFAULT_BTN_CONFIG)}
                    className="text-[11px] font-bold text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={11} />
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Button Label</label>
                    <input
                      type="text"
                      maxLength={50}
                      value={customBtnConfig.label}
                      onChange={(e) => updateCustomBtn({ label: e.target.value })}
                      placeholder="e.g. Sell My 2-Acre Plot"
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-white outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Action / Deal Route</label>
                    <select
                      value={customBtnConfig.route}
                      onChange={(e) => updateCustomBtn({ route: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-white outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Joint Development Agreement (JDA - Area Sharing)">Joint Development Agreement (JDA - Area Sharing)</option>
                      <option value="Joint Venture (JV - Revenue / Profit Sharing)">Joint Venture (JV - Revenue / Profit Sharing)</option>
                      <option value="Outright Sale (Immediate Escrow Cash Exit)">Outright Sale (Immediate Escrow Cash Exit)</option>
                      <option value="Long-Term Commercial Lease (30+ Years)">Long-Term Commercial Lease (30+ Years)</option>
                      <option value="Open to Best Builder Proposal">Open to Best Builder Proposal</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Button Color:</span>
                    {(['emerald', 'amber', 'sky', 'rose'] as const).map((clr) => (
                      <button
                        key={clr}
                        type="button"
                        onClick={() => updateCustomBtn({ color: clr })}
                        aria-label={`Select ${clr} color`}
                        className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                          clr === 'emerald' ? 'bg-emerald-500' : clr === 'amber' ? 'bg-amber-400' : clr === 'sky' ? 'bg-sky-500' : 'bg-rose-500'
                        } ${customBtnConfig.color === clr ? 'border-white scale-110' : 'border-transparent opacity-70 hover:opacity-100'}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCustomizingBtn(false)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4 Monetization Pathways Card Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            title: 'Joint Development (JDA)',
            badge: 'Most Popular',
            desc: 'Developer builds at their 100% cost. You receive 40% - 48% of the finished apartments / commercial area to sell.',
            roi: '2.5x - 3.2x vs Outright Sale',
            icon: Handshake,
            badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          },
          {
            title: 'Joint Venture (JV Equity)',
            badge: 'Maximum Upside',
            desc: 'Form a Special Purpose Vehicle (SPV) with the builder. Share gross project sales revenue and profits on milestones.',
            roi: '3.0x - 4.0x Long-Term Yield',
            icon: TrendingUp,
            badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          },
          {
            title: 'Outright Escrow Sale',
            badge: 'Instant Liquidity',
            desc: 'Sell land directly to pre-funded developers. Receive 100% full payment via escrow account without waiting for sales.',
            roi: 'Zero Market Risk Exit',
            icon: Coins,
            badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
          },
          {
            title: 'Long-Term Ground Lease',
            badge: 'Regular Royalty',
            desc: 'Lease your land for 30 to 99 years for warehousing, data centers, hospitals or schools with periodic escalation.',
            roi: 'Perpetual Family Income',
            icon: Scale,
            badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
          },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md border ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <item.icon size={18} className="text-emerald-600" />
              </div>
              <h4 className="font-black text-gray-900 text-sm">{item.title}</h4>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-150">
              <span className="text-[10px] text-gray-400 font-bold uppercase block">Financial Return</span>
              <span className="text-xs font-black text-emerald-700">{item.roi}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Land FSI, Built-Up Area & GDV Calculator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-150">
          <div>
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <Calculator className="text-emerald-600" size={22} />
              Land Potential, Permissible FSI & Gross Value Estimator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Calculate total constructible area, Gross Development Value (GDV), and your potential landowner share in Crores.
            </p>
          </div>
          <span className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
            Development Control Regulations (DCR)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Land Parcel Size
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={0.1}
                    max={500}
                    step={0.1}
                    value={landArea}
                    onChange={(e) => setLandArea(Number(e.target.value))}
                    className="flex-1 p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                  <select
                    value={landUnit}
                    onChange={(e) => setLandUnit(e.target.value as any)}
                    className="w-28 p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="acres">Acres</option>
                    <option value="gunthas">Gunthas</option>
                    <option value="sqyards">Sq Yards</option>
                  </select>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Equal to approx. {Math.round(areaSqft).toLocaleString()} sq ft plot area</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Front Road Width
                </label>
                <select
                  value={roadWidthMeters}
                  onChange={(e) => setRoadWidthMeters(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value={9}>9m - 12m (Basic 1.8 FSI)</option>
                  <option value={18}>18m Main Road (2.4 - 2.8 FSI with TDR)</option>
                  <option value={24}>24m+ Commercial Corridor (3.0 - 3.5 FSI)</option>
                </select>
                <p className="text-[10px] text-gray-400 mt-1">Wide roads unlock premium TDR and fungible FSI</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Location Corridor Tier
                </label>
                <select
                  value={cityTier}
                  onChange={(e) => setCityTier(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option>Tier-1 (Mumbai / Bengaluru / NCR / Hyderabad)</option>
                  <option>Tier-2 (Pune / Ahmedabad / Chennai / Kolkata)</option>
                  <option>Tier-3 & Emerging Expressways (Nagpur, Nashik, Lucknow)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Intended Zone / Land Use
                </label>
                <select
                  value={zoneType}
                  onChange={(e) => setZoneType(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="residential">Residential High-Rise / Townships</option>
                  <option value="commercial">Commercial Grade-A Office / Retail Mall</option>
                  <option value="industrial">Industrial / Logistic Park</option>
                </select>
              </div>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-4 text-xs text-emerald-950 space-y-1.5">
              <p className="font-extrabold flex items-center gap-1.5 text-emerald-900">
                <CheckCircle2 size={16} className="text-emerald-600" />
                Zero Cost Services Provided to Registered Landowners:
              </p>
              <p>• 100% Free 30-Year Title Search & Encumbrance Verification report</p>
              <p>• DCR Potential analysis with maximum permissible FSI calculations</p>
              <p>• Face-to-face boardroom meetings arranged directly with Tier-1 Developers under NDA</p>
            </div>
          </div>

          {/* Results Summary Box (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <span className="text-xs font-bold text-slate-300 uppercase">Estimated Land Monetization</span>
                <span className="text-xs font-black text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-2.5 py-0.5 rounded-full">
                  FSI {fsi}x Potential
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[11px] text-slate-400 uppercase font-semibold">Total Constructible Built-Up Area</p>
                  <p className="text-3xl font-black text-emerald-300 mt-0.5">
                    {totalConstructibleSqft.toLocaleString()} <span className="text-sm font-bold text-slate-300">sq ft</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Project GDV (Total)</p>
                    <p className="text-base font-black text-amber-300 mt-0.5">
                      ₹{grossDevelopmentValueCr} Cr
                    </p>
                    <span className="text-[9px] text-slate-400">Gross Sales Value</span>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Your Share (45% JDA)</p>
                    <p className="text-base font-black text-emerald-400 mt-0.5">
                      ₹{landownerShareCr} Cr
                    </p>
                    <span className="text-[9px] text-slate-400">Estimated Realization</span>
                  </div>
                </div>

                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 text-[11px] text-slate-300 space-y-1">
                  <p className="font-bold text-emerald-300">💡 Tax-Advantaged Guidance:</p>
                  <p>Section 45(5A) of Income Tax Act allows capital gains deferment until Completion Certificate (CC) in registered JDAs.</p>
                </div>
              </div>
            </div>

            <a
              href="#land-proposal-form"
              className="mt-6 w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Submit Land Details for Developer Joint Venture</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Active Developer Mandates Seeking Land */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <Building className="text-emerald-600" size={20} />
            Active Grade-A Developer Mandates Seeking Land Parcels
          </h3>
          <p className="text-xs text-gray-500">
            Funded builders actively acquiring plots for immediate launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LAND_MANDATES.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl p-5 border border-gray-200 hover:border-emerald-400 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-black text-gray-900">{m.developerName}</h4>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md inline-block mt-1">
                      {m.targetUse}
                    </span>
                  </div>
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    {m.budgetBracket}
                  </span>
                </div>

                <div className="mt-3.5 space-y-1.5 text-xs text-gray-600 font-medium">
                  <p>• Seeking: <strong>{m.seekingLand}</strong></p>
                  <p>• Structure Preferred: <strong>{m.preferredStructure}</strong></p>
                  <p>• Target Locations: <span className="text-gray-800">{m.preferredLocations.join(', ')}</span></p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-150 flex items-center justify-between">
                <span className="text-[11px] text-gray-400 font-bold">✓ Pre-funded Escrow</span>
                <a
                  href="#land-proposal-form"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all"
                >
                  Match My Land
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Land Proposal Form */}
      <div id="land-proposal-form" className="bg-gradient-to-r from-emerald-500/10 via-teal-50 to-emerald-50 rounded-3xl p-6 sm:p-8 border-2 border-emerald-300">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Confidential Land Registry
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
              Submit Your Land Parcel for Free Developer Evaluation
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Your property details are kept 100% confidential under NDA. We present your parcel directly to pre-screened Tier-1 developers.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
              <h4 className="text-base font-black">Land Submission Received!</h4>
              <p className="text-xs">
                Our Senior Land Acquisition & Legal Due Diligence Director will contact you within 24 hours with an initial feasibility report and potential builder matches.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLandProposalSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Owner / Authorized Representative *</label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Contact Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    placeholder="+91 98765-43210"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Land Location / Tehsil / City *</label>
                  <input
                    type="text"
                    required
                    value={landLocation}
                    onChange={(e) => setLandLocation(e.target.value)}
                    placeholder="e.g. Hinjewadi Phase 3, Pune"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Survey / Gat / Khasra Number (Optional)</label>
                  <input
                    type="text"
                    value={surveyNo}
                    onChange={(e) => setSurveyNo(e.target.value)}
                    placeholder="e.g. Survey No. 44/2A"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Monetization Route</label>
                <select
                  value={monetizationPref}
                  onChange={(e) => setMonetizationPref(e.target.value)}
                  className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option>Joint Development Agreement (JDA - Area Sharing)</option>
                  <option>Joint Venture (JV - Revenue / Profit Sharing)</option>
                  <option>Outright Sale (Immediate Escrow Cash Exit)</option>
                  <option>Long-Term Commercial Lease (30+ Years)</option>
                  <option>Open to Best Builder Proposal</option>
                </select>
              </div>

              {authUser ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>{submitting ? 'Submitting Parcel...' : 'Request Free Land Evaluation & Builder Matchmaking'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => requestLoginPrompt('LAND_OWNER', 'login')}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Lock size={14} />
                  <span>Login to Unlock Builder Contacts & Submit Land Parcel</span>
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
