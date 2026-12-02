import React, { useState } from 'react';
import { saveSubmission } from '../../services/supabase';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { 
  Building2, 
  Calculator, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  Users, 
  Coins, 
  Home, 
  Award, 
  Clock, 
  Phone, 
  Send,
  HelpCircle,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  MapPin,
  CalendarCheck,
  Lock
} from 'lucide-react';

interface RedevelopmentBuilder {
  id: string;
  name: string;
  experienceYears: number;
  completedRedevelopments: number;
  averageExtraCarpet: string;
  bankGuaranteeRating: string;
  headquarters: string;
  specialty: string;
  verified: boolean;
}

const REDEVELOPMENT_BUILDERS: RedevelopmentBuilder[] = [
  {
    id: 'b-1',
    name: 'Godrej Properties (Redevelopment Div.)',
    experienceYears: 32,
    completedRedevelopments: 24,
    averageExtraCarpet: '+42% Area Guaranteed',
    bankGuaranteeRating: 'AAA (Nationalized Bank)',
    headquarters: 'Mumbai MMR & Pune',
    specialty: 'High-Rise Societies & Luxury Re-settlements',
    verified: true,
  },
  {
    id: 'b-2',
    name: 'Kalpataru Redevelopment Consortium',
    experienceYears: 45,
    completedRedevelopments: 38,
    averageExtraCarpet: '+38% Area Guaranteed',
    bankGuaranteeRating: 'AAA Rated 20% Collateral',
    headquarters: 'Mumbai, Thane & Navi Mumbai',
    specialty: 'Zero-Delay Handover & Premium Corpus Funds',
    verified: true,
  },
  {
    id: 'b-3',
    name: 'Rustomjee Urban Renewal',
    experienceYears: 28,
    completedRedevelopments: 19,
    averageExtraCarpet: '+40% Area Guaranteed',
    bankGuaranteeRating: 'AA+ Sovereign Guarantee',
    headquarters: 'Western Suburbs & South Mumbai',
    specialty: 'MHADA & Private Cooperative Societies',
    verified: true,
  },
  {
    id: 'b-4',
    name: 'Shapoorji Pallonji Real Estate',
    experienceYears: 150,
    completedRedevelopments: 42,
    averageExtraCarpet: '+45% Area Guaranteed',
    bankGuaranteeRating: 'AAA Highest Rating',
    headquarters: 'Pan India MMR & NCR',
    specialty: 'Large Layout Township Redevelopment',
    verified: true,
  },
];

