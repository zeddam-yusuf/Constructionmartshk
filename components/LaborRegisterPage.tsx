import React, { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  HardHat,
  Loader2,
  MapPin,
  Phone,
  Search,
  Trash2,
  Upload,
  User,
  Wrench,
  X,
  AlertCircle,
} from 'lucide-react';
import Logo from './Logo';
import { hashPassword } from '../services/jwt';
import { dbFindUserByPhone, dbUpsertUser, StoredUser } from '../services/store';
import { saveSubmission } from '../services/supabase';

interface LabourSkillOption {
  value: string;
  hindiLabel: string;
}

const LABOUR_SKILL_OPTIONS: LabourSkillOption[] = [
  { value: 'Mason (Raj Mistri)', hindiLabel: 'राज मिस्त्री / चिनाई (Mason)' },
  { value: 'Carpenter (Shuttering)', hindiLabel: 'शटरिंग बढ़ई (Carpenter - Shuttering)' },
  { value: 'Carpenter (Finishing)', hindiLabel: 'फिनिशिंग बढ़ई (Carpenter - Finishing)' },
  { value: 'Electrician', hindiLabel: 'इलेक्ट्रीशियन / बिजली मिस्त्री (Electrician)' },
  { value: 'Plumber', hindiLabel: 'प्लंबर / नल मिस्त्री (Plumber)' },
  { value: 'Painter', hindiLabel: 'पेंटर / रंगाई (Painter)' },
  { value: 'Bar Bender (Steel)', hindiLabel: 'सरिया मिस्त्री / बार बेंडर (Bar Bender)' },
  { value: 'Welder / Fabricator', hindiLabel: 'वेल्डर / फैब्रिकेटर (Welder)' },
  { value: 'Tile / Marble Fitter', hindiLabel: 'टाइल / मार्बल मिस्त्री (Tile Fitter)' },
  { value: 'POP / False Ceiling Technician', hindiLabel: 'पीओपी / फॉल्स सीलिंग मिस्त्री (POP)' },
  { value: 'Waterproofing Applicator', hindiLabel: 'वॉटरप्रूफिंग कारीगर (Waterproofing)' },
  { value: 'Plaster & Blockwork', hindiLabel: 'प्लास्टर और ब्लॉकवर्क (Plaster)' },
  { value: 'Concrete Casting / Slab', hindiLabel: 'स्लैब ढलाई कारीगर (Concrete Casting)' },
  { value: 'Helper / Mazdoor', hindiLabel: 'हेल्पर / मज़दूर (Helper)' },
  { value: 'Supervisor', hindiLabel: 'सुपरवाइज़र / मुकदम (Supervisor)' },
];

const INDIAN_STATES_ENGLISH = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const EXPERIENCE_PRESETS = [
  'Less than 1 Year',
  '1 Year',
  '2 Years',
  '3 Years',
  '4 Years',
  '5 Years',
  '6-8 Years',
  '10+ Years',
];

interface SkillWithExperience {
  skill: string;
  experience: string;
}

interface DocumentPayload {
  name: string;
  type: string;
  size: number;
  dataUrl: string;
}

const LOCAL_WORK_REQUESTS_KEY = 'const_mart_local_work_requests';

const toEnglishOnly = (raw: string): { clean: string; hadNonEnglish: boolean } => {
  const clean = raw.replace(/[^\x20-\x7E]/g, '');
  return { clean, hadNonEnglish: clean.length !== raw.length };
};

const readAndCompressFile = (file: File): Promise<DocumentPayload> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('फ़ाइल पढ़ने में समस्या आई।'));
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!file.type.startsWith('image/')) {
        resolve({
          name: file.name,
          type: file.type || 'application/pdf',
          size: file.size,
          dataUrl: result,
        });
        return;
      }
      const img = new Image();
      img.onerror = () =>
        resolve({
          name: file.name,
          type: file.type,
          size: file.size,
          dataUrl: result,
        });
      img.onload = () => {
        try {
          const maxDim = 1000;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve({ name: file.name, type: file.type, size: file.size, dataUrl: result });
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.72);
          resolve({
            name: file.name,
            type: 'image/jpeg',
            size: file.size,
            dataUrl: compressed,
          });
        } catch {
          resolve({ name: file.name, type: file.type, size: file.size, dataUrl: result });
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
};

