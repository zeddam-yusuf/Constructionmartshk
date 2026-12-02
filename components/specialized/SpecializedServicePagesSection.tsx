import React, { useState, useEffect } from 'react';
import { UserRole } from '../../types';
import { InvestorFinancePortal } from './InvestorFinancePortal';
import { SocietyRedevelopmentPortal } from './SocietyRedevelopmentPortal';
import { LandOwnerPortal } from './LandOwnerPortal';
import { SocietyMaintenancePortal } from './SocietyMaintenancePortal';
import { 
  MEPServicePortal,
  ArchitectServicePortal,
  RMCServicePortal,
  ConsultantServicePortal,
  ConstructionFactoryServicePortal,
  CivilCoachingServicePortal,
  BuildingAuditServicePortal,
  LegalLiaisonServicePortal,
  HomeInteriorsServicePortal,
  HomeServicesServicePortal,
  PropertyBazarServicePortal
} from './SpecializedServicesHub';
import { 
  TrendingUp, 
  Building2, 
  MapPin, 
  Wrench, 
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Compass,
  Truck,
  Factory,
  GraduationCap,
  Layers,
  ArrowRight,
  Search,
  Calculator,
  FileText,
  Home,
  Palette
} from 'lucide-react';

export type SpecializedTab = 
  | 'investor' 
  | 'redevelopment' 
  | 'land' 
  | 'maintenance'
  | 'mep'
  | 'architect'
  | 'rmc'
  | 'consultant'
  | 'buildingaudit'
  | 'factory'
  | 'coaching'
  | 'legalliaison'
  | 'homeinteriors'
  | 'homeservices'
  | 'propertybazar';

interface SpecializedServicePagesSectionProps {
  currentRole?: UserRole | null;
  initialActiveTab?: SpecializedTab;
  onSelectRoleLogin?: (role: UserRole) => void;
  className?: string;
}

