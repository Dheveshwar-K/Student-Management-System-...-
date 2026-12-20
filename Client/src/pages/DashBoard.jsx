// import React, { useState, useEffect, useMemo } from 'react';
// import {
//   PackageCheck,
//   Building2,
//   ClipboardCheck,
//   Wallet,
//   Plus,
//   Search,
//   Bell,
//   X,
//   Clock,
//   Sparkles,
//   ShieldCheck,
//   CheckCircle2,
//   Filter,
//   LogOut,
//   Lock,
//   Mail,
//   ArrowRight,
//   Layers,
//   Truck,
//   Check,
//   AlertCircle,
//   Send,
//   Star,
//   Globe,
//   FileText,
//   SlidersHorizontal
// } from 'lucide-react';

// /**
//  * Custom 3D Cartoonic / Isometric SVG Illustrations
//  * Crafted in soft pastel teal, sky-blue, indigo, and warm coral tones
//  * to provide crisp, zero-dependency 3D visuals across Login & Dashboard.
//  */
// const IsometricLoginIllustration = () => (
//   <svg
//     viewBox="0 0 520 440"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     className="w-full h-auto max-w-md mx-auto drop-shadow-xl"
//   >
//     <defs>
//       <linearGradient id="platformGrad" x1="80" y1="240" x2="440" y2="390" gradientUnits="userSpaceOnUse">
//         <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
//         <stop offset="100%" stopColor="#d5f1f6" stopOpacity="0.9" />
//       </linearGradient>
//       <linearGradient id="tealCubeTop" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#5eead4" />
//         <stop offset="100%" stopColor="#14b8a6" />
//       </linearGradient>
//       <linearGradient id="tealCubeLeft" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="#0d9488" />
//         <stop offset="100%" stopColor="#115e59" />
//       </linearGradient>
//       <linearGradient id="skyCardGrad" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#38bdf8" />
//         <stop offset="100%" stopColor="#0284c7" />
//       </linearGradient>
//       <linearGradient id="warmBoxTop" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#fde68a" />
//         <stop offset="100%" stopColor="#f59e0b" />
//       </linearGradient>
//       <linearGradient id="warmBoxLeft" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="#f59e0b" />
//         <stop offset="100%" stopColor="#d97706" />
//       </linearGradient>
//       <linearGradient id="warmBoxRight" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0%" stopColor="#fbbf24" />
//         <stop offset="100%" stopColor="#b45309" />
//       </linearGradient>
//     </defs>

//     {/* Soft Ambient Floating Orbs */}
//     <circle cx="95" cy="95" r="42" fill="#ccfbf1" opacity="0.65" />
//     <circle cx="435" cy="110" r="52" fill="#e0f2fe" opacity="0.75" />
//     <circle cx="420" cy="340" r="34" fill="#fef3c7" opacity="0.65" />

//     {/* Isometric Floating Base Platform */}
//     <path
//       d="M260 225L455 315L260 405L65 315L260 225Z"
//       fill="url(#platformGrad)"
//       stroke="#ffffff"
//       strokeWidth="3"
//     />
//     <path
//       d="M65 315L260 405V422L65 332V315Z"
//       fill="#bae6fd"
//     />
//     <path
//       d="M455 315L260 405V422L455 332V315Z"
//       fill="#99f6e4"
//     />

//     {/* Soft Grid Lines on Platform */}
//     <path d="M162 270L357 360" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.6" />
//     <path d="M357 270L162 360" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.6" />

//     {/* Central 3D Isometric Command Tower / Dashboard Screen */}
//     <g transform="translate(155, 78)">
//       {/* 3D Backing Slab */}
//       <rect x="14" y="14" width="196" height="146" rx="26" fill="#0f766e" opacity="0.18" />
//       <rect
//         x="4"
//         y="4"
//         width="196"
//         height="146"
//         rx="26"
//         fill="#ffffff"
//         stroke="#e0f2fe"
//         strokeWidth="3"
//       />
//       {/* Top Window Bar */}
//       <circle cx="28" cy="26" r="5" fill="#fda4af" />
//       <circle cx="44" cy="26" r="5" fill="#fcd34d" />
//       <circle cx="60" cy="26" r="5" fill="#5eead4" />
//       <rect x="82" y="21" width="94" height="10" rx="5" fill="#f1f5f9" />

//       {/* 3D Bar Chart Pillars Inside Screen */}
//       <rect x="28" y="88" width="22" height="42" rx="8" fill="#bae6fd" />
//       <rect x="60" y="68" width="22" height="62" rx="8" fill="#5eead4" />
//       <rect x="92" y="52" width="22" height="78" rx="8" fill="url(#skyCardGrad)" />
//       <rect x="124" y="74" width="22" height="56" rx="8" fill="#99f6e4" />
//       <rect x="156" y="44" width="22" height="86" rx="8" fill="#14b8a6" />
//     </g>

//     {/* Left 3D Isometric Supply Parcel Cube */}
//     <g transform="translate(95, 212)">
//       {/* Top Face */}
//       <path d="M48 0L96 24L48 48L0 24L48 0Z" fill="url(#warmBoxTop)" />
//       {/* Left Face */}
//       <path d="M0 24L48 48V102L0 78V24Z" fill="url(#warmBoxLeft)" />
//       {/* Right Face */}
//       <path d="M96 24L48 48V102L96 78V24Z" fill="url(#warmBoxRight)" />
//       {/* Tape Ribbon */}
//       <path d="M24 12L72 36L62 41L14 17L24 12Z" fill="#fffbeb" opacity="0.85" />
//       <path d="M62 41L72 36V58L62 63V41Z" fill="#fef3c7" opacity="0.85" />
//     </g>

//     {/* Right 3D Floating Approval Badge Card */}
//     <g transform="translate(328, 178)">
//       <rect x="6" y="8" width="128" height="84" rx="22" fill="#0284c7" opacity="0.15" />
//       <rect x="0" y="0" width="128" height="84" rx="22" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.5" />
//       <circle cx="34" cy="42" r="20" fill="#ccfbf1" />
//       <path
//         d="M26 42L32 48L43 36"
//         stroke="#0d9488"
//         strokeWidth="3.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//       <rect x="62" y="28" width="48" height="10" rx="5" fill="#0f172a" opacity="0.8" />
//       <rect x="62" y="45" width="36" height="8" rx="4" fill="#14b8a6" />
//     </g>

