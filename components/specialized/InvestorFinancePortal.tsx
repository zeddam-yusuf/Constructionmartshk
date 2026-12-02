import React, { useState } from 'react';
import { saveSubmission } from '../../services/supabase';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { 
  TrendingUp, 
  IndianRupee, 
  ShieldCheck, 
  Building, 
  Calculator, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Lock, 
  Users, 
  Send, 
  ExternalLink,
  ChevronRight,
  PieChart,
  Percent,
  Sliders,
  AlertCircle
} from 'lucide-react';

interface InvestmentDeal {
  id: string;
  projectName: string;
  developer: string;
  location: string;
  type: 'Senior Debt' | 'Mezzanine Capital' | 'JD Equity' | 'Working Capital';
  targetAmount: string; // e.g. "₹12.5 Cr"
  minTicket: string;    // e.g. "₹25 Lakhs"
  projectedIRR: number; // e.g. 17.5%
  tenureMonths: number;
  payoutFrequency: string;
  securityCover: string;
  fundedPercentage: number;
  reraNumber: string;
  isHot?: boolean;
}

const DEALS: InvestmentDeal[] = [
  {
    id: 'deal-1',
    projectName: 'Aura Heights Ultra-Luxury Towers',
    developer: 'Mehta Greenfield Developers (Grade-A)',
    location: 'Bandra West, Mumbai',
    type: 'Mezzanine Capital',
    targetAmount: '₹14.0 Cr',
    minTicket: '₹25 Lakhs',
    projectedIRR: 18.5,
    tenureMonths: 24,
    payoutFrequency: 'Quarterly + Bullet Bonus',
    securityCover: '1.9x Asset Mortgage + RERA Escrow Lien',
    fundedPercentage: 65,
    reraNumber: 'P51800034102',
    isHot: true,
  },
  {
    id: 'deal-2',
    projectName: 'Nexus TechPark Commercial Phase II',
    developer: 'Nexus Commercial Real Estate Ltd',
    location: 'Whitefield, Bengaluru',
    type: 'Senior Debt',
    targetAmount: '₹32.0 Cr',
    minTicket: '₹50 Lakhs',
    projectedIRR: 15.0,
    tenureMonths: 36,
    payoutFrequency: 'Monthly Direct Bank Payout',
    securityCover: '2.2x Commercial Asset Mortgage',
    fundedPercentage: 80,
    reraNumber: 'PRM/KA/RERA/1251/446/PR/210312',
    isHot: false,
  },
  {
    id: 'deal-3',
    projectName: 'Palm Grove Coastal Gated Villas',
    developer: 'Oceanic Luxury Living Pvt Ltd',
    location: 'North Goa (Near Mopa Airport)',
    type: 'JD Equity',
    targetAmount: '₹9.5 Cr',
    minTicket: '₹20 Lakhs',
    projectedIRR: 21.0,
    tenureMonths: 30,
    payoutFrequency: 'Milestone Sales Revenue Split',
    securityCover: 'Direct Land Parcel Charge + Super-Built Units',
    fundedPercentage: 42,
    reraNumber: 'GOARERA04211890',
    isHot: true,
  },
  {
    id: 'deal-4',
    projectName: 'Skyline Metro Hub Transit Commercial',
    developer: 'Vanguard Civil Consortium',
    location: 'Sector 62, Noida (NCR)',
    type: 'Working Capital',
    targetAmount: '₹18.0 Cr',
    minTicket: '₹25 Lakhs',
    projectedIRR: 16.5,
    tenureMonths: 18,
    payoutFrequency: 'Monthly Interest + Principal Amortization',
    securityCover: '1.7x Structural Assets & Machinery Lien',
    fundedPercentage: 55,
    reraNumber: 'UPRERAPRJ874102',
    isHot: false,
  },
];