export const SpecializedServicePagesSection: React.FC<SpecializedServicePagesSectionProps> = ({
  currentRole,
  initialActiveTab,
  onSelectRoleLogin,
  className = '',
}) => {
  // Determine default active tab based on role or initialActiveTab
  const getInitialTab = (): SpecializedTab => {
    if (initialActiveTab) return initialActiveTab;
    if (currentRole === UserRole.INVESTOR) return 'investor';
    if (currentRole === UserRole.SOCIETY_REDEVELOPMENT) return 'redevelopment';
    if (currentRole === UserRole.LAND_OWNER) return 'land';
    if (currentRole === UserRole.SOCIETY_MAINTENANCE) return 'maintenance';
    if (currentRole === UserRole.MEP) return 'mep';
    if (currentRole === UserRole.ARCHITECT) return 'architect';
    if (currentRole === UserRole.RMC) return 'rmc';
    if (currentRole === UserRole.CONSULTANT) return 'consultant';
    if (currentRole === UserRole.BUILDING_AUDIT || currentRole === UserRole.STRUCTURAL_AUDITOR) return 'buildingaudit';
    if (currentRole === UserRole.CONSTRUCTION_FACTORY) return 'factory';
    if (currentRole === UserRole.CIVIL_COACHING) return 'coaching';
    if (currentRole === UserRole.LEGAL_LIAISON) return 'legalliaison';
    if (currentRole === UserRole.HOME_INTERIORS) return 'homeinteriors';
    if (currentRole === UserRole.HOME_SERVICES) return 'homeservices';
    if (currentRole === UserRole.PROPERTY_BAZAR) return 'propertybazar';
    return 'investor';
  };

  const [activeTab, setActiveTab] = useState<SpecializedTab>(getInitialTab());

  useEffect(() => {
    if (initialActiveTab) {
      setActiveTab(initialActiveTab);
    } else if (currentRole === UserRole.INVESTOR) {
      setActiveTab('investor');
    } else if (currentRole === UserRole.SOCIETY_REDEVELOPMENT) {
      setActiveTab('redevelopment');
    } else if (currentRole === UserRole.LAND_OWNER) {
      setActiveTab('land');
    } else if (currentRole === UserRole.SOCIETY_MAINTENANCE) {
      setActiveTab('maintenance');
    } else if (currentRole === UserRole.MEP) {
      setActiveTab('mep');
    } else if (currentRole === UserRole.ARCHITECT) {
      setActiveTab('architect');
    } else if (currentRole === UserRole.RMC) {
      setActiveTab('rmc');
    } else if (currentRole === UserRole.CONSULTANT) {
      setActiveTab('consultant');
    } else if (currentRole === UserRole.BUILDING_AUDIT || currentRole === UserRole.STRUCTURAL_AUDITOR) {
      setActiveTab('buildingaudit');
    } else if (currentRole === UserRole.CONSTRUCTION_FACTORY) {
      setActiveTab('factory');
    } else if (currentRole === UserRole.CIVIL_COACHING) {
      setActiveTab('coaching');
    } else if (currentRole === UserRole.LEGAL_LIAISON) {
      setActiveTab('legalliaison');
    } else if (currentRole === UserRole.HOME_INTERIORS) {
      setActiveTab('homeinteriors');
    } else if (currentRole === UserRole.HOME_SERVICES) {
      setActiveTab('homeservices');
    } else if (currentRole === UserRole.PROPERTY_BAZAR) {
      setActiveTab('propertybazar');
    }
  }, [currentRole, initialActiveTab]);

  const tabs: {
    key: SpecializedTab;
    role: UserRole;
    label: string;
    subLabel: string;
    icon: any;
    colorCls: string;
    activeBorderCls: string;
    badgeText: string;
  }[] = [
    {
      key: 'investor',
      role: UserRole.INVESTOR,
      label: 'Investor / Finance Partner',
      subLabel: 'Debt & Equity Syndication',
      icon: TrendingUp,
      colorCls: 'text-indigo-600',
      activeBorderCls: 'border-indigo-600 bg-indigo-50/70 text-indigo-900',
      badgeText: 'No Password',
    },
    {
      key: 'redevelopment',
      role: UserRole.SOCIETY_REDEVELOPMENT,
      label: 'Redevelopment projects',
      subLabel: 'Section 79A Tendering & Feasibility',
      icon: Building2,
      colorCls: 'text-amber-600',
      activeBorderCls: 'border-amber-600 bg-amber-50/70 text-amber-900',
      badgeText: 'No Password',
    },
    {
      key: 'land',
      role: UserRole.LAND_OWNER,
      label: 'Land / Plot Owner',
      subLabel: 'JV, JDA & Outright Monetization',
      icon: MapPin,
      colorCls: 'text-emerald-600',
      activeBorderCls: 'border-emerald-600 bg-emerald-50/70 text-emerald-900',
      badgeText: 'No Password',
    },
    {
      key: 'maintenance',
      role: UserRole.SOCIETY_MAINTENANCE,
      label: 'Society Maintenance',
      subLabel: 'Lift AMC, Fire NOC & Solar Power',
      icon: Wrench,
      colorCls: 'text-sky-600',
      activeBorderCls: 'border-sky-600 bg-sky-50/70 text-sky-900',
      badgeText: 'No Password',
    },
    {
      key: 'mep',
      role: UserRole.MEP,
      label: 'MEP Staff & Labour',
      subLabel: 'Mechanical, Electrical & Plumbing',
      icon: Wrench,
      colorCls: 'text-blue-600',
      activeBorderCls: 'border-blue-600 bg-blue-50/70 text-blue-900',
      badgeText: 'No Password',
    },
    {
      key: 'architect',
      role: UserRole.ARCHITECT,
      label: 'Architect',
      subLabel: '3D Elevations, Plans & Sanctions',
      icon: Compass,
      colorCls: 'text-purple-600',
      activeBorderCls: 'border-purple-600 bg-purple-50/70 text-purple-900',
      badgeText: 'No Password',
    },
    {
      key: 'rmc',
      role: UserRole.RMC,
      label: 'RMC Plant / Staff',
      subLabel: 'Ready Mix Concrete & Transit Mixers',
      icon: Truck,
      colorCls: 'text-orange-600',
      activeBorderCls: 'border-orange-600 bg-orange-50/70 text-orange-900',
      badgeText: 'No Password',
    },
    {
      key: 'consultant',
      role: UserRole.CONSULTANT,
      label: 'Consultant',
      subLabel: 'Structural Audits, Stability & NDT',
      icon: ShieldCheck,
      colorCls: 'text-teal-600',
      activeBorderCls: 'border-teal-600 bg-teal-50/70 text-teal-900',
      badgeText: 'No Password',
    },
    {
      key: 'buildingaudit',
      role: UserRole.BUILDING_AUDIT,
      label: 'Building Audit and Material Testing Services',
      subLabel: 'Structural Audit, NDT & Lab Testing',
      icon: Search,
      colorCls: 'text-emerald-700',
      activeBorderCls: 'border-emerald-700 bg-emerald-50/70 text-emerald-950',
      badgeText: 'No Password',
    },
    {
      key: 'factory',
      role: UserRole.CONSTRUCTION_FACTORY,
      label: 'Construction Factory',
      subLabel: 'Precast Walls, Drains & PEB Steel',
      icon: Factory,
      colorCls: 'text-zinc-700',
      activeBorderCls: 'border-zinc-700 bg-zinc-50/70 text-zinc-900',
      badgeText: 'No Password',
    },
    {
      key: 'coaching',
      role: UserRole.CIVIL_COACHING,
      label: 'Civil Engg and architectural courses and softwares',
      subLabel: 'AutoCAD, BIM, Revit, ETABS, GATE & AE/JE Courses',
      icon: GraduationCap,
      colorCls: 'text-rose-600',
      activeBorderCls: 'border-rose-600 bg-rose-50/70 text-rose-900',
      badgeText: 'No Password',
    },
    {
      key: 'legalliaison',
      role: UserRole.LEGAL_LIAISON,
      label: 'Legal & Liaison Consultants',
      subLabel: 'Title Search, JDA, RERA & BMC Approvals',
      icon: FileText,
      colorCls: 'text-amber-700',
      activeBorderCls: 'border-amber-700 bg-amber-50/70 text-amber-950',
      badgeText: 'No Password',
    },
    {
      key: 'homeinteriors',
      role: UserRole.HOME_INTERIORS,
      label: 'Home Interiors',
      subLabel: 'Modular Kitchens, Wardrobes, Ceiling & Turnkey Decor',
      icon: Palette,
      colorCls: 'text-amber-700',
      activeBorderCls: 'border-amber-700 bg-amber-50/70 text-amber-950',
      badgeText: 'No Password',
    },
    {
      key: 'homeservices',
      role: UserRole.HOME_SERVICES,
      label: 'Home Services',
      subLabel: 'Plumbing, AC/Fridge, Pest Control, Deep Cleaning, Tank Wash, Grill/Alum, Decor & Movers',
      icon: Home,
      colorCls: 'text-sky-700',
      activeBorderCls: 'border-sky-700 bg-sky-50/70 text-sky-950',
      badgeText: 'No Password',
    },
    {
      key: 'propertybazar',
      role: UserRole.PROPERTY_BAZAR,
      label: 'Property Bazar',
      subLabel: 'Buy, Sell, Rent & Commercial Properties',
      icon: Building2,
      colorCls: 'text-emerald-700',
      activeBorderCls: 'border-emerald-700 bg-emerald-50/70 text-emerald-950',
      badgeText: 'No Password',
    },
  ];

  return (
    <section className={`bg-slate-50 border border-gray-200 rounded-3xl p-4 sm:p-7 shadow-sm space-y-6 ${className}`}>
      {/* Current Role Indicator */}
      {currentRole && (
        <div className="flex justify-end pb-4 border-b border-gray-200">
          <span className="text-[11px] font-bold text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-xs flex items-center gap-1.5 shrink-0">
            <ShieldCheck size={13} className="text-emerald-600" />
            <span>Viewing as: <strong>{currentRole}</strong></span>
          </span>
        </div>
      )}

      {/* Specialized Service Tabs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-2.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                isActive
                  ? `${tab.activeBorderCls} ring-2 ring-orange-200 shadow-md`
                  : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-slate-100/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-1.5 rounded-xl bg-white shadow-xs ${tab.colorCls}`}>
                    <Icon size={16} />
                  </div>
                </div>
                <h3 className="font-extrabold text-xs text-gray-900 leading-snug line-clamp-1">
                  {tab.label}
                </h3>
                <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5 font-medium">
                  {tab.subLabel}
                </p>
              </div>

              {isActive && (
                <div className="mt-2 pt-1 border-t border-gray-200/60 flex items-center justify-between text-[9px] font-black">
                  <span className="text-orange-600 uppercase tracking-wider">Active</span>
                  <ChevronRight size={10} className="text-orange-600" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Render Active Specialized Portal */}
      <div className="pt-2">
        {activeTab === 'investor' && <InvestorFinancePortal />}
        {activeTab === 'redevelopment' && <SocietyRedevelopmentPortal />}
        {activeTab === 'land' && <LandOwnerPortal />}
        {activeTab === 'maintenance' && <SocietyMaintenancePortal />}
        {activeTab === 'mep' && <MEPServicePortal />}
        {activeTab === 'architect' && <ArchitectServicePortal />}
        {activeTab === 'rmc' && <RMCServicePortal />}
        {activeTab === 'consultant' && <ConsultantServicePortal />}
        {activeTab === 'buildingaudit' && <BuildingAuditServicePortal />}
        {activeTab === 'factory' && <ConstructionFactoryServicePortal />}
        {activeTab === 'coaching' && <CivilCoachingServicePortal />}
        {activeTab === 'legalliaison' && <LegalLiaisonServicePortal />}
        {activeTab === 'homeinteriors' && <HomeInteriorsServicePortal />}
        {activeTab === 'homeservices' && <HomeServicesServicePortal />}
        {activeTab === 'propertybazar' && <PropertyBazarServicePortal />}
      </div>
    </section>
  );
};
