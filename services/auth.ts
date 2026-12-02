import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { signJwt, verifyJwt, hashPassword, verifyPassword } from './jwt';
import {
  VALID_ROLES,
  SUPERADMIN_ROLE,
  StoredUser,
  dbListUsers,
  dbFindUserByPhone,
  dbUpsertUser,
  seedSampleJobs,
} from './store';

export type AuthUser = Omit<StoredUser, 'password_hash'>;

export interface RegisterPayload {
  name: string;
  phone: string;
  role: string;
  password: string;
  email?: string;
  city?: string;
  companyName?: string;
  category?: string;
  experience?: string;
  charges?: string;
  gstNumber?: string;
  subscriptionPlan?: '6_MONTHS' | 'ANNUAL';
}

const TOKEN_KEY = 'cm_token';
const USER_KEY = 'cm_user';

export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);
const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};
const getStoredUser = (): AuthUser | null => {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
};
const storeUser = (user: AuthUser) => localStorage.setItem(USER_KEY, JSON.stringify(user));

const SUPERADMIN_PHONE = import.meta.env?.VITE_SUPERADMIN_PHONE || '9000000000';
const SUPERADMIN_PASSWORD = import.meta.env?.VITE_SUPERADMIN_PASSWORD || 'superadmin123';

const toPublic = (u: StoredUser): AuthUser => {
  const { password_hash: _ph, ...rest } = u;
  return rest;
};

