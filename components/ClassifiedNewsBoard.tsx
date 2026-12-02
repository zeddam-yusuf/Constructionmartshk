import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Phone,
  Lock,
  Plus,
  MapPin,
  MessageSquare,
  Mail,
  X,
  CheckCircle2,
  UserPlus,
} from 'lucide-react';
import { dbListUsers, StoredUser } from '../services/store';
import { saveSubmission, fetchAllSubmissions } from '../services/supabase';
import { listLocalWorkRequests } from './RequestsBoard';

export type ClassifiedGroup =
  | 'All'
  | 'Company / Developer'
  | 'Owner / Land & Society'
  | 'Material Supplier'
  | 'Engineer & Staff'
  | 'Contractor / Vendor'
  | 'Architect & Consultant'
  | 'Auditor & Legal'
  | 'Property & Broker'
  | 'Home Services';

export interface ClassifiedNotice {
  id: string;
  group: Exclude<ClassifiedGroup, 'All'>;
  entityType: string;
  headline: string;
  companyOrPerson: string;
  city: string;
  rateOrBudget: string;
  experienceOrCapacity: string;
  details: string;
  phone: string;
  email: string;
  publishedDate: string;
}

const GROUPS: ClassifiedGroup[] = [
  'All',
  'Company / Developer',
  'Owner / Land & Society',
  'Material Supplier',
  'Engineer & Staff',
  'Contractor / Vendor',
  'Architect & Consultant',
  'Auditor & Legal',
  'Property & Broker',
  'Home Services',
];