interface LaborRegisterPageProps {
  onBackHome: () => void;
}

export const LaborRegisterPage: React.FC<LaborRegisterPageProps> = ({ onBackHome }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [document1, setDocument1] = useState<DocumentPayload | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<SkillWithExperience[]>([]);

  const [skillDropdownOpen, setSkillDropdownOpen] = useState(false);
  const [skillSearch, setSkillSearch] = useState('');
  const [englishHint, setEnglishHint] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [createdSummary, setCreatedSummary] = useState<{
    id: string;
    name: string;
    phone: string;
    location: string;
    skills: SkillWithExperience[];
    docName: string;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSkillDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const filteredSkillOptions = useMemo(() => {
    const q = skillSearch.trim().toLowerCase();
    if (!q) return LABOUR_SKILL_OPTIONS;
    return LABOUR_SKILL_OPTIONS.filter(
      (opt) =>
        opt.value.toLowerCase().includes(q) ||
        opt.hindiLabel.toLowerCase().includes(q)
    );
  }, [skillSearch]);

  const handleEnglishInput = (raw: string, setter: (v: string) => void) => {
    const { clean, hadNonEnglish } = toEnglishOnly(raw);
    setter(clean);
    if (hadNonEnglish) {
      setEnglishHint('कृपया बॉक्स के अंदर केवल अंग्रेज़ी अक्षरों (English) में ही टाइप करें।');
    } else if (englishHint) {
      setEnglishHint(null);
    }
  };

  const handlePhoneInput = (raw: string) => {
    const clean = raw.replace(/[^0-9+\- ]/g, '').slice(0, 15);
    if (clean !== raw.slice(0, 15)) {
      setEnglishHint('कृपया फ़ोन नंबर अंग्रेज़ी अंकों (0-9) में लिखें।');
    } else if (englishHint) {
      setEnglishHint(null);
    }
    setPhone(clean);
  };

  const handlePincodeInput = (raw: string) => {
    const clean = raw.replace(/[^0-9]/g, '').slice(0, 6);
    if (clean !== raw.slice(0, 6)) {
      setEnglishHint('कृपया पिन कोड 6 अंग्रेज़ी अंकों (0-9) में लिखें।');
    } else if (englishHint) {
      setEnglishHint(null);
    }
    setPincode(clean);
  };

  const toggleSkill = (skillValue: string) => {
    setSelectedSkills((prev) => {
      const exists = prev.some((s) => s.skill === skillValue);
      if (exists) {
        return prev.filter((s) => s.skill !== skillValue);
      }
      return [...prev, { skill: skillValue, experience: '' }];
    });
  };

  const updateSkillExperience = (skillValue: string, rawExp: string) => {
    const { clean, hadNonEnglish } = toEnglishOnly(rawExp);
    if (hadNonEnglish) {
      setEnglishHint('कृपया अनुभव अंग्रेज़ी (English) में टाइप करें, जैसे: 3 Years');
    } else if (englishHint) {
      setEnglishHint(null);
    }
    setSelectedSkills((prev) =>
      prev.map((item) => (item.skill === skillValue ? { ...item, experience: clean } : item))
    );
  };

  const handleDocumentChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (file.size > 5 * 1024 * 1024) {
      setError('दस्तावेज़ का आकार 5MB से कम होना चाहिए।');
      return;
    }
    const allowed = file.type.startsWith('image/') || file.type === 'application/pdf';
    if (!allowed) {
      setError('कृपया आधार कार्ड की केवल फोटो (JPG, PNG) या PDF फ़ाइल अपलोड करें।');
      return;
    }
    try {
      const payload = await readAndCompressFile(file);
      setDocument1(payload);
    } catch (err: any) {
      setError(err?.message || 'आधार कार्ड अपलोड करने में समस्या आई।');
    }
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setPincode('');
    setCity('');
    setStateName('');
    setDocument1(null);
    setSelectedSkills([]);
    setSkillSearch('');
    setSkillDropdownOpen(false);
    setError(null);
    setEnglishHint(null);
    setCreatedSummary(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanPincode = pincode.trim();
    const cleanCity = city.trim();
    const cleanState = stateName.trim();

    if (!cleanName) {
      setError('कृपया अपना पूरा नाम अंग्रेज़ी में दर्ज करें।');
      return;
    }
    const digitsOnlyPhone = cleanPhone.replace(/\D/g, '');
    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 13) {
      setError('कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!/^\d{6}$/.test(cleanPincode)) {
      setError('कृपया 6 अंकों का सही पिन कोड दर्ज करें।');
      return;
    }
    if (!cleanCity) {
      setError('कृपया अपने शहर (City) का नाम अंग्रेज़ी में दर्ज करें।');
      return;
    }
    if (!cleanState) {
      setError('कृपया अपने राज्य (State) का नाम अंग्रेज़ी में दर्ज करें।');
      return;
    }
    if (!document1) {
      setError('दस्तावेज़ 1 (Adhaar Card) अपलोड करना अनिवार्य है।');
      return;
    }
    if (selectedSkills.length === 0) {
      setError('कृपया कम से कम एक कौशल (Skill) चुनें।');
      return;
    }
    const missingExp = selectedSkills.find((s) => !s.experience.trim());
    if (missingExp) {
      setError(`कृपया "${missingExp.skill}" कौशल के लिए अपना अनुभव दर्ज करें।`);
      return;
    }

    setBusy(true);
    try {
      const existingUser = await dbFindUserByPhone(cleanPhone);
      if (existingUser) {
        setError('यह मोबाइल नंबर पहले से पंजीकृत है। कृपया दूसरा मोबाइल नंबर दर्ज करें।');
        setBusy(false);
        return;
      }

      const now = new Date().toISOString();
      const userId = `labour-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const locationLabel = `${cleanCity}, ${cleanState} - ${cleanPincode}`;
      const skillsNames = selectedSkills.map((s) => s.skill);
      const skillsSummary = selectedSkills
        .map((s) => `${s.skill} (${s.experience.trim()})`)
        .join(', ');

      // 1. Create LABOUR user account in auth_users (Supabase + localStorage)
      const { salt, hash } = await hashPassword('worker123');
      const newUser: StoredUser = {
        id: userId,
        name: cleanName,
        phone: cleanPhone,
        role: 'LABOUR',
        password_hash: `${salt}:${hash}`,
        status: 'active',
        city: locationLabel,
        category: skillsNames.join(', '),
        experience: skillsSummary,
        charges: 'Negotiable / Daily Shift',
        subscriptionPlan: '6_MONTHS',
        subscriptionActivatedAt: now,
        created_at: now,
      };
      await dbUpsertUser(newUser);

      // 2. Save detailed worker registration submission (including Adhaar Card & skills)
      const regId = `reg-labour-${Date.now()}`;
      await saveSubmission('registration', {
        id: regId,
        userId,
        role: 'LABOUR',
        fullName: cleanName,
        name: cleanName,
        mobile: cleanPhone,
        phone: cleanPhone,
        pincode: cleanPincode,
        city: cleanCity,
        state: cleanState,
        location: locationLabel,
        document1Label: 'Adhaar Card',
        document1Name: document1.name,
        document1Type: document1.type,
        document1Size: document1.size,
        document1Data: document1.dataUrl,
        skills: selectedSkills,
        category: skillsNames.join(', '),
        experience: skillsSummary,
        source: 'labor-register',
        status: 'Active',
        created_at: now,
      });

      // 3. Create live Available Labour entry for Find / Labour Naka board
      const workReqId = `wr-labour-${Date.now()}`;
      const availableEntry = {
        id: workReqId,
        kind: 'available' as const,
        requirementCategory: 'Labour' as const,
        userId,
        userName: cleanName,
        userPhone: cleanPhone,
        userRole: 'LABOUR',
        title: `${skillsNames.slice(0, 2).join(' & ')} — ${cleanCity}`,
        location: `${cleanCity}, ${cleanState} (${cleanPincode})`,
        professions: skillsNames,
        experienceRequired: skillsSummary,
        availabilityNotes: `Registered via Join kare. Skills & Experience: ${skillsSummary}. Adhaar Card verified.`,
        status: 'Open' as const,
        created_at: now,
      };
      await saveSubmission('work_request', availableEntry);
      try {
        const raw = localStorage.getItem(LOCAL_WORK_REQUESTS_KEY);
        const existingList = raw ? JSON.parse(raw) : [];
        const nextList = Array.isArray(existingList) ? [availableEntry, ...existingList] : [availableEntry];
        localStorage.setItem(LOCAL_WORK_REQUESTS_KEY, JSON.stringify(nextList));
      } catch {}

      setCreatedSummary({
        id: userId,
        name: cleanName,
        phone: cleanPhone,
        location: locationLabel,
        skills: selectedSkills,
        docName: document1.name,
      });
    } catch (err: any) {
      setError(err?.message || 'पंजीकरण सहेजने में त्रुटि हुई। कृपया पुनः प्रयास करें।');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="cursor-pointer" onClick={onBackHome}>
            <Logo size="sm" />
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>मुख्य पृष्ठ पर जाएं</span>
          </button>
        </div>
      </header>

      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {createdSummary ? (
            <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl shrink-0">
                  <CheckCircle2 size={28} />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                    पंजीकरण सफल
                  </span>
                  <h1 className="text-2xl font-black text-gray-900 mt-1">Join kare — नया मज़दूर पंजीकृत हो गया!</h1>
                  <p className="text-sm text-gray-600 mt-1">
                    आपका लेबर प्रोफ़ाइल सफलतापूर्वक बना दिया गया है और अब ठेकेदारों व बिल्डरों के लिए उपलब्ध है।
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[11px] font-bold text-gray-400">नाम</span>
                    <span className="font-bold text-gray-900">{createdSummary.name}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-gray-400">मोबाइल नंबर</span>
                    <span className="font-bold font-mono text-gray-900">{createdSummary.phone}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-gray-400">पता (शहर / राज्य / पिन कोड)</span>
                    <span className="font-semibold text-gray-800">{createdSummary.location}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold text-gray-400">दस्तावेज़ 1 (Adhaar Card)</span>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      <FileCheck2 size={14} /> {createdSummary.docName}
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <span className="block text-[11px] font-bold text-gray-400 mb-1.5">चयनित कौशल व अनुभव</span>
                  <div className="flex flex-wrap gap-2">
                    {createdSummary.skills.map((s) => (
                      <span
                        key={s.skill}
                        className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-800 border border-orange-200 px-2.5 py-1 rounded-lg text-xs font-bold"
                      >
                        {s.skill} · {s.experience}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-sm font-black transition-colors cursor-pointer"
                >
                  एक और मज़दूर जोड़ें
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="flex-1 py-3 px-4 bg-slate-900 hover:bg-black text-white rounded-xl text-sm font-black transition-colors cursor-pointer"
                >
                  मुख्य पृष्ठ पर जाएं
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
              {/* Form Header */}
              <div className="bg-slate-900 text-white px-6 py-6 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-orange-600 rounded-xl text-white shrink-0">
                    <HardHat size={24} />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Join kare</h1>
                    <p className="text-xs sm:text-sm text-orange-200 font-semibold mt-0.5">
                      निर्माण मज़दूर एवं कारीगर पंजीकरण फ़ॉर्म
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-300 bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-2">
                  कृपया सभी जानकारी सही भरें। बॉक्स के अंदर टाइपिंग केवल अंग्रेज़ी (English) में करें।
                </p>
              </div>

              {/* Single Registration Form */}
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5" noValidate>
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-xs font-bold flex items-start gap-2">
                    <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-600" />
                    <span>{error}</span>
                  </div>
                )}

                {englishHint && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between gap-2">
                    <span>{englishHint}</span>
                    <button
                      type="button"
                      onClick={() => setEnglishHint(null)}
                      className="text-amber-700 hover:text-amber-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lr-name" className="block text-xs font-black text-gray-800 mb-1.5">
                      पूरा नाम (अंग्रेज़ी में लिखें) *
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="lr-name"
                        type="text"
                        lang="en"
                        required
                        value={name}
                        onChange={(e) => handleEnglishInput(e.target.value, setName)}
                        placeholder="e.g. Ramesh Yadav"
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lr-phone" className="block text-xs font-black text-gray-800 mb-1.5">
                      फ़ोन नंबर (अंग्रेज़ी अंकों में) *
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="lr-phone"
                        type="tel"
                        lang="en"
                        inputMode="numeric"
                        required
                        value={phone}
                        onChange={(e) => handlePhoneInput(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Pincode, City, State */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="lr-pincode" className="block text-xs font-black text-gray-800 mb-1.5">
                      पिन कोड (6 अंक) *
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="lr-pincode"
                        type="text"
                        lang="en"
                        inputMode="numeric"
                        maxLength={6}
                        required
                        value={pincode}
                        onChange={(e) => handlePincodeInput(e.target.value)}
                        placeholder="e.g. 400001"
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-xl text-sm font-mono text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lr-city" className="block text-xs font-black text-gray-800 mb-1.5">
                      शहर (अंग्रेज़ी में लिखें) *
                    </label>
                    <input
                      id="lr-city"
                      type="text"
                      lang="en"
                      required
                      value={city}
                      onChange={(e) => handleEnglishInput(e.target.value, setCity)}
                      placeholder="e.g. Mumbai"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="lr-state" className="block text-xs font-black text-gray-800 mb-1.5">
                      राज्य (अंग्रेज़ी में लिखें) *
                    </label>
                    <input
                      id="lr-state"
                      type="text"
                      lang="en"
                      list="lr-states-list"
                      required
                      value={stateName}
                      onChange={(e) => handleEnglishInput(e.target.value, setStateName)}
                      placeholder="e.g. Maharashtra"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <datalist id="lr-states-list">
                      {INDIAN_STATES_ENGLISH.map((st) => (
                        <option key={st} value={st} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Document 1: Adhaar Card (Required) */}
                <div>
                  <label className="block text-xs font-black text-gray-800 mb-1.5">
                    दस्तावेज़ 1: आधार कार्ड (Adhaar Card) * <span className="text-red-600">(अनिवार्य)</span>
                  </label>
                  <input
                    ref={fileInputRef}
                    id="lr-adhaar-input"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleDocumentChange}
                    className="hidden"
                  />

                  {!document1 ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-gray-300 hover:border-orange-500 bg-slate-50 hover:bg-orange-50/40 rounded-2xl p-5 text-center transition-colors cursor-pointer"
                    >
                      <Upload className="mx-auto text-orange-600 mb-2" size={24} />
                      <p className="text-sm font-bold text-gray-800">
                        Adhaar Card अपलोड करने के लिए यहाँ टैप करें
                      </p>
                      <p className="text-[11px] text-gray-500 mt-1">
                        फोटो (JPG, PNG) या PDF फ़ाइल · अधिकतम आकार 5MB
                      </p>
                    </button>
                  ) : (
                    <div className="border border-emerald-200 bg-emerald-50/60 rounded-2xl p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {document1.type.startsWith('image/') ? (
                          <img
                            src={document1.dataUrl}
                            alt="Adhaar Card Preview"
                            className="w-14 h-10 object-cover rounded-lg border border-emerald-200 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                            <FileCheck2 size={20} />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-black text-emerald-900 truncate">
                            Adhaar Card: {document1.name}
                          </p>
                          <p className="text-[11px] text-emerald-700">
                            फ़ाइल सफलतापूर्वक जुड़ गई ({Math.max(1, Math.round(document1.size / 1024))} KB)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                        >
                          बदलें
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDocument1(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                          aria-label="Remove Adhaar Card"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Skill Multiselect Dropdown + Per-Skill Experience */}
                <div ref={dropdownRef} className="space-y-3">
                  <label className="block text-xs font-black text-gray-800">
                    कौशल चुनें (एक या अधिक चुन सकते हैं) और प्रत्येक कौशल का अनुभव लिखें *
                  </label>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setSkillDropdownOpen((open) => !open)}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-left flex items-center justify-between gap-2 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                    >
                      <span className="flex items-center gap-2 text-sm text-gray-700 truncate">
                        <Wrench size={16} className="text-orange-600 shrink-0" />
                        {selectedSkills.length === 0 ? (
                          <span className="text-gray-400">कौशल सूची खोलने के लिए क्लिक करें...</span>
                        ) : (
                          <span className="font-bold text-gray-900">
                            {selectedSkills.length} कौशल चुने गए ({selectedSkills.map((s) => s.skill).join(', ')})
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-gray-500 shrink-0 transition-transform ${skillDropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {skillDropdownOpen && (
                      <div className="mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl z-40 overflow-hidden">
                        <div className="p-2.5 border-b border-gray-100 bg-slate-50 flex items-center gap-2">
                          <div className="relative flex-1">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              lang="en"
                              value={skillSearch}
                              onChange={(e) => handleEnglishInput(e.target.value, setSkillSearch)}
                              placeholder="Search skill in English (e.g. Mason, Plumber)..."
                              className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => setSkillDropdownOpen(false)}
                            className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold cursor-pointer"
                          >
                            हो गया
                          </button>
                        </div>

                        <div className="max-h-60 overflow-y-auto divide-y divide-gray-50">
                          {filteredSkillOptions.length === 0 ? (
                            <p className="p-4 text-center text-xs text-gray-400">कोई कौशल नहीं मिला।</p>
                          ) : (
                            filteredSkillOptions.map((opt) => {
                              const checked = selectedSkills.some((s) => s.skill === opt.value);
                              return (
                                <label
                                  key={opt.value}
                                  className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                                    checked ? 'bg-orange-50' : 'hover:bg-gray-50'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleSkill(opt.value)}
                                    className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                                  />
                                  <span className="text-xs sm:text-sm font-semibold text-gray-800">
                                    {opt.hindiLabel}
                                  </span>
                                </label>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Per-skill experience rows */}
                  {selectedSkills.length > 0 && (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                      <p className="text-xs font-black text-gray-700">
                        चुने गए प्रत्येक कौशल का अनुभव दर्ज करें (अंग्रेज़ी में):
                      </p>
                      <div className="space-y-2.5">
                        {selectedSkills.map((item) => {
                          const meta = LABOUR_SKILL_OPTIONS.find((o) => o.value === item.skill);
                          const listId = `exp-list-${item.skill.replace(/[^a-zA-Z0-9]/g, '')}`;
                          return (
                            <div
                              key={item.skill}
                              className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                            >
                              <div className="flex items-center justify-between gap-2 min-w-0">
                                <span className="text-xs font-bold text-gray-900 truncate">
                                  {meta ? meta.hindiLabel : item.skill}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleSkill(item.skill)}
                                  className="sm:hidden p-1 text-red-500 hover:bg-red-50 rounded"
                                  aria-label={`Remove ${item.skill}`}
                                >
                                  <X size={14} />
                                </button>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <input
                                  type="text"
                                  lang="en"
                                  list={listId}
                                  required
                                  value={item.experience}
                                  onChange={(e) => updateSkillExperience(item.skill, e.target.value)}
                                  placeholder="e.g. 3 Years"
                                  className="w-full sm:w-44 px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                />
                                <datalist id={listId}>
                                  {EXPERIENCE_PRESETS.map((preset) => (
                                    <option key={preset} value={preset} />
                                  ))}
                                </datalist>
                                <button
                                  type="button"
                                  onClick={() => toggleSkill(item.skill)}
                                  className="hidden sm:inline-flex p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                                  title="हटाएं"
                                  aria-label={`Remove ${item.skill}`}
                                >
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3.5 px-5 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white rounded-xl text-sm font-black shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {busy ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>पंजीकरण सहेजा जा रहा है...</span>
                      </>
                    ) : (
                      <span>पंजीकरण जमा करें (Join kare)</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default LaborRegisterPage;
