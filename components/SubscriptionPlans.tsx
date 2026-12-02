import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface SubscriptionPlansProps {
  isAuthenticated: boolean;
  activePlan?: '6_MONTHS' | 'ANNUAL' | null;
  onSelectPlanForGuest: (plan: '6_MONTHS' | 'ANNUAL') => void;
  onActivatePlanForUser?: (plan: '6_MONTHS' | 'ANNUAL') => Promise<void> | void;
  compact?: boolean;
}

export const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({
  isAuthenticated,
  activePlan,
  onSelectPlanForGuest,
  onActivatePlanForUser,
  compact = false,
}) => {
  const [busyPlan, setBusyPlan] = useState<'6_MONTHS' | 'ANNUAL' | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const plans = [
    {
      id: '6_MONTHS' as const,
      kicker: 'Plan 01 · Half-Yearly Access',
      name: '6 Months Classified Pass',
      originalPrice: '₹50/-',
      durationLabel: 'for 6 months',
      currentPrice: '₹0',
      promoLabel: 'Totally Free Now',
      summary:
        'Full access to unlock phone numbers, WhatsApp, and emails of companies, owners, suppliers, engineers, and contractors across India.',
      features: [
        '0% Commission on all deals, contracts & orders',
        'Unlock direct phone & WhatsApp numbers on all classifieds',
        'Post unlimited requirements, vacancies & business notices',
        'Access all 23 industry categories & rate explorer',
      ],
      ctaGuest: 'Create Profile & Claim Free (6 Mo)',
      ctaUser: 'Activate 6-Month Free Plan',
      highlighted: false,
    },
    {
      id: 'ANNUAL' as const,
      kicker: 'Plan 02 · Full Year Priority',
      name: 'Annual Classified Pass',
      originalPrice: '₹100/-',
      durationLabel: 'per year (12 months)',
      currentPrice: '₹0',
      promoLabel: 'Totally Free Now',
      summary:
        'Complete 12-month classifieds subscription with priority listing visibility and direct contact access across every construction and property vertical.',
      features: [
        '0% Commission — keep 100% of every contract & sale',
        'Full year unlimited contact number & directory unlock',
        'Priority placement in General Classified News columns',
        'Direct company, owner, supplier & engineer verification tag',
      ],
      ctaGuest: 'Create Profile & Claim Free (Annual)',
      ctaUser: 'Activate Annual Free Plan',
      highlighted: true,
    },
  ];

  const handlePlanClick = async (planId: '6_MONTHS' | 'ANNUAL') => {
    if (!isAuthenticated) {
      onSelectPlanForGuest(planId);
      return;
    }
    if (!onActivatePlanForUser) return;
    setBusyPlan(planId);
    setStatusMessage(null);
    try {
      await onActivatePlanForUser(planId);
      setStatusMessage(
        planId === 'ANNUAL'
          ? 'Annual Plan (₹100/- value) activated for free on your profile.'
          : '6-Month Plan (₹50/- value) activated for free on your profile.'
      );
    } finally {
      setBusyPlan(null);
    }
  };

  return (
    <section id="subscription-plans" className={compact ? 'space-y-4' : 'space-y-6'}>
      <div className="border-t-2 border-stone-900 pt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Zero Commission Subscription Model · Limited Launch Access
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight mt-1">
            Classifieds Membership Plans — Free Now
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
            No 5% or 10% middleman commission on your projects. Create your profile once, activate a subscription plan free of cost today, and connect directly with every listing.
          </p>
        </div>
        <div className="text-xs font-medium text-stone-700 bg-white border border-stone-300 px-3.5 py-2 rounded-lg shrink-0 self-start md:self-auto">
          <span className="font-bold text-orange-800">0% Commission</span>
          <span className="mx-2 text-stone-300">|</span>
          <span>100% Direct Contact</span>
        </div>
      </div>

      {statusMessage && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-2">
          <ShieldCheck size={17} className="text-emerald-700 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {plans.map((plan) => {
          const isCurrent = isAuthenticated && activePlan === plan.id;
          return (
            <div
              key={plan.id}
              className={`bg-white border ${
                plan.highlighted ? 'border-stone-900' : 'border-stone-300'
              } rounded-xl p-6 flex flex-col justify-between transition-colors`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-stone-200">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {plan.kicker}
                  </span>
                  <span className="text-xs font-bold text-orange-800 whitespace-nowrap">
                    {plan.promoLabel}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-editorial text-xl font-bold text-stone-900">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2.5 font-mono-tab">
                    <span className="text-sm text-stone-400 line-through font-medium">
                      {plan.originalPrice} {plan.durationLabel}
                    </span>
                    <span className="text-2xl font-bold text-stone-900">
                      {plan.currentPrice}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-semibold text-orange-800 mt-1">
                  Regularly {plan.originalPrice} {plan.durationLabel} — Totally Free Now
                </p>

                <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                  {plan.summary}
                </p>

                <ul className="mt-5 pt-4 border-t border-stone-200 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-stone-700">
                      <Check size={16} className="text-orange-700 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  disabled={busyPlan === plan.id || isCurrent}
                  onClick={() => handlePlanClick(plan.id)}
                  className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isCurrent
                      ? 'bg-emerald-700 text-white cursor-default'
                      : plan.highlighted
                      ? 'bg-stone-900 hover:bg-stone-800 text-white'
                      : 'bg-orange-700 hover:bg-orange-800 text-white'
                  }`}
                >
                  <span>
                    {isCurrent
                      ? 'Active on Your Profile (Free)'
                      : busyPlan === plan.id
                      ? 'Activating...'
                      : isAuthenticated
                      ? plan.ctaUser
                      : plan.ctaGuest}
                  </span>
                  {!isCurrent && <ArrowRight size={15} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