//     {/* Friendly 3D Cartoonic Character Bust (Left Foreground) */}
//     <g transform="translate(215, 248)">
//       {/* Shadow */}
//       <ellipse cx="45" cy="112" rx="38" ry="11" fill="#0f766e" opacity="0.14" />
//       {/* Torso / Sweater */}
//       <path
//         d="M14 106C14 82 28 70 45 70C62 70 76 82 76 106H14Z"
//         fill="url(#skyCardGrad)"
//       />
//       {/* Collar */}
//       <path d="M35 70L45 82L55 70" fill="#ffffff" />
//       {/* Head */}
//       <circle cx="45" cy="44" r="24" fill="#fed7aa" />
//       {/* Stylized 3D Hair */}
//       <path
//         d="M21 40C21 23 32 15 47 15C61 15 70 24 69 39C63 32 54 30 44 31C34 32 26 35 21 40Z"
//         fill="#1e293b"
//       />
//       {/* Happy Eyes & Smile */}
//       <circle cx="38" cy="45" r="2.5" fill="#1e293b" />
//       <circle cx="53" cy="45" r="2.5" fill="#1e293b" />
//       <path d="M40 53C43 56 48 56 51 53" stroke="#9a3412" strokeWidth="2.2" strokeLinecap="round" />
//       {/* Floating Check Bubble */}
//       <circle cx="84" cy="34" r="15" fill="#14b8a6" stroke="#ffffff" strokeWidth="3" />
//       <path d="M78 34L82 38L90 30" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//     </g>
//   </svg>
// );

// const IsometricHeroScene = () => (
//   <svg
//     viewBox="0 0 460 280"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     className="w-full h-56 md:h-64 object-contain drop-shadow-md"
//   >
//     <defs>
//       <linearGradient id="heroBase" x1="50" y1="150" x2="410" y2="255" gradientUnits="userSpaceOnUse">
//         <stop offset="0%" stopColor="#ffffff" />
//         <stop offset="100%" stopColor="#d1fae5" />
//       </linearGradient>
//       <linearGradient id="hubTeal" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#2dd4bf" />
//         <stop offset="100%" stopColor="#0284c7" />
//       </linearGradient>
//       <linearGradient id="crateCoral" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#fda4af" />
//         <stop offset="100%" stopColor="#f43f5e" />
//       </linearGradient>
//       <linearGradient id="crateGold" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0%" stopColor="#fde047" />
//         <stop offset="100%" stopColor="#f59e0b" />
//       </linearGradient>
//     </defs>

//     {/* Soft Decorative Circles */}
//     <circle cx="82" cy="65" r="34" fill="#ffffff" opacity="0.7" />
//     <circle cx="395" cy="70" r="42" fill="#bae6fd" opacity="0.55" />

//     {/* Isometric Stage */}
//     <path d="M230 130L415 202L230 268L45 202L230 130Z" fill="url(#heroBase)" stroke="#ffffff" strokeWidth="3" />
//     <path d="M45 202L230 268V278L45 212V202Z" fill="#99f6e4" />
//     <path d="M415 202L230 268V278L415 212V202Z" fill="#bae6fd" />

//     {/* Isometric Conveyor / Flow Path */}
//     <path d="M115 198L230 154L345 198" stroke="#5eead4" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />

//     {/* Central 3D Hub Building */}
//     <g transform="translate(174, 48)">
//       <rect x="8" y="10" width="112" height="106" rx="24" fill="#0f766e" opacity="0.15" />
//       <rect x="0" y="0" width="112" height="106" rx="24" fill="#ffffff" stroke="#ccfbf1" strokeWidth="3" />
//       <rect x="16" y="16" width="80" height="36" rx="12" fill="url(#hubTeal)" />
//       {/* Mini White Chart Lines */}
//       <path d="M28 40L42 29L55 35L76 22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
//       <circle cx="76" cy="22" r="3.5" fill="#fde047" />
//       {/* Status Pills */}
//       <rect x="16" y="62" width="48" height="10" rx="5" fill="#e2e8f0" />
//       <rect x="70" y="62" width="26" height="10" rx="5" fill="#99f6e4" />
//       <rect x="16" y="80" width="80" height="10" rx="5" fill="#f1f5f9" />
//     </g>

//     {/* Left 3D Parcel Crate */}
//     <g transform="translate(88, 148)">
//       <path d="M34 0L68 17L34 34L0 17L34 0Z" fill="#fef08a" />
//       <path d="M0 17L34 34V70L0 53V17Z" fill="#f59e0b" />
//       <path d="M68 17L34 34V70L68 53V17Z" fill="url(#crateGold)" />
//     </g>

//     {/* Right 3D Approved Package */}
//     <g transform="translate(306, 145)">
//       <path d="M34 0L68 17L34 34L0 17L34 0Z" fill="#bae6fd" />
//       <path d="M0 17L34 34V70L0 53V17Z" fill="#0284c7" />
//       <path d="M68 17L34 34V70L68 53V17Z" fill="#38bdf8" />
//       {/* Floating Checkmark Badge */}
//       <circle cx="56" cy="8" r="15" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />
//       <path d="M50 8L54 12L62 4" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
//     </g>

//     {/* Cute 3D Cartoonic Specialist Character (Center Foreground) */}
//     <g transform="translate(196, 152)">
//       <ellipse cx="34" cy="82" rx="26" ry="8" fill="#0f766e" opacity="0.16" />
//       <path d="M12 78C12 60 22 52 34 52C46 52 56 60 56 78H12Z" fill="#0d9488" />
//       <circle cx="34" cy="34" r="18" fill="#ffedd5" />
//       <path d="M16 32C16 19 25 13 35 13C45 13 52 20 52 32C46 26 39 25 32 25C25 26 20 28 16 32Z" fill="#334155" />
//       <circle cx="29" cy="35" r="2" fill="#1e293b" />
//       <circle cx="40" cy="35" r="2" fill="#1e293b" />
//       <path d="M30 41C32 43.5 36 43.5 38 41" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
//     </g>
//   </svg>
// );