export const SocietyRedevelopmentPortal: React.FC = () => {
  const { user: authUser } = useAuth();
  // Calculator state
  const [plotAreaSqm, setPlotAreaSqm] = useState<number>(1800); // sqm
  const [currentCarpetSqft, setCurrentCarpetSqft] = useState<number>(650); // sq ft per member
  const [societyMembers, setSocietyMembers] = useState<number>(36); // total flats
  const [roadWidthMeters, setRoadWidthMeters] = useState<number>(12); // meters

  // Consultation Form state
  const [societyName, setSocietyName] = useState('');
  const [societyLocation, setSocietyLocation] = useState('');
  const [secretaryName, setSecretaryName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Calculations
  // Road width factor: > 18m gets 45%, 12-18m gets 38%, 9-12m gets 30%
  const extraAreaPercentage = roadWidthMeters >= 18 ? 44 : roadWidthMeters >= 12 ? 38 : 30;
  const newCarpetPerMember = Math.round(currentCarpetSqft * (1 + extraAreaPercentage / 100));
  const addedCarpetPerMember = newCarpetPerMember - currentCarpetSqft;

  // Estimated Corpus Fund per member (typically ₹22L - ₹38L depending on location and road)
  const baseCorpusLakhs = roadWidthMeters >= 18 ? 32 : roadWidthMeters >= 12 ? 24 : 18;
  const totalSocietyCorpusCr = ((baseCorpusLakhs * societyMembers) / 100).toFixed(2);

  // Monthly Transit Hardship Rent per flat
  const monthlyRent = roadWidthMeters >= 18 ? 55000 : roadWidthMeters >= 12 ? 45000 : 35000;

  // Shifting allowance
  const shiftingAllowance = 120000; // ₹1.2 Lakhs one time

  const handleSubmitConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('SOCIETY_REDEVELOPMENT', 'login');
      return;
    }
    setSubmitting(true);
    const payload = {
      type: 'society_redevelopment_inquiry',
      societyName,
      societyLocation,
      secretaryName,
      contactPhone,
      plotAreaSqm,
      currentCarpetSqft,
      societyMembers,
      roadWidthMeters,
      estimatedExtraArea: `${extraAreaPercentage}% (${addedCarpetPerMember} sqft)`,
      estimatedCorpusPerFlat: `₹${baseCorpusLakhs} Lakhs`,
      created_at: new Date().toISOString(),
    };

    try {
      await saveSubmission('society_redevelopments', payload);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSocietyName('');
        setSocietyLocation('');
        setSecretaryName('');
        setContactPhone('');
      }, 4000);
    } catch (err) {
      alert('Error submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
            <Building2 size={13} />
            Section 79A Cooperative Housing Society Redevelopment Portal
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3">
            Transform Your Old Society into Modern Luxury High-Rise
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-medium">
            Get maximum additional carpet area, guaranteed bank-guaranteed corpus funds, and market rent during construction with zero out-of-pocket costs. Complete end-to-end guidance under Section 79A: Structural audit, Feasibility report, Transparent Builder Tendering, and RERA legal safeguards.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Average Extra Area</p>
              <p className="text-xl sm:text-2xl font-black text-amber-400 mt-0.5">35% - 45%</p>
              <span className="text-[10px] text-emerald-400 font-bold">✓ 100% Free Carpet Area</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Avg Corpus / Member</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">₹20L - ₹35L</p>
              <span className="text-[10px] text-slate-400 font-medium">Non-refundable payout</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Transit Rent</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">₹40k - ₹75k</p>
              <span className="text-[10px] text-slate-400 font-medium">Monthly per member</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Builder Guarantee</p>
              <p className="text-xl sm:text-2xl font-black text-orange-400 mt-0.5">20% Bank BG</p>
              <span className="text-[10px] text-slate-400 font-medium">Mandatory Escrow Lien</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Society Feasibility & Area Calculator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-150">
          <div>
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <Calculator className="text-amber-600" size={22} />
              Society Redevelopment Feasibility & Corpus Estimator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Enter your housing society parameters to instantly project your additional carpet area, monthly rent, and corpus fund.
            </p>
          </div>
          <span className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1.5 rounded-xl border border-amber-200 self-start sm:self-auto">
            79A FSI + TDR Formula
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Plot Area (Square Meters)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={400}
                    max={25000}
                    step={50}
                    value={plotAreaSqm}
                    onChange={(e) => setPlotAreaSqm(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-gray-400 font-bold">sq m</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Approx. {Math.round(plotAreaSqm * 10.764).toLocaleString()} sq ft plot size</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Current Flat Carpet Area
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={300}
                    max={2500}
                    step={25}
                    value={currentCarpetSqft}
                    onChange={(e) => setCurrentCarpetSqft(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-gray-400 font-bold">sq ft</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Your existing registered RERA carpet</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Total Flats / Members
                </label>
                <input
                  type="number"
                  min={8}
                  max={500}
                  value={societyMembers}
                  onChange={(e) => setSocietyMembers(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <p className="text-[10px] text-gray-400 mt-1">Total society resident shares</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                  Access Road Width
                </label>
                <select
                  value={roadWidthMeters}
                  onChange={(e) => setRoadWidthMeters(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value={9}>9.0 Meters Road (Basic FSI + TDR)</option>
                  <option value={12}>12.0 Meters Road (Higher FSI + Premium Area)</option>
                  <option value={18}>18.0+ Meters Main Arterial Road (Maximum 3.0+ FSI)</option>
                </select>
                <p className="text-[10px] text-gray-400 mt-1">Road width directly dictates permissible FSI & TDR</p>
              </div>
            </div>

            {/* Quick Benefits Bullet List */}
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-950 space-y-2">
              <p className="font-extrabold flex items-center gap-1.5 text-amber-900">
                <CheckCircle2 size={16} className="text-amber-600" />
                Guaranteed 79A Member Entitlements:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-amber-900 font-medium">
                <li>• 1 Dedicated Covered Car Parking per flat</li>
                <li>• Stamp Duty & Registration borne by Builder</li>
                <li>• High-speed Otis / Schindler Elevators</li>
                <li>• 36-Month Completion Penalty clause with bank charge</li>
              </ul>
            </div>
          </div>

          {/* Results Summary Box (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <span className="text-xs font-bold text-slate-300 uppercase">Estimated Member Payout</span>
                <span className="text-xs font-black text-amber-400 bg-amber-950/80 border border-amber-500/50 px-2.5 py-0.5 rounded-full">
                  +{extraAreaPercentage}% Free Carpet
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[11px] text-slate-400 uppercase font-semibold">Your New Flat Area</p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-black text-amber-300">{newCarpetPerMember}</span>
                    <span className="text-sm font-bold text-slate-300">sq ft carpet</span>
                    <span className="text-xs text-emerald-400 font-bold ml-auto">(+{addedCarpetPerMember} sq ft extra)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Corpus Fund / Flat</p>
                    <p className="text-base font-black text-emerald-400 mt-0.5">
                      ₹{baseCorpusLakhs} Lakhs
                    </p>
                    <span className="text-[9px] text-slate-400">Total Society: ₹{totalSocietyCorpusCr} Cr</span>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Monthly Transit Rent</p>
                    <p className="text-base font-black text-white mt-0.5">
                      ₹{monthlyRent.toLocaleString()}/mo
                    </p>
                    <span className="text-[9px] text-slate-400">Advance 11-mo cheques</span>
                  </div>
                </div>

                <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 text-[11px] text-slate-300 flex justify-between items-center">
                  <span>Moving & Brokerage Allowance:</span>
                  <strong className="text-amber-300 font-bold">₹{(shiftingAllowance / 100000).toFixed(1)} Lakhs / member</strong>
                </div>
              </div>
            </div>

            <a
              href="#consultation-form"
              className="mt-6 w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Book Free Society Feasibility Study & SGM Advisory</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* 79A 5-Step Redevelopment Roadmap */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <FileText className="text-amber-600" size={20} />
            Standard Section 79A Maharashtra Redevelopment Roadmap
          </h3>
          <p className="text-xs text-gray-500">
            A transparent government-mandated process ensuring safety, bank guarantees, and zero fraud risk.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            {
              step: 'Step 01',
              title: 'Structural Audit & SGM',
              desc: 'Certified BMC/Govt structural engineer audit report and 51% member written consent in SGM.',
            },
            {
              step: 'Step 02',
              title: 'PMC Appointment',
              desc: 'Selection of independent Project Management Consultant (PMC) to draft the Project Feasibility Report.',
            },
            {
              step: 'Step 03',
              title: 'Transparent Tendering',
              desc: 'Public tender published in leading newspapers. Grade-A builders submit technical and financial bids.',
            },
            {
              step: 'Step 04',
              title: 'DA & Bank Guarantee',
              desc: 'Final SGM selects developer with registrar officer. Execution of Development Agreement with 20% Bank BG.',
            },
            {
              step: 'Step 05',
              title: 'Demolition & Handover',
              desc: 'Members receive advance rent cheques and corpus deposit before handing over vacant possession.',
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-gray-200 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full uppercase">
                  {item.step}
                </span>
                <h4 className="font-extrabold text-gray-900 text-xs mt-2">{item.title}</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pre-Screened Grade-A Redevelopment Builders */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <Award className="text-orange-600" size={20} />
            Verified Redevelopment Developers with 20% Bank Guarantee
          </h3>
          <p className="text-xs text-gray-500">
            Pre-audited builders with verified track records of timely delivery and escrow compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REDEVELOPMENT_BUILDERS.map((b) => (
            <div key={b.id} className="bg-white rounded-2xl p-5 border border-gray-200 hover:border-amber-400 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-base font-black text-gray-900">{b.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">📍 {b.headquarters} · {b.specialty}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <ShieldCheck size={12} /> {b.bankGuaranteeRating}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-gray-150 my-3.5 text-center">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Experience</p>
                  <p className="text-sm font-black text-gray-900">{b.experienceYears} Years</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Delivered</p>
                  <p className="text-sm font-black text-indigo-700">{b.completedRedevelopments} Societies</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Carpet Bonus</p>
                  <p className="text-sm font-black text-emerald-600">{b.averageExtraCarpet}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                <span className="text-gray-500 font-medium">Invited to society tenders directly</span>
                <a
                  href="#consultation-form"
                  className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                >
                  <span>Request Bid Invitation</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Free Society Consultation Request Form */}
      <div id="consultation-form" className="bg-gradient-to-r from-amber-500/10 via-orange-50 to-amber-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-300">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Free Society General Body Advisory
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
              Book a Free Feasibility Study & SGM Presentation
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Our registered PMC panel will present a customized Feasibility Report, FSI calculation, and draft tender directly to your Society Management Committee at zero cost.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
              <h4 className="text-base font-black">Consultation Request Received!</h4>
              <p className="text-xs">
                Our Senior 79A Redevelopment Advisor will call you within 24 hours to schedule an in-person or Zoom briefing with your committee members.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitConsultation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Society Name *</label>
                  <input
                    type="text"
                    required
                    value={societyName}
                    onChange={(e) => setSocietyName(e.target.value)}
                    placeholder="e.g. Nav-Kailash CHSL"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Society Location / City *</label>
                  <input
                    type="text"
                    required
                    value={societyLocation}
                    onChange={(e) => setSocietyLocation(e.target.value)}
                    placeholder="e.g. Andheri West, Mumbai"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Secretary / Chairman Name *</label>
                  <input
                    type="text"
                    required
                    value={secretaryName}
                    onChange={(e) => setSecretaryName(e.target.value)}
                    placeholder="e.g. Rajesh Kulkarni"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Contact Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98765-43210"
                    className="w-full p-2.5 bg-white border border-gray-300 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              {authUser ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>{submitting ? 'Submitting Request...' : 'Schedule Free Committee Meeting & Feasibility Study'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => requestLoginPrompt('SOCIETY_REDEVELOPMENT', 'login')}
                  className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Lock size={14} />
                  <span>Login to Connect & Schedule Committee Meeting</span>
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
