import React, { useState, useEffect } from 'react';
import { UserRole, ServiceType, Project, WhatsappContact, PaymentStatus, ChatMessage, Vendor, Client, ChannelPartner, ActivityRate, MaterialRate } from './types';
import AIAssistant from './components/AIAssistant';
import PaymentModal from './components/PaymentModal';
import ServiceCarousel, { CarouselItem } from './components/ServiceCarousel';
import ChatWindow from './components/ChatWindow';
import VendorProfileForm from './components/VendorProfileForm';
import VendorRatesPanel from './components/VendorRatesPanel';
import QuotationGenerator from './components/QuotationGenerator';
import RateExplorer from './components/RateExplorer';
import { BrokersPoint } from './components/BrokersPoint';
import { ConstructionServicesPortal } from './components/ConstructionServicesPortal';
import { InstantLaboursSection } from './components/InstantLaboursSection';
import { LabourProfile } from './components/LabourProfile';
import { ClientProfile } from './components/ClientProfile';
import { SupplierProfile } from './components/SupplierProfile';
import { JobProfile } from './components/JobProfile';
import { VendorProfile } from './components/VendorProfile';
import SupplierDashboard from './components/SupplierDashboard';
import { fetchAllBookings, saveBooking, saveSubmission, fetchAllSubmissions } from './services/supabase';
import { listLocalWorkRequests, WorkRequest } from './components/RequestsBoard';
import { useAuth, isNoPasswordRole, requestLoginPrompt, maskPhone, maskEmail } from './services/auth';
import { openContactPopup } from './services/contactLogs';
import { ContactRevealModal } from './components/ContactRevealModal';
import { AuthScreen } from './components/AuthScreen';
import { SuperAdminPanel } from './components/SuperAdminPanel';
import developerSymbolImg from './src/assets/images/developer_builder_card_1796574408889.jpg';
import vendorSymbolImg from './src/assets/images/contractor_vendor_card_1796574408278.jpg';
import labourSymbolImg from './src/assets/images/labour_team_card_1796574408493.jpg';
import supplierSymbolImg from './src/assets/images/material_symbol_1790965413299.jpg';
import jobSymbolImg from './src/assets/images/engineering_staff_card.svg';
import freelancerSymbolImg from './src/assets/images/architect_symbol_1790965373365.jpg';
import pmcSymbolImg from './src/assets/images/consultant_sym_1791229107643.jpg';
import brokerSymbolImg from './src/assets/images/property_bazar_sym_1796058253594.jpg';
import landOwnerSymbolImg from './src/assets/images/land_owner_card_1796574405391.jpg';
import channelPartnerSymbolImg from './src/assets/images/channel_partner_card.svg';
import mepSymbolImg from './src/assets/images/mep_symbol_1791229079402.jpg';
import architectSymbolImg from './src/assets/images/architect_sym_1791229121013.jpg';
import rmcSymbolImg from './src/assets/images/rmc_plant_symbol_1791229051080.jpg';
import consultantSymbolImg from './src/assets/images/consultant_symbol_1790965398851.jpg';
import constructionFactorySymbolImg from './src/assets/images/const_factory_sym_1791229065350.jpg';
import civilCoachingSymbolImg from './src/assets/images/civil_coach_sym_1791229095620.jpg';
import exhibitionSymbolImg from './src/assets/images/exhibition_sym_1792495673417.jpg';
import buildingAuditSymbolImg from './src/assets/images/building_audit_symbol_1792503380613.jpg';
import legalLiaisonSymbolImg from './src/assets/images/legal_liaison_symbol_1792520026544.jpg';
import structuralAuditorSymbolImg from './src/assets/images/structural_auditor_sym_1795803089696.jpg';
import homeInteriorsSymbolImg from './src/assets/images/home_interiors_sym_1796238128000.jpg';
import homeServicesSymbolImg from './src/assets/images/home_services_sym_1796058253083.jpg';
import propertyBazarSymbolImg from './src/assets/images/property_bazar_sym_1796058253594.jpg';
import builderImg from './src/assets/images/investor_partner_card_1796574406893.jpg';
import redevelopmentCardImg from './src/assets/images/redevelopment_card_1796574406455.jpg';
import buildingRepairImg from './src/assets/images/society_maintenance_card.svg';
import { SpecializedServicePagesSection } from './components/specialized/SpecializedServicePagesSection';
import { InvestorFinancePortal } from './components/specialized/InvestorFinancePortal';
import { SocietyRedevelopmentPortal } from './components/specialized/SocietyRedevelopmentPortal';
import { LandOwnerPortal } from './components/specialized/LandOwnerPortal';
import { SocietyMaintenancePortal } from './components/specialized/SocietyMaintenancePortal';
import { FreelancerProfile } from './components/FreelancerProfile';
import { PMCProfile } from './components/PMCProfile';
import { BrokerProfile } from './components/BrokerProfile';
import { RequestsView } from './components/RequestsBoard';
import { PostRequestModal } from './components/PostRequestModal';
import { MyPosting } from './components/MyPosting';
import Logo, { LOGO_IMAGE_PATH } from './components/Logo';
import { 
  LayoutDashboard, 
  Settings, 
  HelpCircle, 
  Info, 
  User, 
  Menu, 
  X,
  Phone,
  MessageSquare,
  Facebook,
  Youtube,
  Instagram,
  Linkedin,
  Plus,
  Search,
  Hammer,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Wallet,
  Clock,
  ShieldAlert,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  Package,
  Calculator,
  UserCircle,
  BarChart4,
  TrendingUp,
  Building2,
  MapPin,
  Percent,
  Coins,
  Bell,
  LogOut,
  LogIn,
  ClipboardList,
  HardHat,
  FileText,
  Briefcase,
  Loader2,
  Sparkles,
  Lock,
  SlidersHorizontal
} from 'lucide-react';

interface SiteVacancyItem {
  id: string;
  title: string;
  postCategory: string;
  company: string;
  location: string;
  stipend: string;
  salaryMin: number;
  salaryMax: number;
  experience: string;
  minExp: number;
  maxExp: number;
}

const OPEN_SITE_VACANCIES: SiteVacancyItem[] = [
  {
    id: 'vac-1',
    title: 'Assistant Site Civil Engineer',
    postCategory: 'Site Civil Engineer',
    company: 'Apex Builders Private Ltd',
    location: 'Kalyan (Mumbai)',
    stipend: '₹22,000 - ₹28,000 / month',
    salaryMin: 22000,
    salaryMax: 28000,
    experience: '1-3 Years req.',
    minExp: 1,
    maxExp: 3,
  },
  {
    id: 'vac-2',
    title: 'Senior Estimation Planner',
    postCategory: 'Estimation & Billing',
    company: 'BestBuild Contracting Corp',
    location: 'Navi Mumbai',
    stipend: '₹45,000 - ₹55,000 / month',
    salaryMin: 45000,
    salaryMax: 55000,
    experience: '5+ Years req.',
    minExp: 5,
    maxExp: 15,
  },
  {
    id: 'vac-3',
    title: 'Construction Safety Manager',
    postCategory: 'Safety Officer / HSE',
    company: 'Core Foundations Ltd',
    location: 'Thane West',
    stipend: '₹30,000 - ₹38,000 / month',
    salaryMin: 30000,
    salaryMax: 38000,
    experience: '2+ Years req.',
    minExp: 2,
    maxExp: 5,
  },
  {
    id: 'vac-4',
    title: 'Junior Site Supervisor',
    postCategory: 'Site Supervisor',
    company: 'Shreeji Infra Projects',
    location: 'Mira Road / Vasai',
    stipend: '₹16,000 - ₹20,000 / month',
    salaryMin: 16000,
    salaryMax: 20000,
    experience: '0-1 Years req.',
    minExp: 0,
    maxExp: 1,
  },
  {
    id: 'vac-5',
    title: 'MEP & Quality Control Engineer',
    postCategory: 'MEP / QA-QC Engineer',
    company: 'MetroLink Engineering Co.',
    location: 'Andheri East (Mumbai)',
    stipend: '₹35,000 - ₹45,000 / month',
    salaryMin: 35000,
    salaryMax: 45000,
    experience: '3-5 Years req.',
    minExp: 3,
    maxExp: 5,
  },
  {
    id: 'vac-6',
    title: 'Structural Project Manager',
    postCategory: 'Project Manager',
    company: 'Skyline Urban Developers',
    location: 'Bandra-Kurla Complex',
    stipend: '₹65,000 - ₹85,000 / month',
    salaryMin: 65000,
    salaryMax: 85000,
    experience: '7+ Years req.',
    minExp: 7,
    maxExp: 20,
  },
];

// --- MOCK DATA ---
const WHATSAPP_DIRECTORY: WhatsappContact[] = [
  { name: 'Saddam Husain Khan', role: 'Founder & Support', number: '9326294480' },
  { name: 'Central Support', role: 'Support Helpdesk', number: '9326294480' },
  { name: 'Emergency Support', role: 'Emergency Operations', number: '9326294480' },
];

const MOCK_VENDORS_DATA: Vendor[] = [
  { 
    id: 'v1', 
    name: 'BestBuild Corp', 
    specialty: ServiceType.CONSTRUCTION, 
    rating: 4.8, 
    email: 'contact@bestbuild.com', 
    phone: '+1 555-0101', 
    joinedDate: '2023-01-10',
    region: 'Mumbai',
    experience: '12 Years',
    contractTypes: ['Lump Sum', 'Material + Labor'],
    laborStrength: 45
  },
  { id: 'v2', name: 'Elite Interiors Studio', specialty: ServiceType.INTERIOR, rating: 4.9, email: 'info@eliteinteriors.com', phone: '+1 555-0102', joinedDate: '2023-02-15' },
  { id: 'v3', name: 'GreenCare Services', specialty: ServiceType.BUILDING_SOCIETY, rating: 4.5, email: 'support@greencare.com', phone: '+1 555-0103', joinedDate: '2023-03-20' },
  { id: 'v4', name: 'QuickFix Plumbers', specialty: ServiceType.HOME, rating: 4.7, email: 'help@quickfix.com', phone: '+1 555-0104', joinedDate: '2023-04-05' },
  { id: 'v5', name: 'Staff Masters', specialty: ServiceType.PLACEMENT, rating: 4.6, email: 'hr@staffmasters.com', phone: '+1 555-0105', joinedDate: '2023-05-12' },
  { id: 'v6', name: 'Urban Renovators', specialty: ServiceType.INTERIOR, rating: 4.7, email: 'hello@urbanrenovators.com', phone: '+1 555-0106', joinedDate: '2023-06-01' },
];

const INITIAL_ACTIVITY_RATES: ActivityRate[] = [
  // Mumbai
  { id: 'ar1', vendorId: 'v1', region: 'Mumbai', activity: 'Carpenter Services', unit: 'sqft', rate: 180 },
  { id: 'ar2', vendorId: 'v1', region: 'Mumbai', activity: 'Internal/External Plaster', unit: 'sqft', rate: 45 },
  { id: 'ar3', vendorId: 'v1', region: 'Mumbai', activity: 'Concrete Casting & Masonry', unit: 'cum', rate: 4500 },
  { id: 'ar4', vendorId: 'v1', region: 'Mumbai', activity: 'Excavation & Shoring', unit: 'brass', rate: 1200 },
  { id: 'ar5', vendorId: 'v1', region: 'Mumbai', activity: 'Demolition & Breaking', unit: 'sqft', rate: 35 },
  { id: 'ar6', vendorId: 'v1', region: 'Mumbai', activity: 'Tiles & Marble Fitting', unit: 'sqft', rate: 65 },
  { id: 'ar7', vendorId: 'v1', region: 'Mumbai', activity: 'Piling & Foundation Works', unit: 'running meter', rate: 2200 },
  { id: 'ar8', vendorId: 'v1', region: 'Mumbai', activity: 'Waterproofing & Coating', unit: 'sqft', rate: 80 },
  
  // Delhi
  { id: 'ar9', vendorId: 'v1', region: 'Delhi', activity: 'Carpenter Services', unit: 'sqft', rate: 165 },
  { id: 'ar10', vendorId: 'v1', region: 'Delhi', activity: 'Internal/External Plaster', unit: 'sqft', rate: 40 },
  { id: 'ar11', vendorId: 'v1', region: 'Delhi', activity: 'Concrete Casting & Masonry', unit: 'cum', rate: 4200 },
  { id: 'ar12', vendorId: 'v1', region: 'Delhi', activity: 'Excavation & Shoring', unit: 'brass', rate: 1100 },
  { id: 'ar13', vendorId: 'v1', region: 'Delhi', activity: 'Demolition & Breaking', unit: 'sqft', rate: 30 },
  { id: 'ar14', vendorId: 'v1', region: 'Delhi', activity: 'Tiles & Marble Fitting', unit: 'sqft', rate: 58 },
  { id: 'ar15', vendorId: 'v1', region: 'Delhi', activity: 'Piling & Foundation Works', unit: 'running meter', rate: 2100 },
  { id: 'ar16', vendorId: 'v1', region: 'Delhi', activity: 'Waterproofing & Coating', unit: 'sqft', rate: 75 },

  // Bangalore
  { id: 'ar17', vendorId: 'v1', region: 'Bangalore', activity: 'Carpenter Services', unit: 'sqft', rate: 195 },
  { id: 'ar18', vendorId: 'v1', region: 'Bangalore', activity: 'Internal/External Plaster', unit: 'sqft', rate: 50 },
  { id: 'ar19', vendorId: 'v1', region: 'Bangalore', activity: 'Concrete Casting & Masonry', unit: 'cum', rate: 4800 },
  { id: 'ar20', vendorId: 'v1', region: 'Bangalore', activity: 'Excavation & Shoring', unit: 'brass', rate: 1300 },
  { id: 'ar21', vendorId: 'v1', region: 'Bangalore', activity: 'Demolition & Breaking', unit: 'sqft', rate: 40 },
  { id: 'ar22', vendorId: 'v1', region: 'Bangalore', activity: 'Tiles & Marble Fitting', unit: 'sqft', rate: 72 },
  { id: 'ar23', vendorId: 'v1', region: 'Bangalore', activity: 'Piling & Foundation Works', unit: 'running meter', rate: 2350 },
  { id: 'ar24', vendorId: 'v1', region: 'Bangalore', activity: 'Waterproofing & Coating', unit: 'sqft', rate: 90 }
];