// const IsometricSpendShield = () => (
//   <svg
//     viewBox="0 0 120 120"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     className="w-24 h-24 shrink-0 drop-shadow-md"
//   >
//     <defs>
//       <linearGradient id="shield3D" x1="15" y1="12" x2="105" y2="108" gradientUnits="userSpaceOnUse">
//         <stop offset="0%" stopColor="#2dd4bf" />
//         <stop offset="55%" stopColor="#0ea5e9" />
//         <stop offset="100%" stopColor="#0369a1" />
//       </linearGradient>
//     </defs>
//     <rect x="6" y="6" width="108" height="108" rx="28" fill="#ffffff" />
//     {/* 3D Shield Depth */}
//     <path
//       d="M62 20L94 33V58C94 79 79 95 62 102C45 95 30 79 30 58V33L62 20Z"
//       fill="#0f766e"
//       opacity="0.2"
//       transform="translate(4, 4)"
//     />
//     {/* Main 3D Shield */}
//     <path
//       d="M60 18L92 31V56C92 77 77 93 60 100C43 93 28 77 28 56V31L60 18Z"
//       fill="url(#shield3D)"
//       stroke="#ffffff"
//       strokeWidth="3"
//     />
//     {/* Inner Highlight */}
//     <path
//       d="M60 26L84 36V55C84 71 73 84 60 90V26Z"
//       fill="#ffffff"
//       opacity="0.16"
//     />
//     {/* Crisp Checkmark */}
//     <path
//       d="M47 58L56 67L74 48"
//       stroke="#ffffff"
//       strokeWidth="6"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//     {/* Floating Sparkle */}
//     <circle cx="90" cy="26" r="7" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
//   </svg>
// );

// /**
//  * Initial Procurement Requisitions Data
//  */
// const INITIAL_REQUISITIONS = [
//   {
//     id: 'REQ-2041',
//     requester: 'Aarav Sharma',
//     itemTitle: 'Enterprise Cloud Server Nodes (Q4 Scale)',
//     department: 'Operations',
//     amount: 18500,
//     priority: 'Standard',
//     status: 'Approved',
//     supplier: 'Apex Cloud Systems',
//     avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Aarav&backgroundColor=d1f4ee',
//     submittedAt: 'Today, 10:30 AM'
//   },
//   {
//     id: 'REQ-2042',
//     requester: 'Priya Nair',
//     itemTitle: '25x MacBook Pro M4 Developer Workstations',
//     department: 'IT & Infrastructure',
//     amount: 42000,
//     priority: 'Urgent',
//     status: 'Under Review',
//     supplier: 'NovaTech Solutions',
//     avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Priya&backgroundColor=d8ecff',
//     submittedAt: 'Today, 11:15 AM'
//   },
//   {
//     id: 'REQ-2043',
//     requester: 'Kabir Verma',
//     itemTitle: 'Annual ERP Security & Compliance Audit Suite',
//     department: 'Finance',
//     amount: 14200,
//     priority: 'Standard',
//     status: 'Completed',
//     supplier: 'Vanguard Risk Partners',
//     avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Kabir&backgroundColor=e2e8ff',
//     submittedAt: 'Yesterday, 4:20 PM'
//   },
//   {
//     id: 'REQ-2044',
//     requester: 'Diya Menon',
//     itemTitle: 'Smart Warehouse Barcode Scanners & RFID Kit',
//     department: 'Logistics',
//     amount: 9800,
//     priority: 'Standard',
//     status: 'Approved',
//     supplier: 'SwiftChain Hardware',
//     avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Diya&backgroundColor=fef3c7',
//     submittedAt: 'Yesterday, 2:05 PM'
//   }
// ];

// const SUPPLIERS_LIST = [
//   {
//     name: 'Apex Cloud Systems',
//     category: 'Cloud & Infrastructure',
//     rating: '4.9',
//     sla: '99.4% On-Time',
//     activeOrders: 6,
//     badge: 'Preferred Partner',
//     avatar: 'https://api.dicebear.com/9.x/shapes/svg?seed=Apex&backgroundColor=d1f4ee'
//   },
//   {
//     name: 'NovaTech Solutions',
//     category: 'Enterprise Hardware',
//     rating: '4.8',
//     sla: '98.1% On-Time',
//     activeOrders: 9,
//     badge: 'Verified Tier-1',
//     avatar: 'https://api.dicebear.com/9.x/shapes/svg?seed=Nova&backgroundColor=d8ecff'
//   },
//   {
//     name: 'Vanguard Risk Partners',
//     category: 'Audit & Financial Software',
//     rating: '4.9',
//     sla: '100% On-Time',
//     activeOrders: 3,
//     badge: 'ISO Certified',
//     avatar: 'https://api.dicebear.com/9.x/shapes/svg?seed=Vanguard&backgroundColor=e2e8ff'
//   },
//   {
//     name: 'SwiftChain Hardware',
//     category: 'Supply Chain & IoT',
//     rating: '4.7',
//     sla: '97.6% On-Time',
//     activeOrders: 6,
//     badge: 'Fast Dispatch',
//     avatar: 'https://api.dicebear.com/9.x/shapes/svg?seed=Swift&backgroundColor=fef3c7'
//   }
// ];

// export default function App() {
//   // Authentication State (Supports switching between Premium 3D Login & Dashboard)
//   const [isAuthenticated, setIsAuthenticated] = useState(true);
//   const [loginEmail, setLoginEmail] = useState('ananya.rao@procurex.io');
//   const [loginPassword, setLoginPassword] = useState('••••••••••••');
//   const [loginError, setLoginError] = useState('');
//   const [currentUser, setCurrentUser] = useState({
//     name: 'Ananya Rao',
//     role: 'VP of Procurement',
//     avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=Ananya&backgroundColor=d1f4ee'
//   });

//   // Core Procurement Hub State
//   const [requisitions, setRequisitions] = useState(INITIAL_REQUISITIONS);
//   const [activeNav, setActiveNav] = useState('overview'); // Single unified top menu: overview | requisitions | approvals | suppliers
//   const [statusFilter, setStatusFilter] = useState('all'); // all | Approved | Under Review | Completed
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [toastMessage, setToastMessage] = useState(null);

//   // New Requisition Form State
//   const [formData, setFormData] = useState({
//     requester: '',
//     itemTitle: '',
//     department: 'Operations',
//     amount: '',
//     supplier: 'NovaTech Solutions',
//     priority: 'Standard',
//     status: 'Under Review'
//   });

//   const triggerToast = (msg) => {
//     setToastMessage(msg);
//     setTimeout(() => {
//       setToastMessage(null);
//     }, 3200);
//   };

//   useEffect(() => {
//     document.title = isAuthenticated
//       ? `ProcureX Hub | ${requisitions.length} Active Requisitions`
//       : 'ProcureX Hub | Sign In to Workspace';
//   }, [requisitions.length, isAuthenticated]);

