import React, { useEffect, useState } from 'react';
import {
  X,
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  Building2,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../services/auth';
import {
  CONTACT_POPUP_EVENT,
  ContactTarget,
  logContactView,
} from '../services/contactLogs';

export const ContactRevealModal: React.FC = () => {
  const { user } = useAuth();
  const [target, setTarget] = useState<ContactTarget | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<ContactTarget>;
      if (!custom?.detail) return;
      setTarget(custom.detail);
      setCopiedField(null);
      if (user) {
        logContactView(user, custom.detail).catch(() => {});
      }
    };
    window.addEventListener(CONTACT_POPUP_EVENT, onOpen as EventListener);
    return () => window.removeEventListener(CONTACT_POPUP_EVENT, onOpen as EventListener);
  }, [user]);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTarget(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [target]);

  if (!target || !user) return null;

  const rawPhone = target.targetPhone || '';
  const digitsOnly = rawPhone.replace(/\D/g, '');
  const telHref = digitsOnly ? `tel:${rawPhone.startsWith('+') ? `+${digitsOnly}` : digitsOnly}` : '';
  const waNumber = digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;
  const waHref = waNumber ? `https://wa.me/${waNumber}` : '';

  const copyValue = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {}
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setTarget(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-reveal-title"
    >
      <div
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-orange-400 uppercase tracking-wider">
              <ShieldCheck size={14} />
              <span>Verified Contact Details</span>
            </div>
            <h3 id="contact-reveal-title" className="text-lg font-black text-white mt-1 truncate">
              {target.targetName}
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-300 mt-0.5">
              {target.targetRole && <span className="font-semibold text-orange-200">{target.targetRole}</span>}
              {target.companyName && (
                <span className="flex items-center gap-1">
                  <Building2 size={11} /> {target.companyName}
                </span>
              )}
              {target.city && (
                <span className="flex items-center gap-1">
                  <MapPin size={11} /> {target.city}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTarget(null)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close contact details"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {target.context && (
            <div className="text-xs text-gray-600 bg-slate-50 border border-gray-200 rounded-xl px-3.5 py-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                Listing / Section
              </span>
              <span className="font-semibold text-gray-800">{target.context}</span>
            </div>
          )}

          {/* Phone Card */}
          <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                  Phone Number
                </span>
                <p className="text-lg font-black font-mono text-gray-900 mt-0.5">
                  {rawPhone || 'Available upon inquiry'}
                </p>
              </div>
              {rawPhone && (
                <button
                  type="button"
                  onClick={() => copyValue(rawPhone, 'phone')}
                  className="px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {digitsOnly && (
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={telHref}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone size={14} />
                  <span>Call Now</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>
            )}
          </div>

          {/* Email Card */}
          {target.targetEmail && (
            <div className="border border-gray-200 rounded-xl p-4 bg-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                  Email Address
                </span>
                <a
                  href={`mailto:${target.targetEmail}`}
                  className="text-sm font-bold text-blue-700 hover:underline flex items-center gap-1.5 mt-0.5 truncate"
                >
                  <Mail size={14} className="shrink-0" />
                  <span className="truncate">{target.targetEmail}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(target.targetEmail!, 'email')}
                className="px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}

          <p className="text-[11px] text-gray-400 text-center">
            Contact view recorded under <span className="font-semibold text-gray-600">{user.name}</span>.
          </p>
        </div>

        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={() => setTarget(null)}
            className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactRevealModal;