const INITIAL_MATERIAL_RATES: MaterialRate[] = [
  // Mumbai
  { id: 'mr1', vendorId: 'v1', region: 'Mumbai', material: 'Cement (PPC)', unit: 'bag', rate: 410 },
  { id: 'mr2', vendorId: 'v1', region: 'Mumbai', material: 'Steel Reinforcement', unit: 'kg', rate: 68 },
  { id: 'mr3', vendorId: 'v1', region: 'Mumbai', material: 'Crushed Stone', unit: 'cum', rate: 2400 },
  { id: 'mr4', vendorId: 'v1', region: 'Mumbai', material: 'River Sand V2 Double Washed', unit: 'brass', rate: 6200 },
  { id: 'mr5', vendorId: 'v1', region: 'Mumbai', material: 'Red Clay Bricks (Class-A)', unit: '1000 pcs', rate: 7500 },
  // Delhi
  { id: 'mr6', vendorId: 'v1', region: 'Delhi', material: 'Cement (PPC)', unit: 'bag', rate: 395 },
  { id: 'mr7', vendorId: 'v1', region: 'Delhi', material: 'Steel Reinforcement', unit: 'kg', rate: 65 },
  { id: 'mr8', vendorId: 'v1', region: 'Delhi', material: 'Crushed Stone', unit: 'cum', rate: 2200 },
  { id: 'mr9', vendorId: 'v1', region: 'Delhi', material: 'River Sand V2 Double Washed', unit: 'brass', rate: 5900 },
  { id: 'mr10', vendorId: 'v1', region: 'Delhi', material: 'Red Clay Bricks (Class-A)', unit: '1000 pcs', rate: 7200 },
  // Bangalore
  { id: 'mr11', vendorId: 'v1', region: 'Bangalore', material: 'Cement (PPC)', unit: 'bag', rate: 420 },
  { id: 'mr12', vendorId: 'v1', region: 'Bangalore', material: 'Steel Reinforcement', unit: 'kg', rate: 70 },
  { id: 'mr13', vendorId: 'v1', region: 'Bangalore', material: 'Crushed Stone', unit: 'cum', rate: 2600 },
  { id: 'mr14', vendorId: 'v1', region: 'Bangalore', material: 'River Sand V2 Double Washed', unit: 'brass', rate: 6400 },
  { id: 'mr15', vendorId: 'v1', region: 'Bangalore', material: 'Red Clay Bricks (Class-A)', unit: '1000 pcs', rate: 7800 },

  // Flooring (Mumbai, Delhi, Bangalore)
  { id: 'fl1', vendorId: 'v1', region: 'Mumbai', material: 'Premium Vitrified Tiles', unit: 'sqft', rate: 65 },
  { id: 'fl2', vendorId: 'v1', region: 'Delhi', material: 'Premium Vitrified Tiles', unit: 'sqft', rate: 60 },
  { id: 'fl3', vendorId: 'v1', region: 'Bangalore', material: 'Premium Vitrified Tiles', unit: 'sqft', rate: 68 },
  { id: 'fl4', vendorId: 'v1', region: 'Mumbai', material: 'Italian Marble Slabs', unit: 'sqft', rate: 350 },
  { id: 'fl5', vendorId: 'v1', region: 'Delhi', material: 'Italian Marble Slabs', unit: 'sqft', rate: 320 },
  { id: 'fl6', vendorId: 'v1', region: 'Bangalore', material: 'Italian Marble Slabs', unit: 'sqft', rate: 385 },
  { id: 'fl7', vendorId: 'v1', region: 'Mumbai', material: 'Granite Slab Flooring', unit: 'sqft', rate: 140 },
  { id: 'fl8', vendorId: 'v1', region: 'Delhi', material: 'Granite Slab Flooring', unit: 'sqft', rate: 130 },
  { id: 'fl9', vendorId: 'v1', region: 'Bangalore', material: 'Granite Slab Flooring', unit: 'sqft', rate: 155 },

  // Plumbing (Mumbai, Delhi, Bangalore)
  { id: 'pl1', vendorId: 'v1', region: 'Mumbai', material: 'CPVC Plumbing Pipes (1 inch)', unit: 'meter', rate: 120 },
  { id: 'pl2', vendorId: 'v1', region: 'Delhi', material: 'CPVC Plumbing Pipes (1 inch)', unit: 'meter', rate: 110 },
  { id: 'pl3', vendorId: 'v1', region: 'Bangalore', material: 'CPVC Plumbing Pipes (1 inch)', unit: 'meter', rate: 128 },
  { id: 'pl4', vendorId: 'v1', region: 'Mumbai', material: 'Brass Flow Control Valves', unit: 'piece', rate: 380 },
  { id: 'pl5', vendorId: 'v1', region: 'Delhi', material: 'Brass Flow Control Valves', unit: 'piece', rate: 360 },
  { id: 'pl6', vendorId: 'v1', region: 'Bangalore', material: 'Brass Flow Control Valves', unit: 'piece', rate: 395 },
  { id: 'pl7', vendorId: 'v1', region: 'Mumbai', material: 'Premium Wash Basin & CP Fittings', unit: 'set', rate: 5500 },
  { id: 'pl8', vendorId: 'v1', region: 'Delhi', material: 'Premium Wash Basin & CP Fittings', unit: 'set', rate: 5200 },
  { id: 'pl9', vendorId: 'v1', region: 'Bangalore', material: 'Premium Wash Basin & CP Fittings', unit: 'set', rate: 5800 },

  // Wall Decor (Mumbai, Delhi, Bangalore)
  { id: 'wd1', vendorId: 'v1', region: 'Mumbai', material: 'Asian Paints Royale Emulsion Paint', unit: 'bucket', rate: 6200 },
  { id: 'wd2', vendorId: 'v1', region: 'Delhi', material: 'Asian Paints Royale Emulsion Paint', unit: 'bucket', rate: 6000 },
  { id: 'wd3', vendorId: 'v1', region: 'Bangalore', material: 'Asian Paints Royale Emulsion Paint', unit: 'bucket', rate: 6400 },
  { id: 'wd4', vendorId: 'v1', region: 'Mumbai', material: 'Gypsum Board Sheet 6x4 (Ceiling)', unit: 'sheet', rate: 340 },
  { id: 'wd5', vendorId: 'v1', region: 'Delhi', material: 'Gypsum Board Sheet 6x4 (Ceiling)', unit: 'sheet', rate: 320 },
  { id: 'wd6', vendorId: 'v1', region: 'Bangalore', material: 'Gypsum Board Sheet 6x4 (Ceiling)', unit: 'sheet', rate: 355 },
  { id: 'wd7', vendorId: 'v1', region: 'Mumbai', material: 'Designer Textured Wallpaper', unit: 'roll', rate: 1800 },
  { id: 'wd8', vendorId: 'v1', region: 'Delhi', material: 'Designer Textured Wallpaper', unit: 'roll', rate: 1650 },
  { id: 'wd9', vendorId: 'v1', region: 'Bangalore', material: 'Designer Textured Wallpaper', unit: 'roll', rate: 1950 },

  // Chemicals (Mumbai, Delhi, Bangalore)
  { id: 'ch1', vendorId: 'v1', region: 'Mumbai', material: 'Waterproofing Compound (Liquid)', unit: 'litre', rate: 150 },
  { id: 'ch2', vendorId: 'v1', region: 'Delhi', material: 'Waterproofing Compound (Liquid)', unit: 'litre', rate: 140 },
  { id: 'ch3', vendorId: 'v1', region: 'Bangalore', material: 'Waterproofing Compound (Liquid)', unit: 'litre', rate: 160 },
  { id: 'ch4', vendorId: 'v1', region: 'Mumbai', material: 'Epoxy Grout Admixture', unit: 'kg', rate: 280 },
  { id: 'ch5', vendorId: 'v1', region: 'Delhi', material: 'Epoxy Grout Admixture', unit: 'kg', rate: 260 },
  { id: 'ch6', vendorId: 'v1', region: 'Bangalore', material: 'Epoxy Grout Admixture', unit: 'kg', rate: 295 },
  { id: 'ch7', vendorId: 'v1', region: 'Mumbai', material: 'Concrete Damp-proof Adjuvant', unit: 'bag', rate: 450 },
  { id: 'ch8', vendorId: 'v1', region: 'Delhi', material: 'Concrete Damp-proof Adjuvant', unit: 'bag', rate: 430 },
  { id: 'ch9', vendorId: 'v1', region: 'Bangalore', material: 'Concrete Damp-proof Adjuvant', unit: 'bag', rate: 470 },

  // Machineries (Mumbai, Delhi, Bangalore)
  { id: 'mc1', vendorId: 'v1', region: 'Mumbai', material: 'Concrete Mixer Heavy Machine (Rental)', unit: 'day', rate: 1500 },
  { id: 'mc2', vendorId: 'v1', region: 'Delhi', material: 'Concrete Mixer Heavy Machine (Rental)', unit: 'day', rate: 1400 },
  { id: 'mc3', vendorId: 'v1', region: 'Bangalore', material: 'Concrete Mixer Heavy Machine (Rental)', unit: 'day', rate: 1600 },
  { id: 'mc4', vendorId: 'v1', region: 'Mumbai', material: 'Heavy Demolition Hammer (Rental)', unit: 'day', rate: 1100 },
  { id: 'mc5', vendorId: 'v1', region: 'Delhi', material: 'Heavy Demolition Hammer (Rental)', unit: 'day', rate: 1000 },
  { id: 'mc6', vendorId: 'v1', region: 'Bangalore', material: 'Heavy Demolition Hammer (Rental)', unit: 'day', rate: 1150 },
  { id: 'mc7', vendorId: 'v1', region: 'Mumbai', material: 'Silent Diesel Generator Set (Rental)', unit: 'day', rate: 3500 },
  { id: 'mc8', vendorId: 'v1', region: 'Delhi', material: 'Silent Diesel Generator Set (Rental)', unit: 'day', rate: 3200 },
  { id: 'mc9', vendorId: 'v1', region: 'Bangalore', material: 'Silent Diesel Generator Set (Rental)', unit: 'day', rate: 3700 },

  // Construction Vehicles (Mumbai, Delhi, Bangalore)
  { id: 'vh1', vendorId: 'v1', region: 'Mumbai', material: 'JCB 3DX Backhoe Loader (Rental)', unit: 'hour', rate: 1200 },
  { id: 'vh2', vendorId: 'v1', region: 'Delhi', material: 'JCB 3DX Backhoe Loader (Rental)', unit: 'hour', rate: 1100 },
  { id: 'vh3', vendorId: 'v1', region: 'Bangalore', material: 'JCB 3DX Backhoe Loader (Rental)', unit: 'hour', rate: 1250 },
  { id: 'vh4', vendorId: 'v1', region: 'Mumbai', material: 'Transit Mixer 6 Cum (Rental)', unit: 'trip', rate: 1800 },
  { id: 'vh5', vendorId: 'v1', region: 'Delhi', material: 'Transit Mixer 6 Cum (Rental)', unit: 'trip', rate: 1700 },
  { id: 'vh6', vendorId: 'v1', region: 'Bangalore', material: 'Transit Mixer 6 Cum (Rental)', unit: 'trip', rate: 1950 },
  { id: 'vh7', vendorId: 'v1', region: 'Mumbai', material: 'Tata 10-Wheeler Dumper (Rental)', unit: 'day', rate: 4500 },
  { id: 'vh8', vendorId: 'v1', region: 'Delhi', material: 'Tata 10-Wheeler Dumper (Rental)', unit: 'day', rate: 4200 },
  { id: 'vh9', vendorId: 'v1', region: 'Bangalore', material: 'Tata 10-Wheeler Dumper (Rental)', unit: 'day', rate: 4750 }
];

interface ClientRequirement {
  id: string;
  title: string;
  description: string;
  category: ServiceType;
  budget: string;
  client: string;
  location: string;
  urgency: 'Urgently Needed' | 'Immediate' | 'Next 7 Days';
  status: 'Open' | 'Bid Submitted';
  requesterType?: 'Client' | 'Contractor';
  reqCategory?: 'Labours' | 'Materials' | 'Staff';
}

const INITIAL_CLIENT_REQUIREMENTS: ClientRequirement[] = [
  // Client - Materials
  {
    id: 'req-1',
    title: 'Urgent: Cement Supply for Noida Highrise Site',
    description: 'Require immediate delivery of 500 bags of Grade 53 OPC Cement. Direct unloading assistance required at site.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹2,10,000',
    client: 'Noida Infra Developers',
    location: 'Sector 150, Noida',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Materials'
  },
  {
    id: 'req-1b',
    title: 'Tata Tiscon TMT Steel Reinforcement Supply (15 Tons)',
    description: 'Need urgent dispatch of Fe 550D TMT reinforcement bars of sizes 8mm, 12mm, and 16mm.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹10,50,000',
    client: 'L&T Subcontractor Group',
    location: 'Ghatkopar, Mumbai',
    urgency: 'Immediate',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Materials'
  },
  // Client - Labours
  {
    id: 'req-2',
    title: 'Complete Plumbing Contractor for 3-Story Commercial Complex',
    description: 'Looking for a certified contracting firm to lay sewage lines, supply premium CP fittings, and install restroom assets for 12 washrooms.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹4,80,000',
    client: 'Summit Heights Projects',
    location: 'Whitefield, Bangalore',
    urgency: 'Immediate',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Labours'
  },
  {
    id: 'req-3',
    title: 'Premium False Ceiling & Modern Wallpaper Installation',
    description: 'Need elegant gypsum ceiling with integrated warm LED profiles and acoustic board panels for a high-end duplex lounge.',
    category: ServiceType.INTERIOR,
    budget: '₹1,50,000',
    client: 'Mehra Luxury Villas',
    location: 'GK-2, Delhi',
    urgency: 'Next 7 Days',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Labours'
  },
  {
    id: 'req-4',
    title: 'Instant Labor Squad for Concrete Casting Slab',
    description: 'Require 12 skilled masons and 6 helper boys for casting 3500 sqft residential floor slab on Friday night. Meal and safety gear provided.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹22,000',
    client: 'Agarwal & Sons Construction',
    location: 'Ghatkopar, Mumbai',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Labours'
  },
  // Contractor - Labours
  {
    id: 'req-5',
    title: 'Civil Contractor: Experienced Brickwork & Plastering Gang',
    description: 'Looking for subcontractor gang with 15+ masons and helpers for bricklaying and internal plastering of highrise residential floors.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹1,80,000',
    client: 'K Raheja Corp Sub-Contractor',
    location: 'Bandra West, Mumbai',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Labours'
  },
  {
    id: 'req-6',
    title: 'Slab Shuttering & Centering Carpenters Needed',
    description: 'Urgent requirement of 8 shuttering carpenters for setting plywood formwork and steel props for a commercial building slab casting.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹85,000',
    client: 'Techno Buildcon Solutions',
    location: 'Whitefield, Bangalore',
    urgency: 'Immediate',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Labours'
  },
  // Contractor - Materials
  {
    id: 'req-7',
    title: 'Contractor Require: 45 Cubic Meters of RMC Concrete M25 Grade',
    description: 'Requires supply of ready-mix concrete of grade M25 with standard transit mixers. Pouring pump required on site.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹1,95,000',
    client: 'Rishabh Foundations',
    location: 'Noida Sector 62',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Materials'
  },
  {
    id: 'req-8',
    title: 'Ready Stock Red Clay Bricks (30,000 Pcs)',
    description: 'Contractor needs immediate site delivery of first-class double-burnt red bricks for partition walls.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹2,40,000',
    client: 'Om Sai Developers',
    location: 'Thane West, Mumbai',
    urgency: 'Immediate',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Materials'
  },
  // Client - Staff Needed
  {
    id: 'req-9',
    title: 'Developer Require: Senior Resident Site Engineer (Structural)',
    description: 'Looking for a certified Structural B.Tech Civil Engineer with 5+ years experience in highrise RCC casting supervision and billing coordination.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹45,000 / month',
    client: 'Noida Infra Developers',
    location: 'Sector 150, Noida',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Staff'
  },
  {
    id: 'req-10',
    title: 'Developer Require: Electrical MEP Project Engineer',
    description: 'Developer seeks Electrical/MEP consultant to oversee installation of transformers, DG sets, and low voltage routing layout.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹50,000 / month',
    client: 'Summit Heights Projects',
    location: 'Whitefield, Bangalore',
    urgency: 'Next 7 Days',
    status: 'Open',
    requesterType: 'Client',
    reqCategory: 'Staff'
  },
  // Contractor - Staff Needed
  {
    id: 'req-11',
    title: 'Contractor Require: Junior Quantity Surveyor & AutoCad Draftsman',
    description: 'Contracting firm requires quantity estimation specialist to draft material BBS charts and coordinate site measurements.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹28,000 / month',
    client: 'K Raheja Corp Sub-Contractor',
    location: 'Bandra West, Mumbai',
    urgency: 'Immediate',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Staff'
  },
  {
    id: 'req-12',
    title: 'Contractor Require: HSE Safety Officer',
    description: 'Requires certified safety specialist for daily briefing, labor hazard audit, and equipment safety check of commercial plaza foundation work.',
    category: ServiceType.CONSTRUCTION,
    budget: '₹35,000 / month',
    client: 'Rishabh Foundations',
    location: 'Noida Sector 62',
    urgency: 'Urgently Needed',
    status: 'Open',
    requesterType: 'Contractor',
    reqCategory: 'Staff'
  }
];

const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 555-1001', joinedDate: '2023-01-15', totalProjects: 3 },
  { id: 'c2', name: 'TechHub Inc', email: 'admin@techhub.com', phone: '+1 555-1002', joinedDate: '2023-03-20', totalProjects: 1 },
  { id: 'c3', name: 'Greenwood Society', email: 'contact@greenwood.com', phone: '+1 555-1003', joinedDate: '2023-05-10', totalProjects: 5 },
  { id: 'c4', name: 'Mark Evans', email: 'mark.evans@gmail.com', phone: '+1 555-1004', joinedDate: '2023-08-12', totalProjects: 0 },
];

const MOCK_CHANNEL_PARTNERS: ChannelPartner[] = [
  { id: 's1', name: 'John Doe', email: 'john.d@constmart.com', phone: '+1 555-2001', experience: '10 years', activeMatches: 5 },
  { id: 's2', name: 'Sarah Connor', email: 'sarah.c@constmart.com', phone: '+1 555-2002', experience: '8 years', activeMatches: 3 },
  { id: 's3', name: 'Mike Ross', email: 'mike.r@constmart.com', phone: '+1 555-2003', experience: '5 years', activeMatches: 1 },
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern Kitchen Renovation',
    description: 'Full remodel of 200sqft kitchen with marble countertops.',
    serviceType: ServiceType.INTERIOR,
    budget: 15000,
    status: 'In Progress',
    paymentStatus: PaymentStatus.PAID,
    date: '2023-10-15',
    clientName: 'Alice Johnson',
    vendorName: 'BestBuild Corp'
  },
  {
    id: '2',
    title: 'Office Building Plumbing',
    description: 'Fixing leakage in 3rd floor washrooms.',
    serviceType: ServiceType.CONSTRUCTION,
    budget: 2000,
    status: 'Completed',
    paymentStatus: PaymentStatus.PAID,
    date: '2023-09-20',
    clientName: 'TechHub Inc',
    vendorName: 'QuickFix Plumbers'
  },
  {
    id: '3',
    title: 'Security Guard Placement',
    description: 'Providing 3 guards for society gate.',
    serviceType: ServiceType.BUILDING_SOCIETY,
    budget: 5000,
    status: 'Pending',
    paymentStatus: PaymentStatus.PENDING,
    date: '2023-10-25',
    clientName: 'Greenwood Society',
  }
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    senderId: 'admin',
    senderName: 'System Admin',
    senderRole: 'Admin',
    text: 'Welcome to Construction Mart SHK! Post a request to get started.',
    timestamp: new Date().toISOString()
  }
];

const SERVICES_LIST = [
  { type: ServiceType.CONSTRUCTION, icon: '🏗️', desc: 'Civil works, plumbing, electrical.' },
  { type: ServiceType.INTERIOR, icon: '🎨', desc: 'Renovation, painting, decor.' },
  { type: ServiceType.BUILDING_SOCIETY, icon: '🏢', desc: 'Maintenance, security, gardening.' },
  { type: ServiceType.HOME, icon: '🏠', desc: 'Cleaning, repairs, pest control.' },
  { type: ServiceType.PLACEMENT, icon: '👥', desc: 'Staffing for construction sites.' },
];

const LANDING_ADS: CarouselItem[] = [
  {
    id: 101,
    title: "Dream Home Interiors",
    category: "Special Offer",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    description: "Get 20% off on complete home interior packages. Book your consultation today!",
    rating: 5
  },
  {
    id: 102,
    title: "Expert Construction",
    category: "Verified Vendors",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    description: "Reliable civil contractors for residential and commercial projects. Timely delivery guaranteed.",
    rating: 5
  },
  {
    id: 103,
    title: "Society Maintenance",
    category: "Hassle Free",
    image: buildingRepairImg,
    description: "Comprehensive maintenance packages for building societies. Security, cleaning, and gardening.",
    rating: 4
  }
];

const JOB_VACANCIES_SLIDES: CarouselItem[] = [
  {
    id: 501,
    title: "Civil Engineer & Project Consultant",
    category: "Site & Technical Careers",
    image: jobSymbolImg,
    description: "Seeking experienced Civil Engineers and structural technical consultants to supervise construction, site blueprints, and civil audits.",
    rating: 5
  },
  {
    id: 502,
    title: "Project Manager & MEP Engineer",
    category: "Construction Management",
    image: pmcSymbolImg,
    description: "Lead active on-site planning, structural execution, and MEP mechanical-electrical-plumbing coordination for multi-storey systems.",
    rating: 5
  },
  {
    id: 503,
    title: "Safety Officer & HSE Inspector",
    category: "Workplace Health & Safety",
    image: structuralAuditorSymbolImg,
    description: "Enforce site protection procedures, scaffolding load checkmarks, worker gears, and certified civil safety regulations.",
    rating: 5
  },
  {
    id: 504,
    title: "Architect & CAD Draftsman Layouts",
    category: "Design & Architectural Drafts",
    image: architectSymbolImg,
    description: "Draft structural floor concepts, exterior design elevations, and build layout drafts to materialise master civil blueprints.",
    rating: 5
  }
];