const CURATED_CLASSIFIEDS: ClassifiedNotice[] = [
  {
    id: 'CL-101',
    group: 'Company / Developer',
    entityType: 'Developer Company',
    headline: 'Mehta Infra Buildcon Pvt. Ltd. — Seeking RCC Sub-Contractors & Site Engineers',
    companyOrPerson: 'Arjun Mehta · Mehta Infra Buildcon Pvt. Ltd.',
    city: 'Andheri West, Mumbai',
    rateOrBudget: '₹4.8 Cr Work Package',
    experienceOrCapacity: '18+ Years · 4 Ongoing Towers',
    details:
      'Active residential tower project (G+24) inviting direct labour contractors for Mivan shuttering, brickwork, internal plaster, and 2 senior billing engineers. Direct company contract, zero commission.',
    phone: '+91 98201 44510',
    email: 'tenders@mehtainfra.in',
    publishedDate: 'Today',
  },
  {
    id: 'CL-102',
    group: 'Owner / Land & Society',
    entityType: 'Land / Plot Owner',
    headline: 'Clear-Title 28,500 Sq.Ft. NA Corner Plot Available for JV or Outright Sale',
    companyOrPerson: 'Rameshbhai Patel · Patel Land Holdings',
    city: 'Wakad, Pune',
    rateOrBudget: 'JV 50:50 or ₹19.5 Cr',
    experienceOrCapacity: '7/12 Extract & Demarcation Ready',
    details:
      '24m DP road frontage plot in R-Zone with full FSI potential. Direct landowner seeking Grade-A builders, finance partners, or outright institutional buyers.',
    phone: '+91 98230 77812',
    email: 'ramesh.holdings@gmail.com',
    publishedDate: 'Today',
  },
  {
    id: 'CL-103',
    group: 'Material Supplier',
    entityType: 'Material Supplier & RMC',
    headline: 'UltraReady RMC & TMT Steel Yard — Direct Mill Dispatch (M20–M50 & Fe550D)',
    companyOrPerson: 'Pooja Mehta · Mehta Traders & UltraReady Depot',
    city: 'Taloja / Navi Mumbai',
    rateOrBudget: 'RMC ₹4,350/cum · Cement ₹392/bag',
    experienceOrCapacity: '12 Transit Mixers · Same-Day Delivery',
    details:
      'Bulk supply of OPC 53 / PPC cement, Fe550D TMT bars (8mm–32mm), crushed sand V2, and M20–M50 Ready Mix Concrete with boom pump fleet across Mumbai, Thane & Navi Mumbai.',
    phone: '+91 98192 66304',
    email: 'dispatch@mehtatraders.co.in',
    publishedDate: 'Today',
  },
  {
    id: 'CL-104',
    group: 'Engineer & Staff',
    entityType: 'Senior Civil Engineer',
    headline: 'B.E. Civil (11 Yrs Exp) — High-Rise RCC, Billing, BBS & QA/QC Supervision',
    companyOrPerson: 'Er. Farhan Khan · Senior Site & Billing Engineer',
    city: 'Thane West / Mumbai MMR',
    rateOrBudget: '₹55,000 / month or Project Retainer',
    experienceOrCapacity: '11 Years · AutoCAD, MSP, BBS Expert',
    details:
      'Experienced in complete structural execution, contractor RA bill checking, rebar BBS verification, cube strength logs, and municipal compliance. Available for immediate joining.',
    phone: '+91 97690 51289',
    email: 'er.farhankhan@outlook.com',
    publishedDate: 'Today',
  },
  {
    id: 'CL-105',
    group: 'Contractor / Vendor',
    entityType: 'Turnkey Civil Contractor',
    headline: 'Gupta Civil & Interior Works — Complete Turnkey Construction & Renovation',
    companyOrPerson: 'Suresh Gupta · Gupta BuildTech Contractors',
    city: 'Bengaluru & Pune',
    rateOrBudget: '₹1,680 / sq.ft Turnkey',
    experienceOrCapacity: '65 Skilled Masons, Fitters & MEP Crew',
    details:
      'Undertaking residential bungalows, commercial fit-outs, waterproofing, granite/tile laying, POP false ceiling, and full plumbing/electrical contracts with 5-year workmanship warranty.',
    phone: '+91 98451 33920',
    email: 'contracts@guptabuildtech.in',
    publishedDate: 'Yesterday',
  },
  {
    id: 'CL-106',
    group: 'Architect & Consultant',
    entityType: 'Architect & Structural Consultant',
    headline: 'Aura Architects & Nair Structural — Municipal Sanction, 3D BIM & RCC Design',
    companyOrPerson: 'Ar. Tanvi Shah & Er. Pradeep Nair',
    city: 'Mumbai, Pune & Pan-India Remote',
    rateOrBudget: '₹35 / sq.ft Design Package',
    experienceOrCapacity: '14 Years · IGBC & Licensed Structural Engg',
    details:
      'End-to-end architectural planning, BMC/PMRDA sanction drawings, VR 3D elevations, seismic structural design, and peer review for residential and commercial developments.',
    phone: '+91 98211 80455',
    email: 'studio@auraarchitects.in',
    publishedDate: 'Yesterday',
  },
  {
    id: 'CL-107',
    group: 'Owner / Land & Society',
    entityType: 'Housing Society Redevelopment',
    headline: 'Nav-Kailash CHSL (32 Flats, 1,450 Sq.Mt Plot) Inviting Redevelopment Proposals',
    companyOrPerson: 'Rajesh Kulkarni · Hon. Secretary, Nav-Kailash CHSL',
    city: 'Borivali East, Mumbai',
    rateOrBudget: 'Section 79A Feasibility Ready',
    experienceOrCapacity: 'Conveyance & Property Card Verified',
    details:
      'Registered co-operative housing society seeking experienced developers, PMC, and legal advisors for transparent 79A redevelopment tendering and feasibility evaluation.',
    phone: '+91 98204 19877',
    email: 'managingcommittee@navkailashchsl.org',
    publishedDate: '2 days ago',
  },
  {
    id: 'CL-108',
    group: 'Auditor & Legal',
    entityType: 'Building Audit & Legal Liaison',
    headline: 'NDT Structural Stability Audit, Core Testing, RERA & IOD/CC/OC Approvals',
    companyOrPerson: 'Dr. Sameer Joshi & Adv. Rajeshwari Sen',
    city: 'Mumbai & Navi Mumbai',
    rateOrBudget: 'From ₹18,000 / Audit Report',
    experienceOrCapacity: 'NABL Lab · Municipal Panel Auditors',
    details:
      'Municipal structural stability certificates for 30+ year buildings, ultrasonic pulse velocity & rebound hammer NDT tests, title search reports, JDA drafting, and RERA/BMC liaison.',
    phone: '+91 98330 42190',
    email: 'audit.legal@senassociates.in',
    publishedDate: '2 days ago',
  },
  {
    id: 'CL-109',
    group: 'Property & Broker',
    entityType: 'Property Bazar Direct',
    headline: 'Pre-Leased Commercial Office (8.6% Yield) & 2/3 BHK Ready OC Flats',
    companyOrPerson: 'Rohan Malhotra · Property Bazar Verified Realty',
    city: 'Thane & Navi Mumbai',
    rateOrBudget: '₹1.45 Cr – ₹4.20 Cr (Direct Deals)',
    experienceOrCapacity: 'RERA Registered · Title Checked',
    details:
      'Verified residential apartments with OC received, pre-leased IT office floors with 9-year lock-in, and high-street retail spaces available for direct buyer-owner inspection.',
    phone: '+91 98198 71203',
    email: 'deals@propertybazar.in',
    publishedDate: '2 days ago',
  },
  {
    id: 'CL-110',
    group: 'Home Services',
    entityType: 'Doorstep Home Services',
    headline: 'Verified Technicians: Plumbing, AC Servicing, Pest Control & Deep Cleaning',
    companyOrPerson: 'Suresh Nair · QuickFix Home Care & Repairs',
    city: 'Mumbai, Thane, Pune & Bengaluru',
    rateOrBudget: 'From ₹249 / Visit',
    experienceOrCapacity: '60-Min Express Dispatch · 90-Day Warranty',
    details:
      'Trained doorstep technicians for split/window AC jet servicing, concealed leakage detection, mechanized water tank UV cleaning, anti-termite gel treatment, and grill/aluminium works.',
    phone: '+91 98215 60934',
    email: 'support@quickfixcare.in',
    publishedDate: '3 days ago',
  },
];

