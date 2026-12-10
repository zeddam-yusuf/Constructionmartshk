import { AuthUser, getAuthState, requestLoginPrompt } from './auth';
import { fetchAllSubmissions, saveSubmission, supabase } from './supabase';

export interface ContactTarget {
  targetId?: string;
  targetName: string;
  targetRole?: string;
  targetPhone?: string;
  targetEmail?: string;
  companyName?: string;
  city?: string;
  context?: string;
  fallbackLoginRole?: string | null;
}

export interface ContactViewLog {
  id: string;
  viewerId: string;
  viewerName: string;
  viewerPhone: string;
  viewerRole: string;
  targetId: string;
  targetName: string;
  targetRole: string;
  targetPhone: string;
  targetEmail?: string;
  companyName?: string;
  city?: string;
  context: string;
  viewedAt: string;
}

const LOCAL_CONTACT_VIEWS_KEY = 'const_mart_local_contact_views';
export const CONTACT_POPUP_EVENT = 'cm-open-contact-popup';

export const openContactPopup = (target: ContactTarget): boolean => {
  const { user } = getAuthState();
  if (!user) {
    requestLoginPrompt(target.fallbackLoginRole ?? null, 'login');
    return false;
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<ContactTarget>(CONTACT_POPUP_EVENT, {
        detail: target,
      })
    );
  }
  return true;
};

const notifyContactViewEmail = async (record: ContactViewLog): Promise<void> => {
  if (typeof fetch === 'undefined') return;
  try {
    await fetch('/api/contact-view-notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      keepalive: true,
    });
  } catch {
    // Do not disrupt UX or DB audit logging if email transport is temporarily unavailable
  }
};

export const logContactView = async (
  viewer: AuthUser,
  target: ContactTarget
): Promise<ContactViewLog> => {
  const now = new Date().toISOString();
  const record: ContactViewLog = {
    id: `cv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    viewerId: viewer.id || 'unknown',
    viewerName: viewer.name || 'Registered User',
    viewerPhone: viewer.phone || '-',
    viewerRole: viewer.role || 'USER',
    targetId: target.targetId || target.targetPhone || target.targetName,
    targetName: target.targetName || 'Verified Contact',
    targetRole: target.targetRole || 'Partner',
    targetPhone: target.targetPhone || 'Available on platform',
    targetEmail: target.targetEmail || undefined,
    companyName: target.companyName || undefined,
    city: target.city || undefined,
    context: target.context || 'Directory Listing',
    viewedAt: now,
  };

  void notifyContactViewEmail(record);

  await saveSubmission('contact_view', {
    ...record,
    status: 'Logged',
    created_at: now,
  });

  return record;
};

const normalizeLog = (raw: any): ContactViewLog | null => {
  if (!raw) return null;
  const data = raw.data && typeof raw.data === 'object' ? raw.data : raw;
  const id = raw.id || data.id;
  if (!id || (!data.viewerName && !data.targetName)) return null;
  return {
    id: String(id),
    viewerId: String(data.viewerId || 'unknown'),
    viewerName: String(data.viewerName || 'User'),
    viewerPhone: String(data.viewerPhone || '-'),
    viewerRole: String(data.viewerRole || '-'),
    targetId: String(data.targetId || '-'),
    targetName: String(data.targetName || 'Contact'),
    targetRole: String(data.targetRole || '-'),
    targetPhone: String(data.targetPhone || '-'),
    targetEmail: data.targetEmail ? String(data.targetEmail) : undefined,
    companyName: data.companyName ? String(data.companyName) : undefined,
    city: data.city ? String(data.city) : undefined,
    context: String(data.context || 'Directory'),
    viewedAt: String(data.viewedAt || raw.created_at || data.created_at || new Date().toISOString()),
  };
};

export const fetchContactViewLogs = async (): Promise<ContactViewLog[]> => {
  const byId = new Map<string, ContactViewLog>();

  try {
    const raw = localStorage.getItem(LOCAL_CONTACT_VIEWS_KEY);
    const localList: any[] = raw ? JSON.parse(raw) : [];
    for (const item of localList) {
      const norm = normalizeLog(item);
      if (norm) byId.set(norm.id, norm);
    }
  } catch {}

  if (supabase) {
    try {
      const { data: tableRows, error } = await supabase
        .from('contact_views')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && Array.isArray(tableRows)) {
        for (const row of tableRows) {
          const norm = normalizeLog(row);
          if (norm) byId.set(norm.id, norm);
        }
      }
    } catch {}
  }

  try {
    const remote = await fetchAllSubmissions();
    for (const s of remote) {
      if (s?.type === 'contact_view' && s?.data) {
        const norm = normalizeLog(s);
        if (norm) byId.set(norm.id, norm);
      }
    }
  } catch {}

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime()
  );
};

export const deleteContactViewLog = async (id: string): Promise<void> => {
  try {
    const raw = localStorage.getItem(LOCAL_CONTACT_VIEWS_KEY);
    const list: any[] = raw ? JSON.parse(raw) : [];
    const next = list.filter((item) => item.id !== id);
    localStorage.setItem(LOCAL_CONTACT_VIEWS_KEY, JSON.stringify(next));
  } catch {}

  if (supabase) {
    try { await supabase.from('contact_views').delete().eq('id', id); } catch {}
    try { await supabase.from('submissions').delete().eq('id', id); } catch {}
    try { await supabase.from('bookings').delete().eq('id', id); } catch {}
  }
};