const DETAILED_SERVICES = [
  {
    category: "Construction services (Part A)",
    items: [
      "Carpenter Setup", "Fitter & steel binding", "Concrete Casting", "Plaster (Internal/External)", "Blockwork & Brickwork", 
      "Tiles & Marble fitting", "Electrician shift", "Plumbing & Drainage", "POP craft work", "False Ceiling installation", 
      "Fire Fighting setup", "Post Tension Service", "Waterproofing & Grouting", "Breaker & core cutting", "Hilti anchor fixing", 
      "Steel Fabricators", "Aluminium Fabricators", "Scaffolding Setup", "Steel Threading", "Vadari stonework", 
      "Post Concrete Finishing", "Hywa Dumper Service", "Debris Disposal Logist.", "Mivan Acid Wash"
    ]
  },
  {
    category: "Construction services (Part B)",
    items: [
      "Excavation Earthworks", "Demolition structure", "Professional Painter", "Scrap trade clearance", "Home Decor Electrician", 
      "Piling Foundations", "RMC Pump concreting", "Bore Well Drilling", "Facade Glass fitting", "Tower Crane Contractor", 
      "Crane service rental", "Crane TPI certification", "CCTV & safety security", "AC installation duct", "Swer & Drainage Line",
      "Precast materials", "Cover and kanda maker", "Dewatering pump repairs"
    ]
  },
  {
    category: "MEP (Mechanical, Electrical & Plumbing)",
    items: [
      "HVAC Chiller & Ducting Installation", "VRV / VRF Air Conditioning", "LT / HT Electrical Substation & Panels",
      "Diesel Generator (DG) Synchronizing", "High-Rise Domestic & Storm Water Plumbing", "Sewage Treatment Plant (STP) Piping",
      "Automated Fire Hydrant & Sprinkler Grids", "Building Management Systems (BMS)", "Cable Trays & Industrial Wiring",
      "Earthing & Lightning Arrester Grids", "MEP Supervisors & Specialized Technicians"
    ]
  },
  {
    category: "Architect & Master Planning",
    items: [
      "Architectural Concept & Master Plans", "3D Exterior Elevation & VR Walkthroughs", "Municipal Sanction & Approval Drawings",
      "Landscape Architecture & Urban Planning", "Interior Space Planning & Ergonomics", "BIM 3D/4D Modeling & Clash Detection",
      "Green Building & GRIHA / IGBC Certification"
    ]
  },
  {
    category: "RMC Plant & Ready Mix Concrete",
    items: [
      "M20, M25, M30, M40, M50 Grade Mix Design", "Transit Mixer Direct Site Dispatch", "Concrete Boom Pump & Line Pump Rental",
      "Self-Compacting & High-Performance Concrete", "Concrete Cube 7/28-Day Strength QA", "On-Site Batching Plant Setup & Operation",
      "Slump Inspection & Admixture Chemistry", "RMC Plant Engineers & Batching Operators"
    ]
  },
  {
    category: "Consultant & Engineering Advisory",
    items: [
      "Structural Audit & Stability Certificates", "Geotechnical Soil Investigation & NDT Testing", "Seismic Retrofitting & Column Jacketing",
      "Independent Civil Tender Peer Review", "Quantity Surveying & Bar Bending BBS Audit", "Environmental & Fire Safety Compliance"
    ]
  },
  {
    category: "Construction Factory & Precast Manufacturing",
    items: [
      "Precast Hollow Core Slabs & Wall Panels", "Precast Concrete Columns, Beams & Lintels", "Precast Boundary Wall & Security Fence",
      "Pre-Engineered Steel Buildings (PEB)", "Glass Fiber Reinforced Concrete (GFRC) Panels", "Heavy Duty Paver Blocks & Kerbstones"
    ]
  },
  {
    category: "Civil Engg and architectural courses and softwares (instead of civil engg coaching)",
    items: [
      "GATE Civil Engineering Classroom & Online", "State PSC AE / JE Competitive Exam Coaching", "Practical Site Engineering & Billing Mastery",
      "AutoCAD, Revit BIM & ETABS Software Training", "Bar Bending Schedule (BBS) & Estimation Workshops", "Civil Site Quality QC/QA Certification",
      "STAAD Pro & Primavera Project Management", "Architectural 3ds Max, SketchUp & Lumion VR"
    ]
  },
  {
    category: "Civil Engg and architectural Exhibitions.",
    items: [
      "National Construction & Infrastructure Expo", "Architectural Design & Innovation Summit", "Building Materials & Heavy Machinery Trade Fair",
      "BIM & Smart City Technology Exhibition", "Green Building & Sustainable Habitat Expo", "RERA & Real Estate Developers Convention"
    ]
  },
  {
    category: ServiceType.INTERIOR,
    items: [
      "Block work", "Tile/Marble fixing", "Plumbing", "Plaster", "POP & False ceiling", 
      "Furniture", "Matress/Sofa", "Carpet installation", "Paint", "Waterproofing", 
      "Wallpaper", "Modular kitchen", "CCTV installation", "Steel fabrication", "Aluminium & Glass work"
    ]
  },
  {
    category: ServiceType.BUILDING_SOCIETY,
    items: [
      "CCTV", "Bore well", "Building Audit", "Building repairs", "Sewer line cleaning", 
      "Waste management", "Housekeeping", "Security", "Steel fabrication", "Family function decoration"
    ]
  },
  {
    category: ServiceType.HOME,
    items: [
      "Plumbing", "AC/Fridge repair", "Pest control", "Deep cleaning", "Tank wash",
      "Grill & Aluminium works", "Home event decoration", "Packers and movers",
      "Fan/Mixer/Gas repair", "Mattress wash", "Curtain fixing"
    ]
  },
  {
    category: ServiceType.PLACEMENT,
    items: [
      "Jr. Civil Engineer", "Sr. Civil Engineer", "Quality Engineer", "Safety Engineer", "Safety Manager",
      "Billing Engineer", "MEP Engineer", "AC technician", "Quantity surveyors", "Draftsman",
      "Architect", "BBS Engineer", "Freelancer", "Surveyors", "Welder",
      "Construction Supervisor", "Fire fighting supervisor", "CCTV & Wifi technician", "Structural consultant", "MEP consultant",
      "Facade supervisor", "Facade Engineer", "Interior Designer", "Crane Signal man", "Crane operator",
      "JCB operator", "Hydra operator", "Piling machine operator", "Bore well operator", "PT Engineer",
      "PT supervisor", "RMC Sr. Engineer", "RMC Jr. Engineer", "RMC Supervisor", "RMC pump operator",
      "RMC quality engineer"
    ]
  },
  {
    category: "PMC & Quality Supervision",
    items: [
      "Daily Site Progress (DPR)", "Contractor MB Measurement Audit", "RA Bill Physical Verification",
      "Concrete Cube 7/28-Day Strength QA", "Rebar Lap & Cover Inspection", "Waterproofing Ponding Audits",
      "Tender Preparation & BOQ Control", "Defect Liability & Snag Clearance"
    ]
  },
  {
    category: "Brokers Point (Real Estate)",
    items: [
      "Residential Luxury Apartments", "Grade-A Pre-Leased Commercial (8-9% ROI)", "Society Redevelopment JV & DM",
      "Industrial Logistics & Land Parcels", "RERA Brokerage Payout Calculator", "Developer Direct Mandates",
      "Escrow Protected Settlements", "High-Yield Retail Shops"
    ]
  },
  {
    category: "Property Bazar",
    items: [
      "2 & 3 BHK Ready-to-Move RERA Flats", "Pre-Leased Commercial Offices & IT Parks", "High-Street Retail Shops & Showrooms",
      "NA Residential, Commercial & Industrial Plots", "Direct Owner & Builder Listings", "Verified Resale & Rental Properties"
    ]
  }
];

// --- COMPONENTS ---

// Reusable Footer Component
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <div className="mb-4">
              <Logo size="sm" />
            </div>
            <p className="text-sm text-gray-500">
              The most trusted marketplace for construction and interior renovation needs.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-blue-600"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-red-600"><Youtube size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-pink-600"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-blue-800"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
             <h4 className="font-semibold text-gray-900 mb-4">Newsletter</h4>
             <p className="text-sm text-gray-500 mb-4">Subscribe to our newsletter for latest updates and offers.</p>
             <div className="flex gap-2 max-w-md">
               <input type="email" placeholder="Enter your email" className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
               <button className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">Subscribe</button>
             </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Construction Mart SHK. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export const HOMEPAGE_ROLE_ORDER: UserRole[] = [
  UserRole.LAND_OWNER,
  UserRole.INVESTOR,
  UserRole.SOCIETY_REDEVELOPMENT,
  UserRole.CLIENT,
  UserRole.LEGAL_LIAISON,
  UserRole.CHANNEL_PARTNER,
  UserRole.ARCHITECT,
  UserRole.CONSULTANT,
  UserRole.PMC,
  UserRole.VENDOR,
  UserRole.JOB,
  UserRole.MEP,
  UserRole.LABOUR,
  UserRole.BUILDING_AUDIT,
  UserRole.FREELANCER,
  UserRole.MATERIAL_SUPPLIER,
  UserRole.RMC,
  UserRole.CONSTRUCTION_FACTORY,
  UserRole.SOCIETY_MAINTENANCE,
  UserRole.CIVIL_COACHING,
  UserRole.EXHIBITIONS,
  UserRole.HOME_INTERIORS,
  UserRole.HOME_SERVICES,
  UserRole.PROPERTY_BAZAR,
];

export const ROLE_SYMBOLS: Record<UserRole, { img: string; label: string; desc: string; order: number }> = {
  [UserRole.LAND_OWNER]: {
    img: landOwnerSymbolImg,
    label: 'Land / Plot Owner',
    desc: 'Joint Venture (JV/JD), outright sale, FSI calculation & monetization',
    order: 1
  },
  [UserRole.INVESTOR]: {
    img: builderImg,
    label: 'Investor and Finance Partner',
    desc: 'Project funding, debt syndication, mezzanine capital & JD equity',
    order: 2
  },
  [UserRole.SOCIETY_REDEVELOPMENT]: {
    img: redevelopmentCardImg,
    label: 'Redevelopment projects',
    desc: 'Section 79A tendering, feasibility, PMC & Grade-A builder selection',
    order: 3
  },
  [UserRole.CLIENT]: {
    img: developerSymbolImg,
    label: 'Developer/Builder',
    desc: 'I want to hire services & post civil projects',
    order: 4
  },
  [UserRole.LEGAL_LIAISON]: {
    img: legalLiaisonSymbolImg,
    label: 'Legal & Liaison Consultants',
    desc: 'Law, Documentation and Government Approval Experts (Title Search, JDA, RERA, BMC/MCGM Approvals, IOD, CC, OC & NOCs)',
    order: 5
  },
  [UserRole.CHANNEL_PARTNER]: {
    img: channelPartnerSymbolImg,
    label: 'Channel Partner',
    desc: 'Refer projects & clients, earn referral commissions',
    order: 6
  },
  [UserRole.ARCHITECT]: {
    img: architectSymbolImg,
    label: 'Architect',
    desc: 'Architectural planning, 3D layouts, elevations & master planning',
    order: 7
  },
  [UserRole.CONSULTANT]: {
    img: consultantSymbolImg,
    label: 'Consultant',
    desc: 'Structural engineering, geotech, stability audits & civil advisory',
    order: 8
  },
  [UserRole.PMC]: {
    img: pmcSymbolImg,
    label: 'PMC',
    desc: 'Project Management Consultant / Site Supervision / RA Bill & Quality Audits',
    order: 9
  },
  [UserRole.VENDOR]: {
    img: vendorSymbolImg,
    label: 'Contractor',
    desc: 'I offer contracting & general civil works',
    order: 10
  },
  [UserRole.JOB]: {
    img: jobSymbolImg,
    label: 'Construction & Engineering Staff',
    desc: 'Engineers, supervisors & technical site staff',
    order: 11
  },
  [UserRole.MEP]: {
    img: mepSymbolImg,
    label: 'MEP Staff',
    desc: 'Mechanical, electrical and plumbing staff, supervisors & specialized labour',
    order: 12
  },
  [UserRole.LABOUR]: {
    img: labourSymbolImg,
    label: 'Labour/ sub contractors',
    desc: 'I am a technician/helper seeking shift bookings',
    order: 13
  },
  [UserRole.BUILDING_AUDIT]: {
    img: buildingAuditSymbolImg,
    label: 'Building Audit and Material Testing Services',
    desc: 'Structural audit, NDT testing, material lab testing, core cutting & compliance audits',
    order: 14
  },
  [UserRole.FREELANCER]: {
    img: freelancerSymbolImg,
    label: 'Freelancers',
    desc: 'Drafting plans/3D elevations, steel BBS, billing & advisory',
    order: 15
  },
  [UserRole.MATERIAL_SUPPLIER]: {
    img: supplierSymbolImg,
    label: 'Material Supplier',
    desc: 'I supply raw building materials, tools & gear',
    order: 16
  },
  [UserRole.RMC]: {
    img: rmcSymbolImg,
    label: 'RMC Plant',
    desc: 'Ready mix concrete supply, transit mixer fleet & batching plant staff',
    order: 17
  },
  [UserRole.CONSTRUCTION_FACTORY]: {
    img: constructionFactorySymbolImg,
    label: 'Construction Materials Factory',
    desc: 'Precast manufacturing, factory-built structures & industrial components',
    order: 18
  },
  [UserRole.SOCIETY_MAINTENANCE]: {
    img: buildingRepairImg,
    label: 'Society Maintenance',
    desc: 'Housing society AMC, elevator care, fire safety NOC & rooftop solar',
    order: 19
  },
  [UserRole.CIVIL_COACHING]: {
    img: civilCoachingSymbolImg,
    label: 'Civil Engg and architectural courses and softwares',
    desc: 'Civil Engg & architectural courses, software training (AutoCAD, Revit, ETABS, BIM) & competitive exams',
    order: 20
  },
  [UserRole.EXHIBITIONS]: {
    img: exhibitionSymbolImg,
    label: 'Civil Engg and architectural Exhibitions.',
    desc: 'National building expos, architectural design summit, materials trade shows & tech exhibitions',
    order: 21
  },
  [UserRole.HOME_INTERIORS]: {
    img: homeInteriorsSymbolImg,
    label: 'Home Interiors',
    desc: 'Modular kitchens, wardrobes, false ceiling, lighting & turnkey residential interiors',
    order: 22
  },
  [UserRole.HOME_SERVICES]: {
    img: homeServicesSymbolImg,
    label: 'Home Services',
    desc: 'Plumbing, AC/fridge repair, pest control, deep cleaning, tank wash, grill & aluminium works, home event decoration & packers and movers',
    order: 23
  },
  [UserRole.PROPERTY_BAZAR]: {
    img: propertyBazarSymbolImg,
    label: 'Property Bazar',
    desc: 'Buy, sell, rent residential apartments, commercial offices, retail shops & NA plots',
    order: 24
  },
  [UserRole.BROKER]: {
    img: brokerSymbolImg,
    label: 'Brokers',
    desc: 'RERA Real Estate Agents / Outright Properties / Commercial Mandates',
    order: 25
  },
  [UserRole.STRUCTURAL_AUDITOR]: {
    img: structuralAuditorSymbolImg,
    label: 'Structural Auditor',
    desc: 'Municipal structural stability audits, NDT testing, retrofitting & safety certificates',
    order: 26
  }
};

