import React, { useState } from 'react';
import { saveSubmission } from '../../services/supabase';
import { useAuth, requestLoginPrompt } from '../../services/auth';
import { openContactPopup } from '../../services/contactLogs';
import { 
  Zap, 
  Wrench, 
  Compass, 
  Truck, 
  ShieldCheck, 
  Factory, 
  GraduationCap, 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Send, 
  Calendar, 
  Clock, 
  FileText, 
  IndianRupee, 
  Building2, 
  Layers, 
  ArrowRight, 
  Calculator,
  HardHat,
  Search,
  Sparkles,
  FlaskConical,
  Filter,
  Lock
} from 'lucide-react';

// ======================== 1. MEP STAFF & LABOUR ========================
export const MEPServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'all' | 'staff' | 'labour'>('all');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryReq, setInquiryReq] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const mepStaff = [
    { id: 'mep-1', name: 'Er. Kunal Deshmukh', role: 'Staff', title: 'Senior MEP Project Manager (HVAC & Firefighting)', exp: '11 Years', rate: '₹3,500 / day', location: 'Andheri West, Mumbai', cert: 'IGBC AP, NFPA Certified', rating: 4.9 },
    { id: 'mep-2', name: 'Er. Sneha Kulkarni', role: 'Staff', title: 'Electrical Substation & HT Panel Engineer', exp: '8 Years', rate: '₹2,800 / day', location: 'Thane Central', cert: 'BEE Energy Auditor', rating: 4.8 },
    { id: 'mep-3', name: 'Er. Amitava Roy', role: 'Staff', title: 'Plumbing & Drainage Design Supervisor', exp: '9 Years', rate: '₹2,600 / day', location: 'Navi Mumbai', cert: 'IPA Member', rating: 4.9 },
    { id: 'mep-4', name: 'Vikram Yadav', role: 'Labour', title: 'Master Industrial Wireman & Cable Trays', exp: '7 Years', rate: '₹950 / day', location: 'Kurla / Ghatkopar', cert: 'Licensed Wireman Grade-A', rating: 4.8 },
    { id: 'mep-5', name: 'Mohd. Salim', role: 'Labour', title: 'CPVC & GI Sanitary Line Specialist', exp: '10 Years', rate: '₹900 / day', location: 'Bandra, Mumbai', cert: 'Plumbing Council Certified', rating: 4.7 },
    { id: 'mep-6', name: 'Raju Sharma', role: 'Labour', title: 'HVAC Ducting & Insulation Fabricator', exp: '6 Years', rate: '₹850 / day', location: 'Borivali West', cert: 'Safety Harness Level-2', rating: 4.8 }
  ];

  const filtered = mepStaff.filter(item => selectedRole === 'all' || item.role.toLowerCase() === selectedRole);

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('MEP', 'login');
      return;
    }
    if (!inquiryName || !inquiryPhone) return;
    await saveSubmission('inquiry', {
      service: 'MEP Staff and Labour',
      name: inquiryName,
      phone: inquiryPhone,
      requirement: inquiryReq,
      created_at: new Date().toISOString()
    });
    setInquirySubmitted(true);
    setInquiryName('');
    setInquiryPhone('');
    setInquiryReq('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-blue-500/30 text-blue-300 border border-blue-400/30 px-2.5 py-1 rounded-full">
            Open Service · No Password Needed
          </span>
          <h3 className="text-xl font-black mt-2">MEP Staff, Supervisors & Skilled Labour</h3>
          <p className="text-xs text-blue-200 mt-1 max-w-xl">
            Mechanical, Electrical, Plumbing, Firefighting & BMS technicians with verified licenses and instant site deployment.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-xs text-blue-300 font-semibold block">Available Crew</span>
            <span className="text-lg font-black text-white">45+ Teams</span>
          </div>
        </div>
      </div>

      {/* Role filter */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setSelectedRole('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${selectedRole === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'}`}
        >
          All MEP ({mepStaff.length})
        </button>
        <button
          onClick={() => setSelectedRole('staff')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${selectedRole === 'staff' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'}`}
        >
          Supervisors & Engineers
        </button>
        <button
          onClick={() => setSelectedRole('labour')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${selectedRole === 'labour' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200'}`}
        >
          Skilled Labour & Trades
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-blue-400 transition-all shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${p.role === 'Staff' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                  {p.role}
                </span>
                <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                  <Star size={12} className="text-amber-400 fill-amber-400" /> {p.rating}
                </span>
              </div>
              <h4 className="font-extrabold text-sm text-gray-900">{p.name}</h4>
              <p className="text-xs text-blue-600 font-semibold mt-0.5">{p.title}</p>
              <div className="text-[11px] text-gray-500 mt-2 space-y-1">
                <p className="flex items-center gap-1"><ShieldCheck size={12} className="text-emerald-600" /> {p.cert}</p>
                <p className="flex items-center gap-1"><Clock size={12} className="text-gray-400" /> {p.exp} on-site experience</p>
                <p className="flex items-center gap-1"><MapPin size={12} className="text-gray-400" /> {p.location}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 block font-bold">Standard Rate</span>
                <span className="text-xs font-black text-gray-900">{p.rate}</span>
              </div>
              <button 
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('MEP', 'login');
                    return;
                  }
                  setInquiryReq(`Direct booking for ${p.name} (${p.title})`);
                }}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{authUser ? 'Book Shift' : 'Login to Book'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Booking Form */}
      <div className="bg-slate-50 border border-gray-200 rounded-2xl p-5">
        <h4 className="font-extrabold text-sm text-gray-900 mb-1 flex items-center gap-2">
          <Zap size={16} className="text-blue-600" /> Express MEP Crew Requirement
        </h4>
        <p className="text-xs text-gray-500 mb-4">Post your MEP requirement directly without password. Verified contractors will contact you.</p>
        
        {inquirySubmitted ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            Requirement submitted successfully! Our MEP coordinator will call you in 15 minutes.
          </div>
        ) : (
          <form onSubmit={handleInquiry} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input 
              type="text" 
              placeholder="Your Name *" 
              value={inquiryName} 
              onChange={e => setInquiryName(e.target.value)} 
              className="p-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500"
              required 
            />
            <input 
              type="tel" 
              placeholder="Phone Number *" 
              value={inquiryPhone} 
              onChange={e => setInquiryPhone(e.target.value)} 
              className="p-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500"
              required 
            />
            <input 
              type="text" 
              placeholder="Requirement (e.g. 4 Electricians + 1 Foreman for 15 days)" 
              value={inquiryReq} 
              onChange={e => setInquiryReq(e.target.value)} 
              className="p-2.5 bg-white border border-gray-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              type="submit" 
              className="sm:col-span-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <Send size={13} />
              Submit Express MEP Requirement
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// ======================== 2. ARCHITECT ========================
export const ArchitectServicePortal: React.FC = () => {
  const [area, setArea] = useState<number>(2000);
  const [type, setType] = useState<'residential' | 'commercial' | 'interior'>('residential');

  const ratePerSqft = type === 'residential' ? 45 : type === 'commercial' ? 65 : 85;
  const estimatedCost = area * ratePerSqft;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-purple-500/30 text-purple-300 border border-purple-400/30 px-2.5 py-1 rounded-full">
            Open Service · No Password Needed
          </span>
          <h3 className="text-xl font-black mt-2">Architectural Planning, 3D Elevation & Sanctioning</h3>
          <p className="text-xs text-purple-200 mt-1 max-w-xl">
            Certified Council of Architecture (CoA) architects for residential villas, high-rise towers, commercial layouts & sanction drawings.
          </p>
        </div>
      </div>

      {/* Architect Fee Estimator */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-2 mb-3">
            <Calculator size={16} className="text-purple-600" /> Architecture Fee & Blueprint Estimator
          </h4>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Plot / Carpet Area (sqft)</label>
              <input 
                type="number" 
                value={area} 
                onChange={e => setArea(Number(e.target.value) || 0)}
                className="w-full p-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Project Category</label>
              <select 
                value={type} 
                onChange={e => setType(e.target.value as any)}
                className="w-full p-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500 bg-white"
              >
                <option value="residential">Residential Bungalow / Apartment (₹45/sqft)</option>
                <option value="commercial">Commercial Office & Retail (₹65/sqft)</option>
                <option value="interior">Luxury Interior Architecture & 3D Walkthrough (₹85/sqft)</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-purple-50/70 border border-purple-100 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
              Estimated Architecture Fee
            </span>
            <div className="text-2xl font-black text-purple-950 mt-2">
              ₹{estimatedCost.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-purple-800 mt-1">Includes 2D Floor Plans, Structural Grid, 3D Elevation & Municipal Submission Files.</p>
          </div>
          <div className="mt-4 pt-3 border-t border-purple-200/60 text-xs text-purple-900 space-y-1">
            <p className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-purple-600" /> CoA Registered Architect Assigned</p>
            <p className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-purple-600" /> 3 Design Revision Iterations Included</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 3. RMC PLANT / STAFF ========================
export const RMCServicePortal: React.FC = () => {
  const [grade, setGrade] = useState('M25');
  const [volume, setVolume] = useState<number>(30); // cubic meters
  const [withPump, setWithPump] = useState(true);

  const pricePerCuM: Record<string, number> = {
    M20: 3800,
    M25: 4100,
    M30: 4400,
    M35: 4800,
    M40: 5200,
  };

  const baseCost = (pricePerCuM[grade] || 4100) * volume;
  const pumpCost = withPump ? 5000 : 0;
  const total = baseCost + pumpCost;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-950 via-neutral-900 to-orange-950 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-orange-500/30 text-orange-300 border border-orange-400/30 px-2.5 py-1 rounded-full">
            Open Service · No Password Needed
          </span>
          <h3 className="text-xl font-black mt-2">Ready Mix Concrete (RMC) Plant & Staff Hub</h3>
          <p className="text-xs text-orange-200 mt-1 max-w-xl">
            Live batching plant dispatch, certified mix designs (M20 to M50), concrete boom pump operators and transit mixer fleet.
          </p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
            <Truck size={16} className="text-orange-600" /> RMC Dispatch Order & Volume Calculator
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Concrete Grade</label>
              <select 
                value={grade} 
                onChange={e => setGrade(e.target.value)}
                className="w-full p-2.5 border border-gray-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500 bg-white"
              >
                <option value="M20">M20 (PCC & Footpaths)</option>
                <option value="M25">M25 (RCC Slabs & Beams)</option>
                <option value="M30">M30 (High-Rise Columns)</option>
                <option value="M35">M35 (Heavy Basements)</option>
                <option value="M40">M40 (Commercial Pavements)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Volume (Cubic Meters)</label>
              <input 
                type="number" 
                value={volume} 
                onChange={e => setVolume(Number(e.target.value) || 0)}
                className="w-full p-2.5 border border-gray-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500" 
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="pump" 
              checked={withPump} 
              onChange={e => setWithPump(e.target.checked)} 
              className="rounded text-orange-600 focus:ring-orange-500"
            />
            <label htmlFor="pump" className="text-xs font-bold text-gray-700">Include Concrete Boom Pump & Operator (₹5,000)</label>
          </div>
        </div>

        <div className="bg-orange-50/70 border border-orange-100 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-orange-700 bg-orange-100 px-2 py-0.5 rounded">
              Estimated Pour Total ({volume} m³)
            </span>
            <div className="text-2xl font-black text-orange-950 mt-2">
              ₹{total.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-orange-800 mt-1">Requires approx. {Math.ceil(volume / 6)} Transit Mixer trips (6 m³ capacity per truck).</p>
          </div>
          <div className="mt-4 pt-3 border-t border-orange-200/60 text-xs text-orange-900 space-y-1">
            <p className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-600" /> Includes 7-day and 28-day Cube Test Reports</p>
            <p className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-orange-600" /> Slump retention 2.5 hours guaranteed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================== 4. CONSULTANT ========================
export const ConsultantServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [bookedAuditTitle, setBookedAuditTitle] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white p-6 rounded-2xl shadow-md">
        <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
          Public Service Directory · Login for Contact
        </span>
        <h3 className="text-xl font-black mt-2">Civil, Structural & Geotechnical Consultants</h3>
        <p className="text-xs text-emerald-200 mt-1 max-w-xl">
          Structural stability certificates, ultrasonic & rebound hammer NDT audits, borewell geotech soil testing, and peer structural reviews.
        </p>
      </div>

      {bookedAuditTitle && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          <span>Audit booking request registered for {bookedAuditTitle}. Consultant contact details shared.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Structural Stability Audit', fee: 'From ₹15,000 / audit', desc: 'NDT core extraction, rebound hammer test and BMC / Municipal certificate issuance.' },
          { title: 'Soil Investigation & Geotech', fee: 'From ₹25,000 / 3 bores', desc: 'SBC report, water table depth & safe foundation design specifications.' },
          { title: 'Peer Structural Drawing Review', fee: 'From ₹12,000 / review', desc: 'IS 456 & IS 1893 seismic compliance audit for cost-optimized steel consumption.' }
        ].map((c, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
            <div>
              <h4 className="font-extrabold text-sm text-gray-900">{c.title}</h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{c.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-black text-emerald-700">{c.fee}</span>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('CONSULTANT', 'login');
                    return;
                  }
                  setBookedAuditTitle(c.title);
                }}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{authUser ? 'Book Audit' : 'Login to Book'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== 5. CONSTRUCTION FACTORY ========================
export const ConstructionFactoryServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [quotedProduct, setQuotedProduct] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-zinc-900 via-neutral-900 to-slate-900 text-white p-6 rounded-2xl shadow-md">
        <span className="text-[10px] font-black uppercase tracking-wider bg-zinc-500/30 text-zinc-300 border border-zinc-400/30 px-2.5 py-1 rounded-full">
          Public Catalog · Login for Direct Factory Contact
        </span>
        <h3 className="text-xl font-black mt-2">Precast & Off-Site Construction Factory</h3>
        <p className="text-xs text-zinc-300 mt-1 max-w-xl">
          Factory-manufactured precast boundary walls, U-drains, box culverts, lightweight precast wall panels and PEB steel components.
        </p>
      </div>

      {quotedProduct && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          <span>Factory quotation requested for {quotedProduct}. Dispatch desk will respond shortly.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Precast Boundary Walls (Plank & Post)', rate: '₹85 / sqft installed', stock: 'Immediate Dispatch', spec: 'M30 grade concrete with high tensile prestressed wire' },
          { name: 'Precast Stormwater U-Drain Gutters', rate: '₹1,200 / running meter', stock: 'In Stock', spec: 'Heavy axle load rating with perforated concrete covers' },
          { name: 'Factory Pre-Engineered Steel Sheds (PEB)', rate: '₹280 / sqft fabricated', stock: 'Fabrication in 14 days', spec: 'IS 2062 Grade-E250 hot-rolled and cold-formed sections' }
        ].map((f, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded">
                Factory Product {i + 1}
              </span>
              <h4 className="font-extrabold text-sm text-gray-900 mt-2">{f.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{f.spec}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 block font-bold">Factory Rate</span>
                <span className="text-xs font-black text-gray-900">{f.rate}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('CONSTRUCTION_FACTORY', 'login');
                    return;
                  }
                  setQuotedProduct(f.name);
                }}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-black text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{authUser ? 'Request Quote' : 'Login for Quote'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== 6. CIVIL ENGG AND ARCHITECTURAL COURSES AND SOFTWARES ========================
export const CivilCoachingServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [enrolledCourse, setEnrolledCourse] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-rose-950 text-white p-6 rounded-2xl shadow-md">
        <span className="text-[10px] font-black uppercase tracking-wider bg-rose-500/30 text-rose-300 border border-rose-400/30 px-2.5 py-1 rounded-full">
          Public Course Catalog · Login to Enroll
        </span>
        <h3 className="text-xl font-black mt-2">Civil Engg and architectural courses and softwares (instead of civil engg coaching)</h3>
        <p className="text-xs text-rose-200 mt-1 max-w-xl">
          AutoCAD 2D/3D, Revit BIM Modeling, ETABS structural design, Primavera P6, GATE Civil & State AE/JE competitive exams masterclasses.
        </p>
      </div>

      {enrolledCourse && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          <span>Demo seat reserved for {enrolledCourse}! Faculty counselor contact unlocked.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'AutoCAD, Revit BIM & ETABS Software Pro', duration: '8 Weeks', fee: '₹8,500', faculty: 'Senior Design Consultants', tag: 'Software Pro' },
          { title: 'GATE & State AE/JE Civil Live Batch', duration: '6 Months', fee: '₹14,999', faculty: 'Ex-IES & IITian Faculty', tag: 'Exam Prep' },
          { title: 'Site Execution & BBS Billing Masterclass', duration: '4 Weeks', fee: '₹4,999', faculty: 'Chief Project Engineers', tag: 'Job Ready' }
        ].map((c, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded">
                {c.tag}
              </span>
              <h4 className="font-extrabold text-sm text-gray-900 mt-2">{c.title}</h4>
              <p className="text-xs text-gray-500 mt-1">Instructor: {c.faculty}</p>
              <p className="text-xs text-gray-500 mt-0.5">Duration: <strong>{c.duration}</strong></p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 block font-bold">Course Fee</span>
                <span className="text-xs font-black text-rose-700">{c.fee}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('CIVIL_COACHING', 'login');
                    return;
                  }
                  setEnrolledCourse(c.title);
                }}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{authUser ? 'Enroll Free Demo' : 'Login to Enroll'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== 7. BUILDING AUDIT AND MATERIAL TESTING SERVICES ========================
export const BuildingAuditServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [auditActionMsg, setAuditActionMsg] = useState<string | null>(null);
  const [selectedSubGroup, setSelectedSubGroup] = useState<'all' | 'audit' | 'lab' | 'ndt' | 'special'>('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [expFilter, setExpFilter] = useState('all');
  const [feesFilter, setFeesFilter] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showRegModal, setShowRegModal] = useState(false);

  // Registration form states
  const [agencyType, setAgencyType] = useState<'Building Audit Firm' | 'Material Testing Lab' | 'NDT Specialist'>('Building Audit Firm');
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regLicense, setRegLicense] = useState('');
  const [regCity, setRegCity] = useState('Mumbai');
  const [regExp, setRegExp] = useState('10+ Years');
  const [regFee, setRegFee] = useState('Per Test');
  const [regMode, setRegMode] = useState('On-site Lab & Core Extraction');
  const [regSuccess, setRegSuccess] = useState(false);

  const auditorsAndLabs = [
    {
      id: 'audit-1',
      subGroup: 'audit',
      name: 'Dr. Ramesh N. Joshi (Apex Structural Auditors)',
      title: 'Chief Structural Auditor & NABL Consultant',
      exp: '18+ Years',
      license: 'NABL/LAB/TC-8821',
      auditsDone: '520+ Audits',
      location: 'Mumbai',
      feesType: 'Per Audit',
      verified: true,
      rating: 4.9,
      reviewsCount: 142,
      specialties: ['Structural Audit', 'Safety Audit', 'Pre-Purchase Building Inspection'],
      testsHandled: ['Visual Distress Mapping', 'Rebound Hammer', 'Corrosion Assessment', 'Stability Certificate']
    },
    {
      id: 'audit-2',
      subGroup: 'lab',
      name: 'MUMBAI MATERIAL TESTING LAB (MMTL)',
      title: 'Accredited Construction Materials Testing Facility',
      exp: '12+ Years',
      license: 'ISO 9001:2015 & NABL Accredited',
      auditsDone: '1,200+ Lab Reports',
      location: 'Thane',
      feesType: 'Per Test',
      verified: true,
      rating: 4.8,
      reviewsCount: 210,
      specialties: ['Cube Testing', 'Cement Testing', 'Steel Testing', 'Soil Testing / Geotech Investigation', 'Water Testing'],
      testsHandled: ['7-Day & 28-Day Compressive Strength', 'TMT Bar Tensile & Bend Test', 'SBC Soil Bore Test', 'Chemical Water Test']
    },
    {
      id: 'audit-3',
      subGroup: 'ndt',
      name: 'Precision NDT & Non-Destructive Testing Services',
      title: 'Advanced NDT & Core Cutting Testing Specialists',
      exp: '15+ Years',
      license: 'NDT/LIC/MUM-402',
      auditsDone: '850+ NDT Projects',
      location: 'Navi Mumbai',
      feesType: 'Per Test',
      verified: true,
      rating: 4.9,
      reviewsCount: 118,
      specialties: ['Rebound Hammer Test', 'UPV Test (Ultrasonic Pulse Velocity)', 'Core Cutting Test', 'Carbonation Test', 'Half-cell Test', 'Rebar Locator Test'],
      testsHandled: ['Concrete Compressive Strength via Core', 'Ultrasonic Velocity Scanner', 'Rebar Covermeter & Depth Test']
    },
    {
      id: 'audit-4',
      subGroup: 'special',
      name: 'MegaTest Structural & Pile Integrity Solutions',
      title: 'Specialized Load Testing & Waterproofing Leak Inspectors',
      exp: '14+ Years',
      license: 'SPL/TEST/LIC-199',
      auditsDone: '310+ Specialized Tests',
      location: 'Pune',
      feesType: '% of Project',
      verified: true,
      rating: 4.7,
      reviewsCount: 85,
      specialties: ['Load Test', 'Pile Load Test', 'Waterproofing Test / Leak Test'],
      testsHandled: ['Static & Dynamic Pile Load Test', 'Terrace Flood Test', 'Infrared Thermal Leakage Inspection']
    }
  ];

  const filteredItems = auditorsAndLabs.filter(item => {
    if (selectedSubGroup !== 'all' && item.subGroup !== selectedSubGroup) return false;
    if (locationFilter !== 'all' && item.location !== locationFilter) return false;
    if (expFilter !== 'all' && item.exp !== expFilter) return false;
    if (feesFilter !== 'all' && item.feesType !== feesFilter) return false;
    if (verifiedOnly && !item.verified) return false;
    return true;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('BUILDING_AUDIT', 'login');
      return;
    }
    if (!regName || !regPhone || !regLicense) return;
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setShowRegModal(false);
      setRegName('');
      setRegPhone('');
      setRegLicense('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Notice Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-md flex items-center gap-3.5 border border-blue-400/40">
        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-xs shrink-0">
          <ShieldCheck size={26} className="text-white" />
        </div>
        <div>
          <h4 className="text-sm sm:text-base font-black tracking-tight text-white">Quality Assurance & Safety First</h4>
          <p className="text-xs text-blue-200 font-medium mt-0.5">
            "Certified structural audits, NDT testing and material lab reports mandatory for municipal approvals and structural safety."
          </p>
        </div>
      </div>

      {/* Header & Registration Trigger */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-blue-500/30 text-blue-300 border border-blue-400/30 px-2.5 py-1 rounded-full">
            Category 7 · Public Directory (Login for Contact)
          </span>
          <h3 className="text-xl font-black mt-2">Building Audit and Material Testing Services</h3>
          <p className="text-xs text-blue-200 mt-1 max-w-xl">
            NABL accredited material labs, structural audit experts, NDT non-destructive testing, and pile/load testing specialists across Mumbai, Thane, Navi Mumbai & Pune.
          </p>
        </div>
        <button
          onClick={() => {
            if (!authUser) {
              requestLoginPrompt('BUILDING_AUDIT', 'login');
              return;
            }
            setShowRegModal(true);
          }}
          className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-black rounded-xl shadow-md transition-all active:scale-95 shrink-0"
        >
          + Testing Lab / Audit Agency Login
        </button>
      </div>

      {auditActionMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-600" />
            {auditActionMsg}
          </span>
          <button type="button" onClick={() => setAuditActionMsg(null)} className="text-emerald-700 underline">Dismiss</button>
        </div>
      )}

      {/* 4 Sub-groups Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* A) Building Audit */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-xs text-gray-900 flex items-center gap-1.5">
              <Building2 className="text-blue-600" size={16} />
              A) Building Audit
            </h4>
            <span className="text-[9px] font-bold bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded-full">4 Services</span>
          </div>
          <ul className="space-y-1 text-[11px] font-medium text-gray-700">
            {['Structural Audit', 'Green Building Audit / Energy Audit', 'Safety Audit', 'Pre-Purchase Building Inspection'].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-1.5 rounded-lg border border-gray-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* B) Material Testing Lab */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-xs text-gray-900 flex items-center gap-1.5">
              <FlaskConical className="text-blue-600" size={16} />
              B) Material Testing Lab
            </h4>
            <span className="text-[9px] font-bold bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded-full">5 Services</span>
          </div>
          <ul className="space-y-1 text-[11px] font-medium text-gray-700">
            {['Cube Testing', 'Cement Testing', 'Steel Testing', 'Soil Testing / Geotech Investigation', 'Water Testing'].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-1.5 rounded-lg border border-gray-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* C) NDT Testing */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-xs text-gray-900 flex items-center gap-1.5">
              <Wrench className="text-blue-600" size={16} />
              C) NDT Testing
            </h4>
            <span className="text-[9px] font-bold bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded-full">6 Services</span>
          </div>
          <ul className="space-y-1 text-[11px] font-medium text-gray-700">
            {['Rebound Hammer Test', 'UPV Test (Ultrasonic Pulse)', 'Core Cutting Test', 'Carbonation Test', 'Half-cell Test', 'Rebar Locator Test'].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-1.5 rounded-lg border border-gray-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* D) Special Testing */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-xs text-gray-900 flex items-center gap-1.5">
              <ShieldCheck className="text-blue-600" size={16} />
              D) Special Testing
            </h4>
            <span className="text-[9px] font-bold bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded-full">3 Services</span>
          </div>
          <ul className="space-y-1 text-[11px] font-medium text-gray-700">
            {['Load Test', 'Pile Load Test', 'Waterproofing Test / Leak Test'].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-1.5 rounded-lg border border-gray-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
          <Filter size={15} className="text-blue-600" />
          <span>Filters:</span>
        </div>

        <select
          value={selectedSubGroup}
          onChange={(e: any) => setSelectedSubGroup(e.target.value)}
          className="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 outline-none"
        >
          <option value="all">All Categories (A, B, C, D)</option>
          <option value="audit">Building Audit</option>
          <option value="lab">Material Testing Lab</option>
          <option value="ndt">NDT Testing</option>
          <option value="special">Special Testing</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 outline-none"
        >
          <option value="all">All Locations</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Thane">Thane</option>
          <option value="Navi Mumbai">Navi Mumbai</option>
          <option value="Pune">Pune</option>
        </select>

        <select
          value={expFilter}
          onChange={(e) => setExpFilter(e.target.value)}
          className="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 outline-none"
        >
          <option value="all">All Experience</option>
          <option value="12+ Years">12+ Years</option>
          <option value="14+ Years">14+ Years</option>
          <option value="15+ Years">15+ Years</option>
          <option value="18+ Years">18+ Years</option>
        </select>

        <select
          value={feesFilter}
          onChange={(e) => setFeesFilter(e.target.value)}
          className="p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 outline-none"
        >
          <option value="all">All Fee Types</option>
          <option value="Per Test">Per Test</option>
          <option value="Per Audit">Per Audit</option>
          <option value="% of Project">% of Project</option>
        </select>

        <label className="flex items-center gap-2 cursor-pointer ml-auto bg-blue-50 px-3 py-2 rounded-xl border border-blue-200 text-xs font-bold text-blue-800">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded text-blue-600 focus:ring-blue-500"
          />
          Verified Only (NABL / ISO)
        </label>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {item.verified && (
                      <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 size={12} /> NABL / ISO Verified
                      </span>
                    )}
                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <MapPin size={11} /> {item.location}
                    </span>
                  </div>
                  <h4 className="font-black text-base text-gray-900 mt-1.5">{item.name}</h4>
                  <p className="text-xs text-blue-700 font-bold">{item.title}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200 text-amber-800 text-xs font-black">
                    <Star size={13} className="fill-amber-500 text-amber-500" />
                    <span>{item.rating}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 block mt-1 font-bold">{item.reviewsCount} reviews</span>
                </div>
              </div>

              {/* Stats badges */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-gray-100 text-center">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block">Experience</span>
                  <span className="text-xs font-black text-gray-900">{item.exp}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block">Completed</span>
                  <span className="text-xs font-black text-blue-700">{item.auditsDone}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block">Fee Structure</span>
                  <span className="text-xs font-black text-gray-900">{item.feesType}</span>
                </div>
              </div>

              {/* License */}
              <div className="text-xs text-gray-600 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100 flex items-center justify-between">
                <span className="font-bold">License / Accreditation:</span>
                <span className="font-black text-blue-900">{item.license}</span>
              </div>

              {/* Specialties / Tests Handled */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold text-gray-800 block">Expertise & Specialties:</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.specialties.map((spec, i) => (
                    <span key={i} className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg border border-blue-100">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold text-gray-800 block">Tests & Deliverables Handled:</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.testsHandled.map((test, i) => (
                    <span key={i} className="text-[10px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                      ✓ {test}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-gray-100 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('BUILDING_AUDIT', 'login');
                    return;
                  }
                  openContactPopup({
                    targetId: item.id,
                    targetName: item.name,
                    targetRole: 'Building Audit & Testing Lab',
                    targetPhone: '+91 98204 55110',
                    city: item.location,
                    context: `Building Audit Portal: ${item.title}`,
                    fallbackLoginRole: 'BUILDING_AUDIT',
                  });
                  setAuditActionMsg(`Audit Report / Quotation requested from ${item.name}.`);
                }}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-gray-800 text-xs font-black rounded-xl transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                {authUser ? <Phone size={11} /> : <Lock size={11} />}
                <span>{authUser ? 'View Contact' : 'Login for Contact'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('BUILDING_AUDIT', 'login');
                    return;
                  }
                  setAuditActionMsg(`Lab Test booking initialized with ${item.name} — Fee ₹1,499.`);
                }}
                className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-black rounded-xl shadow-xs transition-all text-center flex items-center justify-center gap-1.5"
              >
                {authUser ? <Calculator size={13} /> : <Lock size={13} />}
                <span>{authUser ? 'Book Lab Test - Rs 1499' : 'Login to Book Test'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Registration Modal Form */}
      {showRegModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">
                  Category 7 Registration
                </span>
                <h3 className="text-lg font-black text-gray-900 mt-1">Testing Lab & Audit Agency Login Form</h3>
              </div>
              <button
                onClick={() => setShowRegModal(false)}
                className="text-gray-400 hover:text-gray-700 text-xl font-bold p-1"
              >
                ✕
              </button>
            </div>

            {regSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
                <h4 className="font-black text-base">Registration Submitted Successfully!</h4>
                <p className="text-xs">Your NABL/ISO credentials have been submitted for verification. Welcome to Construction MART.</p>
              </div>
            ) : (
              <form onSubmit={regSuccess ? undefined : handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Agency Type *</label>
                  <select
                    value={agencyType}
                    onChange={(e: any) => setAgencyType(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                  >
                    <option value="Building Audit Firm">Building Audit Firm</option>
                    <option value="Material Testing Lab">Material Testing Lab (NABL)</option>
                    <option value="NDT Specialist">NDT Non-Destructive Testing Specialist</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Lab / Auditor Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Materials & Structural Lab"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">NABL / ISO License No *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NABL/TC-9921"
                      value={regLicense}
                      onChange={(e) => setRegLicense(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Upload Certificate (PDF/JPG)</label>
                    <input
                      type="file"
                      className="w-full p-1.5 border border-gray-300 rounded-xl text-[11px] text-gray-600 bg-gray-50 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-blue-50 file:text-blue-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">City & Operational Area</label>
                    <input
                      type="text"
                      placeholder="e.g. Mumbai, Thane"
                      defaultValue="Mumbai, Thane, Pune"
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Experience Years</label>
                    <select
                      value={regExp}
                      onChange={(e) => setRegExp(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                    >
                      <option value="5+ Years">5+ Years</option>
                      <option value="10+ Years">10+ Years</option>
                      <option value="15+ Years">15+ Years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-700 mb-1">Fee Structure</label>
                    <select
                      value={regFee}
                      onChange={(e) => setRegFee(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                    >
                      <option value="Per Test">Per Test</option>
                      <option value="Per Audit">Per Audit</option>
                      <option value="% of Project">% of Project</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Testing Mode</label>
                  <select
                    value={regMode}
                    onChange={(e) => setRegMode(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                  >
                    <option value="On-site Lab & Core Extraction">On-site Lab & Core Extraction</option>
                    <option value="Lab Sample Drop & Report">Lab Sample Drop & Report</option>
                    <option value="Full NDT Site Audit">Full NDT Site Audit</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-black transition-all shadow-md active:scale-98"
                  >
                    Submit Testing Agency Registration
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ======================== 8. LEGAL & LIAISON CONSULTANTS ========================
export const LegalLiaisonServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [legalActionMsg, setLegalActionMsg] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<'all' | 'legal' | 'liaison'>('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [expFilter, setExpFilter] = useState('all');
  const [feesFilter, setFeesFilter] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [showRegModal, setShowRegModal] = useState(false);

  // Registration form states
  const [consultantType, setConsultantType] = useState<'Legal Consultant' | 'Liaison Consultant'>('Legal Consultant');
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regLicense, setRegLicense] = useState('');
  const [regCity, setRegCity] = useState('Mumbai');
  const [regExp, setRegExp] = useState('10+ Years');
  const [regFee, setRegFee] = useState('Per Case');
  const [regMode, setRegMode] = useState('Online & Site Visit');
  const [regSuccess, setRegSuccess] = useState(false);

  const consultants = [
    {
      id: 'leg-1',
      type: 'legal',
      name: 'Adv. Rajeshwari Sen',
      title: 'Senior Property & RERA Advocate',
      exp: '15+ Years',
      license: 'MAH/2841/2009',
      casesDone: '340+ Cases',
      location: 'Mumbai',
      feesType: 'Per Case',
      verified: true,
      rating: 4.9,
      reviewsCount: 128,
      specialties: ['Title Search & Due Diligence', 'JDA Agreement', 'RERA Registration'],
      docsHandled: ['7/12 Extract', 'Property Card', 'Search Report', 'Title Certificate', 'RERA Form A/B']
    },
    {
      id: 'leg-2',
      type: 'legal',
      name: 'Adv. Vikramaditya Deshmukh',
      title: 'Society Redevelopment & Conveyance Expert',
      exp: '12+ Years',
      license: 'MAH/4102/2012',
      casesDone: '210+ Projects',
      location: 'Pune',
      feesType: '% of Deal',
      verified: true,
      rating: 4.8,
      reviewsCount: 94,
      specialties: ['Redevelopment Agreement (Society)', 'Sale Deed / Conveyance Deed', 'Tenancy Dispute'],
      docsHandled: ['Development Agreement', 'Consent Deeds', 'Conveyance Deed', 'Tenant Settlement MOU']
    },
    {
      id: 'leg-3',
      type: 'legal',
      name: 'Adv. Anand Kulkarni',
      title: 'Investment MOU & Debt Structuring Lawyer',
      exp: '10+ Years',
      license: 'MAH/5592/2014',
      casesDone: '180+ Deals',
      location: 'Thane',
      feesType: 'Retainer',
      verified: true,
      rating: 4.9,
      reviewsCount: 76,
      specialties: ['Investment Agreement (Profit Sharing / MOU)', 'Mortgage & Bank Loan Documentation'],
      docsHandled: ['Shareholder Agreement', 'Mortgage Deed', 'Term Sheet', 'Escrow Agreement']
    },
    {
      id: 'lia-1',
      type: 'liaison',
      name: 'Ar. Mahesh Ghorpade',
      title: 'Chief Liaison Architect & Approval Consultant',
      exp: '18+ Years',
      license: 'CA/98/23412 (MCGM/TMC/PCMC)',
      casesDone: '450+ Approvals',
      location: 'Mumbai',
      feesType: 'Per Agreement',
      verified: true,
      rating: 4.9,
      reviewsCount: 156,
      specialties: ['Liaison Architect (BMC/MCGM/TMC)', 'Building Plan Approval (IOD, CC, OC)'],
      docsHandled: ['IOD Sanction', 'Commencement Certificate (CC)', 'Occupancy Certificate (OC)', 'DP Remarks']
    },
    {
      id: 'lia-2',
      type: 'liaison',
      name: 'Dr. Subhash Vartak',
      title: 'Environmental & Statutory Clearance Specialist',
      exp: '14+ Years',
      license: 'ENV/LIAISON/881',
      casesDone: '190+ Clearances',
      location: 'Navi Mumbai',
      feesType: 'Per Case',
      verified: true,
      rating: 4.7,
      reviewsCount: 62,
      specialties: ['Environmental Clearance (SEIAA)', 'Fire NOC / CFO NOC', 'Legal Metrology & Labour Law'],
      docsHandled: ['SEIAA EC Certificate', 'CFO Fire NOC', 'Tree Authority Permission', 'Factory License']
    }
  ];

  const filteredConsultants = consultants.filter(c => {
    if (selectedSection !== 'all' && c.type !== selectedSection) return false;
    if (locationFilter !== 'all' && c.location !== locationFilter) return false;
    if (expFilter !== 'all' && c.exp !== expFilter) return false;
    if (feesFilter !== 'all' && c.feesType !== feesFilter) return false;
    if (verifiedOnly && !c.verified) return false;
    return true;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      requestLoginPrompt('LEGAL_LIAISON', 'login');
      return;
    }
    if (!regName || !regPhone || !regLicense) return;
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setShowRegModal(false);
      setRegName('');
      setRegPhone('');
      setRegLicense('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Notice Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white p-4 sm:p-5 rounded-2xl shadow-md flex items-center gap-3.5 border border-amber-400/40">
        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-xs shrink-0">
          <ShieldCheck size={26} className="text-white" />
        </div>
        <div>
          <h4 className="text-sm sm:text-base font-black tracking-tight text-white">Important Legal Notice</h4>
          <p className="text-xs text-amber-100 font-medium mt-0.5">
            "Every Builder, Plot Owner & Investor needs legal verification before signing JDA or Investment Deal"
          </p>
        </div>
      </div>

      {/* Header & Registration Trigger */}
      <div className="bg-gradient-to-r from-slate-900 via-neutral-900 to-amber-950 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/30 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full">
            Category 5 · Public Directory (Login for Contact)
          </span>
          <h3 className="text-xl font-black mt-2">Legal & Liaison Consultants</h3>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Verified Advocates for title due diligence, JDA, RERA & Redevelopment, alongside Government Liaison Architects for BMC/MCGM approvals, IOD, CC, OC & Fire NOCs.
          </p>
        </div>
        <button
          onClick={() => {
            if (!authUser) {
              requestLoginPrompt('LEGAL_LIAISON', 'login');
              return;
            }
            setShowRegModal(true);
          }}
          className="px-5 py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white text-xs font-black rounded-xl shadow-md transition-all active:scale-95 shrink-0"
        >
          + Consultant Login / Register Form
        </button>
      </div>

      {legalActionMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-600" />
            {legalActionMsg}
          </span>
          <button type="button" onClick={() => setLegalActionMsg(null)} className="text-emerald-700 underline">Dismiss</button>
        </div>
      )}

      {/* Sections Overview Grid (Section A & Section B) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* SECTION A: LEGAL CONSULTANTS */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
              <FileText className="text-amber-600" size={18} />
              SECTION A: LEGAL CONSULTANTS (Lawyer / Advocate)
            </h4>
            <span className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">8 Services</span>
          </div>
          <ul className="grid grid-cols-1 gap-2 text-xs font-medium text-gray-700">
            {[
              '1. Title Search & Due Diligence Lawyer - 7/12, Property Card, Search Report',
              '2. JDA / Joint Development Agreement Lawyer',
              '3. Redevelopment Agreement Lawyer (Society Redevelopment)',
              '4. Investment Agreement Lawyer - Profit Sharing, Debt Agreement, MOU',
              '5. RERA Registration & Documentation Consultant',
              '6. Sale Deed / Conveyance Deed Lawyer',
              '7. Tenancy / Landlord Dispute Lawyer',
              '8. Mortgage & Bank Loan Documentation Lawyer'
            ].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-2 rounded-xl border border-gray-100 flex items-center gap-2 text-gray-800">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* SECTION B: LIAISON & APPROVAL CONSULTANTS */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h4 className="font-extrabold text-sm text-gray-900 flex items-center gap-2">
              <Building2 className="text-amber-600" size={18} />
              SECTION B: LIAISON & APPROVALS (Govt Work)
            </h4>
            <span className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">5 Services</span>
          </div>
          <ul className="grid grid-cols-1 gap-2 text-xs font-medium text-gray-700">
            {[
              '1. Liaison Architect - BMC / MCGM / TMC / PCMC Approvals',
              '2. Building Plan Approval Consultant - IOD, CC, OC',
              '3. Environmental Clearance Consultant',
              '4. Fire NOC / CFO NOC Consultant',
              '5. Legal Metrology / Labour Law Consultant'
            ].map((item, idx) => (
              <li key={idx} className="bg-slate-50 p-2 rounded-xl border border-gray-100 flex items-center gap-2 text-gray-800">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-2 rounded-xl text-xs font-bold text-gray-700">
          <Search size={14} className="text-amber-600" />
          <span>Filters:</span>
        </div>

        {/* Section filter */}
        <select
          value={selectedSection}
          onChange={(e) => setSelectedSection(e.target.value as any)}
          className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="all">All Sections (Legal & Liaison)</option>
          <option value="legal">Section A: Legal Consultants</option>
          <option value="liaison">Section B: Liaison & Approvals</option>
        </select>

        {/* Location filter */}
        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="all">All Locations</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
          <option value="Thane">Thane</option>
          <option value="Navi Mumbai">Navi Mumbai</option>
        </select>

        {/* Experience filter */}
        <select
          value={expFilter}
          onChange={(e) => setExpFilter(e.target.value)}
          className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="all">All Experience</option>
          <option value="10+ Years">10+ Years</option>
          <option value="14+ Years">14+ Years</option>
          <option value="15+ Years">15+ Years</option>
          <option value="18+ Years">18+ Years</option>
        </select>

        {/* Fees Type filter */}
        <select
          value={feesFilter}
          onChange={(e) => setFeesFilter(e.target.value)}
          className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-amber-500"
        >
          <option value="all">All Fee Structures</option>
          <option value="Per Case">Per Case</option>
          <option value="Per Agreement">Per Agreement</option>
          <option value="% of Deal">% of Deal</option>
          <option value="Retainer">Retainer</option>
        </select>

        {/* Verified Only Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer bg-amber-50/60 border border-amber-200 px-3 py-2 rounded-xl text-xs font-bold text-amber-900 ml-auto">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
          />
          <span>Verified Only</span>
        </label>
      </div>

      {/* Consultants Profile Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredConsultants.map((consultant) => (
          <div key={consultant.id} className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-amber-400 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-sm sm:text-base text-gray-900 group-hover:text-amber-700 transition-colors">
                      {consultant.name}
                    </h4>
                    {consultant.verified && (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-black uppercase rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 font-medium">{consultant.title}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                    {consultant.feesType}
                  </span>
                </div>
              </div>

              {/* Details Tags */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-gray-600 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                <div>
                  <span className="text-gray-400 block font-semibold text-[10px]">Experience</span>
                  <span className="font-bold text-gray-900">{consultant.exp}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold text-[10px]">License / Bar No</span>
                  <span className="font-bold text-gray-900">{consultant.license}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold text-[10px]">Track Record</span>
                  <span className="font-bold text-gray-900">{consultant.casesDone}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold text-[10px]">Location</span>
                  <span className="font-bold text-gray-900">{consultant.location}</span>
                </div>
              </div>

              {/* Specialization Tags */}
              <div className="flex flex-wrap gap-1.5">
                {consultant.specialties.map((spec, sIdx) => (
                  <span key={sIdx} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-semibold rounded-md">
                    {spec}
                  </span>
                ))}
              </div>

              {/* Documents Handled */}
              <div className="text-xs text-gray-600 pt-1 border-t border-gray-100">
                <span className="font-bold text-gray-700 text-[11px] block mb-1">Documents Handled:</span>
                <div className="flex flex-wrap gap-1">
                  {consultant.docsHandled.map((doc, dIdx) => (
                    <span key={dIdx} className="px-2 py-0.5 bg-amber-50 text-amber-900 text-[10px] font-medium rounded border border-amber-200">
                      ✓ {doc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-100 mt-4">
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('LEGAL_LIAISON', 'login');
                    return;
                  }
                  openContactPopup({
                    targetId: consultant.id,
                    targetName: consultant.name,
                    targetRole: consultant.type === 'legal' ? 'Legal Advocate' : 'Liaison Consultant',
                    targetPhone: '+91 98330 42190',
                    city: consultant.location,
                    context: `Legal & Liaison Portal: ${consultant.title}`,
                    fallbackLoginRole: 'LEGAL_LIAISON',
                  });
                  setLegalActionMsg(`Legal Opinion request sent to ${consultant.name}.`);
                }}
                className="py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
              >
                {authUser ? <Phone size={14} /> : <Lock size={14} />}
                <span>{authUser ? 'View Contact' : 'Login for Contact'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('LEGAL_LIAISON', 'login');
                    return;
                  }
                  setLegalActionMsg(`Consultation slot requested with ${consultant.name} (Fee: ₹999).`);
                }}
                className="py-2.5 px-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
              >
                {authUser ? <IndianRupee size={14} /> : <Lock size={14} />}
                <span>{authUser ? 'Book Consultation - ₹999' : 'Login to Consult'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Consultant Registration / Login Modal */}
      {showRegModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white flex items-center justify-between">
              <h3 className="text-base font-black tracking-tight">Consultant Registration Form (Category 21)</h3>
              <button onClick={() => setShowRegModal(false)} className="p-1 bg-black/20 hover:bg-black/30 rounded-lg text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {regSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold text-center">
                  🎉 Registration submitted successfully! Your profile is verified for Category 21.
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Consultant Type *</label>
                <select
                  value={consultantType}
                  onChange={(e) => setConsultantType(e.target.value as any)}
                  className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value="Legal Consultant">Legal Consultant (Lawyer / Advocate)</option>
                  <option value="Liaison Consultant">Liaison Consultant (Government Approvals)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Full Name / Chamber Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Adv. Amit Sharma"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Bar Council No / License No *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MAH/1234/2010"
                    value={regLicense}
                    onChange={(e) => setRegLicense(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Upload Certificate / ID (PDF/JPG)</label>
                  <input
                    type="file"
                    className="w-full p-1.5 border border-gray-300 rounded-xl text-[11px] text-gray-600 bg-gray-50 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-amber-50 file:text-amber-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">City & Courts Covered</label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai High Court"
                    defaultValue="Mumbai, Thane"
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Experience Years</label>
                  <select
                    value={regExp}
                    onChange={(e) => setRegExp(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                  >
                    <option value="5+ Years">5+ Years</option>
                    <option value="10+ Years">10+ Years</option>
                    <option value="15+ Years">15+ Years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-gray-700 mb-1">Fee Structure</label>
                  <select
                    value={regFee}
                    onChange={(e) => setRegFee(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                  >
                    <option value="Per Case">Per Case</option>
                    <option value="Per Agreement">Per Agreement</option>
                    <option value="% of Deal">% of Deal</option>
                    <option value="Retainer">Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-gray-700 mb-1">Consultation Mode</label>
                <select
                  value={regMode}
                  onChange={(e) => setRegMode(e.target.value)}
                  className="w-full p-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-900 bg-gray-50 outline-none"
                >
                  <option value="Online & Site Visit">Online & Site Visit</option>
                  <option value="Online Consultation Only">Online Consultation Only</option>
                  <option value="Chamber & Site Visit">Chamber & Site Visit</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-xl text-xs font-black transition-all shadow-md active:scale-98"
                >
                  Submit Consultant Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ======================== 9. HOME INTERIORS ========================
type HomeInteriorSubCategory =
  | 'all'
  | 'modular-kitchen'
  | 'wardrobes-storage'
  | 'living-bedroom'
  | 'false-ceiling-lighting'
  | 'turnkey-interiors';

export const HomeInteriorsServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<HomeInteriorSubCategory>('all');
  const [quotedId, setQuotedId] = useState<string | null>(null);

  const subCategories: { id: Exclude<HomeInteriorSubCategory, 'all'>; label: string }[] = [
    { id: 'modular-kitchen', label: 'Modular Kitchens' },
    { id: 'wardrobes-storage', label: 'Wardrobes & Storage' },
    { id: 'living-bedroom', label: 'Living & Bedroom' },
    { id: 'false-ceiling-lighting', label: 'False Ceiling & Lighting' },
    { id: 'turnkey-interiors', label: 'Turnkey 1BHK–3BHK' },
  ];

  const packages: {
    id: string;
    cat: Exclude<HomeInteriorSubCategory, 'all'>;
    subCategoryLabel: string;
    title: string;
    price: string;
    timeline: string;
    rating: number;
    desc: string;
  }[] = [
    {
      id: 'hi-1',
      cat: 'modular-kitchen',
      subCategoryLabel: 'Modular Kitchens',
      title: 'BWP Marine Ply L-Shape / U-Shape Modular Kitchen',
      price: 'From ₹1,45,000',
      timeline: '25-day delivery',
      rating: 4.9,
      desc: 'HDHMR / Century BWP ply, Hettich soft-close channels, acrylic/PU shutter finish & quartz counter.',
    },
    {
      id: 'hi-2',
      cat: 'modular-kitchen',
      subCategoryLabel: 'Modular Kitchens',
      title: 'Parallel & Island Kitchen with Tall Pantry Units',
      price: 'From ₹2,10,000',
      timeline: '30-day delivery',
      rating: 4.8,
      desc: 'Built-in appliance tower, corner carousel fittings, under-cabinet LED profile & chimney ducting.',
    },
    {
      id: 'hi-3',
      cat: 'wardrobes-storage',
      subCategoryLabel: 'Wardrobes & Storage',
      title: 'Floor-to-Ceiling Sliding & Hinged Wardrobes',
      price: 'From ₹1,350 / sq.ft',
      timeline: '20-day delivery',
      rating: 4.9,
      desc: 'Fluted laminate / glass-profile shutters, loft storage, sensor strip lights & locker drawers.',
    },
    {
      id: 'hi-4',
      cat: 'living-bedroom',
      subCategoryLabel: 'Living & Bedroom',
      title: 'TV Console, Wall Panelling & Hydraulic Bed Set',
      price: 'From ₹85,000 / room',
      timeline: '21-day delivery',
      rating: 4.8,
      desc: 'CNC fluted MDF/charcoal wall cladding, concealed wiring TV unit, study desk & hydraulic storage bed.',
    },
    {
      id: 'hi-5',
      cat: 'false-ceiling-lighting',
      subCategoryLabel: 'False Ceiling & Lighting',
      title: 'Gypsum / POP False Ceiling & Cove Profile Lighting',
      price: 'From ₹110 / sq.ft',
      timeline: '7-10 days finish',
      rating: 4.9,
      desc: 'Saint-Gobain gypsum boards, GI perimeter channels, magnetic track lights, COB spots & warm LED coves.',
    },
    {
      id: 'hi-6',
      cat: 'false-ceiling-lighting',
      subCategoryLabel: 'False Ceiling & Lighting',
      title: 'Royal Texture Paint, Wallpaper & Acoustic Panels',
      price: 'From ₹42 / sq.ft',
      timeline: '5-day turnaround',
      rating: 4.8,
      desc: 'Asian Paints Royale / Italian stucco texture, custom 3D murals & wood-slat acoustic backdrops.',
    },
    {
      id: 'hi-7',
      cat: 'turnkey-interiors',
      subCategoryLabel: 'Turnkey 1BHK–3BHK',
      title: 'Complete 2 BHK Turnkey Interior Package (3D + Execution)',
      price: 'From ₹5.40 Lakhs',
      timeline: '45-day handover',
      rating: 4.9,
      desc: '3D renders, modular kitchen, 2 wardrobes, TV unit, false ceiling, painting & electrical fixtures.',
    },
    {
      id: 'hi-8',
      cat: 'turnkey-interiors',
      subCategoryLabel: 'Turnkey 1BHK–3BHK',
      title: 'Luxury 3 BHK Bespoke Interior & Custom Furniture',
      price: 'From ₹8.90 Lakhs',
      timeline: '60-day handover',
      rating: 4.9,
      desc: 'Veneer & PU finishes, Italian marble cladding, smart home lighting automation & 10-year warranty.',
    },
  ];

  const filtered = packages.filter((p) => selectedCategory === 'all' || p.cat === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-amber-950 via-orange-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500/30 text-amber-200 border border-amber-400/30 px-2.5 py-1 rounded-full">
            Category 22 · Turnkey Interior Design & Execution
          </span>
          <h3 className="text-xl font-black mt-2">Home Interiors — Modular Kitchens, Wardrobes & Full Home Design</h3>
          <p className="text-xs text-amber-100 mt-1 max-w-2xl">
            Verified interior designers & factory-finish turnkey contractors for modular kitchens, wardrobes, false ceilings, wall finishes & complete 1BHK–3BHK home interiors.
          </p>
        </div>
        <div className="text-right hidden sm:block shrink-0">
          <span className="text-xs text-amber-300 font-semibold block">Factory Finish Warranty</span>
          <span className="text-lg font-black text-white">45-Day Move-In Guarantee</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            selectedCategory === 'all' ? 'bg-amber-700 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          All Home Interiors ({packages.length})
        </button>
        {subCategories.map((tab) => {
          const count = packages.filter((p) => p.cat === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === tab.id ? 'bg-amber-700 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-1 text-[10px] font-bold mb-1.5">
                <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full truncate">
                  {item.subCategoryLabel} · {item.timeline}
                </span>
                <span className="flex items-center gap-0.5 text-amber-600 font-black shrink-0"><Star size={11} className="fill-amber-500 text-amber-500" /> {item.rating}</span>
              </div>
              <h4 className="font-extrabold text-sm text-gray-900 leading-snug">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
            </div>
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-black text-amber-800">{item.price}</span>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('HOME_INTERIORS', 'login');
                    return;
                  }
                  setQuotedId(item.id);
                }}
                className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{quotedId === item.id ? 'Quote Sent' : authUser ? 'Get 3D Quote' : 'Login to Book'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== 10. HOME SERVICES ========================
type HomeServiceSubCategory =
  | 'all'
  | 'plumbing'
  | 'ac-fridge-repair'
  | 'pest-control'
  | 'deep-cleaning'
  | 'tank-wash'
  | 'grill-aluminium'
  | 'home-event-decoration'
  | 'packers-movers';

export const HomeServicesServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<HomeServiceSubCategory>('all');
  const [bookedId, setBookedId] = useState<string | null>(null);

  const subCategories: { id: Exclude<HomeServiceSubCategory, 'all'>; label: string }[] = [
    { id: 'plumbing', label: 'Plumbing' },
    { id: 'ac-fridge-repair', label: 'AC / Fridge Repair' },
    { id: 'pest-control', label: 'Pest Control' },
    { id: 'deep-cleaning', label: 'Deep Cleaning' },
    { id: 'tank-wash', label: 'Tank Wash' },
    { id: 'grill-aluminium', label: 'Grill & Aluminium Works' },
    { id: 'home-event-decoration', label: 'Home Event Decoration' },
    { id: 'packers-movers', label: 'Packers & Movers' },
  ];

  const services: {
    id: string;
    cat: Exclude<HomeServiceSubCategory, 'all'>;
    subCategoryLabel: string;
    title: string;
    price: string;
    time: string;
    rating: number;
    desc: string;
  }[] = [
    {
      id: 'hs-1',
      cat: 'plumbing',
      subCategoryLabel: 'Plumbing',
      title: 'Tap, Mixer & Concealed Leak Repair',
      price: 'From ₹299 / visit',
      time: '60 mins arrival',
      rating: 4.9,
      desc: 'Concealed pipeline leak detection, bathroom fittings, angle cock & mixer cartridge replacement.',
    },
    {
      id: 'hs-2',
      cat: 'plumbing',
      subCategoryLabel: 'Plumbing',
      title: 'Drainage Unclogging & WC Installation',
      price: 'From ₹449 / visit',
      time: 'Same-day slot',
      rating: 4.8,
      desc: 'Blocked kitchen/bathroom line clearing, flush tank repair, wash basin & motor pump setup.',
    },
    {
      id: 'hs-3',
      cat: 'ac-fridge-repair',
      subCategoryLabel: 'AC / Fridge Repair',
      title: 'Split & Window AC Servicing & Gas Refill',
      price: 'From ₹499 / service',
      time: 'Same-day slot',
      rating: 4.9,
      desc: 'Foam-jet coil wash, R32/R410A gas charging, water-drip fix & inverter PCB diagnostics.',
    },
    {
      id: 'hs-4',
      cat: 'ac-fridge-repair',
      subCategoryLabel: 'AC / Fridge Repair',
      title: 'Refrigerator & Deep Freezer Repair',
      price: 'From ₹399 / visit',
      time: 'Same-day slot',
      rating: 4.8,
      desc: 'Single/double-door & side-by-side fridge compressor, thermostat, relay & cooling issue repair.',
    },
    {
      id: 'hs-5',
      cat: 'pest-control',
      subCategoryLabel: 'Pest Control',
      title: 'General Pest Control (Cockroach, Ant & Bedbug)',
      price: 'From ₹999 / 1BHK',
      time: 'Odorless gel & spray',
      rating: 4.9,
      desc: 'Child- and pet-safe herbal gel baiting, kitchen hinge treatment & bedbug herbal misting.',
    },
    {
      id: 'hs-6',
      cat: 'pest-control',
      subCategoryLabel: 'Pest Control',
      title: 'Anti-Termite Wood & Wall Treatment',
      price: 'From ₹2,200 / home',
      time: '2-year warranty',
      rating: 4.8,
      desc: 'Precision drill-fill-seal perimeter barrier for wardrobes, door frames & damp wall junctions.',
    },
    {
      id: 'hs-7',
      cat: 'deep-cleaning',
      subCategoryLabel: 'Deep Cleaning',
      title: 'Full Home Mechanized Deep Cleaning',
      price: 'From ₹2,499 / home',
      time: '4-5 hrs team',
      rating: 4.9,
      desc: 'Floor scrubbing machine, balcony pressure wash, window track vacuuming & fan/light dusting.',
    },
    {
      id: 'hs-8',
      cat: 'deep-cleaning',
      subCategoryLabel: 'Deep Cleaning',
      title: 'Kitchen, Bathroom & Sofa/Mattress Steam Clean',
      price: 'From ₹1,199 / combo',
      time: 'Eco-safe chemicals',
      rating: 4.8,
      desc: 'Chimney & tile degreasing, hard-water scale removal & hot-water extraction upholstery wash.',
    },
    {
      id: 'hs-9',
      cat: 'tank-wash',
      subCategoryLabel: 'Tank Wash',
      title: 'Overhead & Loft Water Tank 6-Stage Wash',
      price: 'From ₹799 / tank',
      time: 'UV + vacuum flush',
      rating: 4.9,
      desc: 'Mechanized dewatering, sludge suction, high-pressure rotary jetting & UV antibacterial rinse.',
    },
    {
      id: 'hs-10',
      cat: 'tank-wash',
      subCategoryLabel: 'Tank Wash',
      title: 'Underground Sump & Society Reservoir Wash',
      price: 'From ₹1,899 / sump',
      time: 'Food-grade sanitize',
      rating: 4.8,
      desc: 'Heavy sediment removal, wall scrubbing, anti-fungal chlorination & TDS safety check.',
    },
    {
      id: 'hs-11',
      cat: 'grill-aluminium',
      subCategoryLabel: 'Grill & Aluminium Works',
      title: 'MS Safety Grill, Balcony Rail & Invisible Grill',
      price: 'From ₹240 / sq.ft',
      time: 'Custom measurement',
      rating: 4.8,
      desc: 'Window safety grills, SS316 invisible balcony cables, pigeon net & gate welding repairs.',
    },
    {
      id: 'hs-12',
      cat: 'grill-aluminium',
      subCategoryLabel: 'Grill & Aluminium Works',
      title: 'Aluminium Sliding Windows & Mosquito Mesh',
      price: 'From ₹380 / sq.ft',
      time: 'Site measurement',
      rating: 4.8,
      desc: 'Domal/Jindal aluminium frames, toughened glass partitions, sliding rollers & pleated mesh.',
    },
    {
      id: 'hs-13',
      cat: 'home-event-decoration',
      subCategoryLabel: 'Home Event Decoration',
      title: 'Birthday, Anniversary & Pooja Mandap Decor',
      price: 'From ₹3,500 / setup',
      time: 'Custom themes',
      rating: 4.9,
      desc: 'Fresh floral backdrop, balloon arches, brass urli & traditional pooja/festive mandap styling.',
    },
    {
      id: 'hs-14',
      cat: 'home-event-decoration',
      subCategoryLabel: 'Home Event Decoration',
      title: 'Terrace Party, Haldi & Housewarming Lighting',
      price: 'From ₹5,500 / setup',
      time: 'Same-day install',
      rating: 4.9,
      desc: 'Warm fairy curtains, marigold drapes, welcome signage & cozy seating setup for home events.',
    },
    {
      id: 'hs-15',
      cat: 'packers-movers',
      subCategoryLabel: 'Packers & Movers',
      title: 'Local Home Shifting (1BHK–3BHK) End-to-End',
      price: 'From ₹3,999 / move',
      time: '3-layer packing',
      rating: 4.9,
      desc: 'Corrugated boxes, bubble/foam wrap, furniture dismantling & reassembly in closed-body trucks.',
    },
    {
      id: 'hs-16',
      cat: 'packers-movers',
      subCategoryLabel: 'Packers & Movers',
      title: 'Intercity Relocation & Appliance/Vehicle Move',
      price: 'From ₹9,500 / move',
      time: 'GPS tracked',
      rating: 4.8,
      desc: 'Door-to-door domestic relocation with fragile wooden crating, transit coverage & live tracking.',
    },
  ];

  const filtered = services.filter((s) => selectedCategory === 'all' || s.cat === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-sky-900 via-cyan-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-cyan-500/30 text-cyan-200 border border-cyan-400/30 px-2.5 py-1 rounded-full">
            Category 23 · Doorstep Technicians & Home Care
          </span>
          <h3 className="text-xl font-black mt-2">Home Services — Repairs, Cleaning, Fixtures & Relocation</h3>
          <p className="text-xs text-cyan-100 mt-1 max-w-2xl">
            Verified doorstep specialists across 8 sub-categories: plumbing, AC/fridge repair, pest control, deep cleaning, tank wash, grill &amp; aluminium works, home event decoration, and packers &amp; movers.
          </p>
        </div>
        <div className="text-right hidden sm:block shrink-0">
          <span className="text-xs text-cyan-300 font-semibold block">Verified Technicians</span>
          <span className="text-lg font-black text-white">60-Min Express Dispatch</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            selectedCategory === 'all' ? 'bg-sky-600 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          All Home Services ({services.length})
        </button>
        {subCategories.map((tab) => {
          const count = services.filter((s) => s.cat === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === tab.id ? 'bg-sky-600 text-white shadow-xs' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between gap-1 text-[10px] font-bold mb-1.5">
                <span className="bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5 rounded-full truncate">
                  {s.subCategoryLabel} · {s.time}
                </span>
                <span className="flex items-center gap-0.5 text-amber-600 font-black shrink-0"><Star size={11} className="fill-amber-500 text-amber-500" /> {s.rating}</span>
              </div>
              <h4 className="font-extrabold text-sm text-gray-900 leading-snug">{s.title}</h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{s.desc}</p>
            </div>
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-black text-sky-700">{s.price}</span>
              <button
                type="button"
                onClick={() => {
                  if (!authUser) {
                    requestLoginPrompt('HOME_SERVICES', 'login');
                    return;
                  }
                  setBookedId(s.id);
                }}
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
              >
                {!authUser && <Lock size={11} />}
                <span>{bookedId === s.id ? 'Requested' : authUser ? 'Select' : 'Login to Book'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ======================== 11. PROPERTY BAZAR ========================
export const PropertyBazarServicePortal: React.FC = () => {
  const { user: authUser } = useAuth();
  const [dealType, setDealType] = useState<'all' | 'Buy' | 'Rent' | 'Commercial' | 'Plots'>('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [inquirySentId, setInquirySentId] = useState<string | null>(null);

  const listings = [
    {
      id: 'pb-1',
      category: 'Buy',
      title: '2 & 3 BHK Ready-to-Move Residences (RERA Approved)',
      location: 'Mumbai',
      area: '1,180 sq.ft Carpet',
      price: '₹1.85 Cr',
      badge: 'Zero Brokerage Direct',
      highlights: ['OC Received', 'Covered Parking', 'Clubhouse & Gym']
    },
    {
      id: 'pb-2',
      category: 'Commercial',
      title: 'Pre-Leased Grade-A IT / Corporate Office Floor (8.6% Yield)',
      location: 'Pune',
      area: '4,500 sq.ft',
      price: '₹4.20 Cr',
      badge: 'Pre-Leased ROI',
      highlights: ['9-Year Lock-in', 'MNC Tenant', 'Clear Title']
    },
    {
      id: 'pb-3',
      category: 'Plots',
      title: 'NA Residential & Industrial Highway Touch Corner Plot',
      location: 'Navi Mumbai',
      area: '8,000 sq.ft',
      price: '₹3.10 Cr',
      badge: '7/12 & Clear NA',
      highlights: ['FSI 2.0 Available', 'CIDCO Vicinity', 'Water & Power Ready']
    },
    {
      id: 'pb-4',
      category: 'Rent',
      title: 'High-Street Retail Showroom & Bank Corner Space',
      location: 'Thane',
      area: '1,650 sq.ft',
      price: '₹2.10 L / month',
      badge: 'Prime Footfall',
      highlights: ['14 ft Ceiling Height', 'Main Road Frontage', 'Immediate Possession']
    }
  ];

  const filtered = listings.filter(l => {
    if (dealType !== 'all' && l.category !== dealType) return false;
    if (cityFilter !== 'all' && l.location !== cityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 px-2.5 py-1 rounded-full">
            Category 24 · Verified Real Estate Marketplace
          </span>
          <h3 className="text-xl font-black mt-2">Property Bazar — Buy, Sell, Rent & Commercial Deals</h3>
          <p className="text-xs text-emerald-100 mt-1 max-w-xl">
            Direct RERA-verified apartments, pre-leased commercial offices, NA plots, retail showrooms & redevelopment inventory across Mumbai, Thane, Navi Mumbai & Pune.
          </p>
        </div>
        <div className="text-right hidden sm:block shrink-0">
          <span className="text-xs text-emerald-300 font-semibold block">Verified Inventory</span>
          <span className="text-lg font-black text-white">Direct Owner & Builder</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'Buy', 'Rent', 'Commercial', 'Plots'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setDealType(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                dealType === tab ? 'bg-emerald-700 text-white shadow-xs' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab === 'all' ? 'All Properties' : tab}
            </button>
          ))}
        </div>
        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="ml-auto p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 outline-none"
        >
          <option value="all">All Cities</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Thane">Thane</option>
          <option value="Navi Mumbai">Navi Mumbai</option>
          <option value="Pune">Pune</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  {item.category} · {item.badge}
                </span>
                <span className="text-xs font-bold text-gray-500 flex items-center gap-1">
                  <MapPin size={12} className="text-emerald-700" /> {item.location}
                </span>
              </div>
              <h4 className="font-black text-base text-gray-900">{item.title}</h4>
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-gray-100">
                <div>
                  <span className="text-[10px] text-gray-500 font-bold block">Area / Size</span>
                  <span className="text-xs font-black text-gray-900">{item.area}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-500 font-bold block">Asking Price</span>
                  <span className="text-sm font-black text-emerald-700">{item.price}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map((h, i) => (
                  <span key={i} className="text-[10px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!authUser) {
                  requestLoginPrompt('PROPERTY_BAZAR', 'login');
                  return;
                }
                setInquirySentId(item.id);
                openContactPopup({
                  targetId: item.id,
                  targetName: `${item.category} Owner / Advisor`,
                  targetRole: 'PROPERTY_BAZAR',
                  targetPhone: '+91 98198 71203',
                  city: item.location,
                  context: `Property Bazar: ${item.title}`,
                  fallbackLoginRole: 'PROPERTY_BAZAR',
                });
              }}
              className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              {inquirySentId === item.id ? (
                <>
                  <CheckCircle2 size={14} />
                  View Owner Contact Again
                </>
              ) : authUser ? (
                <>
                  <Phone size={13} />
                  View Owner Contact &amp; Book Visit
                </>
              ) : (
                <>
                  <Lock size={13} />
                  Login to Unlock Owner Contact &amp; Book Visit
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};