//   // Handle Login Submission
//   const handleLoginSubmit = (e) => {
//     e.preventDefault();
//     if (!loginEmail.trim() || !loginPassword.trim()) {
//       setLoginError('Please enter your corporate email and workspace password.');
//       return;
//     }
//     setLoginError('');
//     const extractedName = loginEmail
//       .split('@')[0]
//       .split('.')
//       .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
//       .join(' ');

//     setCurrentUser({
//       name: extractedName || 'Ananya Rao',
//       role: 'Procurement Lead',
//       avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(
//         extractedName || 'Ananya'
//       )}&backgroundColor=d1f4ee`
//     });
//     setIsAuthenticated(true);
//     triggerToast(`Welcome back, ${extractedName || 'Ananya Rao'}!`);
//   };

//   // Add New Requisition
//   const handleCreateRequisition = (e) => {
//     e.preventDefault();
//     if (!formData.requester.trim() || !formData.itemTitle.trim()) return;

//     const cleanName = formData.requester.trim();
//     const newReq = {
//       id: `REQ-${2041 + requisitions.length}`,
//       requester: cleanName,
//       itemTitle: formData.itemTitle.trim(),
//       department: formData.department,
//       amount: Number(formData.amount) || 5500,
//       supplier: formData.supplier || 'Apex Cloud Systems',
//       priority: formData.priority,
//       status: formData.status,
//       avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(
//         cleanName
//       )}&backgroundColor=d1f4ee`,
//       submittedAt: 'Just now'
//     };

//     setRequisitions([newReq, ...requisitions]);
//     setFormData({
//       requester: '',
//       itemTitle: '',
//       department: 'Operations',
//       amount: '',
//       supplier: 'NovaTech Solutions',
//       priority: 'Standard',
//       status: 'Under Review'
//     });
//     setIsModalOpen(false);
//     triggerToast(`Requisition ${newReq.id} created for ${newReq.requester}`);
//   };

//   // Quick Approve Action
//   const handleApproveRequisition = (id) => {
//     setRequisitions((prev) =>
//       prev.map((item) => (item.id === id ? { ...item, status: 'Approved' } : item))
//     );
//     triggerToast(`Requisition ${id} marked as Approved`);
//   };

//   // Filtered Requisitions
//   const filteredRequisitions = useMemo(() => {
//     return requisitions.filter((item) => {
//       const matchesSearch =
//         item.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         item.itemTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         item.department.toLowerCase().includes(searchQuery.toLowerCase());

//       if (activeNav === 'approvals') {
//         return matchesSearch && item.status === 'Under Review';
//       }

//       if (statusFilter === 'all') return matchesSearch;
//       return matchesSearch && item.status.toLowerCase() === statusFilter.toLowerCase();
//     });
//   }, [requisitions, searchQuery, statusFilter, activeNav]);

//   const pendingApprovalsCount = requisitions.filter((r) => r.status === 'Under Review').length;
//   const totalSpend = requisitions.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);

//   const getStatusBadgeStyle = (status) => {
//     switch (status) {
//       case 'Approved':
//         return 'bg-teal-50 text-teal-700 border-teal-200/70';
//       case 'Under Review':
//         return 'bg-amber-50 text-amber-700 border-amber-200/70';
//       case 'Completed':
//         return 'bg-sky-50 text-sky-700 border-sky-200/70';
//       default:
//         return 'bg-slate-100 text-slate-700 border-slate-200';
//     }
//   };

//   // ============================================================================
//   // 1. PREMIUM 3D CARTOONIC / ISOMETRIC LOGIN SCREEN
//   // ============================================================================
//   if (!isAuthenticated) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-[#e6f5fa] via-[#f4fbfb] to-[#dff3ef] flex items-center justify-center p-4 md:p-8 font-sans text-slate-800 relative overflow-hidden">
//         {/* Soft Floating Background Blobs */}
//         <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-200/35 rounded-full blur-3xl pointer-events-none" />
//         <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />

//         <div className="max-w-5xl w-full bg-white/85 backdrop-blur-xl rounded-[2rem] shadow-xl border border-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
//           {/* Left Panel: 3D Cartoonic Isometric Showcase */}
//           <div className="lg:col-span-6 bg-gradient-to-br from-[#d7f1f6] via-[#e4f7f5] to-[#d4eefc] p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white">
//             <div className="flex items-center gap-3">
//               <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500 to-sky-500 flex items-center justify-center text-white shadow-md shadow-teal-500/25">
//                 <Layers className="w-6 h-6" />
//               </div>
//               <div>
//                 <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
//                   ProcureX Hub
//                 </h1>
//                 <p className="text-[11px] font-semibold text-teal-700">
//                   Enterprise Procurement Cloud
//                 </p>
//               </div>
//             </div>

//             <div className="my-6">
//               <IsometricLoginIllustration />
//             </div>

//             <div className="space-y-3">
//               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 text-teal-700 text-xs font-bold shadow-xs">
//                 <Sparkles className="w-3.5 h-3.5 text-sky-500" />
//                 Smart 3D Spend & Vendor Intelligence
//               </div>
//               <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 leading-snug">
//                 Calm, Visual & Automated Purchasing Operations
//               </h2>
//               <p className="text-xs text-slate-600 leading-relaxed">
//                 Approve purchase requisitions, verify Tier-1 suppliers, and track departmental budgets in one unified command workspace.
//               </p>
//             </div>
//           </div>

//           {/* Right Panel: Clean Login Form */}
//           <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center bg-white/90">
//             <div className="max-w-md w-full mx-auto space-y-6">
//               <div>
//                 <span className="text-xs font-extrabold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
//                   Workspace Sign In
//                 </span>
//                 <h3 className="text-2xl font-extrabold text-slate-800 mt-3">
//                   Welcome to ProcureX
//                 </h3>
//                 <p className="text-xs text-slate-500 mt-1">
//                   Sign in with your corporate credentials to access live requisitions.
//                 </p>
//               </div>

//               {loginError && (
//                 <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
//                   <AlertCircle className="w-4 h-4 shrink-0" />
//                   {loginError}
//                 </div>
//               )}