const LS_CLASSIFIEDS_KEY = 'cm_classified_notices_v1';

const roleToClassifiedGroup = (role: string): Exclude<ClassifiedGroup, 'All'> => {
  switch (role) {
    case 'CLIENT':
    case 'INVESTOR':
    case 'CONSTRUCTION_FACTORY':
      return 'Company / Developer';
    case 'LAND_OWNER':
    case 'SOCIETY_REDEVELOPMENT':
    case 'SOCIETY_MAINTENANCE':
      return 'Owner / Land & Society';
    case 'MATERIAL_SUPPLIER':
    case 'RMC':
      return 'Material Supplier';
    case 'JOB':
    case 'MEP':
    case 'PMC':
    case 'FREELANCER':
    case 'CIVIL_COACHING':
      return 'Engineer & Staff';
    case 'VENDOR':
    case 'LABOUR':
      return 'Contractor / Vendor';
    case 'ARCHITECT':
    case 'CONSULTANT':
    case 'EXHIBITIONS':
      return 'Architect & Consultant';
    case 'BUILDING_AUDIT':
    case 'STRUCTURAL_AUDITOR':
    case 'LEGAL_LIAISON':
      return 'Auditor & Legal';
    case 'HOME_INTERIORS':
    case 'HOME_SERVICES':
      return 'Home Services';
    case 'PROPERTY_BAZAR':
    case 'BROKER':
    case 'CHANNEL_PARTNER':
    default:
      return 'Property & Broker';
  }
};

export const maskPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 6) return '•••••••';
  const prefix = digits.slice(0, digits.length > 10 ? 4 : 2);
  const suffix = digits.slice(-3);
  return `+91 ${prefix}•••••${suffix}`;
};

export const maskEmail = (raw: string): string => {
  if (!raw || !raw.includes('@')) return '••••••@••••.com';
  const [user, domain] = raw.split('@');
  return `${user.slice(0, 2)}••••@${domain}`;
};

interface ClassifiedNewsBoardProps {
  isAuthenticated: boolean;
  currentUserName?: string;
  currentUserPhone?: string;
  currentUserEmail?: string;
  currentUserCity?: string;
  onRequireProfile: () => void;
}