export const OurServicesModal = ({ onClose }: { onClose: () => void }) => {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const filteredCategories = DETAILED_SERVICES.map(cat => ({
    ...cat,
    items: cat.items.filter(item => item.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => {
    if (selectedCat !== 'all' && cat.category !== selectedCat) return false;
    return cat.items.length > 0;
  });

  const totalCount = DETAILED_SERVICES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-neutral-900 via-slate-900 to-orange-950 text-white flex items-center justify-between border-b border-orange-500/20 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-600/30 rounded-xl border border-orange-500/40 text-orange-400">
              <Hammer size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight text-white">Our Services Directory</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-orange-600 text-white uppercase tracking-wider">
                  {totalCount}+ Verified Services
                </span>
              </div>
              <p className="text-xs text-neutral-300 mt-0.5">
                Complete directory of civil, MEP, architectural, RMC, consulting, factory, coaching & contracting solutions
              </p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-all cursor-pointer"
            title="Close Services Pop-up"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="p-4 sm:p-6 border-b border-gray-150 bg-slate-50 space-y-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search across all services (e.g. Architect, MEP, Concrete, RMC, Plumbing, Coaching)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:outline-none shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar text-xs">
            <button
              onClick={() => setSelectedCat('all')}
              className={`px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300'
              }`}
            >
              All Categories ({totalCount})
            </button>
            {DETAILED_SERVICES.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCat(cat.category)}
                className={`px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all whitespace-nowrap cursor-pointer ${
                  selectedCat === cat.category
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300'
                }`}
              >
                {cat.category} ({cat.items.length})
              </button>
            ))}
          </div>
        </div>

        {/* Content list */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-base font-bold">No services found matching "{search}"</p>
              <p className="text-xs text-gray-400 mt-1">Try another keyword or reset filter</p>
            </div>
          ) : (
            filteredCategories.map((cat, idx) => (
              <div key={idx} className="bg-slate-50/70 border border-gray-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
                  <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                    {cat.category}
                  </h3>
                  <span className="text-[11px] font-bold text-gray-500 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                    {cat.items.length} items
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {cat.items.map((item, i) => (
                    <div 
                      key={i} 
                      className="bg-white p-2.5 rounded-xl border border-gray-150 text-xs font-semibold text-gray-800 flex items-center gap-2 hover:border-orange-400 hover:bg-orange-50/30 transition-all shadow-2xs"
                    >
                      <CheckCircle2 size={14} className="text-orange-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
          <span>Need custom civil, MEP or architectural solutions? Reach out via direct support.</span>
          <button 
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-sm cursor-pointer"
          >
            Close Services Pop-up
          </button>
        </div>
      </div>
    </div>
  );
};

const RoleSelection = ({ 
  onSelect, 
  activityRates, 
  materialRates,
  onOpenRateExplorer,
  onRegister,
  onBackToHome,
  onBrowseRole,
  onSearchExplore,
}: { 
  onSelect: (role: UserRole) => void;
  activityRates: ActivityRate[];
  materialRates: MaterialRate[];
  onOpenRateExplorer: () => void;
  onRegister?: (role: UserRole) => void;
  onBackToHome?: () => void;
  onBrowseRole?: (role: UserRole) => void;
  onSearchExplore?: (query: string) => void;
}) => {
  const [showRegister, setShowRegister] = useState(false);
  const [regRole, setRegRole] = useState<UserRole | null>(null);
  const [selectedServiceModal, setSelectedServiceModal] = useState<'brokersPoint' | 'pmc' | null>(null);
  const [showServicesModal, setShowServicesModal] = useState(false);
  const [visitorSearch, setVisitorSearch] = useState('');
  const [regSuccessMsg, setRegSuccessMsg] = useState('');

  // Registration form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('');
  const [experience, setExperience] = useState('3 Years');
  const [charges, setCharges] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [gstNumber, setGstNumber] = useState('');

  const handleRegister = (role: UserRole) => {
    // When a register handler is provided (new auth flow), open the AuthScreen register tab.
    if (onRegister) {
      onRegister(role);
      return;
    }
    setRegRole(role);
    setShowRegister(true);
    // Initialize default category depending on selected role
    if (role === UserRole.LABOUR) setCategory('Labour');
    else if (role === UserRole.VENDOR) setCategory('Contractor');
    else if (role === UserRole.PMC) setCategory('Project Management Consultant (PMC)');
    else if (role === UserRole.MATERIAL_SUPPLIER) setCategory('Material Supplier');
    else if (role === UserRole.JOB) setCategory('Civil Engineer');
    else if (role === UserRole.FREELANCER) setCategory('Freelance Consultant');
    else if (role === UserRole.BROKER) setCategory('Real Estate Broker / Channel Partner');
    else if (role === UserRole.STRUCTURAL_AUDITOR) setCategory('Structural Auditor');
    else if (role === UserRole.HOME_INTERIORS) setCategory('Home Interiors');
    else if (role === UserRole.HOME_SERVICES) setCategory('Home Services');
    else if (role === UserRole.PROPERTY_BAZAR) setCategory('Property Bazar');
    else setCategory('Developer / Client');
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const registrationData = {
      id: `reg-${Date.now()}`,
      fullName,
      email,
      password, // securely sent to storage (bcrypt representation in mock-database backend client-side)
      mobile,
      city,
      role: regRole,
      category: category || regRole,
      experience,
      charges: charges || 'As per quote',
      companyName,
      gstNumber,
      status: 'Pending Approval',
      created_at: new Date().toISOString()
    };

    await saveSubmission('registration', registrationData);
    setRegSuccessMsg(`Registration submitted for ${fullName} for Admin Approval. You can now login.`);
    
    // Reset states
    setFullName('');
    setEmail('');
    setPassword('');
    setMobile('');
    setCity('');
    setCharges('');
    setCompanyName('');
    setGstNumber('');
    setShowRegister(false);
    onBackToHome?.();
  };

  const RegistrationModal = () => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 my-8 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-3">
            {regRole && ROLE_SYMBOLS[regRole] && (
              <img 
                src={ROLE_SYMBOLS[regRole].img} 
                alt={regRole} 
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-orange-400 shadow-md shrink-0" 
              />
            )}
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Register Profile
              </h3>
              <p className="text-xs text-orange-600 font-bold">
                {regRole === UserRole.CLIENT ? 'Developer' : 
                 regRole === UserRole.VENDOR ? 'Vendor' : 
                 regRole === UserRole.PMC ? 'PMC / Project Management Consultant' : 
                 regRole === UserRole.LABOUR ? 'Labour/Sub Contractor' : 
                 regRole === UserRole.MATERIAL_SUPPLIER ? 'Material Supplier' : 
                 regRole === UserRole.JOB ? 'Job / Engineering Candidate' : 
                 regRole === UserRole.FREELANCER ? 'Freelancer' : 
                 regRole === UserRole.BROKER ? 'Brokers (Real Estate)' :
                 regRole === UserRole.STRUCTURAL_AUDITOR ? 'Structural Auditor' :
                 regRole === UserRole.HOME_INTERIORS ? 'Home Interiors' :
                 regRole === UserRole.HOME_SERVICES ? 'Home Services' :
                 regRole === UserRole.PROPERTY_BAZAR ? 'Property Bazar' : regRole}
              </p>
            </div>
          </div>
          <button onClick={() => setShowRegister(false)} className="text-gray-400 hover:text-gray-600">
            <X size={20}/>
          </button>
        </div>
        <form className="space-y-4 text-left" onSubmit={handleSubmitRegistration}>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
            <input 
              type="text" 
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" 
              placeholder="e.g. Rahul Sharma" 
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email ID *</label>
            <input 
              type="email" 
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" 
              placeholder="e.g. rahul@example.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              {regRole === UserRole.LABOUR || regRole === UserRole.JOB || regRole === UserRole.FREELANCER 
                ? 'Company / Practice Name (Optional)' 
                : regRole === UserRole.BROKER ? 'Broker Agency / Firm Name (Optional)' : 'Company Name *'}
            </label>
            <input 
              type="text" 
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" 
              placeholder={regRole === UserRole.PMC ? 'e.g. Apex PMC & Civil Audit Ltd' : regRole === UserRole.BROKER ? 'e.g. Prime Crest Real Estate Advisory' : 'e.g. Apex Engineering / Studio'} 
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              required={regRole !== UserRole.LABOUR && regRole !== UserRole.JOB && regRole !== UserRole.FREELANCER && regRole !== UserRole.BROKER}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              {regRole === UserRole.CLIENT ? 'Phone Number (Optional)' : 'Phone Number *'}
            </label>
            <input 
              type="tel" 
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" 
              placeholder="e.g. +91 98765-43210" 
              value={mobile}
              onChange={e => setMobile(e.target.value)}
              required={regRole !== UserRole.CLIENT} 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">City *</label>
            <input 
              type="text" 
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" 
              placeholder="e.g. Mumbai, Noida, Bengaluru" 
              value={city}
              onChange={e => setCity(e.target.value)}
              required 
            />
          </div>

          <div className="pt-2">
            <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white py-3 rounded-xl font-bold transition-all shadow-md active:scale-[0.98]">
              Submit Registration Live to Supabase
            </button>
            <p className="text-[10px] text-gray-500 text-center mt-2">
              By registering, your details will be synchronized instantly to your Supabase account.
            </p>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
          <Logo size="lg" />
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
            India's Leading Construction & Interior Marketplace
          </span>
        </div>

        {/* Ads Carousel */}
        <ServiceCarousel items={LANDING_ADS} autoPlayInterval={4000} />

        {/* Visitor Search & Open Resource Discovery Bar (No Login Required) */}
        <div className="mt-6 bg-white p-4 sm:p-5 rounded-2xl border border-orange-200 shadow-sm space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                Search Services, Engineers, Labours, Materials & Properties
              </h2>
              <p className="text-xs text-gray-500">
                Browse all marketplace resources and listings openly without login. Sign in only when you need to unlock contact details.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto shrink-0">
              <Lock size={11} /> Contacts Protected · Free Browse
            </span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchExplore?.(visitorSearch);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={visitorSearch}
                onChange={(e) => setVisitorSearch(e.target.value)}
                placeholder="Search category, mason, civil engineer, RMC, architect, structural audit, property..."
                className="w-full pl-10 pr-9 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 focus:bg-white focus:outline-none"
              />
              {visitorSearch && (
                <button
                  type="button"
                  onClick={() => setVisitorSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  title="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-black rounded-xl transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Search size={15} />
              <span>Explore Live Requests (No Login)</span>
            </button>
          </form>
        </div>

        {regSuccessMsg && (
          <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between">
            <span>{regSuccessMsg}</span>
            <button type="button" onClick={() => setRegSuccessMsg('')} className="text-emerald-700 underline ml-4">Dismiss</button>
          </div>
        )}

        {/* Prominent Our Services Button (Tap to open single-click full services directory pop-up) */}
        <div className="mt-6">
          <button
            onClick={() => setShowServicesModal(true)}
            className="w-full bg-gradient-to-r from-slate-950 via-neutral-900 to-orange-950 hover:from-black hover:to-orange-900 text-white p-4 sm:p-5 rounded-2xl shadow-md hover:shadow-xl transition-all border border-orange-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-orange-600/30 border border-orange-500/40 rounded-xl text-orange-400 group-hover:scale-110 transition-transform shrink-0">
                <Hammer size={24} />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                    Our Services Directory
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-orange-600 text-white uppercase tracking-wider">
                    Tap to Open All 150+ Categories
                  </span>
                </div>
                <p className="text-xs text-neutral-300 mt-0.5">
                  Single-click pop-up: Civil works, MEP, Architect, RMC Concrete, Consultants, Precast Factory, Coaching, Interior, Society & More
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-black px-4 py-2.5 rounded-xl transition-all shadow-sm shrink-0 self-start sm:self-center">
              <span>View All Services List</span>
              <ArrowRight size={14} />
            </div>
          </button>
        </div>

        <div className="space-y-8 mt-8 w-full">
          {/* Main Categories Section: Browse without login + Login & Register */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Marketplace Categories</h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Browse information and resources under any category without login. Sign in when you want to view contact details.
                </p>
              </div>
              <span className="text-xs font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200 shrink-0 self-start sm:self-auto">
                {HOMEPAGE_ROLE_ORDER.length} Categories
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {HOMEPAGE_ROLE_ORDER.filter((roleKey) => {
                const q = visitorSearch.trim().toLowerCase();
                if (!q) return true;
                const item = ROLE_SYMBOLS[roleKey];
                return (
                  item.label.toLowerCase().includes(q) ||
                  item.desc.toLowerCase().includes(q) ||
                  String(roleKey).toLowerCase().includes(q)
                );
              }).map((roleKey) => {
                const idx = HOMEPAGE_ROLE_ORDER.indexOf(roleKey);
                const item = ROLE_SYMBOLS[roleKey];
                return (
                  <div
                    key={roleKey}
                    className="bg-white rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 border border-gray-150 hover:border-orange-400 flex flex-col group relative overflow-hidden"
                  >
                    {/* Top section: Full-width image */}
                    <div
                      onClick={() => onBrowseRole ? onBrowseRole(roleKey as UserRole) : onSelect(roleKey as UserRole)}
                      className="w-full h-28 sm:h-40 lg:h-44 overflow-hidden bg-slate-100 relative cursor-pointer shrink-0 border-b border-gray-100"
                    >
                      <img 
                        src={item.img} 
                        alt={item.label} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-black/75 backdrop-blur-xs text-white text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-lg shadow-sm">
                        #{idx + 1}
                      </div>
                    </div>

                    {/* Bottom section: Title, description & Browse Resources button */}
                    <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                      <div
                        onClick={() => onBrowseRole ? onBrowseRole(roleKey as UserRole) : onSelect(roleKey as UserRole)}
                        className="cursor-pointer space-y-1"
                      >
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11px] sm:text-xs font-extrabold text-orange-600 shrink-0">
                            {idx + 1})
                          </span>
                          <h3 className="text-xs sm:text-sm md:text-base font-extrabold text-gray-900 leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
                            {item.label}
                          </h3>
                        </div>
                        <p className="text-[11px] sm:text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBrowseRole ? onBrowseRole(roleKey as UserRole) : onSelect(roleKey as UserRole)}
                        className="w-full py-2 px-2.5 sm:px-4 bg-slate-900 hover:bg-orange-600 text-white rounded-xl text-[11px] sm:text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                        title={`Browse ${item.label} resources without login (contacts hidden until login)`}
                      >
                        <Search size={12} className="shrink-0" />
                        <span className="truncate">Browse Resources</span>
                        <ArrowRight size={12} className="shrink-0" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Specialized Service Pages Section for All Users / Visitors */}
          <SpecializedServicePagesSection currentRole={null} onSelectRoleLogin={onSelect} className="mt-8" />

            {/* Market Rate Explorer Showcase */}
            <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <BarChart4 className="text-orange-600" size={20} />
                  Construction Market Rate Explorer
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  View real-time, verified average rates for labor services and construction materials across key geographic regions.
                </p>
              </div>
              <button 
                onClick={onOpenRateExplorer}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white rounded-xl text-xs font-black transition-all shadow-md active:scale-[0.98]"
              >
                <TrendingUp size={16} />
                Open Construction Market Rate Explorer
              </button>
            </div>

        </div>
      </div>
      
      <Footer />
      
      {showRegister && <RegistrationModal />}
      {showServicesModal && <OurServicesModal onClose={() => setShowServicesModal(false)} />}

      {/* Dedicated Service Page Modal: Brokers Point (Real Estate) */}
      {selectedServiceModal === 'brokersPoint' && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex flex-col items-center justify-start p-2 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-slate-50 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden border border-gray-200 my-auto max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white flex items-center justify-between sticky top-0 z-20 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-0.5 shadow-sm">
                  <img src={ROLE_SYMBOLS[UserRole.BROKER].img} alt="Brokers Point" className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
                    Brokers Point — Real Estate & Asset Mandates Service Page
                  </h2>
                  <p className="text-[11px] text-orange-100 font-medium">
                    Verified Residential & Commercial Properties, Society Redevelopment, Land JV & Brokerage Tools
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    setSelectedServiceModal(null);
                    onSelect(UserRole.BROKER);
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white text-orange-800 hover:bg-orange-50 rounded-xl text-xs font-black transition-all shadow-sm"
                >
                  <UserCircle size={15} />
                  <span>Login as Broker</span>
                </button>
                <button 
                  onClick={() => setSelectedServiceModal(null)}
                  className="p-2 bg-black/20 hover:bg-black/35 rounded-xl text-white transition-all active:scale-95"
                  title="Close Service Page"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
              <BrokersPoint />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-white border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span>Direct RERA real estate mandates with guaranteed escrow payout safety.</span>
              <button 
                onClick={() => {
                  setSelectedServiceModal(null);
                  onBackToHome?.();
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold transition-all"
              >
                Back to Homepage
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Service Page Modal: PMC (Project Management Consultancy) */}
      {selectedServiceModal === 'pmc' && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex flex-col items-center justify-start p-2 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-slate-50 w-full max-w-6xl rounded-3xl shadow-2xl overflow-hidden border border-gray-200 my-auto max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white flex items-center justify-between sticky top-0 z-20 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-0.5 shadow-sm">
                  <img src={ROLE_SYMBOLS[UserRole.PMC].img} alt="PMC" className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
                    PMC (Project Management Consultancy) & Quality Audit Service Page
                  </h2>
                  <p className="text-[11px] text-orange-100 font-medium">
                    Resident Civil Supervision, Concrete QA/QC, RA Bill Verification & Site Snagging Registers
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    setSelectedServiceModal(null);
                    onSelect(UserRole.PMC);
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white text-orange-800 hover:bg-orange-50 rounded-xl text-xs font-black transition-all shadow-sm"
                >
                  <UserCircle size={15} />
                  <span>Login as PMC</span>
                </button>
                <button 
                  onClick={() => setSelectedServiceModal(null)}
                  className="p-2 bg-black/20 hover:bg-black/35 rounded-xl text-white transition-all active:scale-95"
                  title="Close Service Page"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
              <PMCProfile />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-white border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span>Professional quality control & technical civil engineering auditing for high-rise buildings.</span>
              <button 
                onClick={() => {
                  setSelectedServiceModal(null);
                  onBackToHome?.();
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold transition-all"
              >
                Back to Homepage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 2. Main App Component
const App: React.FC = () => {
  const auth = useAuth();
  const [currentRole, setCurrentRole] = useState<UserRole | null>(() =>
    auth.user && auth.user.role !== 'SUPERADMIN' ? (auth.user.role as UserRole) : null
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'requests' | 'myPosting' | 'messages' | 'vendorProfile' | 'vendorRates' | 'quotation' | 'marketRates' | 'specializedServices'>('dashboard');
  const [guestBrowsing, setGuestBrowsing] = useState(false);
  const [guestBrowseRole, setGuestBrowseRole] = useState<UserRole | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [loginInitialMode, setLoginInitialMode] = useState<'login' | 'register'>('login');
  const [showSplash, setShowSplash] = useState(true);
  const [splashSecondsLeft, setSplashSecondsLeft] = useState(5);
  const prevUserIdRef = React.useRef<string | null>(auth.user?.id || null);

  const triggerSplash = () => {
    setSplashSecondsLeft(5);
    setShowSplash(true);
  };

  useEffect(() => {
    if (!showSplash) return;
    const interval = setInterval(() => {
      setSplashSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowSplash(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showSplash]);

  const [loginRole, setLoginRole] = useState<UserRole | null>(null);

  const openLogin = (mode: 'login' | 'register' = 'login', role?: UserRole) => {
    setLoginInitialMode(mode);
    setLoginRole(role || null);
    setShowLogin(true);
  };

  useEffect(() => {
    const onRequireLogin = (ev: Event) => {
      const detail = (ev as CustomEvent<{ role?: UserRole | null; mode?: 'login' | 'register' }>).detail || {};
      openLogin(detail.mode || 'login', detail.role || guestBrowseRole || currentRole || undefined);
    };
    window.addEventListener('cm-require-login', onRequireLogin);
    return () => window.removeEventListener('cm-require-login', onRequireLogin);
  }, [guestBrowseRole, currentRole]);

  const enterGuestBrowse = (
    role?: UserRole | null,
    targetTab: 'dashboard' | 'requests' | 'specializedServices' = 'dashboard',
    initialQuery?: string
  ) => {
    if (typeof initialQuery === 'string') {
      setSearchQuery(initialQuery);
    }
    setGuestBrowseRole(role ?? null);
    setGuestBrowsing(true);
    setActiveTab(targetTab);
    setSidebarOpen(false);
  };

  const exitToAllCategories = () => {
    setShowLogin(false);
    setSidebarOpen(false);
    setDirectoryOpen(false);
    setActiveTab('dashboard');
    setGuestBrowsing(false);
    setGuestBrowseRole(null);
  };

  const handleLogout = () => {
    setShowLogin(false);
    setSidebarOpen(false);
    setDirectoryOpen(false);
    setActiveTab('dashboard');
    setCurrentRole(null);
    setGuestBrowsing(false);
    setGuestBrowseRole(null);
    auth.logout();
    triggerSplash();
  };
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('const_mart_local_chat_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) return parsed as ChatMessage[];
      }
    } catch {}
    return INITIAL_MESSAGES;
  });

  // Load chat history from database (Supabase submissions via bookings fallback) and keep in sync
  useEffect(() => {
    const loadRemoteChat = async () => {
      try {
        const submissions = await fetchAllSubmissions();
        const remoteChats = submissions
          .filter((s: any) => s.type === 'chat_message' && s.data)
          .map((s: any) => s.data as ChatMessage);
        if (remoteChats.length) {
          setMessages((prev) => {
            const byId = new Map<string, ChatMessage>();
            [...prev, ...remoteChats].forEach((m) => byId.set(m.id, m));
            const merged = Array.from(byId.values()).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
            try { localStorage.setItem('const_mart_local_chat_messages', JSON.stringify(merged)); } catch {}
            return merged;
          });
        }
      } catch {}
    };
    loadRemoteChat();
    // Poll for new messages every 4s so chat syncs across devices without manual refresh
    const interval = setInterval(loadRemoteChat, 4000);
    return () => clearInterval(interval);
  }, []);

  // Persist messages to localStorage on every change (so refresh never loses pending messages)
  useEffect(() => {
    try { localStorage.setItem('const_mart_local_chat_messages', JSON.stringify(messages)); } catch {}
  }, [messages]);

  // Unread chat count — only messages not sent by current user and newer than last time chat was opened
  const [chatLastReadAt, setChatLastReadAt] = useState<string>(() => {
    try { return localStorage.getItem('cm_chat_last_read') || ''; } catch { return ''; }
  });
  useEffect(() => {
    if (activeTab === 'messages') {
      const now = new Date().toISOString();
      try { localStorage.setItem('cm_chat_last_read', now); } catch {}
      setChatLastReadAt(now);
    }
  }, [activeTab]);
  const unreadCount = React.useMemo(() => {
    if (!messages.length) return 0;
    const last = chatLastReadAt ? new Date(chatLastReadAt).getTime() : 0;
    const currentUserId = (auth as any)?.user?.id;
    return messages.filter((m) => {
      const isMe =
        m.senderId === currentUserId ||
        m.senderId === 'user' ||
        m.senderRole?.toUpperCase() === String(currentRole || '').toUpperCase() ||
        (String(currentRole) === UserRole.CLIENT && m.senderRole === 'Client');
      if (isMe) return false;
      const isForMe =
        m.recipientId === currentUserId ||
        m.conversationId === currentUserId ||
        (!m.recipientId && !m.conversationId && (m.senderRole === 'Admin' || m.senderRole === 'System'));
      if (!isForMe) return false;
      if (!chatLastReadAt) return true;
      return new Date(m.timestamp).getTime() > last;
    }).length;
  }, [messages, chatLastReadAt, (auth as any)?.user?.id, currentRole]);

  const [vendors, setVendors] = useState<Vendor[]>(MOCK_VENDORS_DATA);
  const [activityRates, setActivityRates] = useState<ActivityRate[]>(INITIAL_ACTIVITY_RATES);
  const [materialRates, setMaterialRates] = useState<MaterialRate[]>(INITIAL_MATERIAL_RATES);
  const [isRateExplorerOpen, setIsRateExplorerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesHeight, setServicesHeight] = useState<number>(100);

  // Shared state for Material Supplier bookings
  const [supplierBookings, setSupplierBookings] = useState<any[]>(() => {
    const saved = localStorage.getItem('construction_mart_supplier_bookings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [
      { id: 'b-init-1', name: 'Ramesh Pujari', workType: 'Cement Loading & Stacking', helpersCount: 2, reportingTime: 'Started 2 hours ago', cost: 1100, status: 'Active' }
    ];
  });

  // Sync state to local storage and Supabase on change
  useEffect(() => {
    localStorage.setItem('construction_mart_supplier_bookings', JSON.stringify(supplierBookings));
    
    // Save/upsert each booking to Supabase
    const syncToSupabase = async () => {
      for (const booking of supplierBookings) {
        await saveBooking(booking.id, 'supplier', booking.status, booking);
      }
    };
    syncToSupabase();
  }, [supplierBookings]);

  // Load bookings from Supabase on component mount
  useEffect(() => {
    const loadSupabaseSupplierBookings = async () => {
      const records = await fetchAllBookings();
      const supplierRecords = records
        .filter(r => r.booking_type === 'supplier')
        .map(r => r.details);
      
      if (supplierRecords.length > 0) {
        setSupplierBookings(supplierRecords);
        localStorage.setItem('construction_mart_supplier_bookings', JSON.stringify(supplierRecords));
      }
    };
    loadSupabaseSupplierBookings();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('construction_mart_supplier_bookings');
    if (saved) {
      try {
        setSupplierBookings(JSON.parse(saved));
      } catch (e) {}
    }
  }, [currentRole]);

  const handleConfirmSupplierBooking = (bookingId: string) => {
    if (!auth.user) {
      openLogin('login', guestBrowseRole || currentRole || UserRole.LABOUR);
      return;
    }
    setSupplierBookings(prev => {
      const updated = prev.map(b => b.id === bookingId ? { ...b, status: 'Confirmed' } : b);
      localStorage.setItem('construction_mart_supplier_bookings', JSON.stringify(updated));
      return updated;
    });
    setActionFeedback('Instant booking confirmed! Notification alert sent back to material supplier.');
  };

  // Dynamic Active Instant Labour Requests from database (Work Project posts)
  const [labourRequests, setLabourRequests] = useState<WorkRequest[]>([]);
  useEffect(() => {
    const loadLabourRequests = async () => {
      let items: WorkRequest[] = [];
      try {
        items = listLocalWorkRequests();
      } catch (e) {
        items = [];
      }
      try {
        const remote = await fetchAllSubmissions();
        const remoteReqs: WorkRequest[] = remote
          .filter((s: any) => s.type === 'work_request' && s.data)
          .map((s: any) => ({ ...s.data, created_at: s.data.created_at || s.created_at }));
        const byId = new Map<string, WorkRequest>();
        [...items, ...remoteReqs].forEach((r: any) => {
          const existing = byId.get(r.id);
          if (!existing || new Date((r as any).updated_at || r.created_at) > new Date((existing as any).updated_at || existing.created_at)) {
            byId.set(r.id, r);
          }
        });
        items = Array.from(byId.values());
      } catch (e) {
        // offline — local copy is enough
      }
      items = items.filter((r) => r.kind === 'project' && r.status === 'Open')
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      setLabourRequests(items);
    };
    loadLabourRequests();
    const onStorage = () => loadLabourRequests();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onStorage);
    const interval = setInterval(loadLabourRequests, 3000);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onStorage);
      clearInterval(interval);
    };
  }, []);
  
  // Apply to labour request (role + start date)
  const [applyReq, setApplyReq] = useState<WorkRequest | null>(null);
  const [applyProfession, setApplyProfession] = useState('');
  const [applyStartDate, setApplyStartDate] = useState('');

  // New Project State (Client only)
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  // Support & About Modals
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  // Client Requires (Vendor page) state
  const [showClientRequiresModal, setShowClientRequiresModal] = useState(false);
  const [selectedRequesterType, setSelectedRequesterType] = useState<'Client' | 'Contractor'>('Client');
  const [selectedReqCategory, setSelectedReqCategory] = useState<'Labours' | 'Materials' | 'Staff'>('Labours');
  const [showClientRequiresDropdown, setShowClientRequiresDropdown] = useState(false);
  const [showContractorRequiresDropdown, setShowContractorRequiresDropdown] = useState(false);
  const [clientReqs, setClientReqs] = useState<ClientRequirement[]>(INITIAL_CLIENT_REQUIREMENTS);
  const [biddingReqId, setBiddingReqId] = useState<string | null>(null);
  const [bidPrice, setBidPrice] = useState('');
  const [bidMessage, setBidMessage] = useState('');

  // Payment State
  const [selectedProjectForPayment, setSelectedProjectForPayment] = useState<Project | null>(null);

  // Open Site Vacancies filters (Construction & Engineering Staff)
  const [vacancyPostFilter, setVacancyPostFilter] = useState<string>('ALL');
  const [vacancyExpFilter, setVacancyExpFilter] = useState<string>('ALL');
  const [vacancySalaryFilter, setVacancySalaryFilter] = useState<string>('ALL');

  const vacancyPostOptions = Array.from(new Set(OPEN_SITE_VACANCIES.map((v) => v.postCategory)));
  const filteredVacancies = OPEN_SITE_VACANCIES.filter((job) => {
    if (vacancyPostFilter !== 'ALL' && job.postCategory !== vacancyPostFilter) {
      return false;
    }
    if (vacancyExpFilter !== 'ALL') {
      if (vacancyExpFilter === '0-1' && job.minExp > 1) return false;
      if (vacancyExpFilter === '1-3' && (job.maxExp < 1 || job.minExp > 3)) return false;
      if (vacancyExpFilter === '3-5' && (job.maxExp < 3 || job.minExp > 5)) return false;
      if (vacancyExpFilter === '5+' && job.maxExp < 5) return false;
    }
    if (vacancySalaryFilter !== 'ALL') {
      if (vacancySalaryFilter === '0-25000' && job.salaryMin > 25000) return false;
      if (vacancySalaryFilter === '25000-40000' && (job.salaryMax < 25000 || job.salaryMin > 40000)) return false;
      if (vacancySalaryFilter === '40000-60000' && (job.salaryMax < 40000 || job.salaryMin > 60000)) return false;
      if (vacancySalaryFilter === '60000+' && job.salaryMax < 60000) return false;
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const hay = `${job.title} ${job.postCategory} ${job.company} ${job.location} ${job.experience}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Filter projects based on search query
  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter requirements based on selectedRequesterType and selectedReqCategory
  const filteredReqs = clientReqs.filter(req => {
    const reqType = req.requesterType || 'Client';
    const reqCat = req.reqCategory || (req.title.toLowerCase().includes('cement') || req.title.toLowerCase().includes('brick') || req.title.toLowerCase().includes('steel') || req.title.toLowerCase().includes('concrete') ? 'Materials' : (req.title.toLowerCase().includes('engineer') || req.title.toLowerCase().includes('safety') || req.title.toLowerCase().includes('surveyor') || req.title.toLowerCase().includes('staff') ? 'Staff' : 'Labours'));
    return reqType === selectedRequesterType && reqCat === selectedReqCategory;
  });

  // Derive the active dashboard role from the logged-in user and preserve guest context on in-place login
  useEffect(() => {
    if (!auth.ready) return;
    const currentId = auth.user?.id || null;
    const changed = prevUserIdRef.current !== currentId;
    prevUserIdRef.current = currentId;

    if (auth.user && auth.user.role !== 'SUPERADMIN') {
      const preserveInPlace = guestBrowsing || showLogin;
      setCurrentRole((prev) => guestBrowseRole || prev || (auth.user?.role as UserRole));
      setGuestBrowsing(false);
      setGuestBrowseRole(null);
      setShowLogin(false);
      if (changed && !preserveInPlace) {
        triggerSplash();
      }
    } else if (!auth.user) {
      setCurrentRole(null);
      setShowLogin(false);
      if (changed) {
        triggerSplash();
      }
    }
  }, [auth.user, auth.ready]);

  // Navigation Logic
  const goBack = () => {
    if (activeTab !== 'dashboard') {
      setActiveTab('dashboard');
    } else if (!auth.user && guestBrowsing) {
      exitToAllCategories();
    } else {
      handleLogout();
    }
  };
  
  const goForward = () => {
    // No op for demo
  };

  const handlePaymentSuccess = (projectId: string) => {
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, paymentStatus: PaymentStatus.PAID, status: 'In Progress' } : p
    ));
    setSelectedProjectForPayment(null);
  };

  const handleAssignVendor = (projectId: string, vendor: Vendor) => {
    // 1. Update Project
    const updatedProject = projects.find(p => p.id === projectId);
    setProjects(projects.map(p => 
      p.id === projectId ? { ...p, vendorName: vendor.name, status: 'In Progress' } : p
    ));

    // 2. Send Message to Client
    const currentUserIdForMsg = (auth as any)?.user?.id || 'user';
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'admin',
      senderName: 'Admin Panel',
      senderRole: 'Admin',
      text: `Good news! We have assigned '${vendor.name}' to your project '${updatedProject?.title}'. They will contact you shortly.`,
      timestamp: new Date().toISOString(),
      projectId: projectId,
      recipientId: currentUserIdForMsg,
      conversationId: currentUserIdForMsg,
    };
    setMessages(prev => [...prev, newMessage]);
    saveSubmission('chat_message', newMessage).catch(() => {});
  };

  const handleSendMessage = (text: string, peer?: { id: string; name: string; role: string }) => {
    const currentUserId = (auth as any)?.user?.id || 'user';
    const senderName = (auth as any)?.user?.name || (currentRole === UserRole.CLIENT ? 'You' : currentRole!);
    // Use actual role string so isMe / filtering works for all roles (PMC, LABOUR, BROKER, etc.)
    const senderRole = currentRole ? String(currentRole) : 'Client';
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUserId,
      senderName: senderName,
      senderRole: senderRole,
      text: text,
      timestamp: new Date().toISOString(),
      recipientId: peer?.id,
      recipientName: peer?.name,
      recipientRole: peer?.role,
      conversationId: peer?.id,
    };
    setMessages(prev => [...prev, newMsg]);
    saveSubmission('chat_message', newMsg).catch(() => {});
  };

  // 10-second intro splash screen before showing the home screen
  if (showSplash) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12 select-none relative overflow-hidden">
        <div className="flex flex-col items-center text-center max-w-xl w-full animate-in fade-in zoom-in-95 duration-500">
          <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center mb-6">
            <img
              src={LOGO_IMAGE_PATH}
              alt="Construction Mart SHK Emblem"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-none mt-2">
            <span className="text-[#333333]">constructionmart</span>
            <span className="text-[#D97236]">shk</span>
            <span className="text-[#333333]">.com</span>
          </h1>

          <p className="mt-5 text-[#3A3A3A] text-base sm:text-xl md:text-[22px] font-normal leading-snug max-w-md">
            The most trusted marketplace for construction and interior renovation needs.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 w-48">
            <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D97236] transition-all duration-1000 ease-linear"
                style={{ width: `${((5 - splashSecondsLeft) / 5) * 100}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => setShowSplash(false)}
              className="text-xs font-medium text-neutral-400 hover:text-neutral-700 transition-colors tabular-nums"
            >
              Entering in {splashSecondsLeft}s · Skip
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Auth gate: loading, then super admin console or the marketplace home.
  // Guests land on the RoleSelection home page first (sliders + role cards), not the login form.
  if (!auth.ready) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-orange-600" size={32} />
          <span className="text-sm font-semibold text-gray-400">Loading Construction Mart SHK...</span>
        </div>
      </div>
    );
  }
  if (auth.user?.role === 'SUPERADMIN') {
    return <SuperAdminPanel onLogout={handleLogout} />;
  }

  // Reusable overlays (rate explorer drawer + login modal) shown for guests and logged-in users alike.
  const rateExplorerDrawer = isRateExplorerOpen && (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out"
          onClick={() => setIsRateExplorerOpen(false)}
        />
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-3xl transform transition-transform duration-300 ease-in-out">
            <div className="flex h-full flex-col bg-white shadow-2xl overflow-hidden rounded-l-3xl border-l border-gray-100 animate-in slide-in-from-right duration-300">
              <div className="px-6 py-5 bg-gradient-to-r from-orange-600 to-orange-500 text-white flex items-center justify-between sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                  <TrendingUp size={24} className="text-white animate-pulse" />
                  <div>
                    <h2 className="text-lg font-black tracking-tight" id="slide-over-title">Construction Market Rate Explorer</h2>
                    <p className="text-[10px] text-orange-100 font-bold uppercase tracking-wider">Live Regional Pricing Directory</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsRateExplorerOpen(false)}
                  className="p-2 bg-white/10 hover:bg-white/20 active:scale-95 rounded-xl text-white transition-all"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50 custom-scrollbar">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
                  <RateExplorer activityRates={activityRates} materialRates={materialRates} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const loginModal = showLogin && !auth.user && (
    <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto">
      <div className="min-h-full flex items-center justify-center p-4 sm:p-6 py-10">
        <AuthScreen
          onClose={() => {
            setShowLogin(false);
            setLoginRole(null);
          }}
          initialMode={loginInitialMode}
          initialRole={loginRole}
        />
      </div>
    </div>
  );

  // Guests who haven't entered Guest Browse Mode yet land on RoleSelection home page.
  if (!auth.user && !guestBrowsing) {
    return (
      <>
        <RoleSelection
          onSelect={(role) => openLogin('login', role)}
          onBrowseRole={(role) => enterGuestBrowse(role, 'dashboard')}
          onSearchExplore={(q) => enterGuestBrowse(null, 'requests', q)}
          activityRates={activityRates}
          materialRates={materialRates}
          onOpenRateExplorer={() => setIsRateExplorerOpen(true)}
          onRegister={(role) => openLogin('register', role)}
          onBackToHome={triggerSplash}
        />
        {rateExplorerDrawer}
        {loginModal}
        <ContactRevealModal />
      </>
    );
  }

  const effectiveRole = currentRole || guestBrowseRole;

  return (
    <>
        <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100 w-full">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg lg:hidden shrink-0"
            >
              <Menu size={22} />
            </button>
            
            {/* Nav Controls */}
            <div className="hidden lg:flex items-center gap-1 text-gray-400 shrink-0">
               <button onClick={goBack} className="p-1 hover:text-gray-700 hover:bg-gray-100 rounded"><ChevronLeft size={20}/></button>
               <button onClick={goForward} className="p-1 hover:text-gray-700 hover:bg-gray-100 rounded"><ChevronRight size={20}/></button>
            </div>

            <div className="flex items-center min-w-0 cursor-pointer" onClick={() => (auth.user ? handleLogout() : exitToAllCategories())} title={auth.user ? "Logout" : "All Categories"}>
              <Logo size="sm" />
            </div>

            {!auth.user && (
              <button
                type="button"
                onClick={exitToAllCategories}
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-orange-600 bg-gray-100 hover:bg-orange-50 px-2.5 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft size={14} /> All Categories
              </button>
            )}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:block flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search resources, workers, engineers, listings..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm shrink-0">
               <img src={`https://picsum.photos/seed/${effectiveRole || 'guest'}/100/100`} alt="Avatar" className="w-full h-full object-cover" />
            </div>

            {/* Login / Sign Up (guest) or Logout */}
            {auth.user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 px-2.5 sm:px-3 py-1.5 rounded-full transition-colors border border-gray-200 shrink-0 whitespace-nowrap"
                title="Logout"
              >
                <LogOut size={16} />
                <span className="text-xs font-bold">Logout</span>
              </button>
            ) : (
              <button
                onClick={() => openLogin('login', effectiveRole || undefined)}
                className="flex items-center gap-1.5 text-white bg-orange-600 hover:bg-orange-700 px-3 sm:px-3.5 py-1.5 rounded-full transition-colors shadow-xs shrink-0 whitespace-nowrap cursor-pointer"
                title="Login / Sign Up to View Contacts"
              >
                <Lock size={14} />
                <span className="text-xs font-bold">Login to Unlock Contacts</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3 border-t border-gray-50">
           <div className="relative mt-3">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
             <input 
               type="text" 
               placeholder="Search resources, workers, listings..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:bg-white focus:outline-none transition-all text-sm"
             />
           </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar - Desktop & Mobile Drawer */}
        <aside 
          className={`
            fixed lg:sticky top-0 lg:top-16 left-0 z-40 h-[100dvh] lg:h-[calc(100dvh-4rem)] w-72 sm:w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto overflow-x-hidden custom-scrollbar
            ${sidebarOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full lg:translate-x-0'}
          `}
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="h-full flex flex-col min-h-full">
            {/* Top section: Close (X) button - sticky top */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-end shrink-0 shadow-xs lg:hidden">
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close sidebar"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Middle section: All menu items (flex-1 and scrollable with pb-[80px]) */}
            <nav 
              className="flex-1 p-4 space-y-1 pb-[80px] overflow-y-auto overflow-x-hidden custom-scrollbar"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {!auth.user && (
                <button
                  onClick={exitToAllCategories}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer mb-2"
                >
                  <ChevronLeft size={16} />
                  All {HOMEPAGE_ROLE_ORDER.length} Categories
                </button>
              )}

              <button 
                onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'dashboard' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <LayoutDashboard size={20} />
                Dashboard
              </button>

              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Marketplace
              </div>
              <button 
                onClick={() => { setActiveTab('requests'); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'requests' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Search size={20} />
                Find
              </button>
              <button 
                onClick={() => {
                  setSidebarOpen(false);
                  if (!auth.user) { openLogin('login', effectiveRole || undefined); return; }
                  setActiveTab('myPosting');
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'myPosting' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <FileText size={20} />
                <span>My Posting</span>
                {!auth.user && <Lock size={13} className="ml-auto text-gray-400" />}
              </button>

              <button 
                onClick={() => {
                  setSidebarOpen(false);
                  if (!auth.user) { openLogin('login', effectiveRole || undefined); return; }
                  setActiveTab('messages');
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'messages' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <MessageSquare size={20} />
                <span>Chat Window</span>
                {!auth.user ? (
                  <Lock size={13} className="ml-auto text-gray-400" />
                ) : unreadCount > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => { setActiveTab('specializedServices'); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'specializedServices' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Sparkles size={20} className="text-orange-600" />
                Specialized Services
                <span className="ml-auto text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                  Open
                </span>
              </button>

              {effectiveRole === UserRole.VENDOR && (
                <>
                  <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Vendor Workspace
                  </div>
                  <button 
                    onClick={() => {
                      setSidebarOpen(false);
                      if (!auth.user) { openLogin('login', UserRole.VENDOR); return; }
                      setActiveTab('quotation');
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'quotation' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Calculator size={20} />
                    <span>Estimations</span>
                    {!auth.user && <Lock size={13} className="ml-auto text-gray-400" />}
                  </button>
                </>
              )}
              
              <div className="pt-4 pb-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Settings & Support
              </div>

              <button 
                onClick={() => { setIsRateExplorerOpen(true); setSidebarOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-orange-600 transition-colors cursor-pointer"
                id="sidebar-rate-explorer-btn"
              >
                <TrendingUp size={20} className="text-orange-600" />
                Construction Market Rate Explorer
              </button>
              
              <button 
                onClick={() => {
                  setSidebarOpen(false);
                  if (!auth.user) { openLogin('login', effectiveRole || undefined); return; }
                  setActiveTab('profile');
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeTab === 'profile' ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <User size={20} />
                <span>Profile</span>
                {!auth.user && <Lock size={13} className="ml-auto text-gray-400" />}
              </button>
              
              <button 
                onClick={() => { setShowSupportModal(true); setSidebarOpen(false); }} 
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <HelpCircle size={20} />
                Customer Support
              </button>
              <button 
                onClick={() => { setShowAboutModal(true); setSidebarOpen(false); }} 
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Info size={20} />
                About Us
              </button>
            </nav>

            {/* Bottom section: Sign Out when logged in, Sign In when browsing as guest */}
            <div className="sticky bottom-0 z-20 bg-white border-t border-gray-150 p-4 shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
              {auth.user ? (
                <button 
                  onClick={() => { setSidebarOpen(false); handleLogout(); }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm text-red-600 font-bold hover:bg-red-50 active:bg-red-100 rounded-xl transition-all border border-red-200 bg-red-50/50 cursor-pointer shadow-xs"
                  title="Sign Out / Logout"
                >
                  <LogOut size={17} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button 
                  onClick={() => { setSidebarOpen(false); openLogin('login', effectiveRole || undefined); }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm text-white font-bold bg-orange-600 hover:bg-orange-700 active:bg-orange-800 rounded-xl transition-all cursor-pointer shadow-xs"
                  title="Sign In to Unlock Contacts"
                >
                  <LogIn size={17} />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 lg:hidden transition-opacity cursor-pointer"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar backdrop"
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {!auth.user && (
            <div className="mb-5 bg-orange-50 border border-orange-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-orange-900 font-medium">
                <Lock size={15} className="text-orange-600 shrink-0" />
                <span>
                  <strong>Guest Browse Mode:</strong> All project resources, catalogs, rates & listings are visible without login. Contact details stay hidden until you sign in.
                </span>
              </div>
              <button
                type="button"
                onClick={() => openLogin('login', effectiveRole || undefined)}
                className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
              >
                Login to View Contacts
              </button>
            </div>
          )}

          {actionFeedback && (
            <div className="mb-5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3 text-xs font-bold flex items-center justify-between">
              <span>{actionFeedback}</span>
              <button type="button" onClick={() => setActionFeedback(null)} className="text-emerald-700 underline ml-4">Dismiss</button>
            </div>
          )}

          {activeTab === 'requests' && (
            <RequestsView
              mode="all"
              initialSearchQuery={searchQuery}
              onPostVacancy={() => (auth.user ? setShowNewProjectModal(true) : openLogin('login', effectiveRole || undefined))}
            />
          )}
          {activeTab === 'myPosting' && auth.user && <MyPosting />}
          {activeTab === 'specializedServices' && (
            <div className="space-y-6">
              <SpecializedServicePagesSection currentRole={effectiveRole} />
            </div>
          )}

          {activeTab === 'messages' && auth.user && effectiveRole && (
             <ChatWindow 
               currentUserRole={effectiveRole} 
               messages={messages} 
               onSendMessage={handleSendMessage} 
             />
          )}

          {activeTab === 'profile' && auth.user && (
            <div className="space-y-6">
              {effectiveRole === UserRole.CLIENT && <ClientProfile />}
              {effectiveRole === UserRole.VENDOR && <VendorProfile />}
              {effectiveRole === UserRole.PMC && <PMCProfile />}
              {effectiveRole === UserRole.LABOUR && <LabourProfile />}
              {effectiveRole === UserRole.MATERIAL_SUPPLIER && <SupplierProfile />}
              {effectiveRole === UserRole.JOB && <JobProfile />}
              {effectiveRole === UserRole.FREELANCER && <FreelancerProfile />}
              {effectiveRole === UserRole.BROKER && <BrokerProfile />}
            </div>
          )}

          {activeTab === 'vendorProfile' && auth.user && effectiveRole === UserRole.VENDOR && (
            <div className="space-y-6">
              <VendorProfileForm 
                vendor={vendors[0]} 
                onUpdate={(updated) => setVendors(prev => prev.map(v => v.id === updated.id ? updated : v))} 
              />
              <AIAssistant mode="vendor" />
            </div>
          )}

          {activeTab === 'quotation' && auth.user && effectiveRole === UserRole.VENDOR && (
            <QuotationGenerator 
              vendor={vendors[0]}
              projects={projects}
              activityRates={activityRates}
              materialRates={materialRates}
            />
          )}

          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Carousel Showcase */}
              <ServiceCarousel items={effectiveRole === UserRole.JOB ? JOB_VACANCIES_SLIDES : !effectiveRole ? LANDING_ADS : undefined} />

              {/* Welcome Section */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {effectiveRole ? (
                      <>{auth.user ? 'Welcome back, ' : 'Browsing: '}{
                        auth.user?.name
                          ? auth.user.name.replace(/\s*\([^)]*\)\s*$/, '')
                          : effectiveRole === UserRole.CLIENT ? 'Developer / Builder' : 
                            effectiveRole === UserRole.VENDOR ? 'Vendor / Contractor' : 
                            effectiveRole === UserRole.PMC ? 'PMC / Site Quality Consultant' :
                            effectiveRole === UserRole.LABOUR ? 'Skilled Worker & Labour' : 
                            effectiveRole === UserRole.MATERIAL_SUPPLIER ? 'Material Supplier' :
                            effectiveRole === UserRole.JOB ? 'Construction & Engineering Staff' :
                            effectiveRole === UserRole.FREELANCER ? 'Freelance Consultant' : 
                            effectiveRole === UserRole.BROKER ? 'Real Estate Broker' :
                            effectiveRole === UserRole.CHANNEL_PARTNER ? 'Channel Partner' :
                            effectiveRole === UserRole.MEP ? 'MEP Staff & Labour Specialist' :
                            effectiveRole === UserRole.ARCHITECT ? 'Architect' :
                            effectiveRole === UserRole.RMC ? 'RMC Plant / Staff Specialist' :
                            effectiveRole === UserRole.CONSULTANT ? 'Consultant' :
                            effectiveRole === UserRole.CONSTRUCTION_FACTORY ? 'Construction Materials Factory' :
                            effectiveRole === UserRole.CIVIL_COACHING ? 'Civil Engg & Architectural Courses' :
                            effectiveRole === UserRole.INVESTOR ? 'Investor / Finance Partner' :
                            effectiveRole === UserRole.SOCIETY_REDEVELOPMENT ? 'Redevelopment projects' :
                            effectiveRole === UserRole.LAND_OWNER ? 'Land / Plot Owner' :
                            effectiveRole === UserRole.SOCIETY_MAINTENANCE ? 'Society Maintenance' :
                            effectiveRole === UserRole.EXHIBITIONS ? 'Civil Engg and Architectural Exhibitions' :
                            effectiveRole === UserRole.LEGAL_LIAISON ? 'Legal & Liaison Consultants' :
                            effectiveRole === UserRole.BUILDING_AUDIT ? 'Building Audit & Material Testing' :
                            effectiveRole === UserRole.STRUCTURAL_AUDITOR ? 'Structural Auditor' :
                            effectiveRole === UserRole.HOME_INTERIORS ? 'Home Interiors' :
                            effectiveRole === UserRole.HOME_SERVICES ? 'Home Services' :
                            effectiveRole === UserRole.PROPERTY_BAZAR ? 'Property Bazar' : 'User'
                      }</>
                    ) : (
                      <>Welcome to Construction Mart SHK</>
                    )}
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">
                    {auth.user
                      ? "Here is what's happening with your projects today."
                      : "All listings, services, rates and technical details are open to browse. Login to reveal contact numbers and connect directly."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Style block for animations */}
                  <style>{`
                    @keyframes custom-buzz {
                      0%, 100% { transform: rotate(0deg) scale(1); }
                      12%, 36%, 60%, 84% { transform: rotate(-3deg) scale(1.03); }
                      24%, 48%, 72%, 96% { transform: rotate(3deg) scale(1.03); }
                    }
                    .animate-custom-buzz {
                      animation: custom-buzz 1.5s ease-in-out infinite;
                    }
                  `}</style>

                  {/* Buzzing Client Requires Button */}
                  {(effectiveRole === UserRole.VENDOR || 
                    effectiveRole === UserRole.LABOUR || 
                    effectiveRole === UserRole.MATERIAL_SUPPLIER || 
                    effectiveRole === UserRole.JOB ||
                    effectiveRole === UserRole.FREELANCER) && (
                    <div className="relative">
                      <button 
                        onClick={() => {
                          setShowClientRequiresDropdown(!showClientRequiresDropdown);
                          setShowContractorRequiresDropdown(false);
                        }}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 via-orange-500 to-rose-600 text-white px-5 py-2.5 rounded-lg hover:from-rose-600 hover:to-orange-600 transition-all font-black shadow-md shadow-rose-200 animate-custom-buzz relative"
                      >
                        <Bell className="animate-bounce" size={18} />
                        Developer Requires
                        <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-5 w-5 bg-red-600 text-[10px] font-black text-white items-center justify-center border border-white">
                            {clientReqs.filter(r => (r.requesterType || 'Client') === 'Client' && r.status === 'Open').length}
                          </span>
                        </span>
                      </button>

                      {showClientRequiresDropdown && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-150 rounded-xl shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150 overflow-hidden">
                          <div className="p-2 bg-rose-50 border-b border-rose-100 text-[10px] font-black text-rose-800 uppercase tracking-wider text-center">
                            Select Option
                          </div>
                          <button
                            onClick={() => {
                              setSelectedRequesterType('Client');
                              setSelectedReqCategory('Labours');
                              setShowClientRequiresModal(true);
                              setShowClientRequiresDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-rose-50 hover:text-rose-700 flex items-center gap-2 transition-colors"
                          >
                            👷 1) Labours Needed
                          </button>
                          <button
                            onClick={() => {
                              setSelectedRequesterType('Client');
                              setSelectedReqCategory('Materials');
                              setShowClientRequiresModal(true);
                              setShowClientRequiresDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-rose-50 hover:text-rose-700 flex items-center gap-2 transition-colors border-t border-gray-100"
                          >
                            📦 2) Materials Needed
                          </button>
                          {effectiveRole === UserRole.JOB && (
                            <button
                              onClick={() => {
                                setSelectedRequesterType('Client');
                                setSelectedReqCategory('Staff');
                                setShowClientRequiresModal(true);
                                setShowClientRequiresDropdown(false);
                              }}
                              className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-rose-50 hover:text-rose-700 flex items-center gap-2 transition-colors border-t border-gray-100"
                            >
                              📐 3) Staff Needed
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Buzzing Contractor Requires Button */}
                  {(effectiveRole === UserRole.LABOUR || 
                    effectiveRole === UserRole.MATERIAL_SUPPLIER || 
                    effectiveRole === UserRole.JOB) && (
                    <div className="relative">
                      <button 
                        onClick={() => {
                          setShowContractorRequiresDropdown(!showContractorRequiresDropdown);
                          setShowClientRequiresDropdown(false);
                        }}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-indigo-600 text-white px-5 py-2.5 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all font-black shadow-md shadow-blue-200 animate-custom-buzz relative"
                      >
                        <Bell className="animate-bounce" size={18} />
                        Contractor Requires
                        <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-5 w-5 bg-blue-600 text-[10px] font-black text-white items-center justify-center border border-white">
                            {clientReqs.filter(r => r.requesterType === 'Contractor' && r.status === 'Open').length}
                          </span>
                        </span>
                      </button>

                      {showContractorRequiresDropdown && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-150 rounded-xl shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150 overflow-hidden">
                          <div className="p-2 bg-blue-50 border-b border-blue-100 text-[10px] font-black text-blue-800 uppercase tracking-wider text-center">
                            Select Option
                          </div>
                          <button
                            onClick={() => {
                              setSelectedRequesterType('Contractor');
                              setSelectedReqCategory('Labours');
                              setShowClientRequiresModal(true);
                              setShowContractorRequiresDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 transition-colors"
                          >
                            👷 1) Labours Needed
                          </button>
                          <button
                            onClick={() => {
                              setSelectedRequesterType('Contractor');
                              setSelectedReqCategory('Materials');
                              setShowClientRequiresModal(true);
                              setShowContractorRequiresDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 transition-colors border-t border-gray-100"
                          >
                            📦 2) Materials Needed
                          </button>
                          {effectiveRole === UserRole.JOB && (
                            <button
                              onClick={() => {
                                setSelectedRequesterType('Contractor');
                                setSelectedReqCategory('Staff');
                                setShowClientRequiresModal(true);
                                setShowContractorRequiresDropdown(false);
                              }}
                              className="w-full text-left px-4 py-2.5 text-xs font-black text-gray-800 hover:bg-blue-50 hover:text-blue-700 flex items-center gap-2 transition-colors border-t border-gray-100"
                            >
                              📐 3) Staff Needed
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Post New Request Button */}
                  {(effectiveRole === UserRole.CLIENT || 
                    effectiveRole === UserRole.VENDOR || 
                    effectiveRole === UserRole.LABOUR || 
                    effectiveRole === UserRole.MATERIAL_SUPPLIER || 
                    effectiveRole === UserRole.JOB ||
                    effectiveRole === UserRole.FREELANCER) && (
                    <button 
                      onClick={() => {
                        if (!auth.user) {
                          openLogin('login', effectiveRole || undefined);
                          return;
                        }
                        setShowNewProjectModal(true);
                      }}
                      className="flex items-center justify-center gap-2 bg-orange-600 text-white px-5 py-2.5 rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-sm shadow-orange-200 cursor-pointer"
                    >
                      Post Vacancy
                    </button>
                  )}
                </div>
              </div>

              {/* Instant Labours Separate Section for Developer and Vendor */}
              {(effectiveRole === UserRole.CLIENT || effectiveRole === UserRole.VENDOR || !effectiveRole) && (
                <InstantLaboursSection currentRole={effectiveRole} />
              )}

              {/* Construction Mart Pro Services (Interior, Civil, etc.) */}
              {(effectiveRole === UserRole.CLIENT || effectiveRole === UserRole.VENDOR || !effectiveRole) && (
                <ConstructionServicesPortal currentRole={effectiveRole} externalSearchQuery={searchQuery} />
              )}

              {/* SPECIFIC DASHBOARD VIEW FOR SKILLED LABOURES */}
              {effectiveRole === UserRole.LABOUR && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm col-span-2">
                      <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
                        👷 Active Instant Labour Requests
                      </h3>
                      <div className="space-y-3">
                        {labourRequests.length === 0 ? (
                          <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-200 text-center">
                            <p className="text-sm text-gray-500 font-medium">No active labour requests right now.</p>
                            <p className="text-xs text-gray-400 mt-1">New Work Projects posted via Requests will appear here — latest first.</p>
                          </div>
                        ) : labourRequests.map((req) => {
                          const totalWorkers = req.workers?.reduce((s, w) => s + w.count, 0) || 0;
                          const strengthLabel = req.workers?.length
                            ? req.workers.map((w) => `${w.count} ${w.profession}`).join(', ')
                            : (totalWorkers ? `${totalWorkers} Workers` : 'As per description');
                          const shortId = req.id.length > 10 ? req.id.slice(0, 8).toUpperCase() : req.id;
                          return (
                            <div key={req.id} className="bg-gray-50 p-4 rounded-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-black text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{shortId}</span>
                                  <span className="text-sm font-black text-gray-800 truncate">{req.title || req.workers?.[0]?.profession || 'Labour Required'}</span>
                                  {req.workType && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white uppercase">{req.workType}</span>}
                                </div>
                                <p className="text-xs text-gray-500 mt-1 truncate">Required: {strengthLabel} | Timing: {req.timings || 'Flexible'}</p>
                                <p className="text-xs text-indigo-600 font-bold mt-0.5 truncate">Offered wage: {req.paymentPerDay || 'As per discussion'}</p>
                                {req.location && (
                                  <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                                    📍 {req.location} · by {req.userName}
                                    {req.userPhone ? ` · ${maskPhone(req.userPhone)}` : ''}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                {req.userPhone && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      openContactPopup({
                                        targetId: req.userId || req.id,
                                        targetName: req.userName || 'Requester',
                                        targetRole: req.userRole || 'CLIENT',
                                        targetPhone: req.userPhone,
                                        city: req.location,
                                        context: `Instant Labour Request: ${req.title || req.workers?.[0]?.profession || 'Labour Required'}`,
                                        fallbackLoginRole: UserRole.LABOUR,
                                      })
                                    }
                                    className="text-xs font-bold px-3 py-2 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                                  >
                                    {auth.user ? <Phone size={12} /> : <Lock size={11} />}
                                    <span>{auth.user ? 'View Contact' : 'Contact'}</span>
                                  </button>
                                )}
                                <button 
                                  onClick={() => {
                                    if (!auth.user) {
                                      openLogin('login', UserRole.LABOUR);
                                      return;
                                    }
                                    setApplyReq(req);
                                    setApplyProfession(req.workers?.[0]?.profession || 'Mason');
                                    setApplyStartDate(new Date().toISOString().split('T')[0]);
                                  }}
                                  className="text-xs font-bold px-4 py-2 bg-slate-900 hover:bg-black text-white rounded-lg transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                                >
                                  {!auth.user && <Lock size={11} />}
                                  {auth.user ? 'Apply' : 'Login to Apply'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Section for Material Supplier Instant Yard Bookings */}
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <h3 className="text-sm font-black text-gray-800 mb-4 flex items-center gap-2">
                          ⚡ Instant Yard Labour Requirements (From Material Suppliers)
                        </h3>
                        {supplierBookings.length === 0 ? (
                          <p className="text-xs text-gray-500 font-medium">No active material yard labour requests at this moment.</p>
                        ) : (
                          <div className="space-y-3">
                            {supplierBookings.map((booking: any) => (
                              <div key={booking.id} className="bg-orange-50/50 p-4 rounded-xl border border-orange-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black text-orange-700 bg-orange-100 px-2 py-0.5 rounded uppercase">Material Yard Req</span>
                                    <span className="text-sm font-black text-gray-800">{booking.workType}</span>
                                  </div>
                                  <p className="text-xs text-gray-500 mt-1">Requested Loader: <strong className="text-gray-700">{booking.name}</strong> | Required Helpers: <strong className="text-gray-700">{booking.helpersCount}</strong></p>
                                  <p className="text-xs text-gray-500 mt-0.5">Reporting Time: <strong className="text-orange-600">{booking.reportingTime}</strong></p>
                                  <p className="text-xs text-green-700 font-bold mt-1">Estimated Payout: ₹{booking.cost?.toLocaleString('en-IN')}</p>
                                </div>
                                <div>
                                  {booking.status === 'Confirmed' || booking.status === 'Active' ? (
                                    <span className="bg-green-100 text-green-800 text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider flex items-center gap-1">
                                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                      Confirmed & Dispatched
                                    </span>
                                  ) : (
                                    <button 
                                      onClick={() => handleConfirmSupplierBooking(booking.id)}
                                      className="text-xs font-black px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                                    >
                                      {!auth.user && <Lock size={11} />}
                                      {auth.user ? 'Confirm Booking' : 'Login to Book'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-slate-900 text-white p-6 rounded-2xl col-span-1 shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-orange-400 bg-orange-950 px-2.5 py-1 rounded uppercase tracking-wider">Tier-1 Class-A Helper</span>
                        <h4 className="text-xl font-bold mt-3">Ramu Yadav</h4>
                        <p className="text-xs text-slate-400 mt-1">Verified Member Since September 2024</p>
                        
                        <div className="mt-6 space-y-3">
                          <div className="flex justify-between items-center text-xs text-slate-300">
                            <span>Rating:</span>
                            <span className="font-bold text-orange-400">⭐ 4.9 (44 shifts)</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-slate-300">
                            <span>Payout:</span>
                            <span className="font-bold">Rupees (₹) Direct Bank</span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-slate-300">
                            <span>Current City:</span>
                            <span className="font-bold">Mumbai Region</span>
                          </div>
                        </div>
                      </div>
                      <div className="pt-6 border-t border-slate-800 mt-6">
                        <p className="text-[10px] text-slate-400 leading-normal">Your pricing list and profile is visible to civil contractors, developers, and homeowners nearby.</p>
                      </div>
                    </div>
                  </div>

                  {/* Apply modal */}
                  {applyReq && (
                    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in-95">
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <div>
                            <h3 className="text-base font-bold text-gray-900">Apply for Work</h3>
                            <p className="text-xs text-gray-500 mt-1 truncate">{applyReq.title || 'Labour Request'} · {applyReq.location}</p>
                          </div>
                          <button onClick={() => setApplyReq(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600"><span className="text-lg leading-none">×</span></button>
                        </div>
                        {applyReq.workers?.length ? (
                          <p className="text-xs text-gray-500 mb-3">This project needs: {applyReq.workers.map((w) => `${w.count} ${w.profession}`).join(', ')}</p>
                        ) : null}
                        <div className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Apply as *</label>
                            <select
                              value={applyProfession}
                              onChange={(e) => setApplyProfession(e.target.value)}
                              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500"
                            >
                              {(applyReq.workers?.length
                                ? applyReq.workers.map((w) => w.profession)
                                : ['Mason','Carpenter','Electrician','Plumber','Painter','Bar Bender','Welder','Tile Fitter','Helper','Supervisor']
                              ).map((p) => (
                                <option key={p} value={p}>{p}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Available from (start date) *</label>
                            <input
                              type="date"
                              value={applyStartDate}
                              onChange={(e) => setApplyStartDate(e.target.value)}
                              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500"
                              required
                            />
                          </div>
                          <div className="flex gap-3 pt-1">
                            <button
                              onClick={() => setApplyReq(null)}
                              className="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={async () => {
                                if (!auth.user) {
                                  openLogin('login', UserRole.LABOUR);
                                  return;
                                }
                                if (!applyProfession || !applyStartDate) {
                                  setActionFeedback('Please select a role and start date before submitting.');
                                  return;
                                }
                                const applicant = auth.user;
                                await saveSubmission('application', {
                                  id: `app-${Date.now()}`,
                                  requestId: applyReq.id,
                                  requestTitle: applyReq.title,
                                  profession: applyProfession,
                                  startDate: applyStartDate,
                                  applicantId: applicant?.id || 'unknown',
                                  applicantName: applicant?.name || 'Labour User',
                                  applicantPhone: applicant?.phone || '',
                                  applicantRole: applicant?.role || 'LABOUR',
                                  location: applyReq.location,
                                  timings: applyReq.timings,
                                  paymentPerDay: applyReq.paymentPerDay,
                                  created_at: new Date().toISOString(),
                                  status: 'Applied',
                                });
                                setActionFeedback(`Applied as ${applyProfession} starting ${applyStartDate}. The poster (${applyReq.userName}) has been notified.`);
                                setApplyReq(null);
                              }}
                              className="flex-1 py-2.5 rounded-lg bg-slate-900 hover:bg-black text-white text-sm font-bold"
                            >
                              Submit Application
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SPECIFIC DASHBOARD VIEW FOR JOB SEEKERS */}
              {effectiveRole === UserRole.JOB && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm col-span-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                          💼 Open Site Vacancies & Placement Careers
                        </h3>
                        <span className="text-xs font-bold text-gray-500">
                          Showing {filteredVacancies.length} of {OPEN_SITE_VACANCIES.length} openings
                        </span>
                      </div>

                      {/* Filters: Post, Experience, Salary Range */}
                      <div className="bg-slate-50 border border-gray-200 rounded-xl p-3.5 mb-4">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                            <SlidersHorizontal size={13} className="text-orange-600" />
                            Filter Vacancies
                          </span>
                          {(vacancyPostFilter !== 'ALL' || vacancyExpFilter !== 'ALL' || vacancySalaryFilter !== 'ALL') && (
                            <button
                              type="button"
                              onClick={() => {
                                setVacancyPostFilter('ALL');
                                setVacancyExpFilter('ALL');
                                setVacancySalaryFilter('ALL');
                              }}
                              className="text-[11px] font-bold text-orange-600 hover:text-orange-700 hover:underline cursor-pointer"
                            >
                              Reset Filters
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div>
                            <label htmlFor="vacancy-post-filter" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                              Post
                            </label>
                            <select
                              id="vacancy-post-filter"
                              value={vacancyPostFilter}
                              onChange={(e) => setVacancyPostFilter(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >
                              <option value="ALL">All Posts</option>
                              {vacancyPostOptions.map((post) => (
                                <option key={post} value={post}>
                                  {post}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="vacancy-exp-filter" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                              Experience
                            </label>
                            <select
                              id="vacancy-exp-filter"
                              value={vacancyExpFilter}
                              onChange={(e) => setVacancyExpFilter(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >
                              <option value="ALL">Any Experience</option>
                              <option value="0-1">Fresher / 0–1 Years</option>
                              <option value="1-3">1–3 Years</option>
                              <option value="3-5">3–5 Years</option>
                              <option value="5+">5+ Years</option>
                            </select>
                          </div>
                          <div>
                            <label htmlFor="vacancy-salary-filter" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                              Salary Range
                            </label>
                            <select
                              id="vacancy-salary-filter"
                              value={vacancySalaryFilter}
                              onChange={(e) => setVacancySalaryFilter(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >
                              <option value="ALL">Any Salary Range</option>
                              <option value="0-25000">Up to ₹25,000 / month</option>
                              <option value="25000-40000">₹25,000 – ₹40,000 / month</option>
                              <option value="40000-60000">₹40,000 – ₹60,000 / month</option>
                              <option value="60000+">₹60,000+ / month</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {filteredVacancies.length === 0 ? (
                          <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-6 text-center space-y-2">
                            <p className="text-sm font-bold text-gray-700">No vacancies match your selected filters.</p>
                            <p className="text-xs text-gray-400">Try adjusting the Post, Experience, or Salary Range filter.</p>
                            <button
                              type="button"
                              onClick={() => {
                                setVacancyPostFilter('ALL');
                                setVacancyExpFilter('ALL');
                                setVacancySalaryFilter('ALL');
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              Clear Filters
                            </button>
                          </div>
                        ) : (
                          filteredVacancies.map((job) => (
                            <div key={job.id} className="bg-gray-50 p-4 rounded-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="text-sm font-black text-gray-800">{job.title}</h4>
                                  <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                                    {job.postCategory}
                                  </span>
                                </div>
                                <p className="text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded mt-1.5 inline-block font-semibold">{job.company}</p>
                                <div className="text-xs text-gray-400 mt-2 space-y-0.5">
                                  <p>Location: {job.location} | Experience: {job.experience}</p>
                                  <p className="font-mono text-gray-700 font-bold">Salary: {job.stipend}</p>
                                </div>
                              </div>
                              <button 
                                onClick={() => {
                                  if (!auth.user) {
                                    openLogin('login', UserRole.JOB);
                                    return;
                                  }
                                  setActionFeedback(`Application for ${job.title} at ${job.company} submitted! Hiring supervisors will connect with you.`);
                                }}
                                className="text-xs font-bold px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
                              >
                                {!auth.user && <Lock size={12} />}
                                {auth.user ? 'Apply Now' : 'Login to Apply'}
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-gray-800 text-base mb-3">Post Your Resume</h4>
                        <p className="text-xs text-gray-500 mb-4 leading-relaxed">Let top-tier builders, architects, and engineering consultants find your application directly in the Directory.</p>
                        <button
                          type="button"
                          onClick={() => {
                            if (!auth.user) {
                              openLogin('login', UserRole.JOB);
                              return;
                            }
                            setActionFeedback('Resume upload portal opened — your profile is active for registered hiring partners.');
                          }}
                          className="w-full border-2 border-dashed border-gray-200 hover:border-orange-500 rounded-xl p-6 text-center cursor-pointer transition-colors"
                        >
                          <Plus className="mx-auto text-gray-400 mb-2" size={24} />
                          <p className="text-xs font-bold text-gray-700">
                            {auth.user ? 'Upload PDF Resume' : 'Login to Upload Resume'}
                          </p>
                          <p className="text-[10px] text-gray-400 mt-1">Maximum file size: 5MB</p>
                        </button>
                      </div>
                      <div className="mt-6 pt-4 border-t border-gray-100 text-[10px] text-gray-400">
                        * Once uploaded, your professional parameters are accessible by registered contracting partners.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {effectiveRole === UserRole.MATERIAL_SUPPLIER && (
                <SupplierDashboard />
              )}

              {effectiveRole === UserRole.FREELANCER && (
                <FreelancerProfile />
              )}

              {effectiveRole === UserRole.PMC && (
                <PMCProfile />
              )}

              {effectiveRole === UserRole.BROKER && (
                <BrokerProfile />
              )}

              {effectiveRole === UserRole.CHANNEL_PARTNER && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                      <div>
                        <h3 className="text-lg font-black text-gray-900">Channel Partner Mandates & Active Partner Network</h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Explore RERA builder project mandates, referral payouts (1%–2.5%), and verified channel partners.
                        </p>
                      </div>
                      {!auth.user && (
                        <button
                          type="button"
                          onClick={() => openLogin('login', UserRole.CHANNEL_PARTNER)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black transition-colors cursor-pointer shrink-0"
                        >
                          <Lock size={13} /> Login to Connect & Submit Referrals
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {MOCK_CHANNEL_PARTNERS.map((partner) => (
                        <div key={partner.id} className="bg-slate-50 border border-gray-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-bold text-gray-900 text-sm">{partner.name}</h4>
                              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                                {partner.activeMatches} Active Mandates
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Experience: {partner.experience}</p>
                            <p className="text-xs text-gray-500 mt-2 font-mono">
                              {`${maskPhone(partner.phone)} · ${maskEmail(partner.email)}`}
                            </p>
                          </div>
                          {auth.user ? (
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  openContactPopup({
                                    targetId: partner.id,
                                    targetName: partner.name,
                                    targetRole: 'CHANNEL_PARTNER',
                                    targetPhone: partner.phone,
                                    targetEmail: partner.email,
                                    context: 'Channel Partner Mandate Network',
                                    fallbackLoginRole: UserRole.CHANNEL_PARTNER,
                                  })
                                }
                                className="py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Phone size={12} /> View Contact
                              </button>
                              <button
                                type="button"
                                onClick={() => setActionFeedback(`Referral mandate request sent to ${partner.name}.`)}
                                className="py-2 bg-slate-900 hover:bg-black text-white rounded-lg text-xs font-bold cursor-pointer"
                              >
                                Connect
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openLogin('login', UserRole.CHANNEL_PARTNER)}
                              className="w-full py-2 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Lock size={12} /> Login to View Contact
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <BrokersPoint />
                </div>
              )}

              {effectiveRole === UserRole.EXHIBITIONS && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-lg font-black text-gray-900">Civil Engg & Architectural Exhibitions Calendar</h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Upcoming building expos, machinery summits, BIM conferences & material trade shows across India.
                      </p>
                    </div>
                    {!auth.user && (
                      <button
                        type="button"
                        onClick={() => openLogin('login', UserRole.EXHIBITIONS)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black transition-colors cursor-pointer shrink-0"
                      >
                        <Lock size={13} /> Login for Organizer Contact & Stall Booking
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { title: 'National Construction & Infrastructure Expo 2026', city: 'Bombay Exhibition Centre, Mumbai', date: '18–21 Nov 2026', focus: 'Heavy Machinery, Precast & Formwork' },
                      { title: 'Architectural Design & BIM Innovation Summit', city: 'Pragati Maidan, New Delhi', date: '04–06 Dec 2026', focus: 'BIM, Green Buildings & Facade Engineering' },
                      { title: 'Building Materials & Smart Habitat Trade Fair', city: 'BIEC, Bengaluru', date: '15–17 Jan 2027', focus: 'RMC, Modular Interiors & MEP Automation' }
                    ].map((expo, idx) => (
                      <div key={idx} className="bg-slate-50 border border-gray-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                        <div>
                          <span className="text-[10px] font-black text-orange-700 bg-orange-100 px-2 py-0.5 rounded uppercase">{expo.date}</span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-2">{expo.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{expo.city}</p>
                          <p className="text-[11px] text-gray-500 mt-1.5">Focus: {expo.focus}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (!auth.user) {
                              openLogin('login', UserRole.EXHIBITIONS);
                              return;
                            }
                            setActionFeedback(`Visitor pass / exhibitor inquiry registered for ${expo.title}.`);
                          }}
                          className="w-full py-2 bg-slate-900 hover:bg-black text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {!auth.user && <Lock size={12} />}
                          {auth.user ? 'Book Visitor Pass / Stall' : 'Login to Book Stall / View Organizer'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services Grid (Visible to Client mostly, or for info) - WITHOUT SERVICES LOGOS */}
              {false && effectiveRole === UserRole.CLIENT && (
                 <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {SERVICES_LIST.map((service) => (
                      <div key={service.type} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center cursor-pointer group">
                         {/* Services Logos/Emojis removed as requested */}
                         <h3 className="text-xs font-bold text-gray-800 h-8 flex items-center justify-center">{service.type}</h3>
                         <p className="text-[10px] text-gray-400 mt-1 line-clamp-2">{service.desc}</p>
                      </div>
                    ))}
                 </div>
              )}


              {/* GLOBAL OUR SERVICES IN HORIZONTAL ORIENTATION FOR ALL LOGIN PAGES */}
              {(effectiveRole === UserRole.CLIENT || effectiveRole === UserRole.VENDOR || effectiveRole === UserRole.LABOUR || effectiveRole === UserRole.JOB || effectiveRole === UserRole.FREELANCER || !effectiveRole) && (
                <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-gray-100">
                    <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
                      <Hammer size={18} className="text-orange-500" />
                      Our Services
                    </h3>
                    
                    {/* Sliding Control Bar */}
                    <div className="flex items-center gap-3 bg-orange-50/50 px-3 py-1.5 rounded-xl border border-orange-200/80 self-start sm:self-auto shadow-sm">
                      <span className="text-[10px] font-bold text-orange-850 uppercase select-none tracking-wider">
                        Height Slider: {servicesHeight === 0 ? "Minimized" : servicesHeight === 100 ? "Expanded" : `${servicesHeight}%`}
                      </span>
                      
                      {/* Range Input Slider (Slide to control height) */}
                      <input 
                        type="range"
                        min="0"
                        max="100"
                        value={servicesHeight}
                        onChange={(e) => setServicesHeight(Number(e.target.value))}
                        className="w-24 sm:w-32 h-1.5 bg-orange-100 rounded-lg appearance-none cursor-pointer accent-orange-600 transition-all focus:outline-none"
                        style={{
                          background: `linear-gradient(to right, #ea580c 0%, #ea580c ${servicesHeight}%, #fed7aa ${servicesHeight}%, #fed7aa 100%)`
                        }}
                        title="Slide UP / DOWN to adjust height"
                      />
                      
                      {/* Quick up / down slide buttons */}
                      <div className="flex items-center border-l border-orange-200/80 pl-2 gap-1">
                        <button
                          onClick={() => setServicesHeight(0)}
                          className={`p-1 rounded hover:bg-orange-100/80 transition-colors ${servicesHeight === 0 ? 'text-orange-600 bg-orange-100' : 'text-orange-500'}`}
                          title="Slide Up (Minimize)"
                        >
                          <ChevronUp size={14} />
                        </button>
                        <button
                          onClick={() => setServicesHeight(35)}
                          className={`p-1 rounded hover:bg-orange-100/80 transition-colors ${servicesHeight === 35 ? 'text-orange-600 bg-orange-100 font-black' : 'text-orange-500 font-bold'}`}
                          title="Compact View"
                        >
                          <span className="text-[9px] px-0.5">MID</span>
                        </button>
                        <button
                          onClick={() => setServicesHeight(100)}
                          className={`p-1 rounded hover:bg-orange-100/80 transition-colors ${servicesHeight === 100 ? 'text-orange-600 bg-orange-100' : 'text-orange-500'}`}
                          title="Slide Down (Expand Fully)"
                        >
                          <ChevronDown size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Minimized alert message */}
                  {servicesHeight === 0 ? (
                    <div 
                      onClick={() => setServicesHeight(100)} 
                      className="bg-orange-50/50 hover:bg-orange-100/55 border border-dashed border-orange-200 p-4 rounded-xl flex items-center justify-between cursor-pointer transition-all group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                        <span className="text-xs font-semibold text-orange-850">Our Services Catalog is Minimized</span>
                        <span className="hidden sm:inline text-[10px] text-gray-400">(Drag the slider right or click this bar to slide it down)</span>
                      </div>
                      <span className="text-xs font-bold text-orange-600 flex items-center gap-1 group-hover:translate-y-0.5 transition-transform">
                        Slide Down Customizer<ChevronDown size={14} />
                      </span>
                    </div>
                  ) : null}

                  {/* Slideable & Scrollable Container */}
                  <div 
                    className="overflow-hidden transition-all duration-300"
                    style={{ 
                      maxHeight: servicesHeight === 0 ? '0px' : servicesHeight === 100 ? '1200px' : `${Math.max(60, servicesHeight * 4.2)}px`,
                      opacity: servicesHeight === 0 ? 0 : 1,
                      overflowY: servicesHeight === 100 ? 'visible' : 'auto',
                      paddingTop: servicesHeight === 0 ? '0px' : '4px'
                    }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pb-2">
                      {DETAILED_SERVICES.map((section, idx) => (
                        <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-gray-100 transition-all hover:bg-white hover:shadow-sm">
                          <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-1.5 text-xs pb-1 border-b border-gray-200">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                            {section.category.replace(' Services', '')}
                          </h4>
                          <ul className="space-y-1 pl-1">
                            {section.items.map((item, i) => (
                              <li key={i} className="text-[10px] text-gray-500 flex items-start gap-1">
                                <span className="text-orange-500">•</span>
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Specialized Service Pages Section */}
              <SpecializedServicePagesSection currentRole={effectiveRole} className="mt-8" />
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {showClientRequiresModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 animate-in fade-in zoom-in-95 max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-gray-150 pb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-rose-100 text-rose-700 rounded-lg animate-pulse">
                  <Bell size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 tracking-tight">🎯 Live {selectedRequesterType === 'Client' ? 'Developer' : selectedRequesterType} Requirements: {selectedReqCategory === 'Staff' ? 'Staff Needed' : selectedReqCategory}</h3>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">Urgent {selectedReqCategory === 'Staff' ? 'staff' : selectedReqCategory.toLowerCase()} required by verified {selectedRequesterType === 'Client' ? 'developer' : selectedRequesterType.toLowerCase()}s.</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowClientRequiresModal(false);
                  setBiddingReqId(null);
                }} 
                className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Category Selector Tabs inside Modal */}
            <div className="mb-4 shrink-0">
              <div className="flex bg-gray-100 p-1 rounded-xl w-full">
                <button
                  type="button"
                  onClick={() => setSelectedReqCategory('Labours')}
                  className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${
                    selectedReqCategory === 'Labours' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  🔨 Labours Needed
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedReqCategory('Materials')}
                  className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${
                    selectedReqCategory === 'Materials' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  📦 Materials Needed
                </button>
                {effectiveRole === UserRole.JOB && (
                  <button
                    type="button"
                    onClick={() => setSelectedReqCategory('Staff')}
                    className={`flex-1 py-2 text-xs font-black rounded-lg transition-all ${
                      selectedReqCategory === 'Staff' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    📐 Staff Needed
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-3 border border-orange-100 text-xs text-orange-800 leading-normal font-medium mb-2">
                📢 <strong>{selectedRequesterType === 'Client' ? 'Developer' : selectedRequesterType} Note:</strong> These are verified demands posted directly by premium construction {selectedRequesterType === 'Client' ? 'developer' : selectedRequesterType.toLowerCase()}s. Bidding is 100% direct and carries <strong>0% commission</strong> for registered platform partners.
              </div>

              {filteredReqs.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Bell size={32} className="mx-auto mb-2 text-gray-300" />
                  <p className="font-bold text-sm">No active requirements matching these filters at the moment.</p>
                </div>
              ) : (
                filteredReqs.map((req) => (
                  <div 
                    key={req.id} 
                    className={`border rounded-xl p-4 transition-all ${
                      req.status === 'Bid Submitted' 
                        ? 'bg-slate-50 border-slate-200' 
                        : 'bg-white border-gray-200 hover:border-orange-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                          req.urgency === 'Urgently Needed' 
                            ? 'bg-red-100 text-red-800' 
                            : req.urgency === 'Immediate' 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          🔥 {req.urgency}
                        </span>
                        <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded">
                          {req.category}
                        </span>
                      </div>

                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${
                        req.status === 'Bid Submitted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-orange-50 text-orange-700'
                      }`}>
                        {req.status === 'Bid Submitted' ? '✓ Bid Submitted' : '● Receiving Bids'}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-sm text-gray-800 tracking-tight leading-snug">
                      {req.title}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed font-medium">
                      {req.description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 my-3 border-y border-gray-100 text-xs">
                      <div>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Estimated Budget</span>
                        <span className="font-black text-gray-800 font-mono">{req.budget}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Location</span>
                        <span className="font-bold text-gray-700">{req.location}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">{selectedRequesterType === 'Client' ? 'Developer' : 'Contractor'} Entity</span>
                        <span className="font-bold text-gray-700 line-clamp-1">{req.client}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Actions</span>
                        <span className="font-medium text-emerald-600 font-bold">Direct Contract</span>
                      </div>
                    </div>

                    {req.status !== 'Bid Submitted' && (
                      <div className="pt-1">
                        {biddingReqId !== req.id ? (
                          <button
                            onClick={() => {
                              if (!auth.user) {
                                setShowClientRequiresModal(false);
                                openLogin('login', effectiveRole || undefined);
                                return;
                              }
                              setBiddingReqId(req.id);
                              setBidPrice('');
                              setBidMessage('');
                            }}
                            className="w-full py-2 bg-slate-900 hover:bg-black text-white rounded-lg text-xs font-black transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            {!auth.user && <Lock size={12} />}
                            {auth.user ? 'Submit Direct Estimate / Bid' : 'Login to Submit Estimate & View Contact'}
                          </button>
                        ) : (
                          <form 
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!auth.user) {
                                setShowClientRequiresModal(false);
                                openLogin('login', effectiveRole || undefined);
                                return;
                              }
                              if (!bidPrice) {
                                setActionFeedback('Please input your price quotation.');
                                return;
                              }
                              // Update requirement status
                              setClientReqs(prev => prev.map(r => r.id === req.id ? { ...r, status: 'Bid Submitted' } : r));
                              
                              const bidData = {
                                booking_type: 'vendor_bid',
                                requirementId: req.id,
                                requirementTitle: req.title,
                                bidPrice,
                                bidMessage,
                                client: req.client,
                                status: 'Pending Approval'
                              };

                              saveSubmission('booking', bidData);

                              // Add a chat message for the submitted bid/proposal to reflect on the chat window
                              const bidMsg: ChatMessage = {
                                id: Date.now().toString(),
                                senderId: 'vendor-bid',
                                senderName: 'You (Vendor Partner)',
                                senderRole: 'Vendor',
                                text: `💼 ESTIMATE SUBMITTED: We have submitted a quote of ₹${bidPrice} for "${req.title}". Timeline/Terms: ${bidMessage || 'As per specified scope.'}`,
                                timestamp: new Date().toISOString()
                              };
                              setMessages(prev => [...prev, bidMsg]);
                              
                              setBiddingReqId(null);
                              setActionFeedback(`Submitted direct quotation of ₹${bidPrice} to ${req.client}.`);
                            }}
                            className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-3 mt-2 animate-in slide-in-from-top duration-200"
                          >
                            <div className="flex justify-between items-center pb-1 border-b border-gray-150">
                              <span className="text-xs font-black text-gray-700">Submit Bid Proposal</span>
                              <button 
                                type="button" 
                                onClick={() => setBiddingReqId(null)} 
                                className="text-gray-400 hover:text-gray-600 text-xs font-bold"
                              >
                                Cancel
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase mb-0.5">Your Price Offer (₹) *</label>
                                <input 
                                  type="text" 
                                  required
                                  value={bidPrice}
                                  onChange={e => setBidPrice(e.target.value)}
                                  placeholder="e.g. 1,95,000" 
                                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-extrabold text-gray-500 uppercase mb-0.5">Work Timeline / Terms</label>
                                <input 
                                  type="text" 
                                  value={bidMessage}
                                  onChange={e => setBidMessage(e.target.value)}
                                  placeholder="e.g. Immediate delivery in 2 days" 
                                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                />
                              </div>
                            </div>
                            <button
                              type="submit"
                              className="w-full py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-black transition-colors"
                            >
                              Publish Quote & Submit Proposal
                            </button>
                          </form>
                        )}
                      </div>
                    )}

                    {req.status === 'Bid Submitted' && (
                      <div className="text-xs text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 p-2.5 rounded-lg border border-emerald-150 mt-1">
                        ✓ Your price offer has been dispatched directly to the client's partner dashboard. They will contact you shortly via email or direct chat.
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-gray-150 mt-4 flex justify-end shrink-0">
              <button 
                onClick={() => {
                  setShowClientRequiresModal(false);
                  setBiddingReqId(null);
                }} 
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewProjectModal && (
        <PostRequestModal onClose={() => setShowNewProjectModal(false)} initialTab="project" />
      )}

      {selectedProjectForPayment && (
        <PaymentModal 
          project={selectedProjectForPayment} 
          onClose={() => setSelectedProjectForPayment(null)} 
          onSuccess={handlePaymentSuccess} 
        />
      )}

      {showAboutModal && (
        <div id="about-us-modal" className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-150">
              <Logo size="sm" />
              <button onClick={() => setShowAboutModal(false)} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100"><X size={20}/></button>
            </div>
            <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
              <p>
                <strong>Construction Mart SHK</strong> is India's leading digital marketplace connecting premium clients, certified vendors, and skilled labor for seamless construction and interior renovation works.
              </p>
              <p>
                Founded by <strong className="text-gray-900 font-extrabold">SADDAM HUSAIN KHAN</strong>, Construction Mart SHK simplifies site execution, material procurement, and labor deployment at a guaranteed flat rate of just 10% of the project budget.
              </p>
              <p>
                Our platform ensures transparent, quality-monitored projects, secure escrow-based payouts, and direct contact directories, helping hundreds of homeowners and contracting partners build with trust, speed, and safety.
              </p>
              <div className="bg-orange-50 p-3 rounded-lg border border-orange-100 mt-2">
                <p className="text-xs text-orange-900 font-medium">
                  📍 Headquartered in Mumbai, India — serving residential, commercial and civil projects nationwide.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setShowAboutModal(false)} 
                className="px-4 py-2 bg-gray-950 text-white text-xs font-bold rounded-lg hover:bg-black transition-colors"
                id="btn-close-about"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {showSupportModal && (
        <div id="customer-support-modal" className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-150">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <HelpCircle className="text-orange-500" size={22} /> Customer Support
              </h3>
              <button onClick={() => setShowSupportModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 leading-relaxed">
                Need help with a project, registration, payment or finding masons? Get in touch with our Support Executive or our Founder immediately.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-150 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 text-orange-600 p-2.5 rounded-full">
                      <User size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-900 font-semibold text-gray-900">SADDAM HUSAIN KHAN</p>
                      <p className="text-xs text-gray-500">Founder & Chief Director</p>
                    </div>
                  </div>
                  {auth.user ? (
                    <button
                      type="button"
                      onClick={() =>
                        openContactPopup({
                          targetId: 'founder-support-1',
                          targetName: 'SADDAM HUSAIN KHAN',
                          targetRole: 'Founder & Chief Director',
                          targetPhone: '9326294480',
                          context: 'Customer Support Desk',
                          fallbackLoginRole: effectiveRole || undefined,
                        })
                      }
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      <Phone size={13} /> View Contact
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setShowSupportModal(false);
                        openLogin('login', effectiveRole || undefined);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      <Lock size={12} /> Login
                    </button>
                  )}
                </div>

                <div className="border-t border-gray-100 pt-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-400">Direct Contact Number</p>
                    <p className="text-sm font-mono font-bold text-gray-800 flex items-center gap-1.5 mt-0.5">
                      <Phone size={14} className="text-orange-500" />
                      {maskPhone('9326294480')}
                    </p>
                  </div>
                  {auth.user ? (
                    <button
                      type="button"
                      onClick={() =>
                        openContactPopup({
                          targetId: 'founder-support-1',
                          targetName: 'SADDAM HUSAIN KHAN',
                          targetRole: 'Founder & Chief Director',
                          targetPhone: '9326294480',
                          context: 'Customer Support Desk',
                          fallbackLoginRole: effectiveRole || undefined,
                        })
                      }
                      className="flex items-center gap-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      View Support Contact
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setShowSupportModal(false);
                        openLogin('login', effectiveRole || undefined);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      <Lock size={12} /> Login to View Contact
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs text-gray-400 text-center italic mt-2">
                Available 24/7 for urgent site challenges and project assistance.
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setShowSupportModal(false)} 
                className="px-4 py-2 bg-gray-950 text-white text-xs font-bold rounded-lg hover:bg-black transition-colors"
                id="btn-close-support"
              >
                Close Support
              </button>
            </div>
          </div>
        </div>
      )}
        </div>

      {/* Rate Explorer drawer + login modal (shared with the guest home view) */}
      {rateExplorerDrawer}
      {loginModal}
      <ContactRevealModal />
    </>
  );
};

export default App;