//               <form onSubmit={handleLoginSubmit} className="space-y-4">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1.5">
//                     Corporate Email
//                   </label>
//                   <div className="relative">
//                     <Mail className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="email"
//                       value={loginEmail}
//                       onChange={(e) => setLoginEmail(e.target.value)}
//                       placeholder="name@company.com"
//                       className="w-full pl-10 pr-4 py-3 rounded-2xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15 text-xs font-semibold outline-none transition"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex items-center justify-between mb-1.5">
//                     <label className="block text-xs font-bold text-slate-700">
//                       Workspace Password
//                     </label>
//                     <button
//                       type="button"
//                       onClick={() => triggerToast('SSO Magic Link sent to your corporate inbox')}
//                       className="text-[11px] font-bold text-teal-600 hover:underline cursor-pointer"
//                     >
//                       Use SSO Link
//                     </button>
//                   </div>
//                   <div className="relative">
//                     <Lock className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="password"
//                       value={loginPassword}
//                       onChange={(e) => setLoginPassword(e.target.value)}
//                       placeholder="Enter password"
//                       className="w-full pl-10 pr-4 py-3 rounded-2xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 focus:ring-4 focus:ring-teal-400/15 text-xs font-semibold outline-none transition"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between pt-1">
//                   <label className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium cursor-pointer">
//                     <input
//                       type="checkbox"
//                       defaultChecked
//                       className="rounded border-sky-200 text-teal-500 focus:ring-teal-400"
//                     />
//                     Keep session active for 30 days
//                   </label>
//                   <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
//                     <ShieldCheck className="w-3.5 h-3.5" /> SOC2 Encrypted
//                   </span>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white font-extrabold text-xs shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 transition cursor-pointer"
//                 >
//                   Enter Procurement Hub
//                   <ArrowRight className="w-4 h-4" />
//                 </button>
//               </form>

//               <div className="pt-2 border-t border-sky-100/80 flex items-center justify-between">
//                 <div className="flex -space-x-2">
//                   {['Ananya', 'Vikram', 'Meera'].map((seed) => (
//                     <img
//                       key={seed}
//                       src={`https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=d1f4ee`}
//                       alt={seed}
//                       className="w-7 h-7 rounded-full border-2 border-white bg-teal-50"
//                     />
//                   ))}
//                 </div>
//                 <p className="text-[11px] text-slate-500 font-medium">
//                   <strong className="text-slate-700">24 approvers</strong> active right now
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // ============================================================================
//   // 2. MAIN UNIFIED PROCUREMENT DASHBOARD (SINGLE TOP MENU, ZERO CLUTTER)
//   // ============================================================================
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#eef7fb] via-[#f5fafe] to-[#eaf6f4] text-slate-800 p-4 md:p-8 font-sans">
//       {/* Floating Feedback Toast */}
//       {toastMessage && (
//         <div className="fixed bottom-5 right-5 z-50 bg-slate-900/95 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700/60 flex items-center gap-2.5 text-xs font-bold animate-bounce">
//           <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
//           <span>{toastMessage}</span>
//         </div>
//       )}

//       <div className="max-w-7xl mx-auto space-y-6">
//         {/* SINGLE UNIFIED TOP MENU BAR */}
//         <header className="bg-white/90 backdrop-blur-md px-5 py-3.5 rounded-3xl shadow-xs border border-sky-100/80 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
//           {/* Brand Logo */}
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3.5">
//               <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500 to-sky-500 flex items-center justify-center text-white shadow-md shadow-teal-200">
//                 <Layers className="w-6 h-6" />
//               </div>
//               <div>
//                 <div className="flex items-center gap-2">
//                   <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
//                     ProcureX Hub
//                   </h1>
//                   <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-600 border border-teal-200/70">
//                     ● Live Procurement
//                   </span>
//                 </div>
//                 <p className="text-xs text-slate-400">
//                   Unified Enterprise Purchasing & Supplier Operations
//                 </p>
//               </div>
//             </div>

//             {/* Mobile Sign Out Button */}
//             <button
//               onClick={() => setIsAuthenticated(false)}
//               title="Switch to Login Screen"
//               className="xl:hidden p-2.5 rounded-xl bg-sky-50 text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
//             >
//               <LogOut className="w-4 h-4" />
//             </button>
//           </div>

//           {/* SINGLE NAVIGATION PILL MENU (Clean, Intuitive, Zero Sidebar) */}
//           <nav className="flex items-center gap-1.5 bg-sky-50/85 p-1.5 rounded-2xl border border-sky-100 overflow-x-auto">
//             {[
//               { id: 'overview', label: 'Overview' },
//               { id: 'requisitions', label: 'Requisitions' },
//               { id: 'approvals', label: `Approvals (${pendingApprovalsCount})` },
//               { id: 'suppliers', label: 'Suppliers' }
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => {
//                   setActiveNav(tab.id);
//                   if (tab.id !== 'approvals') setStatusFilter('all');
//                 }}
//                 className={`px-4 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
//                   activeNav === tab.id
//                     ? 'bg-white text-teal-700 shadow-xs'
//                     : 'text-slate-500 hover:text-slate-800'
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </nav>

//           {/* Search, Notifications, Primary CTA & User Session */}
//           <div className="flex flex-wrap items-center gap-2.5">
//             <div className="relative flex-1 sm:w-52">
//               <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               <input
//                 type="text"
//                 placeholder="Search ID, requester, item..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-9 pr-3.5 py-2 bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 rounded-xl text-xs font-medium outline-none transition"
//               />
//             </div>

//             {/* Notification Bell */}
//             <div className="relative">
//               <button
//                 onClick={() => setShowNotifications(!showNotifications)}
//                 aria-label="Notifications"
//                 className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-slate-600 hover:bg-white relative transition cursor-pointer"
//               >
//                 <Bell className="w-4 h-4" />
//                 <span className="w-2 h-2 bg-rose-400 rounded-full absolute top-2 right-2"></span>
//               </button>

//               {showNotifications && (
//                 <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-sky-100 p-4 z-40">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-xs font-extrabold text-slate-800">
//                       Procurement Alerts
//                     </span>
//                     <button
//                       onClick={() => setShowNotifications(false)}
//                       className="text-slate-400 hover:text-slate-600 cursor-pointer"
//                     >
//                       <X className="w-3.5 h-3.5" />
//                     </button>
//                   </div>
//                   <div className="space-y-2 text-xs">
//                     <div className="p-2.5 rounded-xl bg-teal-50/70 text-teal-800">
//                       <strong>REQ-2041</strong> approved by Finance Desk.
//                     </div>
//                     <div className="p-2.5 rounded-xl bg-amber-50/70 text-amber-800">
//                       <strong>REQ-2042</strong> flagged Urgent by IT Ops.
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Primary CTA */}
//             <button
//               onClick={() => setIsModalOpen(true)}
//               className="bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white rounded-xl px-4 py-2.5 shadow-md shadow-teal-500/20 flex items-center gap-1.5 text-xs font-bold transition cursor-pointer"
//             >
//               <Plus className="w-4 h-4" />
//               New Requisition
//             </button>