// Seed the fixed super admin account and sample job listings (idempotent).
export const seedPlatform = async (): Promise<void> => {
  await seedSampleJobs();
  const existing = await dbFindUserByPhone(SUPERADMIN_PHONE);
  if (!existing) {
    const { salt, hash } = await hashPassword(SUPERADMIN_PASSWORD);
    await dbUpsertUser({
      id: 'super-admin-1',
      name: 'Super Admin',
      phone: SUPERADMIN_PHONE,
      role: SUPERADMIN_ROLE,
      password_hash: `${salt}:${hash}`,
      status: 'active',
      created_at: new Date().toISOString(),
    });
  }

  // Seed one demo account per role (password: demo123) for easy testing.
  const demos: Omit<StoredUser, 'password_hash'>[] = [
    { id: 'sample-client-1', name: 'Arjun Mehta (Developer)', phone: '9000000001', role: 'CLIENT', status: 'active', city: 'Mumbai', companyName: 'Mehta Constructions', email: 'arjun@example.com', created_at: new Date().toISOString() },
    { id: 'sample-vendor-1', name: 'Suresh Gupta (Vendor)', phone: '9000000002', role: 'VENDOR', status: 'active', city: 'Pune', companyName: 'Gupta Builders', email: 'suresh@example.com', created_at: new Date().toISOString() },
    { id: 'sample-pmc-1', name: 'Anita Desai (PMC)', phone: '9000000003', role: 'PMC', status: 'active', city: 'Bangalore', companyName: 'Desai PMC', email: 'anita@example.com', created_at: new Date().toISOString() },
    { id: 'sample-labour-1', name: 'Ramesh Yadav (Labour)', phone: '9000000005', role: 'LABOUR', status: 'active', city: 'Noida', experience: '10+ years', charges: '₹700 / day', email: 'ramesh@example.com', created_at: new Date().toISOString() },
    { id: 'sample-supplier-1', name: 'Pooja Mehta (Material Supplier)', phone: '9000000006', role: 'MATERIAL_SUPPLIER', status: 'active', city: 'Chennai', companyName: 'Mehta Traders', category: 'Cement, Steel, Sand', email: 'pooja@example.com', created_at: new Date().toISOString() },
    { id: 'sample-job-1', name: 'Farhan Khan (Construction & Engineering Staff)', phone: '9000000007', role: 'JOB', status: 'active', city: 'Hyderabad', companyName: 'Khan Engineering', experience: 'Site Engineer', email: 'farhan@example.com', created_at: new Date().toISOString() },
    { id: 'sample-freelancer-1', name: 'Neha Sharma (Freelancer)', phone: '9000000008', role: 'FREELANCER', status: 'active', city: 'Gurgaon', charges: '₹2,000 / day', email: 'neha@example.com', created_at: new Date().toISOString() },
    { id: 'sample-broker-1', name: 'Sanjay Rao (Broker)', phone: '9000000009', role: 'BROKER', status: 'active', city: 'Mumbai', companyName: 'Rao Realty', email: 'sanjay@example.com', created_at: new Date().toISOString() },
    { id: 'sample-partner-1', name: 'Vikram Singh (Channel Partner)', phone: '9000000004', role: 'CHANNEL_PARTNER', status: 'active', city: 'Delhi', companyName: 'Singh Referrals', email: 'vikram@example.com', created_at: new Date().toISOString() },
    { id: 'sample-mep-1', name: 'Tariq Ansari (MEP Staff/Supervisor)', phone: '9000000010', role: 'MEP', status: 'active', city: 'Mumbai', companyName: 'Ansari MEP Solutions', email: 'tariq@example.com', created_at: new Date().toISOString() },
    { id: 'sample-arch-1', name: 'Ar. Tanvi Shah (Architect)', phone: '9000000011', role: 'ARCHITECT', status: 'active', city: 'Pune', companyName: 'Aura Architects', email: 'tanvi@example.com', created_at: new Date().toISOString() },
    { id: 'sample-rmc-1', name: 'Rajendra Verma (RMC Plant & Staff)', phone: '9000000012', role: 'RMC', status: 'active', city: 'Navi Mumbai', companyName: 'UltraReady RMC Plant', email: 'rajendra@example.com', created_at: new Date().toISOString() },
    { id: 'sample-consult-1', name: 'Er. Pradeep Nair (Consultant)', phone: '9000000013', role: 'CONSULTANT', status: 'active', city: 'Bengaluru', companyName: 'Nair Structural Consultants', email: 'pradeep@example.com', created_at: new Date().toISOString() },
    { id: 'sample-factory-1', name: 'Harish Patel (Construction Factory)', phone: '9000000014', role: 'CONSTRUCTION_FACTORY', status: 'active', city: 'Ahmedabad', companyName: 'Apex Precast & Construction Factory', email: 'harish@example.com', created_at: new Date().toISOString() },
    { id: 'sample-coaching-1', name: 'Prof. Alok Gupta (Civil Engg Courses & Softwares)', phone: '9000000015', role: 'CIVIL_COACHING', status: 'active', city: 'Delhi NCR', companyName: 'Civil Gurukul Academy & Software Lab', email: 'alok@example.com', created_at: new Date().toISOString() },
    { id: 'sample-investor-1', name: 'Vikram Singhania (Investor / Finance Partner)', phone: '9000000016', role: 'INVESTOR', status: 'active', city: 'Mumbai', companyName: 'Singhania Capital Partners', email: 'vikram@example.com', created_at: new Date().toISOString() },
    { id: 'sample-redev-1', name: 'Rajesh Kulkarni (Society Redevelopment)', phone: '9000000017', role: 'SOCIETY_REDEVELOPMENT', status: 'active', city: 'Mumbai', companyName: 'Nav-Kailash CHSL Committee', email: 'kulkarni@example.com', created_at: new Date().toISOString() },
    { id: 'sample-land-1', name: 'Ramesh Patel (Land / Plot Owner)', phone: '9000000018', role: 'LAND_OWNER', status: 'active', city: 'Pune', companyName: 'Patel Land Holdings', email: 'ramesh.land@example.com', created_at: new Date().toISOString() },
    { id: 'sample-maint-1', name: 'Anil Deshmukh (Society Maintenance)', phone: '9000000019', role: 'SOCIETY_MAINTENANCE', status: 'active', city: 'Navi Mumbai', companyName: 'Palm Meadows Facility Committee', email: 'deshmukh@example.com', created_at: new Date().toISOString() },
    { id: 'sample-exhib-1', name: 'Vikramaditya Roy (Civil Engg & Architectural Exhibitions)', phone: '9000000020', role: 'EXHIBITIONS', status: 'active', city: 'Mumbai', companyName: 'ConstroTech International Expo', email: 'vikram.expo@example.com', created_at: new Date().toISOString() },
    { id: 'sample-audit-1', name: 'Dr. Sameer Joshi (Building Audit & Material Testing)', phone: '9000000021', role: 'BUILDING_AUDIT', status: 'active', city: 'Mumbai', companyName: 'Apex NDT & Material Testing Lab', email: 'sameer.audit@example.com', created_at: new Date().toISOString() },
    { id: 'sample-legal-1', name: 'Adv. Rajeshwari Sen (Legal & Liaison Consultant)', phone: '9000000022', role: 'LEGAL_LIAISON', status: 'active', city: 'Mumbai', companyName: 'Sen & Associates Legal Chambers', email: 'rajeshwari.legal@example.com', created_at: new Date().toISOString() },
    { id: 'sample-structural-auditor-1', name: 'Er. Milind Kulkarni (Structural Auditor)', phone: '9000000023', role: 'STRUCTURAL_AUDITOR', status: 'active', city: 'Mumbai', companyName: 'Kulkarni Structural Audit & NDT', email: 'milind.auditor@example.com', created_at: new Date().toISOString() },
    { id: 'sample-homeinteriors-1', name: 'Meera Kapoor (Home Interiors)', phone: '9000000026', role: 'HOME_INTERIORS', status: 'active', city: 'Mumbai', companyName: 'AuraKraft Modular & Turnkey Interiors', email: 'meera.interiors@example.com', created_at: new Date().toISOString() },
    { id: 'sample-homeservices-1', name: 'Suresh Nair (Home Services)', phone: '9000000024', role: 'HOME_SERVICES', status: 'active', city: 'Mumbai', companyName: 'QuickFix Home Care & Repairs', email: 'suresh.home@example.com', created_at: new Date().toISOString() },
    { id: 'sample-propertybazar-1', name: 'Rohan Malhotra (Property Bazar)', phone: '9000000025', role: 'PROPERTY_BAZAR', status: 'active', city: 'Mumbai', companyName: 'Property Bazar Verified Realty', email: 'rohan.bazar@example.com', created_at: new Date().toISOString() },
  ];
  const { salt: demoSalt, hash: demoHash } = await hashPassword('demo123');
  const all = await dbListUsers();
  for (const demo of demos) {
    if (all.some((u) => u.phone === demo.phone)) continue;
    await dbUpsertUser({ ...demo, password_hash: `${demoSalt}:${demoHash}` });
  }
};

