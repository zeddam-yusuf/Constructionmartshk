import { useState, type FormEvent } from 'react';
import { UserRole } from '../types';
import { useAuth, RegisterPayload, isNoPasswordRole } from '../services/auth';
import Logo from './Logo';
import { Phone, Lock, User, Building2, MapPin, Users, ShieldCheck, ArrowLeft, Loader2, X, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import developerSymbolImg from '../src/assets/images/developer_builder_card_1796574408889.jpg';
import vendorSymbolImg from '../src/assets/images/contractor_vendor_card_1796574408278.jpg';
import labourSymbolImg from '../src/assets/images/labour_team_card_1796574408493.jpg';
import supplierSymbolImg from '../src/assets/images/material_symbol_1790965413299.jpg';
import jobSymbolImg from '../src/assets/images/engineering_staff_card.svg';
import freelancerSymbolImg from '../src/assets/images/architect_symbol_1790965373365.jpg';
import pmcSymbolImg from '../src/assets/images/consultant_sym_1791229107643.jpg';
import brokerSymbolImg from '../src/assets/images/property_bazar_sym_1796058253594.jpg';
import landOwnerSymbolImg from '../src/assets/images/land_owner_card_1796574405391.jpg';
import channelPartnerSymbolImg from '../src/assets/images/channel_partner_card.svg';
import mepSymbolImg from '../src/assets/images/mep_symbol_1791229079402.jpg';
import architectSymbolImg from '../src/assets/images/architect_sym_1791229121013.jpg';
import rmcSymbolImg from '../src/assets/images/rmc_plant_symbol_1791229051080.jpg';
import consultantSymbolImg from '../src/assets/images/consultant_symbol_1790965398851.jpg';
import constructionFactorySymbolImg from '../src/assets/images/const_factory_sym_1791229065350.jpg';
import civilCoachingSymbolImg from '../src/assets/images/civil_coach_sym_1791229095620.jpg';
import builderImg from '../src/assets/images/investor_partner_card_1796574406893.jpg';
import redevelopmentCardImg from '../src/assets/images/redevelopment_card_1796574406455.jpg';
import buildingRepairImg from '../src/assets/images/society_maintenance_card.svg';
import exhibitionSymbolImg from '../src/assets/images/exhibition_sym_1792495673417.jpg';
import buildingAuditSymbolImg from '../src/assets/images/building_audit_symbol_1792503380613.jpg';
import legalLiaisonSymbolImg from '../src/assets/images/legal_liaison_symbol_1792520026544.jpg';
import structuralAuditorSymbolImg from '../src/assets/images/structural_auditor_sym_1795803089696.jpg';
import homeInteriorsSymbolImg from '../src/assets/images/home_interiors_sym_1796238128000.jpg';
import homeServicesSymbolImg from '../src/assets/images/home_services_sym_1796058253083.jpg';
import propertyBazarSymbolImg from '../src/assets/images/property_bazar_sym_1796058253594.jpg';

export interface RoleCardItem {
  role: UserRole;
  label: string;
  desc: string;
  img: string;
}

export const ROLE_CARDS: RoleCardItem[] = [
  { role: UserRole.LAND_OWNER, label: 'Land / Plot Owner', desc: 'Joint Venture (JV/JD), outright sale & monetization', img: landOwnerSymbolImg },
  { role: UserRole.INVESTOR, label: 'Investor and Finance Partner', desc: 'Project funding, debt syndication & mezzanine capital', img: builderImg },
  { role: UserRole.SOCIETY_REDEVELOPMENT, label: 'Redevelopment projects', desc: 'Section 79A tendering, feasibility & builder selection', img: redevelopmentCardImg },
  { role: UserRole.CLIENT, label: 'Developer/Builder', desc: 'Hire services & post civil projects', img: developerSymbolImg },
  { role: UserRole.LEGAL_LIAISON, label: 'Legal & Liaison Consultants', desc: 'Law, Documentation and Government Approval Experts (Title Search, JDA, RERA, BMC/MCGM Approvals, IOD, CC, OC & NOCs)', img: legalLiaisonSymbolImg },
  { role: UserRole.CHANNEL_PARTNER, label: 'Channel Partner', desc: 'Refer civil tenders & connect partners directly (0% commission)', img: channelPartnerSymbolImg },
  { role: UserRole.ARCHITECT, label: 'Architect', desc: 'Architectural planning, 3D layouts & elevations', img: architectSymbolImg },
  { role: UserRole.CONSULTANT, label: 'Consultant', desc: 'Structural engineering, geotech & civil advisory', img: consultantSymbolImg },
  { role: UserRole.PMC, label: 'PMC', desc: 'Project management & quality audits', img: pmcSymbolImg },
  { role: UserRole.VENDOR, label: 'Contractor', desc: 'Contractor / turnkey civil works', img: vendorSymbolImg },
  { role: UserRole.JOB, label: 'Construction & Engineering Staff', desc: 'Engineers, supervisors & technical staff', img: jobSymbolImg },
  { role: UserRole.MEP, label: 'MEP Staff', desc: 'Mechanical, electrical & plumbing staff/labour', img: mepSymbolImg },
  { role: UserRole.LABOUR, label: 'Labour/ sub contractors', desc: 'Technicians, masons & daily shift teams', img: labourSymbolImg },
  { role: UserRole.BUILDING_AUDIT, label: 'Building Audit and Material Testing Services', desc: 'Structural audit, NDT testing, material lab testing & compliance audits', img: buildingAuditSymbolImg },
  { role: UserRole.FREELANCER, label: 'Freelancers', desc: 'CAD drafts, BBS, estimation & advisory', img: freelancerSymbolImg },
  { role: UserRole.MATERIAL_SUPPLIER, label: 'Material Supplier', desc: 'Cement, steel, sand, tools & heavy gear', img: supplierSymbolImg },
  { role: UserRole.RMC, label: 'RMC Plant', desc: 'Ready mix concrete supply, plant operations & transit', img: rmcSymbolImg },
  { role: UserRole.CONSTRUCTION_FACTORY, label: 'Construction Materials Factory', desc: 'Precast manufacturing, steel & building components', img: constructionFactorySymbolImg },
  { role: UserRole.SOCIETY_MAINTENANCE, label: 'Society Maintenance', desc: 'Housing society AMC, lift, fire safety & solar setup', img: buildingRepairImg },
  { role: UserRole.CIVIL_COACHING, label: 'Civil Engg and architectural courses and softwares', desc: 'Civil Engg & architectural courses, software training & competitive exams', img: civilCoachingSymbolImg },
  { role: UserRole.EXHIBITIONS, label: 'Civil Engg and architectural Exhibitions.', desc: 'National building expos, materials trade shows & tech exhibitions', img: exhibitionSymbolImg },
  { role: UserRole.HOME_INTERIORS, label: 'Home Interiors', desc: 'Modular kitchens, wardrobes, false ceiling, lighting & turnkey residential interiors', img: homeInteriorsSymbolImg },
  { role: UserRole.HOME_SERVICES, label: 'Home Services', desc: 'Plumbing, AC/fridge repair, pest control, deep cleaning, tank wash, grill & aluminium works, home event decoration & packers and movers', img: homeServicesSymbolImg },
  { role: UserRole.PROPERTY_BAZAR, label: 'Property Bazar', desc: 'Buy, sell, rent residential flats, commercial offices, shops & NA plots', img: propertyBazarSymbolImg },
];

export const ROLE_LABELS: Record<string, string> = {
  [UserRole.LAND_OWNER]: 'Land / Plot Owner',
  [UserRole.INVESTOR]: 'Investor and Finance Partner',
  [UserRole.SOCIETY_REDEVELOPMENT]: 'Redevelopment projects',
  [UserRole.CLIENT]: 'Developer/Builder',
  [UserRole.ARCHITECT]: 'Architect',
  [UserRole.CONSULTANT]: 'Consultant',
  [UserRole.BUILDING_AUDIT]: 'Building Audit and Material Testing Services',
  [UserRole.PMC]: 'PMC',
  [UserRole.VENDOR]: 'Contractor',
  [UserRole.JOB]: 'Construction & Engineering Staff',
  [UserRole.MEP]: 'MEP Staff',
  [UserRole.LABOUR]: 'Labour/ sub contractors',
  [UserRole.FREELANCER]: 'Freelancers',
  [UserRole.MATERIAL_SUPPLIER]: 'Material Supplier',
  [UserRole.RMC]: 'RMC Plant',
  [UserRole.CONSTRUCTION_FACTORY]: 'Construction Materials Factory',
  [UserRole.BROKER]: 'Brokers',
  [UserRole.CHANNEL_PARTNER]: 'Channel Partner',
  [UserRole.SOCIETY_MAINTENANCE]: 'Society Maintenance',
  [UserRole.CIVIL_COACHING]: 'Civil Engg and architectural courses and softwares',
  [UserRole.EXHIBITIONS]: 'Civil Engg and architectural Exhibitions.',
  [UserRole.LEGAL_LIAISON]: 'Legal & Liaison Consultants',
  [UserRole.STRUCTURAL_AUDITOR]: 'Structural Auditor',
  [UserRole.HOME_INTERIORS]: 'Home Interiors',
  [UserRole.HOME_SERVICES]: 'Home Services',
  [UserRole.PROPERTY_BAZAR]: 'Property Bazar',
};

const inputCls =
  'w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500 text-gray-900';

export const AuthScreen = ({ 
  onClose, 
  initialMode,
  initialRole,
  initialPlan,
}: { 
  onClose?: () => void; 
  initialMode?: 'login' | 'register';
  initialRole?: UserRole | null;
  initialPlan?: '6_MONTHS' | 'ANNUAL';
}) => {
  const { login, register, loginWithoutPassword } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode || 'login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Login fields
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [regRole, setRegRole] = useState<UserRole | null>(initialRole || null);
  const [name, setName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState('');
  const [experience, setExperience] = useState('3 Years');
  const [charges, setCharges] = useState('');
  const [subscriptionPlan, setSubscriptionPlan] = useState<'6_MONTHS' | 'ANNUAL'>(initialPlan || '6_MONTHS');

  const targetRole = initialRole || regRole;
  const isNoPass = isNoPasswordRole(targetRole);
  const activeRoleCard = ROLE_CARDS.find(c => c.role === targetRole);

  const handleOpenWithoutPassword = async () => {
    if (!targetRole) return;
    setError('');
    setBusy(true);
    try {
      await loginWithoutPassword(targetRole);
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'Access failed');
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isNoPass) {
        if (phone.trim()) {
          await login(phone.trim(), undefined, targetRole || undefined);
        } else if (targetRole) {
          await loginWithoutPassword(targetRole);
        } else {
          throw new Error('Please enter phone number or select service.');
        }
      } else {
        await login(phone.trim(), password);
      }
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!targetRole) {
      setError('Please select your user category.');
      return;
    }
    setBusy(true);
    try {
      const payload: RegisterPayload = {
        name: name.trim(),
        phone: regPhone.trim(),
        role: targetRole,
        password: isNoPass ? (regPassword || 'direct123') : regPassword,
        email: email.trim() || undefined,
        city: city.trim() || undefined,
        companyName: companyName.trim() || undefined,
        category: category.trim() || (targetRole ? ROLE_LABELS[targetRole] : undefined),
        experience: experience || undefined,
        charges: charges.trim() || undefined,
        subscriptionPlan,
      };
      await register(payload);
      onClose?.();
    } catch (err: any) {
      setError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={onClose ? '' : 'min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 flex flex-col items-center justify-center p-4'}>
      <div className="w-full max-w-2xl">
        {!onClose && (
          <div className="flex items-center justify-center gap-3 mb-6">
            <Logo size="lg" />
          </div>
        )}

        <div className="relative bg-white rounded-xl shadow-xl overflow-hidden border border-stone-300">
          {/* Close (modal mode only) */}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-10 bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200 rounded-lg p-1.5 transition-colors cursor-pointer"
              title="Close"
            >
              <X size={18} />
            </button>
          )}

          {/* Targeted Category Header when initialRole is provided */}
          {activeRoleCard && (
            <div className="bg-stone-900 p-4 text-white flex items-center gap-3.5 border-b border-stone-800">
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-white shrink-0">
                <img src={activeRoleCard.img} alt={activeRoleCard.label} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-400">
                  Category Selected · 0% Commission
                </span>
                <h3 className="font-editorial text-lg font-bold leading-tight mt-0.5">{activeRoleCard.label}</h3>
                <p className="text-xs text-stone-300 line-clamp-1">{activeRoleCard.desc}</p>
              </div>
            </div>
          )}

          {/* Tabs: Only shows Login and Register for the selected category */}
          <div className="flex border-b border-gray-150">
            <button
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-3.5 text-xs sm:text-sm font-black tracking-wide transition-colors ${mode === 'login' ? 'text-orange-600 border-b-2 border-orange-600 bg-orange-50/30' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {activeRoleCard ? `${activeRoleCard.label} Login` : 'LOGIN'}
            </button>
            <button
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-3.5 text-xs sm:text-sm font-black tracking-wide transition-colors ${mode === 'register' ? 'text-orange-600 border-b-2 border-orange-600 bg-orange-50/30' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {activeRoleCard ? `${activeRoleCard.label} Register` : 'REGISTER'}
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  {activeRoleCard ? `${activeRoleCard.label} Login` : 'Welcome back'}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {activeRoleCard 
                    ? `Login with your existing ${activeRoleCard.label} account, or switch to Register to create your free profile & unlock all contacts.` 
                    : 'Login with your registered phone number, or switch to Register to create a free profile and unlock contact numbers.'}
                </p>
              </div>

              {/* Quick Portal Access Banner for Specialized Categories */}
              {isNoPass && (
                <div className="bg-[#FAF7F2] border border-stone-300 text-stone-900 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-orange-100 text-orange-800 rounded-md shrink-0">
                      <Sparkles size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-stone-900">
                        Instant Member Access
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">
                        Create your free profile in Register to save your own contact card, or preview this portal directly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenWithoutPassword}
                    disabled={busy}
                    className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 active:scale-95 text-white font-bold rounded-md text-xs transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Enter Portal</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Phone Number {isNoPass ? '(Optional / Enter for custom profile)' : '*'}
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="tel" 
                    className={`${inputCls} pl-10`} 
                    placeholder="e.g. 9876543210" 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    required={!isNoPass} 
                  />
                </div>
              </div>

              {!isNoPass ? (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Password *</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="password" className={`${inputCls} pl-10`} placeholder="Your password" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 p-2.5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl text-xs font-semibold text-emerald-800">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>Password is not required for this service. You can enter directly.</span>
                </div>
              )}

              {error && <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 font-medium">{error}</div>}

              <button 
                type="submit" 
                disabled={busy} 
                className={`w-full py-3 ${isNoPass ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-orange-600 hover:bg-orange-700'} text-white font-black rounded-xl transition-all active:scale-[0.99] flex items-center justify-center gap-2 shadow-md cursor-pointer`}
              >
                {busy ? <Loader2 size={18} className="animate-spin" /> : isNoPass ? <Sparkles size={18} /> : <ShieldCheck size={18} />}
                {busy ? 'Opening service...' : isNoPass ? `Open ${activeRoleCard ? activeRoleCard.label : 'Service'} (No Password)` : activeRoleCard ? `Login as ${activeRoleCard.label}` : 'Login'}
              </button>

              <div className="text-xs text-center text-gray-500">
                New {activeRoleCard ? activeRoleCard.label : 'user'}?{' '}
                <button type="button" onClick={() => setMode('register')} className="text-orange-600 font-bold hover:underline">
                  Register here
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="p-6 sm:p-8 space-y-4 max-h-[75vh] overflow-y-auto custom-scrollbar">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  {activeRoleCard ? `${activeRoleCard.label} Registration` : 'Create your account'}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Fill in your details to create a verified {activeRoleCard ? activeRoleCard.label : ''} account.
                </p>
              </div>

              {/* Only show role selector if NO specific initialRole was picked (removes unnecessary options) */}
              {!initialRole && (
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">Select Category *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto p-1 border border-gray-150 rounded-xl">
                    {ROLE_CARDS.map(card => (
                      <button
                        key={card.role}
                        type="button"
                        onClick={() => { setRegRole(card.role); setError(''); }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all ${
                          regRole === card.role
                            ? 'border-orange-600 bg-orange-50 ring-2 ring-orange-200'
                            : 'border-gray-200 hover:border-orange-300'
                        }`}
                      >
                        <img src={card.img} alt={card.label} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-gray-900 truncate">{card.label}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Required fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" className={`${inputCls} pl-10`} placeholder="e.g. Rahul Sharma" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" className={`${inputCls} pl-10`} placeholder="e.g. 9876543210" value={regPhone} onChange={e => setRegPhone(e.target.value)} required />
                  </div>
                </div>
                {!isNoPass ? (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Password *</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="password" className={`${inputCls} pl-10`} placeholder="Min 6 characters" value={regPassword} onChange={e => setRegPassword(e.target.value)} required minLength={6} />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Password (Optional)</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="password" className={`${inputCls} pl-10`} placeholder="Optional (No password needed)" value={regPassword} onChange={e => setRegPassword(e.target.value)} />
                    </div>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1">✓ No password needed for this service</p>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email (Optional)</label>
                  <input type="email" className={inputCls} placeholder="e.g. rahul@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City / Location *</label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" className={`${inputCls} pl-10`} placeholder="e.g. Mumbai, Noida, Bangalore" value={city} onChange={e => setCity(e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Company / Firm / Practice Name</label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" className={`${inputCls} pl-10`} placeholder="e.g. Apex Civil / Studio" value={companyName} onChange={e => setCompanyName(e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Subscription Plan Selector (Free Now) */}
              <div className="bg-[#FAF7F2] border border-stone-300 rounded-lg p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-900">
                    Select Subscription Plan (Unlocks All Contact Numbers)
                  </span>
                  <span className="text-[11px] font-bold text-emerald-800">Totally Free Now</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSubscriptionPlan('6_MONTHS')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      subscriptionPlan === '6_MONTHS'
                        ? 'bg-white border-stone-900 ring-1 ring-stone-900'
                        : 'bg-white border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-stone-900">6 Months Plan</span>
                      <span className="text-xs font-mono-tab">
                        <span className="line-through text-stone-400 mr-1">₹50/-</span>
                        <span className="font-bold text-emerald-700">₹0 FREE</span>
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">6 months contact & directory access</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubscriptionPlan('ANNUAL')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      subscriptionPlan === 'ANNUAL'
                        ? 'bg-white border-stone-900 ring-1 ring-stone-900'
                        : 'bg-white border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-stone-900">Annual Plan</span>
                      <span className="text-xs font-mono-tab">
                        <span className="line-through text-stone-400 mr-1">₹100/-</span>
                        <span className="font-bold text-emerald-700">₹0 FREE</span>
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">12 months priority classified access</p>
                  </button>
                </div>
              </div>

              {error && <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 font-medium">{error}</div>}

              <button type="submit" disabled={busy} className="w-full py-3 bg-orange-700 hover:bg-orange-800 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer">
                {busy ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                {busy ? 'Creating Profile...' : activeRoleCard ? `Create ${activeRoleCard.label} Profile (Free)` : 'Create Profile & Unlock Contacts (Free)'}
              </button>

              <div className="text-xs text-center text-stone-500">
                Already registered?{' '}
                <button type="button" onClick={() => setMode('login')} className="text-orange-700 font-bold hover:underline">
                  Login here
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};