//             {/* User Profile + Switch to Login Screen */}
//             <button
//               onClick={() => setIsAuthenticated(false)}
//               title="Sign Out / View 3D Login Screen"
//               className="hidden xl:flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl bg-sky-50/80 hover:bg-rose-50 border border-sky-100 hover:border-rose-200 text-slate-700 hover:text-rose-700 transition cursor-pointer"
//             >
//               <img
//                 src={currentUser.avatar}
//                 alt={currentUser.name}
//                 className="w-7 h-7 rounded-xl bg-white border border-sky-100"
//               />
//               <span className="text-xs font-bold">{currentUser.name.split(' ')[0]}</span>
//               <LogOut className="w-3.5 h-3.5 opacity-70" />
//             </button>
//           </div>
//         </header>

//         {/* SOFT 3D ISOMETRIC HERO BANNER (Shown on Overview) */}
//         {activeNav === 'overview' && (
//           <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#dff3f7] via-[#e8f6f5] to-[#d9eefb] border border-white shadow-xs">
//             <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 md:p-8">
//               {/* Left Copy & Highlights */}
//               <div className="lg:col-span-7 space-y-4">
//                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 text-teal-700 text-xs font-bold shadow-xs">
//                   <Sparkles className="w-3.5 h-3.5 text-sky-500" />
//                   Intelligent Procurement & Spend Command Center
//                 </div>

//                 <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight leading-snug">
//                   Seamless Purchasing Operations, Powered by Your Procurement Team
//                 </h2>

//                 <p className="text-slate-600 text-sm max-w-xl leading-relaxed">
//                   Monitor live purchase requisitions, coordinate Tier-1 suppliers and sign-offs, and keep departmental budgets organized in one calm, intuitive workspace.
//                 </p>

//                 <div className="flex flex-wrap items-center gap-3 pt-1">
//                   <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2 rounded-2xl text-xs font-bold text-slate-700 shadow-xs">
//                     <ShieldCheck className="w-4 h-4 text-teal-500" />
//                     100% Digital Audit Trail
//                   </div>
//                   <div className="flex items-center gap-2 bg-white/90 px-3.5 py-2 rounded-2xl text-xs font-bold text-slate-700 shadow-xs">
//                     <CheckCircle2 className="w-4 h-4 text-sky-500" />
//                     98.4% On-Time SLA
//                   </div>
//                   <button
//                     onClick={() => setIsAuthenticated(false)}
//                     className="inline-flex items-center gap-1.5 bg-white/90 hover:bg-white px-3.5 py-2 rounded-2xl text-xs font-bold text-teal-700 shadow-xs transition cursor-pointer"
//                   >
//                     <Lock className="w-3.5 h-3.5" />
//                     Preview 3D Login Screen
//                   </button>
//                 </div>
//               </div>

//               {/* Right 3D Isometric Procurement Illustration */}
//               <div className="lg:col-span-5 flex justify-center lg:justify-end">
//                 <div className="relative rounded-3xl overflow-hidden border-4 border-white/90 shadow-md bg-white/75 backdrop-blur-sm max-w-md w-full p-3">
//                   <IsometricHeroScene />
//                   <div className="mt-2 bg-white/95 px-3.5 py-2 rounded-2xl flex items-center justify-between shadow-xs border border-sky-50">
//                     <div>
//                       <p className="text-xs font-extrabold text-slate-800">
//                         Central Procurement & Finance Desk
//                       </p>
//                       <p className="text-[11px] text-teal-600 font-semibold">
//                         ● 24 Active Suppliers & Approvers
//                       </p>
//                     </div>
//                     <span className="text-[11px] font-bold bg-teal-50 text-teal-700 px-2.5 py-1 rounded-xl">
//                       FY Q4
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* 4 CLEAN PASTEL KPI CARDS */}
//         <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {[
//             {
//               label: 'Total Requisitions',
//               value: requisitions.length,
//               badge: '+12% this week',
//               icon: PackageCheck,
//               iconBg: 'bg-teal-50 text-teal-600',
//               badgeColor: 'text-teal-600 bg-teal-50'
//             },
//             {
//               label: 'Active Suppliers',
//               value: '24',
//               badge: 'All Verified',
//               icon: Building2,
//               iconBg: 'bg-sky-50 text-sky-600',
//               badgeColor: 'text-sky-600 bg-sky-50'
//             },
//             {
//               label: 'Pending Approvals',
//               value: pendingApprovalsCount,
//               badge: 'Action Needed',
//               icon: ClipboardCheck,
//               iconBg: 'bg-indigo-50 text-indigo-600',
//               badgeColor: 'text-indigo-600 bg-indigo-50'
//             },
//             {
//               label: 'Budget Utilized',
//               value: `$${(totalSpend / 1000).toFixed(1)}K`,
//               badge: '61% of $140K',
//               icon: Wallet,
//               iconBg: 'bg-emerald-50 text-emerald-600',
//               badgeColor: 'text-emerald-600 bg-emerald-50'
//             }
//           ].map((stat, idx) => {
//             const IconComponent = stat.icon;
//             return (
//               <div
//                 key={idx}
//                 className="bg-white/90 backdrop-blur-sm p-5 rounded-3xl border border-sky-100/80 shadow-xs hover:shadow-md transition flex items-center gap-4"
//               >
//                 <div
//                   className={`w-13 h-13 rounded-2xl ${stat.iconBg} flex items-center justify-center shrink-0`}
//                 >
//                   <IconComponent className="w-6 h-6" />
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
//                     {stat.label}
//                   </p>
//                   <div className="flex items-center gap-2 mt-1">
//                     <h3 className="text-2xl font-extrabold text-slate-800">
//                       {stat.value}
//                     </h3>
//                     <span
//                       className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${stat.badgeColor}`}
//                     >
//                       {stat.badge}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </section>