export const registerUser = async (payload: RegisterPayload): Promise<{ user: AuthUser; token: string }> => {
  const { name, phone, role, password } = payload;
  const noPass = isNoPasswordRole(role);
  if (!name || !phone || !role || (!password && !noPass)) {
    throw new Error('Name, phone, and role are required.');
  }
  const cleanPhone = String(phone).trim();
  if (!/^[0-9+ -]{7,15}$/.test(cleanPhone)) {
    throw new Error('Please enter a valid phone number.');
  }
  if (!(VALID_ROLES as readonly string[]).includes(role)) {
    throw new Error(`Invalid role. Allowed: ${VALID_ROLES.join(', ')}`);
  }
  if (cleanPhone === SUPERADMIN_PHONE) {
    throw new Error('This phone number is reserved for the platform administrator.');
  }
  if (!noPass && String(password).length < 6) {
    throw new Error('Password must be at least 6 characters long.');
  }
  const existing = await dbFindUserByPhone(cleanPhone);
  if (existing) {
    throw new Error('An account with this phone number already exists. Please login.');
  }

  const passToHash = password && String(password).length >= 6 ? String(password) : 'direct123';
  const { salt, hash } = await hashPassword(passToHash);
  const user: StoredUser = {
    id: crypto.randomUUID(),
    name: String(name).trim(),
    phone: cleanPhone,
    role,
    password_hash: `${salt}:${hash}`,
    status: 'active',
    email: payload.email || undefined,
    city: payload.city || undefined,
    companyName: payload.companyName || undefined,
    category: payload.category || undefined,
    experience: payload.experience || undefined,
    charges: payload.charges || undefined,
    gstNumber: payload.gstNumber || undefined,
    subscriptionPlan: payload.subscriptionPlan || '6_MONTHS',
    subscriptionActivatedAt: new Date().toISOString(),
    created_at: new Date().toISOString(),
  };

  await dbUpsertUser(user);
  const token = await signJwt({ sub: user.id, phone: user.phone, role: user.role });
  return { user: toPublic(user), token };
};