export const InvestorFinancePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  // Calculator state
  const [investmentLakhs, setInvestmentLakhs] = useState<number>(50); // In Lakhs
  const [tenureYears, setTenureYears] = useState<number>(2);
  const [financeType, setFinanceType] = useState<'debt' | 'mezzanine' | 'equity'>('mezzanine');

  // Filter state
  const [filterType, setFilterType] = useState<string>('all');

  // Inquiry modal state
  const [selectedDeal, setSelectedDeal] = useState<InvestmentDeal | null>(null);
  const [investorName, setInvestorName] = useState('');
  const [investorPhone, setInvestorPhone] = useState('');
  const [investorEmail, setInvestorEmail] = useState('');
  const [allocatedCapital, setAllocatedCapital] = useState('₹50 Lakhs - ₹2 Crores');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Rate calculation based on structure
  const getAnnualRate = () => {
    switch (financeType) {
      case 'debt': return 15.0;
      case 'mezzanine': return 18.5;
      case 'equity': return 21.5;
      default: return 16.0;
    }
  };

  const annualRate = getAnnualRate();
  const principalAmount = investmentLakhs * 100000;
  const annualPayout = (principalAmount * annualRate) / 100;
  const totalReturn = principalAmount + (annualPayout * tenureYears);
  const totalGain = totalReturn - principalAmount;

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('INVESTOR', 'login');
      return;
    }
    setSubmitting(true);
    const inquiryData = {
      type: 'investor_inquiry',
      dealId: selectedDeal?.id || 'general_mandate',
      dealName: selectedDeal?.projectName || 'General Investor Inquiry',
      investorName,
      investorPhone,
      investorEmail,
      allocatedCapital,
      financeType,
      created_at: new Date().toISOString(),
    };

    try {
      await saveSubmission('investor_inquiries', inquiryData);
      setSuccessMsg('Expression of Interest submitted successfully! Our Capital Markets Desk will connect with you within 4 hours.');
      setTimeout(() => {
        setSuccessMsg('');
        setSelectedDeal(null);
        setInvestorName('');
        setInvestorPhone('');
        setInvestorEmail('');
      }, 3500);
    } catch (err) {
      alert('Error submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredDeals = filterType === 'all' 
    ? DEALS 
    : DEALS.filter(d => d.type.toLowerCase().includes(filterType.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-indigo-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
            <TrendingUp size={13} />
            Institutional Capital & Civil Project Financing Portal
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3">
            High-Yield Real Estate Debt & Project Equity Syndication
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-medium">
            Connect directly with verified Grade-A developers seeking construction debt, mezzanine bridge capital, and joint development financing. All projects backed by 100% RERA escrow waterfalls, title diligence, and 1.8x - 2.2x asset mortgage cover.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Syndicated Capital</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">₹240+ Cr</p>
              <span className="text-[10px] text-emerald-400 font-bold">✓ 100% On-Time Payout</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Target IRR Yield</p>
              <p className="text-xl sm:text-2xl font-black text-emerald-400 mt-0.5">15% - 22%</p>
              <span className="text-[10px] text-slate-400 font-medium">Annualized Return</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Security Collateral</p>
              <p className="text-xl sm:text-2xl font-black text-amber-300 mt-0.5">1.8x - 2.2x</p>
              <span className="text-[10px] text-slate-400 font-medium">Asset Mortgage Cover</span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase">Platform Fee</p>
              <p className="text-xl sm:text-2xl font-black text-orange-400 mt-0.5">0% Cut</p>
              <span className="text-[10px] text-slate-400 font-medium">Direct Developer Term</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Capital Yield & ROI Calculator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-150">
          <div>
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <Calculator className="text-indigo-600" size={22} />
              Interactive Project Funding & Yield Calculator
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Simulate your returns across Senior Debt, Mezzanine Capital, and Joint Development equity structures.
            </p>
          </div>
          <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl border border-indigo-200 self-start sm:self-auto">
            Live IRR Simulation Model
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Structure Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                1. Select Financing Structure
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setFinanceType('debt')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    financeType === 'debt'
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-200'
                      : 'border-gray-200 hover:border-indigo-200 bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-black text-gray-900">Senior Debt</p>
                  <p className="text-[11px] text-emerald-600 font-extrabold mt-0.5">14.0% - 16.0%</p>
                  <p className="text-[10px] text-gray-500 mt-1">Monthly payouts, highest collateral security.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFinanceType('mezzanine')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    financeType === 'mezzanine'
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-200'
                      : 'border-gray-200 hover:border-indigo-200 bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-black text-gray-900">Mezzanine Bridge</p>
                  <p className="text-[11px] text-indigo-600 font-extrabold mt-0.5">17.5% - 19.5%</p>
                  <p className="text-[10px] text-gray-500 mt-1">Quarterly returns with bullet redemption.</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFinanceType('equity')}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    financeType === 'equity'
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-200'
                      : 'border-gray-200 hover:border-indigo-200 bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-black text-gray-900">JD Profit Equity</p>
                  <p className="text-[11px] text-purple-600 font-extrabold mt-0.5">20.0% - 24.0%</p>
                  <p className="text-[10px] text-gray-500 mt-1">Direct project sales cash flow participation.</p>
                </button>
              </div>
            </div>

            {/* 2. Capital Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  2. Investment Capital Commitment
                </label>
                <span className="text-base font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200">
                  ₹{investmentLakhs >= 100 ? `${(investmentLakhs / 100).toFixed(2)} Cr` : `${investmentLakhs} Lakhs`}
                </span>
              </div>
              <input
                type="range"
                min={25}
                max={1500}
                step={25}
                value={investmentLakhs}
                onChange={(e) => setInvestmentLakhs(Number(e.target.value))}
                className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[11px] text-gray-400 font-semibold mt-1">
                <span>₹25 Lakhs (Min Ticket)</span>
                <span>₹5 Crores</span>
                <span>₹15 Crores (Large Fund)</span>
              </div>
            </div>

            {/* 3. Tenure selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                3. Deployment Tenure
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 5].map((yrs) => (
                  <button
                    key={yrs}
                    type="button"
                    onClick={() => setTenureYears(yrs)}
                    className={`py-2 px-3 rounded-xl border text-xs font-black transition-all ${
                      tenureYears === yrs
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-indigo-50'
                    }`}
                  >
                    {yrs} {yrs === 1 ? 'Year' : 'Years'} ({yrs * 12} Mo)
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Card (Right 5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-indigo-800/60 mb-4">
                <span className="text-xs font-bold text-slate-300">Projected Returns</span>
                <span className="text-xs font-black text-emerald-400 bg-emerald-950/70 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                  {annualRate}% Target IRR
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[11px] text-slate-400 uppercase font-semibold">Total Net Gain Over {tenureYears} Years</p>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-400 mt-0.5">
                    + ₹{(totalGain / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Lakhs
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Annual Payout</p>
                    <p className="text-sm font-black text-white mt-0.5">
                      ₹{(annualPayout / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L/yr
                    </p>
                  </div>
                  <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
                    <p className="text-[10px] text-slate-400 uppercase">Total Redemption</p>
                    <p className="text-sm font-black text-amber-300 mt-0.5">
                      ₹{(totalReturn / 10000000).toFixed(2)} Cr
                    </p>
                  </div>
                </div>

                <div className="bg-indigo-950/80 border border-indigo-700/50 rounded-xl p-3 text-[11px] text-slate-300 space-y-1">
                  <p className="flex items-center gap-1.5 font-bold text-indigo-300">
                    <ShieldCheck size={14} className="text-indigo-400" /> Capital Protection Safeguards:
                  </p>
                  <p>• Principal deposited into 100% RERA designated separate project account.</p>
                  <p>• Charge registered on ROC & Sub-Registrar mortgage deed.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedDeal({
                  id: 'custom_simulation',
                  projectName: `Custom ${financeType.toUpperCase()} Deployment (₹${investmentLakhs}L)`,
                  developer: 'Direct Platform Syndication Desk',
                  location: 'Pan India Verified Portfolio',
                  type: financeType === 'debt' ? 'Senior Debt' : financeType === 'mezzanine' ? 'Mezzanine Capital' : 'JD Equity',
                  targetAmount: `₹${(investmentLakhs / 100).toFixed(2)} Cr`,
                  minTicket: '₹25 Lakhs',
                  projectedIRR: annualRate,
                  tenureMonths: tenureYears * 12,
                  payoutFrequency: 'As per structure',
                  securityCover: '2.0x Asset Cover',
                  fundedPercentage: 50,
                  reraNumber: 'VERIFIED-RERA-ACTIVE',
                });
              }}
              className="mt-6 w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Request Term Sheet & Information Memo</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Live Pre-Screened Investment Mandates */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
              <Building className="text-orange-600" size={20} />
              Live Pre-Screened Project Investment Mandates
            </h3>
            <p className="text-xs text-gray-500">
              Direct developer financing opportunities currently accepting capital syndication.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { key: 'all', label: 'All Mandates' },
              { key: 'debt', label: 'Senior Debt' },
              { key: 'mezzanine', label: 'Mezzanine' },
              { key: 'equity', label: 'JD Equity' },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilterType(f.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  filterType === f.key
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDeals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 hover:border-indigo-400 hover:shadow-lg transition-all flex flex-col justify-between group relative"
            >
              {deal.isHot && (
                <span className="absolute top-4 right-4 bg-orange-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                  High Demand
                </span>
              )}

              <div>
                <div className="pr-16">
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md uppercase">
                    {deal.type}
                  </span>
                  <h4 className="text-base font-black text-gray-900 group-hover:text-indigo-600 transition-colors mt-2">
                    {deal.projectName}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium">{deal.developer} · 📍 {deal.location}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-gray-100 my-3.5">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Target IRR</p>
                    <p className="text-sm font-black text-emerald-600">{deal.projectedIRR}% p.a.</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Funding Size</p>
                    <p className="text-sm font-black text-gray-900">{deal.targetAmount}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Min Ticket</p>
                    <p className="text-sm font-black text-indigo-700">{deal.minTicket}</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600 font-medium">
                  <p className="flex items-center gap-1.5">
                    <Clock size={13} className="text-indigo-500 shrink-0" />
                    <span>Tenure: <strong>{deal.tenureMonths} Months</strong> ({deal.payoutFrequency})</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
                    <span>Security: <strong>{deal.securityCover}</strong></span>
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-gray-400">
                    <FileText size={12} className="shrink-0" />
                    <span>RERA ID: {deal.reraNumber}</span>
                  </p>
                </div>

                {/* Progress */}
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <div className="flex justify-between text-[11px] font-bold text-gray-500 mb-1">
                    <span>Syndication Progress</span>
                    <span className="text-indigo-600">{deal.fundedPercentage}% Subscribed</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full" 
                      style={{ width: `${deal.fundedPercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <Lock size={12} /> Escrow Protected
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDeal(deal)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1 active:scale-95"
                >
                  <span>Express Interest</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry / Expression of Interest Modal */}
      {selectedDeal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95 my-8">
            <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  Investor Mandate Inquiry
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-1">{selectedDeal.projectName}</h3>
                <p className="text-xs text-gray-500">{selectedDeal.developer} · Target IRR {selectedDeal.projectedIRR}%</p>
              </div>
              <button 
                onClick={() => setSelectedDeal(null)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            {successMsg ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs font-bold text-center space-y-1">
                <CheckCircle2 size={24} className="mx-auto text-emerald-600" />
                <p>{successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Investor / Entity Full Name *</label>
                  <input
                    type="text"
                    required
                    value={investorName}
                    onChange={(e) => setInvestorName(e.target.value)}
                    placeholder="e.g. Vikram Singhania (Singhania Family Office)"
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      value={investorPhone}
                      onChange={(e) => setInvestorPhone(e.target.value)}
                      placeholder="+91 98765-43210"
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Official Email *</label>
                    <input
                      type="email"
                      required
                      value={investorEmail}
                      onChange={(e) => setInvestorEmail(e.target.value)}
                      placeholder="vikram@investor.com"
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Available Allocation Size</label>
                  <select
                    value={allocatedCapital}
                    onChange={(e) => setAllocatedCapital(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option>₹25 Lakhs - ₹50 Lakhs</option>
                    <option>₹50 Lakhs - ₹2 Crores</option>
                    <option>₹2 Crores - ₹5 Crores</option>
                    <option>₹5 Crores - ₹15 Crores (Institutional / Family Office)</option>
                    <option>₹15 Crores+ (Co-Developer Syndication)</option>
                  </select>
                </div>

                <div className="p-3 bg-slate-50 border border-gray-200 rounded-xl text-[11px] text-gray-500 space-y-1">
                  <p className="font-bold text-gray-700">🔒 Confidentiality & Direct Terms:</p>
                  <p>Your details are shared directly with the authorized principal promoter and escrow trustee under NDA. Zero spam guaranteed.</p>
                </div>

                {authUser ? (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <Send size={13} />
                    <span>{submitting ? 'Submitting EOI...' : 'Confirm Expression of Interest & Request Pitch Deck'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => requestLoginPrompt('INVESTOR', 'login')}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <Lock size={13} />
                    <span>Login to Unlock Promoter Contact & Submit EOI</span>
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