//         {/* SUPPLIERS VIEW (When 'Suppliers' pill is selected in top menu) */}
//         {activeNav === 'suppliers' ? (
//           <section className="bg-white/90 backdrop-blur-sm rounded-3xl border border-sky-100/80 shadow-xs p-6">
//             <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
//               <div>
//                 <h2 className="text-lg font-extrabold text-slate-800">
//                   Verified Enterprise Suppliers
//                 </h2>
//                 <p className="text-xs text-slate-400">
//                   Pre-vetted vendors synced with ProcureX Smart Spend Shield
//                 </p>
//               </div>
//               <button
//                 onClick={() => setIsModalOpen(true)}
//                 className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
//               >
//                 + Issue Purchase Order
//               </button>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {SUPPLIERS_LIST.map((sup, idx) => (
//                 <div
//                   key={idx}
//                   className="p-5 rounded-2xl border border-sky-100 bg-gradient-to-r from-white to-sky-50/40 hover:shadow-md transition flex items-center justify-between gap-4"
//                 >
//                   <div className="flex items-center gap-4">
//                     <img
//                       src={sup.avatar}
//                       alt={sup.name}
//                       className="w-14 h-14 rounded-2xl border-2 border-white shadow-xs bg-teal-50"
//                     />
//                     <div>
//                       <div className="flex items-center gap-2">
//                         <h3 className="text-sm font-extrabold text-slate-800">
//                           {sup.name}
//                         </h3>
//                         <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/60">
//                           {sup.badge}
//                         </span>
//                       </div>
//                       <p className="text-xs text-slate-500 mt-0.5">{sup.category}</p>
//                       <div className="flex items-center gap-3 mt-2 text-[11px] font-semibold text-slate-500">
//                         <span className="flex items-center gap-1 text-amber-600">
//                           <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
//                           {sup.rating}
//                         </span>
//                         <span className="flex items-center gap-1 text-teal-600">
//                           <Truck className="w-3.5 h-3.5" />
//                           {sup.sla}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <span className="text-xs font-extrabold text-slate-700 block">
//                       {sup.activeOrders} POs
//                     </span>
//                     <span className="text-[10px] text-slate-400">Active</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>
//         ) : (
//           /* MAIN 2-COLUMN WORKSPACE: REQUISITION DIRECTORY + SMART SPEND SHIELD */
//           <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             {/* LEFT 2 COLUMNS: REQUISITION DIRECTORY */}
//             <div className="lg:col-span-2 bg-white/90 backdrop-blur-sm rounded-3xl border border-sky-100/80 shadow-xs p-6">
//               <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
//                 <div>
//                   <h2 className="text-lg font-extrabold text-slate-800">
//                     {activeNav === 'approvals'
//                       ? 'Pending Approval Queue'
//                       : 'Requisition Directory'}
//                   </h2>
//                   <p className="text-xs text-slate-400">
//                     Showing {filteredRequisitions.length} active{' '}
//                     {filteredRequisitions.length === 1 ? 'requisition' : 'requisitions'}
//                   </p>
//                 </div>