export const ClassifiedNewsBoard: React.FC<ClassifiedNewsBoardProps> = ({
  isAuthenticated,
  currentUserName,
  currentUserPhone,
  currentUserEmail,
  currentUserCity,
  onRequireProfile,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<ClassifiedGroup>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [customNotices, setCustomNotices] = useState<ClassifiedNotice[]>(() => {
    try {
      const saved = localStorage.getItem(LS_CLASSIFIEDS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [registeredNotices, setRegisteredNotices] = useState<ClassifiedNotice[]>([]);

  // Post Classified Modal
  const [showPostModal, setShowPostModal] = useState(false);
  const [newGroup, setNewGroup] = useState<Exclude<ClassifiedGroup, 'All'>>('Company / Developer');
  const [newEntityType, setNewEntityType] = useState('Company / Supplier / Engineer');
  const [newHeadline, setNewHeadline] = useState('');
  const [newCompanyOrPerson, setNewCompanyOrPerson] = useState(currentUserName || '');
  const [newCity, setNewCity] = useState(currentUserCity || '');
  const [newRate, setNewRate] = useState('');
  const [newExp, setNewExp] = useState('');
  const [newDetails, setNewDetails] = useState('');
  const [newPhone, setNewPhone] = useState(currentUserPhone || '');
  const [newEmail, setNewEmail] = useState(currentUserEmail || '');
  const [postToast, setPostToast] = useState(false);

  useEffect(() => {
    setNewCompanyOrPerson((prev) => prev || currentUserName || '');
    setNewPhone((prev) => prev || currentUserPhone || '');
    setNewEmail((prev) => prev || currentUserEmail || '');
    setNewCity((prev) => prev || currentUserCity || '');
  }, [currentUserName, currentUserPhone, currentUserEmail, currentUserCity]);

  useEffect(() => {
    let active = true;
    const loadDirectoryAndCustom = async () => {
      try {
        const users: StoredUser[] = await dbListUsers();
        const userCards: ClassifiedNotice[] = users
          .filter((u) => u.role !== 'SUPERADMIN' && u.status === 'active' && !u.id.startsWith('sample-'))
          .map((u, idx) => ({
            id: `MEM-${100 + idx}`,
            group: roleToClassifiedGroup(u.role),
            entityType: u.category || u.role.replace(/_/g, ' '),
            headline: `${u.companyName || u.name} — Verified ${u.category || u.role.replace(/_/g, ' ')}`,
            companyOrPerson: u.companyName ? `${u.name} · ${u.companyName}` : u.name,
            city: u.city || 'Pan India',
            rateOrBudget: u.charges || 'Direct Quote',
            experienceOrCapacity: u.experience || 'Registered Member',
            details: `Registered ${u.category || u.role.replace(/_/g, ' ')} profile open for direct zero-commission inquiries, quotations, and site execution.`,
            phone: u.phone,
            email: u.email || 'Verified Member Email',
            publishedDate: 'Live Profile',
          }));

        const workReqs = listLocalWorkRequests().slice(0, 6).map((w, idx) => ({
          id: `REQ-${200 + idx}`,
          group: roleToClassifiedGroup(w.userRole),
          entityType: w.kind === 'project' ? 'Active Project Notice' : 'Available Professional',
          headline: w.title || `${w.userName} — ${(w.professions || []).join(', ')}`,
          companyOrPerson: w.contactName ? `${w.contactName} · ${w.userName}` : w.userName,
          city: w.location || 'India',
          rateOrBudget: w.paymentPerDay || w.costPerDay || 'As per scope',
          experienceOrCapacity: w.experienceRequired || w.durationDays || 'Immediate',
          details: w.description || w.availabilityNotes || 'Direct requirement posted in classifieds.',
          phone: w.userPhone || '9326294480',
          email: 'Direct via Phone / WhatsApp',
          publishedDate: 'Recent Notice',
        }));

        const remoteSubs = await fetchAllSubmissions();
        const remoteClassifieds: ClassifiedNotice[] = remoteSubs
          .filter((s: any) => s.type === 'classified_ad' && s.data)
          .map((s: any) => s.data as ClassifiedNotice);

        if (active) {
          setRegisteredNotices([...userCards, ...workReqs]);
          if (remoteClassifieds.length > 0) {
            setCustomNotices((prev) => {
              const map = new Map<string, ClassifiedNotice>();
              [...remoteClassifieds, ...prev].forEach((c) => map.set(c.id, c));
              return Array.from(map.values());
            });
          }
        }
      } catch {
        // fallback cleanly to curated + local notices
      }
    };
    loadDirectoryAndCustom();
    return () => {
      active = false;
    };
  }, []);

  const allNotices = useMemo(() => {
    return [...customNotices, ...registeredNotices, ...CURATED_CLASSIFIEDS];
  }, [customNotices, registeredNotices]);

  const filteredNotices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allNotices.filter((item) => {
      if (selectedGroup !== 'All' && item.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        item.headline.toLowerCase().includes(q) ||
        item.companyOrPerson.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.entityType.toLowerCase().includes(q)
      );
    });
  }, [allNotices, selectedGroup, searchTerm]);

  const handleOpenPost = () => {
    if (!isAuthenticated) {
      onRequireProfile();
      return;
    }
    setShowPostModal(true);
  };

  const handlePublishClassified = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeadline.trim() || !newCompanyOrPerson.trim() || !newPhone.trim()) return;

    const entry: ClassifiedNotice = {
      id: `CL-${Math.floor(300 + Math.random() * 699)}`,
      group: newGroup,
      entityType: newEntityType.trim() || newGroup,
      headline: newHeadline.trim(),
      companyOrPerson: newCompanyOrPerson.trim(),
      city: newCity.trim() || 'Mumbai',
      rateOrBudget: newRate.trim() || 'Direct Discussion',
      experienceOrCapacity: newExp.trim() || 'Verified Member',
      details: newDetails.trim() || 'Contact directly for full specifications and quotation.',
      phone: newPhone.trim(),
      email: newEmail.trim() || 'Available on call',
      publishedDate: 'Just Now',
    };

    const next = [entry, ...customNotices];
    setCustomNotices(next);
    try {
      localStorage.setItem(LS_CLASSIFIEDS_KEY, JSON.stringify(next));
    } catch {}
    await saveSubmission('classified_ad', entry);

    setNewHeadline('');
    setNewRate('');
    setNewExp('');
    setNewDetails('');
    setShowPostModal(false);
    setPostToast(true);
    setTimeout(() => setPostToast(false), 5000);
  };

  return (
    <section id="classified-news" className="space-y-6">
      {/* Section Masthead Header */}
      <div className="border-t-2 border-b border-stone-900 py-4 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Daily Trade & Construction Classifieds · All-India Desk
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight mt-1">
            General Classified News & Direct Contact Directory
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-3xl leading-relaxed">
            Browse full details of companies, landowners, material suppliers, civil engineers, contractors, and properties.{' '}
            {isAuthenticated ? (
              <span className="font-semibold text-emerald-800">
                Your profile is active — all direct phone numbers and emails are unlocked below.
              </span>
            ) : (
              <span className="font-semibold text-orange-800">
                Guests can read all classified details openly; create your free profile to unlock direct contact numbers.
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleOpenPost}
            className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Plus size={15} />
            <span>{isAuthenticated ? 'Post Classified Notice' : 'Create Profile & Post Ad'}</span>
          </button>
        </div>
      </div>

      {postToast && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2">
          <CheckCircle2 size={17} className="text-emerald-700 shrink-0" />
          <span>Your classified notice is now live in the Classified News directory.</span>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="bg-white border border-stone-300 rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search companies, owners, suppliers, engineers, city (e.g. Mumbai, Pune, Cement, Civil)..."
              className="w-full pl-10 pr-4 py-2 bg-[#FAF7F2] border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-700"
            />
          </div>
          <div className="text-xs font-mono-tab font-semibold text-stone-600 flex items-center px-3 py-2 bg-[#FAF7F2] border border-stone-200 rounded-lg shrink-0">
            Showing {filteredNotices.length} Classified Notices
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
          {GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setSelectedGroup(grp)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedGroup === grp
                  ? 'bg-stone-900 text-white'
                  : 'bg-[#FAF7F2] text-stone-700 border border-stone-200 hover:border-stone-400'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      </div>

      {/* Multi-Column Newspaper Classifieds Grid */}
      {filteredNotices.length === 0 ? (
        <div className="bg-white border border-stone-300 rounded-xl p-10 text-center">
          <p className="font-editorial text-lg font-bold text-stone-800">
            No classified notices match your search
          </p>
          <p className="text-sm text-stone-500 mt-1">
            Try clearing the city or keyword filter to read all published notices.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotices.map((item) => {
            const digitsOnly = item.phone.replace(/\D/g, '');
            const waNumber = digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;
            return (
              <article
                key={item.id}
                className="bg-white border border-stone-300 rounded-xl p-5 flex flex-col justify-between hover:border-stone-500 transition-colors"
              >
                <div>
                  {/* Clean unboxed editorial metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 pb-2.5 border-b border-stone-200">
                    <div className="flex items-center gap-1.5 min-w-0 truncate">
                      <span className="font-semibold text-orange-800 truncate">{item.entityType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tab shrink-0">{item.id}</span>
                    </div>
                    <span className="shrink-0">{item.publishedDate}</span>
                  </div>

                  {/* Headline & Entity */}
                  <h3 className="font-editorial text-lg font-bold text-stone-900 leading-snug mt-3">
                    {item.headline}
                  </h3>
                  <p className="text-xs font-semibold text-stone-700 mt-1.5">
                    {item.companyOrPerson}
                  </p>

                  {/* Key Facts Table-Like Strip */}
                  <div className="mt-3 py-2.5 border-y border-stone-200 grid grid-cols-2 gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="text-stone-400 block">Location</span>
                      <span className="font-semibold text-stone-800 flex items-center gap-1 truncate mt-0.5">
                        <MapPin size={12} className="text-orange-700 shrink-0" />
                        <span className="truncate">{item.city}</span>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-stone-400 block">Rate / Terms</span>
                      <span className="font-mono-tab font-semibold text-stone-900 block truncate mt-0.5">
                        {item.rateOrBudget}
                      </span>
                    </div>
                    <div className="col-span-2 min-w-0">
                      <span className="text-stone-400">Credentials: </span>
                      <span className="font-medium text-stone-700">{item.experienceOrCapacity}</span>
                    </div>
                  </div>

                  {/* Full Classified Copy */}
                  <p className="text-sm text-stone-600 leading-relaxed mt-3">
                    {item.details}
                  </p>
                </div>

                {/* Contact Desk — Profile Gated for Guests */}
                <div className="mt-4 pt-3.5 border-t border-stone-200">
                  {isAuthenticated ? (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono-tab font-bold text-stone-900 flex items-center gap-1.5">
                          <Phone size={13} className="text-emerald-700 shrink-0" />
                          {item.phone}
                        </span>
                        <span className="text-stone-500 truncate flex items-center gap-1">
                          <Mail size={12} className="shrink-0" />
                          <span className="truncate">{item.email}</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`tel:${digitsOnly}`}
                          className="py-2 px-3 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <Phone size={13} />
                          <span>Call Direct</span>
                        </a>
                        <a
                          href={`https://wa.me/${waNumber}`}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <MessageSquare size={13} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                        <span className="font-mono-tab flex items-center gap-1.5">
                          <Lock size={12} className="text-orange-700 shrink-0" />
                          {maskPhone(item.phone)}
                        </span>
                        <span className="truncate">{maskEmail(item.email)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={onRequireProfile}
                        className="w-full py-2 px-3 bg-orange-700 hover:bg-orange-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <UserPlus size={14} />
                        <span>Create Profile to View Contact</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Post Classified Modal (Authenticated Users) */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-stone-300 rounded-xl shadow-xl max-w-lg w-full p-6 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
              <div>
                <h3 className="font-editorial text-xl font-bold text-stone-900">
                  Publish Classified Notice
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  0% Commission · Direct contact unlocked for registered members
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handlePublishClassified} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Classified Section *
                  </label>
                  <select
                    value={newGroup}
                    onChange={(e) => setNewGroup(e.target.value as Exclude<ClassifiedGroup, 'All'>)}
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm bg-[#FAF7F2] text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  >
                    {GROUPS.filter((g) => g !== 'All').map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Your Role / Entity Type *
                  </label>
                  <input
                    type="text"
                    required
                    value={newEntityType}
                    onChange={(e) => setNewEntityType(e.target.value)}
                    placeholder="e.g. Steel Supplier / Site Engineer"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Classified Headline *
                </label>
                <input
                  type="text"
                  required
                  value={newHeadline}
                  onChange={(e) => setNewHeadline(e.target.value)}
                  placeholder="e.g. OPC 53 Cement & TMT Steel Ready Stock — Direct Yard Supply"
                  className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Name / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCompanyOrPerson}
                    onChange={(e) => setNewCompanyOrPerson(e.target.value)}
                    placeholder="e.g. Apex Builders"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    City / Region *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="e.g. Navi Mumbai"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Rate / Salary / Budget
                  </label>
                  <input
                    type="text"
                    value={newRate}
                    onChange={(e) => setNewRate(e.target.value)}
                    placeholder="e.g. ₹400/bag or ₹45k/mo"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Experience / Capacity
                  </label>
                  <input
                    type="text"
                    value={newExp}
                    onChange={(e) => setNewExp(e.target.value)}
                    placeholder="e.g. 8 Years / 200 Tons Stock"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm font-mono-tab text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="contact@company.com"
                    className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Full Classified Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newDetails}
                  onChange={(e) => setNewDetails(e.target.value)}
                  placeholder="Describe your company, land parcel, material stock, engineering skills, or work requirement..."
                  className="w-full p-2.5 border border-stone-300 rounded-lg text-sm text-stone-900 outline-none focus:ring-2 focus:ring-orange-700"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold hover:bg-stone-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Publish to Classifieds
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