export const NO_PASSWORD_ROLES = [
  'MEP',
  'ARCHITECT',
  'RMC',
  'CONSULTANT',
  'CONSTRUCTION_FACTORY',
  'CIVIL_COACHING',
  'INVESTOR',
  'SOCIETY_REDEVELOPMENT',
  'LAND_OWNER',
  'SOCIETY_MAINTENANCE',
  'EXHIBITIONS',
  'BUILDING_AUDIT',
  'LEGAL_LIAISON',
  'STRUCTURAL_AUDITOR',
  'HOME_INTERIORS',
  'HOME_SERVICES',
  'PROPERTY_BAZAR',
] as const;

export const isNoPasswordRole = (role?: string | null): boolean => {
  if (!role) return false;
  return (NO_PASSWORD_ROLES as readonly string[]).includes(role);
};

export const loginWithoutPassword = async (roleOrPhone: string): Promise<{ user: AuthUser; token: string }> => {
  await seedPlatform();
  const all = await dbListUsers();
  let user = all.find((u) => u.role === roleOrPhone || u.phone === roleOrPhone);
  if (!user) {
    const cleanRole = roleOrPhone;
    const phone = `90000000${Math.floor(10 + Math.random() * 89)}`;
    const { salt, hash } = await hashPassword('direct123');
    user = {
      id: crypto.randomUUID(),
      name: `${cleanRole.replace(/_/g, ' ')} Specialist`,
      phone,
      role: cleanRole,
      password_hash: `${salt}:${hash}`,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    await dbUpsertUser(user);
  }
  const token = await signJwt({ sub: user.id, phone: user.phone, role: user.role });
  return { user: toPublic(user), token };
};

export const loginUser = async (phone: string, password?: string, roleHint?: string): Promise<{ user: AuthUser; token: string }> => {
  if (!phone) {
    if (roleHint && isNoPasswordRole(roleHint)) {
      return loginWithoutPassword(roleHint);
    }
    throw new Error('Phone number is required.');
  }
  let user = await dbFindUserByPhone(String(phone).trim());
  if (!user) {
    if (roleHint && isNoPasswordRole(roleHint)) {
      const cleanRole = roleHint;
      const { salt, hash } = await hashPassword('direct123');
      user = {
        id: crypto.randomUUID(),
        name: `${cleanRole.replace(/_/g, ' ')} Specialist`,
        phone: String(phone).trim(),
        role: cleanRole,
        password_hash: `${salt}:${hash}`,
        status: 'active',
        created_at: new Date().toISOString(),
      };
      await dbUpsertUser(user);
    } else {
      throw new Error('No account found for this phone number.');
    }
  }
  if (!isNoPasswordRole(user.role)) {
    if (!password) {
      throw new Error('Password is required.');
    }
    const ok = await verifyPassword(String(password), user.password_hash);
    if (!ok) {
      throw new Error('Incorrect password. Please try again.');
    }
  }
  if (user.status !== 'active') {
    throw new Error('Your account has been blocked by the administrator.');
  }
  const token = await signJwt({ sub: user.id, phone: user.phone, role: user.role });
  return { user: toPublic(user), token };
};

export const fetchCurrentUser = async (token?: string): Promise<AuthUser> => {
  const rawToken = token || getToken();
  if (!rawToken) throw new Error('Not logged in.');
  const payload = await verifyJwt(rawToken);
  if (!payload) throw new Error('Invalid or expired session. Please login again.');
  const users = await dbListUsers();
  const user = users.find((u) => u.id === payload.sub);
  if (!user) throw new Error('Account not found. Please login again.');
  if (user.status !== 'active') throw new Error('Your account has been blocked by the administrator.');
  return toPublic(user);
};

// ---- Shared auth store (single source of truth for all components) ----
type Listener = () => void;

let state: { user: AuthUser | null; ready: boolean } = {
  user: getToken() ? getStoredUser() : null,
  ready: true,
};

let bootstrapStarted = false;
let sessionVersion = 0;

const listeners = new Set<Listener>();

const setState = (next: Partial<{ user: AuthUser | null; ready: boolean }>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

const subscribe = (listener: Listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getAuthState = () => state;

export const useAuth = () => {
  const snapshot = useSyncExternalStore(subscribe, getAuthState, getAuthState);

  useEffect(() => {
    if (bootstrapStarted) return;
    bootstrapStarted = true;
    const myVersion = sessionVersion;

    (async () => {
      try {
        await seedPlatform();
      } catch (e) {
        // seeding failures (e.g. blocked storage) should not block the app
      }
      if (myVersion !== sessionVersion) return;

      const token = getToken();
      const stored = getStoredUser();
      if (token && stored) {
        try {
          const fresh = await fetchCurrentUser(token);
          if (myVersion !== sessionVersion || !getToken()) return;
          storeUser(fresh);
          setState({ user: fresh, ready: true });
        } catch (err) {
          if (myVersion !== sessionVersion) return;
          // Keep cached user if still logged in so UI stays open
          setState({ ready: true });
        }
      } else if (myVersion === sessionVersion) {
        clearToken();
        setState({ user: null, ready: true });
      }
    })();
  }, []);

  const login = useCallback(async (phone: string, password?: string, roleHint?: string) => {
    const { token, user } = await loginUser(phone, password, roleHint);
    sessionVersion += 1;
    setToken(token);
    storeUser(user);
    setState({ user, ready: true });
    return user;
  }, []);

  const loginWithoutPasswordAction = useCallback(async (roleOrPhone: string) => {
    const { token, user } = await loginWithoutPassword(roleOrPhone);
    sessionVersion += 1;
    setToken(token);
    storeUser(user);
    setState({ user, ready: true });
    return user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const { token, user } = await registerUser(payload);
    sessionVersion += 1;
    setToken(token);
    storeUser(user);
    setState({ user, ready: true });
    return user;
  }, []);

  const logout = useCallback(() => {
    sessionVersion += 1;
    clearToken();
    setState({ user: null, ready: true });
  }, []);

  const refreshUser = useCallback(async () => {
    const myVersion = sessionVersion;
    const token = getToken();
    if (token && getStoredUser()) {
      const fresh = await fetchCurrentUser(token);
      if (myVersion !== sessionVersion || !getToken()) return;
      storeUser(fresh);
      setState({ user: fresh });
    }
  }, []);

  const updateSubscriptionPlan = useCallback(async (plan: '6_MONTHS' | 'ANNUAL') => {
    const current = getStoredUser();
    if (!current) return null;
    const all = await dbListUsers();
    const full = all.find((u) => u.id === current.id || u.phone === current.phone);
    const now = new Date().toISOString();
    if (full) {
      await dbUpsertUser({ ...full, subscriptionPlan: plan, subscriptionActivatedAt: now });
    }
    const updatedUser: AuthUser = { ...current, subscriptionPlan: plan, subscriptionActivatedAt: now };
    storeUser(updatedUser);
    setState({ user: updatedUser });
    return updatedUser;
  }, []);

  return { 
    user: snapshot.user, 
    ready: snapshot.ready, 
    login, 
    loginWithoutPassword: loginWithoutPasswordAction, 
    register, 
    logout, 
    refreshUser,
    updateSubscriptionPlan,
  };
};

export const maskPhone = (raw?: string | null): string => {
  if (!raw) return 'Login Required';
  const digits = String(raw).replace(/[^0-9]/g, '');
  if (digits.length < 4) return '••••••••••';
  const prefix = digits.length > 10 ? `+${digits.slice(0, digits.length - 10)} ` : '+91 ';
  const local = digits.slice(-10);
  const first = local.slice(0, 2);
  const last = local.slice(-2);
  return `${prefix}${first}•••••${last}`;
};

export const maskEmail = (raw?: string | null): string => {
  if (!raw) return 'Login Required';
  const str = String(raw).trim();
  const atIdx = str.indexOf('@');
  if (atIdx <= 1) return '••••@••••.com';
  const local = str.slice(0, atIdx);
  const domain = str.slice(atIdx + 1);
  const dotIdx = domain.lastIndexOf('.');
  const tld = dotIdx >= 0 ? domain.slice(dotIdx) : '';
  return `${local[0]}••••@${domain[0] || '•'}•••${tld}`;
};

export const requestLoginPrompt = (role?: string | null, mode: 'login' | 'register' = 'login'): void => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('cm-require-login', {
      detail: { role: role || null, mode },
    })
  );
};