//                 {/* Inline Status Filter Pills */}
//                 {activeNav !== 'approvals' && (
//                   <div className="flex flex-wrap items-center gap-1.5 bg-sky-50/70 p-1 rounded-xl border border-sky-100">
//                     {['all', 'Approved', 'Under Review', 'Completed'].map((st) => (
//                       <button
//                         key={st}
//                         onClick={() => setStatusFilter(st)}
//                         className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
//                           statusFilter === st
//                             ? 'bg-white text-teal-700 shadow-2xs'
//                             : 'text-slate-500 hover:text-slate-800'
//                         }`}
//                       >
//                         {st === 'all' ? 'All' : st}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {filteredRequisitions.length === 0 ? (
//                 <div className="text-center py-12 border-2 border-dashed border-sky-100 rounded-3xl bg-sky-50/30 flex flex-col items-center">
//                   <IsometricSpendShield />
//                   <p className="text-slate-700 font-bold text-sm mt-3">
//                     No requisitions match this view
//                   </p>
//                   <p className="text-slate-400 text-xs mb-4">
//                     Create a new purchase requisition or reset your active filters.
//                   </p>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => {
//                         setStatusFilter('all');
//                         setSearchQuery('');
//                         setActiveNav('overview');
//                       }}
//                       className="px-4 py-2 rounded-xl bg-white border border-sky-200 text-slate-600 text-xs font-bold hover:bg-sky-50 transition cursor-pointer"
//                     >
//                       Reset Filters
//                     </button>
//                     <button
//                       onClick={() => setIsModalOpen(true)}
//                       className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
//                     >
//                       + New Requisition
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   {filteredRequisitions.map((req) => (
//                     <div
//                       key={req.id}
//                       className="p-4 rounded-2xl border border-sky-100/70 bg-gradient-to-r from-white to-sky-50/40 hover:shadow-md hover:border-teal-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
//                     >
//                       <div className="flex items-center gap-4">
//                         <img
//                           src={req.avatar}
//                           alt={req.requester}
//                           className="w-13 h-13 rounded-2xl object-cover shadow-xs border-2 border-white shrink-0 bg-teal-50"
//                         />
//                         <div>
//                           <div className="flex flex-wrap items-center gap-2">
//                             <span className="text-[11px] font-extrabold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
//                               {req.id}
//                             </span>
//                             <h3 className="text-sm font-extrabold text-slate-800">
//                               {req.itemTitle}
//                             </h3>
//                             {req.priority === 'Urgent' && (
//                               <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
//                                 Urgent
//                               </span>
//                             )}
//                           </div>

//                           <p className="text-xs text-slate-600 font-medium mt-0.5">
//                             Requested by <strong className="text-slate-800">{req.requester}</strong> · Supplier: <span className="text-slate-500">{req.supplier}</span>
//                           </p>

//                           <div className="flex flex-wrap items-center gap-2.5 mt-1.5 text-xs text-slate-400">
//                             <span className="flex items-center gap-1">
//                               <Clock className="w-3.5 h-3.5 text-teal-500" />
//                               {req.submittedAt}
//                             </span>
//                             <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 text-sky-600 font-semibold border border-sky-100">
//                               {req.department}
//                             </span>
//                             <span className="font-extrabold text-slate-700">
//                               ${Number(req.amount).toLocaleString()}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
//                         {req.status === 'Under Review' && (
//                           <button
//                             onClick={() => handleApproveRequisition(req.id)}
//                             className="px-3 py-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold shadow-xs flex items-center gap-1 transition cursor-pointer"
//                           >
//                             <Check className="w-3.5 h-3.5" />
//                             Approve
//                           </button>
//                         )}
//                         <span
//                           className={`px-3.5 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyle(
//                             req.status
//                           )}`}
//                         >
//                           ● {req.status}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* RIGHT COLUMN: 3D SMART SPEND SHIELD CARD + ACTIVE APPROVERS */}
//             <div className="space-y-6">
//               {/* 3D Smart Spend Shield Card */}
//               <div className="rounded-3xl bg-gradient-to-br from-[#d7effb] via-[#e3f5f6] to-[#d5f2ec] p-5 border border-white shadow-xs">
//                 <div className="flex items-center gap-4">
//                   <IsometricSpendShield />
//                   <div className="space-y-1">
//                     <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/85 text-teal-700">
//                       100% Invoice Sync
//                     </span>
//                     <h3 className="text-base font-extrabold text-slate-800 leading-snug">
//                       Smart Spend Shield
//                     </h3>
//                     <p className="text-xs text-slate-600 leading-relaxed">
//                       Real-time PO matching, supplier verification & budget guardrails active.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Active Approvers Board */}
//               <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-sky-100/80 shadow-xs p-6">
//                 <h2 className="text-base font-extrabold text-slate-800">
//                   Active Approvers
//                 </h2>
//                 <p className="text-xs text-slate-400 mb-4">
//                   Available for immediate requisition sign-off
//                 </p>

//                 <div className="space-y-3">
//                   {[
//                     {
//                       name: 'Ananya Rao',
//                       role: 'Chief Procurement Officer',
//                       avatar:
//                         'https://api.dicebear.com/9.x/notionists/svg?seed=Ananya&backgroundColor=d1f4ee',
//                       online: true
//                     },
//                     {
//                       name: 'Vikram Sethi',
//                       role: 'Senior Finance Manager',
//                       avatar:
//                         'https://api.dicebear.com/9.x/notionists/svg?seed=Vikram&backgroundColor=d8ecff',
//                       online: true
//                     },
//                     {
//                       name: 'Meera Krishnan',
//                       role: 'Department Operations Lead',
//                       avatar:
//                         'https://api.dicebear.com/9.x/notionists/svg?seed=Meera&backgroundColor=e2e8ff',
//                       online: false
//                     }
//                   ].map((approver, i) => (
//                     <div
//                       key={i}
//                       className="flex items-center justify-between p-3 rounded-2xl bg-sky-50/50 hover:bg-teal-50/50 border border-sky-100/60 transition"
//                     >
//                       <div className="flex items-center gap-3">
//                         <img
//                           src={approver.avatar}
//                           alt={approver.name}
//                           className="w-11 h-11 rounded-2xl bg-white p-0.5 shadow-xs border border-sky-100"
//                         />
//                         <div>
//                           <p className="text-xs font-extrabold text-slate-800">
//                             {approver.name}
//                           </p>
//                           <p className="text-[11px] text-slate-500">{approver.role}</p>
//                         </div>
//                       </div>
//                       <button
//                         onClick={() =>
//                           triggerToast(`Pinged ${approver.name} for expedited review`)
//                         }
//                         className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition cursor-pointer ${
//                           approver.online
//                             ? 'bg-teal-100/80 text-teal-700 hover:bg-teal-200/80'
//                             : 'bg-slate-200/70 text-slate-600 hover:bg-slate-300/70'
//                         }`}
//                       >
//                         {approver.online ? '● Online' : 'In Review'}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}
//       </div>

//       {/* NEW PURCHASE REQUISITION MODAL */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
//           <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-sky-100">
//             <div className="px-6 py-4 bg-gradient-to-r from-teal-500 to-sky-500 text-white flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
//                   <FileText className="w-5 h-5 text-white" />
//                 </div>
//                 <div>
//                   <h3 className="text-base font-extrabold">New Purchase Requisition</h3>
//                   <p className="text-xs text-sky-100">
//                     Submit item details to the live procurement queue
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="p-2 rounded-full hover:bg-white/20 text-white transition cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleCreateRequisition} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Requester Name *
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     placeholder="e.g., Rohan Kulkarni"
//                     value={formData.requester}
//                     onChange={(e) =>
//                       setFormData({ ...formData, requester: e.target.value })
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Department
//                   </label>
//                   <select
//                     value={formData.department}
//                     onChange={(e) =>
//                       setFormData({ ...formData, department: e.target.value })
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                   >
//                     <option value="Operations">Operations</option>
//                     <option value="IT & Infrastructure">IT & Infrastructure</option>
//                     <option value="Finance">Finance</option>
//                     <option value="Logistics">Logistics</option>
//                     <option value="Marketing">Marketing</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-bold text-slate-700 mb-1">
//                   Item / Service Description *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   placeholder="e.g., 15x Ergonomic Office Chairs & Standing Desks"
//                   value={formData.itemTitle}
//                   onChange={(e) =>
//                     setFormData({ ...formData, itemTitle: e.target.value })
//                   }
//                   className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Est. Cost (USD)
//                   </label>
//                   <input
//                     type="number"
//                     min="1"
//                     placeholder="7500"
//                     value={formData.amount}
//                     onChange={(e) =>
//                       setFormData({ ...formData, amount: e.target.value })
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Preferred Supplier
//                   </label>
//                   <select
//                     value={formData.supplier}
//                     onChange={(e) =>
//                       setFormData({ ...formData, supplier: e.target.value })
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                   >
//                     <option value="Apex Cloud Systems">Apex Cloud Systems</option>
//                     <option value="NovaTech Solutions">NovaTech Solutions</option>
//                     <option value="Vanguard Risk Partners">Vanguard Risk Partners</option>
//                     <option value="SwiftChain Hardware">SwiftChain Hardware</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-slate-700 mb-1">
//                     Priority
//                   </label>
//                   <select
//                     value={formData.priority}
//                     onChange={(e) =>
//                       setFormData({ ...formData, priority: e.target.value })
//                     }
//                     className="w-full px-3.5 py-2.5 rounded-xl bg-sky-50/60 border border-sky-100 focus:bg-white focus:border-teal-400 text-xs font-semibold outline-none"
//                   >
//                     <option value="Standard">Standard</option>
//                     <option value="Urgent">Urgent</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-sky-100">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white text-xs font-extrabold shadow-md shadow-teal-500/20 flex items-center gap-1.5 transition cursor-pointer"
//                 >
//                   <Send className="w-3.5 h-3.5" />
//                   Submit Requisition
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// } 
import React from 'react'

const DashBoard = () => {
  return (
    <div>DashBoard</div>
  )
}

export default DashBoard