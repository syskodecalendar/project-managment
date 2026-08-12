import {
  UserProfile,
  Lead,
  Meeting,
  ProposalDocument,
  SyskodePricing,
  Vendor,
  Project,
  ProjectMember,
  ResponsibilityMatrixItem,
  Task,
  Credential,
  DomainRecord,
  HostingAccount,
  SSLCertificate,
  RepositoryRecord,
  DeploymentRecord,
  TestCase,
  Comment,
  Activity,
  NotificationItem,
  CompanySettings
} from '../types';

export const mockProfiles: UserProfile[] = [
  { id: 'usr-1', name: 'Jerin Varghese', email: 'jerin@syskode.com', role: 'Admin', department: 'Management', phone: '+973 3600 1122' },
  { id: 'usr-2', name: 'Salman Al-Khalifa', email: 'salman@syskode.com', role: 'Management', department: 'Operations', phone: '+973 3911 2233' },
  { id: 'usr-3', name: 'Rashid Mahmood', email: 'rashid@syskode.com', role: 'Sales', department: 'Sales & Business', phone: '+973 3344 5566' },
  { id: 'usr-4', name: 'Fatima Al-Sayed', email: 'fatima@syskode.com', role: 'Sales', department: 'Sales & Business', phone: '+973 3222 1100' },
  { id: 'usr-5', name: 'Aswin Kumar', email: 'aswin@syskode.com', role: 'Project Manager', department: 'Delivery', phone: '+973 3888 7766' },
  { id: 'usr-6', name: 'Mohammed Hassan', email: 'mohammed@syskode.com', role: 'Developer', department: 'Frontend', phone: '+973 3555 4433' },
  { id: 'usr-7', name: 'Priya Sharma', email: 'priya@syskode.com', role: 'Developer', department: 'Backend & Supabase', phone: '+973 3777 9988' },
  { id: 'usr-8', name: 'Ali Ahmed', email: 'ali@syskode.com', role: 'Developer', department: 'WordPress & Zoho', phone: '+973 3111 6655' },
  { id: 'usr-9', name: 'Sara Al-Mannai', email: 'sara@syskode.com', role: 'QA', department: 'Quality Assurance', phone: '+973 3444 8822' },
  { id: 'usr-10', name: 'Vikram Singh', email: 'vikram@syskode.com', role: 'Developer', department: 'DevOps & Infrastructure', phone: '+973 3666 3311' }
];

export const mockCompanySettings: CompanySettings = {
  companyName: 'Syskode Technologies W.L.L.',
  logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
  address: 'Building 1420, Road 4626, Block 346, Sea Front, Manama, Kingdom of Bahrain',
  currency: 'BHD',
  timezone: 'Asia/Bahrain',
  aiFeaturesEnabled: true,
  leadStatuses: [
    'New Lead', 'Contacted', 'Follow-up Required', 'Push to Meeting',
    'Meeting Scheduled', 'Meeting Completed', 'Requirement Gathering',
    'Proposal Preparing', 'Proposal Sent', 'Waiting for Client',
    'Negotiation', 'Won', 'Lost', 'On Hold'
  ],
  projectStatuses: [
    'Planning', 'Requirements', 'UI/UX', 'Development',
    'Internal Testing', 'Client UAT', 'Changes', 'Deployment', 'Support', 'Completed', 'On Hold'
  ],
  serviceTypes: [
    'Website Development', 'E-commerce Development', 'Mobile Applications',
    'Custom Software', 'Zoho', 'ERP', 'AI Solutions', 'Digital Marketing',
    'Hosting', 'Maintenance'
  ]
};

export const mockLeads: Lead[] = [
  {
    id: 'lead-1',
    leadId: 'SYS-LD-101',
    leadName: 'Al Reef Trading E-commerce Upgrade',
    companyName: 'Al Reef Trading W.L.L.',
    contactPerson: 'Yousif Al-Hamad',
    email: 'yousif@alreef.bh',
    phone: '+973 1711 2233',
    whatsApp: '+973 3911 2233',
    country: 'Bahrain',
    leadSource: 'Direct Referral',
    industry: 'Retail & Wholesale',
    serviceInterested: 'E-commerce Development',
    estimatedProjectValue: 6500,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-07-10',
    lastContactedDate: '2026-08-10',
    nextFollowUpDate: '2026-08-14',
    priority: 'Critical',
    status: 'Won',
    customStatus: 'Contract signed. Initiated project kickoff and team allocation.',
    notes: 'Client wants BHD payment gateway (BenefitPay + Tap) and automated ERP integration.',
    nextAction: {
      action: 'Conduct project kickoff workshop with client IT team',
      dueDate: '2026-08-15',
      dueTime: '10:00 AM',
      responsiblePerson: 'Aswin Kumar',
      status: 'Pending'
    },
    convertedProjectId: 'proj-101'
  },
  {
    id: 'lead-2',
    leadId: 'SYS-LD-102',
    leadName: 'Gulf Healthcare Patient Portal',
    companyName: 'Gulf Healthcare Group',
    contactPerson: 'Dr. Tariq Al-Mansoor',
    email: 'tariq@gulfhealth.com',
    phone: '+973 1788 9900',
    whatsApp: '+973 3888 9900',
    country: 'Bahrain',
    leadSource: 'Website Inquiry',
    industry: 'Healthcare',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 12000,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-07-15',
    lastContactedDate: '2026-08-08',
    nextFollowUpDate: '2026-08-13',
    priority: 'High',
    status: 'Negotiation',
    customStatus: 'Client requested revised commercial proposal with 12-month AMC discount.',
    notes: 'Requires HIPAA compliant encryption and patient appointment booking.',
    nextAction: {
      action: 'Send revised commercial pricing matrix with AMC tiers',
      dueDate: '2026-08-13',
      dueTime: '02:00 PM',
      responsiblePerson: 'Fatima Al-Sayed',
      status: 'Pending'
    }
  },
  {
    id: 'lead-3',
    leadId: 'SYS-LD-103',
    leadName: 'Bahrain Finance Payment Gateway Portal',
    companyName: 'Bahrain Finance Gateway B.S.C.',
    contactPerson: 'Khadija Al-Khalifa',
    email: 'khadija@bfg.com.bh',
    phone: '+973 1755 4433',
    whatsApp: '+973 3555 4433',
    country: 'Bahrain',
    leadSource: 'Exhibition / Event',
    industry: 'Financial Services',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 18500,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-06-20',
    lastContactedDate: '2026-08-05',
    nextFollowUpDate: '2026-08-12',
    priority: 'Critical',
    status: 'Won',
    customStatus: 'Approved by board. Converted to active project.',
    notes: 'High security audit compliance needed.',
    nextAction: {
      action: 'Submit security clearance checklist to central bank compliance',
      dueDate: '2026-08-16',
      dueTime: '11:00 AM',
      responsiblePerson: 'Aswin Kumar',
      status: 'Pending'
    },
    convertedProjectId: 'proj-102'
  },
  {
    id: 'lead-4',
    leadId: 'SYS-LD-104',
    leadName: 'Pearl Logistics Fleet Management ERP',
    companyName: 'Pearl Logistics W.L.L.',
    contactPerson: 'Hassan Al-Majid',
    email: 'hassan@pearllogistics.bh',
    phone: '+973 1744 1122',
    whatsApp: '+973 3444 1122',
    country: 'Bahrain',
    leadSource: 'LinkedIn Outreach',
    industry: 'Logistics & Supply Chain',
    serviceInterested: 'ERP',
    estimatedProjectValue: 9800,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-07-02',
    lastContactedDate: '2026-08-09',
    nextFollowUpDate: '2026-08-14',
    priority: 'High',
    status: 'Won',
    customStatus: 'Won project. Commenced UI/UX specs.',
    notes: 'GPS tracking integration and driver mobile app required.',
    nextAction: {
      action: 'Finalize mobile app wireframes with operations manager',
      dueDate: '2026-08-18',
      dueTime: '03:00 PM',
      responsiblePerson: 'Mohammed Hassan',
      status: 'Pending'
    },
    convertedProjectId: 'proj-103'
  },
  {
    id: 'lead-5',
    leadId: 'SYS-LD-105',
    leadName: 'Oasis Luxury E-Commerce App',
    companyName: 'Oasis Trading Company',
    contactPerson: 'Sara Al-Zayani',
    email: 'sara@oasis.com.bh',
    phone: '+973 1722 8899',
    country: 'Bahrain',
    leadSource: 'Google Search',
    industry: 'Luxury Goods',
    serviceInterested: 'Mobile Applications',
    estimatedProjectValue: 8200,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-07-18',
    lastContactedDate: '2026-08-07',
    nextFollowUpDate: '2026-08-15',
    priority: 'Medium',
    status: 'Proposal Sent',
    customStatus: 'Technical & Commercial Proposal V2 delivered via email.',
    notes: 'iOS and Android app with multi-language support (Arabic & English).',
    nextAction: {
      action: 'Follow up regarding proposal review with board',
      dueDate: '2026-08-15',
      dueTime: '10:30 AM',
      responsiblePerson: 'Rashid Mahmood',
      status: 'Pending'
    }
  },
  {
    id: 'lead-6',
    leadId: 'SYS-LD-106',
    leadName: 'Dilmun Hospitality Hotel Booking Portal',
    companyName: 'Dilmun Hotels & Resorts',
    contactPerson: 'Faisal Al-Jowder',
    email: 'faisal@dilmunhotels.com',
    phone: '+973 1766 5544',
    country: 'Bahrain',
    leadSource: 'Partner Network',
    industry: 'Hospitality',
    serviceInterested: 'Website Development',
    estimatedProjectValue: 5400,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-07-22',
    lastContactedDate: '2026-08-06',
    nextFollowUpDate: '2026-08-12',
    priority: 'Medium',
    status: 'Meeting Scheduled',
    customStatus: 'Technical demo meeting scheduled for August 12.',
    notes: 'Direct PMS integration needed for real-time room availability.',
    nextAction: {
      action: 'Prepare live PMS integration architecture demo slides',
      dueDate: '2026-08-12',
      dueTime: '09:00 AM',
      responsiblePerson: 'Fatima Al-Sayed',
      status: 'Overdue'
    }
  },
  {
    id: 'lead-7',
    leadId: 'SYS-LD-107',
    leadName: 'Capital Motors Zoho CRM Implementation',
    companyName: 'Capital Motors W.L.L.',
    contactPerson: 'Ebrahim Al-Doy',
    email: 'ebrahim@capitalmotors.bh',
    phone: '+973 1799 3322',
    country: 'Bahrain',
    leadSource: 'Direct Email',
    industry: 'Automotive',
    serviceInterested: 'Zoho',
    estimatedProjectValue: 3800,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-07-28',
    lastContactedDate: '2026-08-09',
    nextFollowUpDate: '2026-08-16',
    priority: 'Low',
    status: 'Requirement Gathering',
    customStatus: 'Drafting workflow scope for showroom sales pipeline.',
    notes: 'Zoho One subscription setup + WhatsApp integration.',
    nextAction: {
      action: 'Complete sales workflow questionnaire with sales lead',
      dueDate: '2026-08-16',
      dueTime: '11:30 AM',
      responsiblePerson: 'Ali Ahmed',
      status: 'Pending'
    }
  },
  {
    id: 'lead-8',
    leadId: 'SYS-LD-108',
    leadName: 'Royal Food Services Mobile Ordering',
    companyName: 'Royal Food Services W.L.L.',
    contactPerson: 'Nasser Al-Kabi',
    email: 'nasser@royalfood.bh',
    phone: '+973 1733 6677',
    country: 'Bahrain',
    leadSource: 'Website Inquiry',
    industry: 'Food & Beverage',
    serviceInterested: 'Mobile Applications',
    estimatedProjectValue: 7200,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-08-01',
    lastContactedDate: '2026-08-11',
    nextFollowUpDate: '2026-08-14',
    priority: 'High',
    status: 'Push to Meeting',
    customStatus: 'Client requested face-to-face meeting at Seef office.',
    notes: 'PosRocket POS system integration required.',
    nextAction: {
      action: 'Schedule in-person meeting at Syskode Seef office',
      dueDate: '2026-08-14',
      dueTime: '02:00 PM',
      responsiblePerson: 'Fatima Al-Sayed',
      status: 'Pending'
    }
  },
  {
    id: 'lead-9',
    leadId: 'SYS-LD-109',
    leadName: 'Bahrain Real Estate Management Portal',
    companyName: 'Bahrain Properties Group',
    contactPerson: 'Mona Al-Shoala',
    email: 'mona@bahrainproperties.bh',
    phone: '+973 1777 0011',
    country: 'Bahrain',
    leadSource: 'Direct Referral',
    industry: 'Real Estate',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 11000,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-08-03',
    lastContactedDate: '2026-08-10',
    nextFollowUpDate: '2026-08-17',
    priority: 'High',
    status: 'Contacted',
    customStatus: 'Initial call completed. Sent service overview credentials.',
    notes: 'Tenant portal + lease agreement e-signing.',
    nextAction: {
      action: 'Send tenant portal case study document',
      dueDate: '2026-08-17',
      dueTime: '04:00 PM',
      responsiblePerson: 'Rashid Mahmood',
      status: 'Pending'
    }
  },
  {
    id: 'lead-10',
    leadId: 'SYS-LD-110',
    leadName: 'Manama Clinic Telemedicine App',
    companyName: 'Manama Medical Center',
    contactPerson: 'Dr. Reem Al-Buainain',
    email: 'reem@manamaclinic.bh',
    phone: '+973 1788 1144',
    country: 'Bahrain',
    leadSource: 'Google Search',
    industry: 'Healthcare',
    serviceInterested: 'Mobile Applications',
    estimatedProjectValue: 8900,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-08-04',
    lastContactedDate: '2026-08-04',
    nextFollowUpDate: '2026-08-13',
    priority: 'Medium',
    status: 'New Lead',
    customStatus: 'Inbound web form submitted. Pending initial discovery call.',
    notes: 'Video consultation + e-prescription generation.',
    nextAction: {
      action: 'Call client to introduce Syskode healthcare app capabilities',
      dueDate: '2026-08-13',
      dueTime: '10:00 AM',
      responsiblePerson: 'Fatima Al-Sayed',
      status: 'Pending'
    }
  },
  {
    id: 'lead-11',
    leadId: 'SYS-LD-111',
    leadName: 'Gulf Construction Asset Tracker',
    companyName: 'Gulf Construction Corp',
    contactPerson: 'Jassim Al-Rowaiei',
    email: 'jassim@gcc-bh.com',
    phone: '+973 1733 9988',
    country: 'Bahrain',
    leadSource: 'Exhibition / Event',
    industry: 'Construction',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 14500,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-06-10',
    lastContactedDate: '2026-07-25',
    nextFollowUpDate: '2026-08-20',
    priority: 'Low',
    status: 'Lost',
    customStatus: 'Client selected competitor due to lower initial pricing.',
    notes: 'Competitor offered low initial cost but restricted source code access.',
    nextAction: {
      action: 'Log lost deal analysis and schedule Q4 re-engagement follow-up',
      dueDate: '2026-10-01',
      dueTime: '09:00 AM',
      responsiblePerson: 'Rashid Mahmood',
      status: 'Pending'
    }
  },
  {
    id: 'lead-12',
    leadId: 'SYS-LD-112',
    leadName: 'Seef Mall Loyalty Program Web Platform',
    companyName: 'Seef Properties B.S.C.',
    contactPerson: 'Amina Al-Kooheji',
    email: 'amina@seef.com.bh',
    phone: '+973 1758 4400',
    country: 'Bahrain',
    leadSource: 'Direct Referral',
    industry: 'Commercial Real Estate',
    serviceInterested: 'Website Development',
    estimatedProjectValue: 6800,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-07-12',
    lastContactedDate: '2026-08-10',
    nextFollowUpDate: '2026-08-18',
    priority: 'High',
    status: 'Waiting for Client',
    customStatus: 'Waiting for client procurement committee feedback on proposal V1.',
    notes: 'POS integration across 150+ tenants.',
    nextAction: {
      action: 'Send polite follow-up email to procurement team',
      dueDate: '2026-08-18',
      dueTime: '11:00 AM',
      responsiblePerson: 'Fatima Al-Sayed',
      status: 'Pending'
    }
  },
  {
    id: 'lead-13',
    leadId: 'SYS-LD-113',
    leadName: 'Bahrain Education Academy Portal',
    companyName: 'Dilmun Academy W.L.L.',
    contactPerson: 'Prof. Tariq Al-Doseri',
    email: 'tariq@dilmunacademy.edu.bh',
    phone: '+973 1729 3311',
    country: 'Bahrain',
    leadSource: 'Partner Network',
    industry: 'Education',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 4900,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-07-29',
    lastContactedDate: '2026-08-08',
    nextFollowUpDate: '2026-08-15',
    priority: 'Medium',
    status: 'Follow-up Required',
    customStatus: 'Client requested follow-up after academic board approval.',
    notes: 'Student grading, fee portal, and Zoom classroom integration.',
    nextAction: {
      action: 'Call Prof. Tariq for board meeting outcome update',
      dueDate: '2026-08-15',
      dueTime: '02:30 PM',
      responsiblePerson: 'Rashid Mahmood',
      status: 'Pending'
    }
  },
  {
    id: 'lead-14',
    leadId: 'SYS-LD-114',
    leadName: 'Arabian Gulf Shipping Tracking API',
    companyName: 'Arabian Gulf Shipping W.L.L.',
    contactPerson: 'Mahmood Al-Ansari',
    email: 'mahmood@agshipping.bh',
    phone: '+973 1772 5599',
    country: 'Bahrain',
    leadSource: 'LinkedIn Outreach',
    industry: 'Logistics',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 7500,
    currency: 'BHD',
    assignedSalesperson: 'Fatima Al-Sayed',
    createdDate: '2026-08-05',
    lastContactedDate: '2026-08-09',
    nextFollowUpDate: '2026-08-19',
    priority: 'Medium',
    status: 'Proposal Preparing',
    customStatus: 'Preparing Technical Scope Document and API milestone schedule.',
    notes: 'Custom REST API for container tracking.',
    nextAction: {
      action: 'Draft technical architecture diagram for API proposal',
      dueDate: '2026-08-19',
      dueTime: '05:00 PM',
      responsiblePerson: 'Priya Sharma',
      status: 'Pending'
    }
  },
  {
    id: 'lead-15',
    leadId: 'SYS-LD-115',
    leadName: 'Al Baraka Insurance Claims Portal',
    companyName: 'Al Baraka Takaful B.S.C.',
    contactPerson: 'Wafa Al-Saeed',
    email: 'wafa@albaraka.bh',
    phone: '+973 1756 7788',
    country: 'Bahrain',
    leadSource: 'Direct Referral',
    industry: 'Insurance',
    serviceInterested: 'Custom Software',
    estimatedProjectValue: 16000,
    currency: 'BHD',
    assignedSalesperson: 'Rashid Mahmood',
    createdDate: '2026-08-07',
    lastContactedDate: '2026-08-07',
    nextFollowUpDate: '2026-08-14',
    priority: 'Critical',
    status: 'Meeting Completed',
    customStatus: 'Requirements discovery meeting completed successfully.',
    notes: 'AI optical character recognition (OCR) for claim documents.',
    nextAction: {
      action: 'Prepare comprehensive technical proposal V1',
      dueDate: '2026-08-14',
      dueTime: '04:00 PM',
      responsiblePerson: 'Rashid Mahmood',
      status: 'Pending'
    }
  }
];

export const mockMeetings: Meeting[] = [
  {
    id: 'meet-1',
    leadId: 'lead-6',
    leadName: 'Dilmun Hospitality Hotel Booking Portal',
    companyName: 'Dilmun Hotels & Resorts',
    meetingType: 'Online',
    platform: 'Google Meet',
    meetingLink: 'https://meet.google.com/sys-dilmun-demo',
    date: '2026-08-12',
    time: '11:00 AM',
    duration: '1 hour',
    salesperson: 'Fatima Al-Sayed',
    clientAttendees: ['Faisal Al-Jowder (GM)', 'Ebrahim (IT Manager)'],
    syskodeAttendees: ['Fatima Al-Sayed', 'Aswin Kumar (PM)'],
    purpose: 'Live PMS system integration demonstration and requirement review',
    agenda: '1. Syskode credentials & hotel portfolio presentation\n2. Real-time booking engine demo\n3. Opera PMS API integration mapping\n4. Commercial timeline',
    notes: 'Client expressed preference for AWS hosting setup in Bahrain cloud region.',
    reminder: true,
    status: 'Scheduled'
  },
  {
    id: 'meet-2',
    leadId: 'lead-2',
    leadName: 'Gulf Healthcare Patient Portal',
    companyName: 'Gulf Healthcare Group',
    meetingType: 'Offline',
    location: 'Gulf Healthcare HQ, Seef District, Building 500',
    address: 'Road 2801, Block 428, Seef, Kingdom of Bahrain',
    mapLink: 'https://maps.google.com/?q=Seef+Manama',
    date: '2026-08-08',
    time: '02:00 PM',
    duration: '1.5 hours',
    salesperson: 'Fatima Al-Sayed',
    clientAttendees: ['Dr. Tariq Al-Mansoor', 'Fatima (Head of Ops)', 'Hassan (IT Lead)'],
    syskodeAttendees: ['Fatima Al-Sayed', 'Jerin Varghese', 'Sara Al-Mannai (QA)'],
    purpose: 'Commercial proposal negotiation & security compliance review',
    agenda: '1. Review proposal V1\n2. Address HIPAA & patient data privacy questions\n3. Negotiate 2-year AMC discount',
    notes: 'Client requested 10% discount on support if 2-year AMC is signed.',
    status: 'Completed',
    minutes: {
      requirementsDiscussed: 'Patient portal, online appointment booking, SMS reminders, doctor prescription module.',
      clientConcerns: 'Patient data privacy compliance under Bahrain Health Regulatory Authority (NHRA).',
      budgetDiscussion: 'Client target budget is BHD 11,000 all-inclusive.',
      competition: 'Vendor Alpha offered lower price but zero NHRA compliance warranty.',
      decisionMakers: 'Dr. Tariq (Medical Director) and Board of Directors.',
      requiredIntegrations: 'AWS HealthLake, Tap Payment Gateway, Twilio SMS.',
      importantRequirements: '2-Factor Authentication for doctor logins.',
      nextAction: 'Send revised commercial proposal with 12-month AMC tier options.',
      followUpDate: '2026-08-13',
      internalNotes: 'Very warm lead. High chance of closing if AMC terms match budget.'
    }
  },
  {
    id: 'meet-3',
    leadId: 'lead-8',
    leadName: 'Royal Food Services Mobile Ordering',
    companyName: 'Royal Food Services W.L.L.',
    meetingType: 'Offline',
    location: 'Syskode Technologies HQ, Sea Front, Manama',
    address: 'Building 1420, Road 4626, Block 346, Manama',
    mapLink: 'https://maps.google.com/?q=Manama+SeaFront',
    date: '2026-08-14',
    time: '02:00 PM',
    duration: '1 hour',
    salesperson: 'Fatima Al-Sayed',
    clientAttendees: ['Nasser Al-Kabi (Managing Director)'],
    syskodeAttendees: ['Fatima Al-Sayed', 'Mohammed Hassan'],
    purpose: 'Discovery call & POS integration discussion',
    agenda: '1. Understand PosRocket POS integration scope\n2. Mobile app user journey review\n3. Budget alignment',
    notes: 'In-person meeting at Syskode HQ.',
    reminder: true,
    status: 'Scheduled'
  },
  {
    id: 'meet-4',
    leadId: 'lead-15',
    leadName: 'Al Baraka Insurance Claims Portal',
    companyName: 'Al Baraka Takaful B.S.C.',
    meetingType: 'Online',
    platform: 'Microsoft Teams',
    meetingLink: 'https://teams.microsoft.com/l/meetup-join/albaraka-syskode',
    date: '2026-08-07',
    time: '10:00 AM',
    duration: '1 hour',
    salesperson: 'Rashid Mahmood',
    clientAttendees: ['Wafa Al-Saeed', 'Ali (Claims Lead)'],
    syskodeAttendees: ['Rashid Mahmood', 'Priya Sharma'],
    purpose: 'Initial discovery and requirement gathering',
    notes: 'Discussed OCR claims extraction and mobile document upload.',
    status: 'Completed',
    minutes: {
      requirementsDiscussed: 'Automated claim form processing, CPR card scanner, damage photo upload.',
      budgetDiscussion: 'Budget around BHD 15,000 - 18,000.',
      nextAction: 'Prepare Technical Proposal V1.',
      followUpDate: '2026-08-14'
    }
  },
  {
    id: 'meet-5',
    leadId: 'lead-1',
    leadName: 'Al Reef Trading E-commerce Upgrade',
    companyName: 'Al Reef Trading W.L.L.',
    meetingType: 'Online',
    platform: 'Google Meet',
    meetingLink: 'https://meet.google.com/sys-alreef-kickoff',
    date: '2026-08-15',
    time: '10:00 AM',
    duration: '1 hour',
    salesperson: 'Rashid Mahmood',
    clientAttendees: ['Yousif Al-Hamad', 'Tariq (IT)'],
    syskodeAttendees: ['Aswin Kumar', 'Mohammed Hassan', 'Priya Sharma'],
    purpose: 'Official Project Kickoff & Milestone Alignment',
    agenda: '1. Team introductions\n2. Design sprint schedule\n3. Credential handover\n4. Next sprint demo date',
    reminder: true,
    status: 'Scheduled'
  },
  {
    id: 'meet-6',
    leadId: 'lead-3',
    leadName: 'Bahrain Finance Payment Gateway API',
    companyName: 'Bahrain Finance Gateway B.S.C.',
    meetingType: 'Online',
    platform: 'Zoom',
    meetingLink: 'https://zoom.us/j/syskode-bhfinance',
    date: '2026-08-16',
    time: '01:30 PM',
    duration: '1 hour',
    salesperson: 'Rashid Mahmood',
    clientAttendees: ['Hassan Al-Majed (CTO)', 'Zainab (Compliance)'],
    syskodeAttendees: ['Rashid Mahmood', 'Vikram Singh'],
    purpose: 'Security & HSM Key Exchange Technical Review',
    agenda: '1. Central Bank audit requirements\n2. HSM tokenization flow\n3. Sandbox API testing date',
    notes: 'Technical review with client compliance team.',
    reminder: true,
    status: 'Scheduled'
  },
  {
    id: 'meet-7',
    leadId: 'lead-4',
    leadName: 'Pearl Logistics Fleet Management ERP',
    companyName: 'Pearl Logistics W.L.L.',
    meetingType: 'Offline',
    location: 'Pearl Logistics Depot, Hidd Industrial Zone',
    address: 'Road 1520, Hidd, Kingdom of Bahrain',
    date: '2026-08-05',
    time: '03:00 PM',
    duration: '1.5 hours',
    salesperson: 'Fatima Al-Sayed',
    clientAttendees: ['Mahmood Al-Saffar (Operations Manager)'],
    syskodeAttendees: ['Fatima Al-Sayed', 'Aswin Kumar'],
    purpose: 'Depot Fleet Operations Discovery Workshop',
    notes: 'Inspected hardware trackers on 40 delivery trucks.',
    status: 'Completed',
    minutes: {
      requirementsDiscussed: 'GPS protocol, driver smartphone app, real-time dispatch dashboard.',
      budgetDiscussion: 'Target budget BHD 9,800.',
      nextAction: 'Finalize protocol specification with hardware supplier.',
      followUpDate: '2026-08-12'
    }
  },
  {
    id: 'meet-8',
    leadId: 'lead-7',
    leadName: 'Capital Motors Zoho CRM Implementation',
    companyName: 'Capital Motors W.L.L.',
    meetingType: 'Online',
    platform: 'Google Meet',
    meetingLink: 'https://meet.google.com/sys-capital-zoho',
    date: '2026-08-09',
    time: '11:30 AM',
    duration: '45 mins',
    salesperson: 'Rashid Mahmood',
    clientAttendees: ['Ebrahim Al-Doy (Sales GM)'],
    syskodeAttendees: ['Ali Ahmed'],
    purpose: 'Zoho One Sales Automation Workflow Review',
    notes: 'Mapped showroom lead intake and WhatsApp message templates.',
    status: 'Completed',
    minutes: {
      requirementsDiscussed: 'Zoho CRM + WhatsApp integration for quick test drive scheduling.',
      budgetDiscussion: 'BHD 3,800 fixed cost.',
      nextAction: 'Configure Zoho CRM sandbox pipeline.',
      followUpDate: '2026-08-16'
    }
  }
];

export const mockProposals: ProposalDocument[] = [
  {
    id: 'doc-1',
    leadId: 'lead-1',
    documentName: 'Al Reef E-Commerce Technical & Commercial Proposal',
    category: 'Combined Proposal',
    currentVersionId: 'ver-102',
    versions: [
      {
        id: 'ver-101',
        version: 'V1.0',
        fileName: 'Al_Reef_Proposal_V1.pdf',
        fileSize: '2.4 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-1/Al_Reef_Proposal_V1.pdf',
        uploadedBy: 'Rashid Mahmood',
        uploadedDate: '2026-07-20',
        notes: 'Initial scope proposal submitted to client.',
        isCurrentVersion: false
      },
      {
        id: 'ver-102',
        version: 'V2.0',
        fileName: 'Al_Reef_Proposal_V2_Final.pdf',
        fileSize: '2.8 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-1/Al_Reef_Proposal_V2_Final.pdf',
        uploadedBy: 'Rashid Mahmood',
        uploadedDate: '2026-08-01',
        notes: 'Revised version with Tap + BenefitPay payment gateway integration scope.',
        isCurrentVersion: true
      }
    ]
  },
  {
    id: 'doc-2',
    leadId: 'lead-2',
    documentName: 'Gulf Healthcare Patient Portal Technical Proposal',
    category: 'Technical Proposal',
    currentVersionId: 'ver-201',
    versions: [
      {
        id: 'ver-201',
        version: 'V1.0',
        fileName: 'Gulf_Health_Technical_Spec_V1.pdf',
        fileSize: '3.1 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-2/Gulf_Health_Technical_Spec_V1.pdf',
        uploadedBy: 'Fatima Al-Sayed',
        uploadedDate: '2026-07-25',
        notes: 'Detailed architecture with HIPAA security specifications.',
        isCurrentVersion: true
      }
    ]
  },
  {
    id: 'doc-3',
    leadId: 'lead-5',
    documentName: 'Oasis Luxury E-Commerce Scope Document',
    category: 'Scope Document',
    currentVersionId: 'ver-301',
    versions: [
      {
        id: 'ver-301',
        version: 'V1.0',
        fileName: 'Oasis_ECommerce_Scope_V1.pdf',
        fileSize: '1.9 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-5/Oasis_ECommerce_Scope_V1.pdf',
        uploadedBy: 'Rashid Mahmood',
        uploadedDate: '2026-08-05',
        notes: 'Functional scope covering React Native mobile app features.',
        isCurrentVersion: true
      }
    ]
  },
  {
    id: 'doc-4',
    leadId: 'lead-3',
    documentName: 'Bahrain Finance Gateway Architecture & Security Spec',
    category: 'Technical Proposal',
    currentVersionId: 'ver-401',
    versions: [
      {
        id: 'ver-401',
        version: 'V1.0',
        fileName: 'BH_Finance_Gateway_Tech_Spec_V1.pdf',
        fileSize: '4.2 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-3/BH_Finance_Gateway_Tech_Spec_V1.pdf',
        uploadedBy: 'Rashid Mahmood',
        uploadedDate: '2026-08-03',
        notes: 'High security transaction tokenization and central bank compliance architecture.',
        isCurrentVersion: true
      }
    ]
  },
  {
    id: 'doc-5',
    leadId: 'lead-6',
    documentName: 'Dilmun Hotel Booking Portal Proposal V1.0',
    category: 'Combined Proposal',
    currentVersionId: 'ver-501',
    versions: [
      {
        id: 'ver-501',
        version: 'V1.0',
        fileName: 'Dilmun_Hotel_Booking_Proposal.pdf',
        fileSize: '2.1 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-6/Dilmun_Hotel_Booking_Proposal.pdf',
        uploadedBy: 'Fatima Al-Sayed',
        uploadedDate: '2026-08-02',
        notes: 'Proposal for Opera PMS integration and booking engine UI.',
        isCurrentVersion: true
      }
    ]
  },
  {
    id: 'doc-6',
    leadId: 'lead-8',
    documentName: 'Royal Food Mobile Ordering App Commercial Scope',
    category: 'Scope Document',
    currentVersionId: 'ver-601',
    versions: [
      {
        id: 'ver-601',
        version: 'V1.0',
        fileName: 'Royal_Food_Ordering_Scope.pdf',
        fileSize: '1.8 MB',
        fileType: 'application/pdf',
        storagePath: 'proposals/lead-8/Royal_Food_Ordering_Scope.pdf',
        uploadedBy: 'Fatima Al-Sayed',
        uploadedDate: '2026-08-06',
        notes: 'PosRocket POS connector and customer iOS/Android wireframes.',
        isCurrentVersion: true
      }
    ]
  }
];

export const mockPricings: SyskodePricing[] = [
  {
    id: 'prc-1',
    leadId: 'lead-1',
    version: 'V2.0 Final',
    currency: 'BHD',
    developmentPrice: 5000,
    hostingPrice: 500,
    supportPrice: 600,
    amcPrice: 400,
    otherCharges: 0,
    discount: 500,
    vatPercentage: 10,
    vatAmount: 600,
    total: 6000,
    finalAmount: 6600,
    notes: 'All-inclusive price including 1-year cloud hosting & Tap gateway setup.',
    uploadedDate: '2026-08-01',
    uploadedBy: 'Rashid Mahmood',
    isCurrent: true
  },
  {
    id: 'prc-2',
    leadId: 'lead-2',
    version: 'V1.0',
    currency: 'BHD',
    developmentPrice: 10000,
    hostingPrice: 1000,
    supportPrice: 1200,
    amcPrice: 800,
    otherCharges: 0,
    discount: 1000,
    vatPercentage: 10,
    vatAmount: 1200,
    total: 12000,
    finalAmount: 13200,
    notes: 'Patient portal development + 1 year SLA support.',
    uploadedDate: '2026-07-28',
    uploadedBy: 'Fatima Al-Sayed',
    isCurrent: true
  }
];

export const mockVendors: Vendor[] = [
  {
    id: 'vnd-1',
    leadId: 'lead-2',
    vendorName: 'Vendor Alpha Software Solutions W.L.L.',
    contactPerson: 'Karam Ali',
    email: 'karam@vendoralpha.bh',
    phone: '+973 1700 9988',
    notes: 'Competitor submitted proposal for Gulf Healthcare project.',
    proposals: [
      {
        id: 'vp-1',
        version: 'V1.0',
        fileName: 'VendorAlpha_GulfHealth_Proposal.pdf',
        uploadedDate: '2026-08-02',
        notes: 'Proposed PHP / WordPress portal'
      }
    ],
    pricings: [
      {
        id: 'vprc-1',
        version: 'V1.0',
        price: 11500,
        currency: 'BHD',
        vat: 1150,
        discount: 0,
        finalPrice: 12650,
        notes: 'Lower initial development cost, but excludes annual license and SLA support.',
        uploadedDate: '2026-08-02'
      }
    ]
  },
  {
    id: 'vnd-2',
    leadId: 'lead-2',
    vendorName: 'Vendor Beta Tech GCC',
    contactPerson: 'Sanjay Patel',
    email: 'sanjay@vendorbeta.com',
    phone: '+973 1744 5511',
    notes: 'Regional software vendor based in Dubai.',
    proposals: [
      {
        id: 'vp-2',
        version: 'V1.0',
        fileName: 'VendorBeta_Healthcare_Doc.pdf',
        uploadedDate: '2026-08-04',
        notes: 'SaaS monthly subscription model.'
      }
    ],
    pricings: [
      {
        id: 'vprc-2',
        version: 'V1.0',
        price: 14000,
        currency: 'BHD',
        vat: 1400,
        discount: 500,
        finalPrice: 14900,
        notes: 'High cost due to recurring per-patient subscription license.',
        uploadedDate: '2026-08-04'
      }
    ]
  }
];

export const mockProjects: Project[] = [
  {
    id: 'proj-101',
    projectId: 'SYS-PRJ-2026-01',
    leadId: 'lead-1',
    projectName: 'Al Reef E-Commerce Platform',
    client: 'Al Reef Trading W.L.L.',
    projectType: 'E-commerce Development',
    projectManager: 'Aswin Kumar',
    startDate: '2026-08-15',
    expectedCompletionDate: '2026-11-15',
    contractValue: 6600,
    currency: 'BHD',
    projectStatus: 'Development',
    priority: 'Critical',
    progressPercentage: 35,
    description: 'Full-stack React + Express + Supabase e-commerce portal with Tap & BenefitPay integration.',
    supportPeriod: '12 Months',
    amcStartDate: '2026-11-16',
    amcEndDate: '2027-11-15',
    healthStatus: 'On Track',
    healthExplanation: 'Sprint 1 UI wireframes and database migrations completed ahead of schedule.'
  },
  {
    id: 'proj-102',
    projectId: 'SYS-PRJ-2026-02',
    leadId: 'lead-3',
    projectName: 'Bahrain Finance Payment Gateway',
    client: 'Bahrain Finance Gateway B.S.C.',
    projectType: 'Custom Software',
    projectManager: 'Aswin Kumar',
    startDate: '2026-08-10',
    expectedCompletionDate: '2026-12-20',
    contractValue: 18500,
    currency: 'BHD',
    projectStatus: 'Requirements',
    priority: 'Critical',
    progressPercentage: 15,
    description: 'High-security transaction processor with HSM key management and audit logs.',
    supportPeriod: '24 Months',
    amcStartDate: '2026-12-21',
    amcEndDate: '2028-12-20',
    healthStatus: 'On Track',
    healthExplanation: 'Security compliance documentation in final review with central bank.'
  },
  {
    id: 'proj-103',
    projectId: 'SYS-PRJ-2026-03',
    leadId: 'lead-4',
    projectName: 'Pearl Fleet Management ERP',
    client: 'Pearl Logistics W.L.L.',
    projectType: 'ERP',
    projectManager: 'Aswin Kumar',
    startDate: '2026-08-01',
    expectedCompletionDate: '2026-10-30',
    contractValue: 9800,
    currency: 'BHD',
    projectStatus: 'UI/UX',
    priority: 'High',
    progressPercentage: 25,
    description: 'GPS fleet tracking, driver assignment, maintenance schedules and billing.',
    supportPeriod: '12 Months',
    amcStartDate: '2026-11-01',
    amcEndDate: '2027-10-31',
    healthStatus: 'Attention',
    healthExplanation: '1 task blocked pending client GPS hardware protocol specification sheet.'
  },
  {
    id: 'proj-104',
    projectId: 'SYS-PRJ-2026-04',
    projectName: 'Capital Motor CRM Integration',
    client: 'Capital Motors W.L.L.',
    projectType: 'Zoho',
    projectManager: 'Ali Ahmed',
    startDate: '2026-06-01',
    expectedCompletionDate: '2026-08-25',
    contractValue: 3800,
    currency: 'BHD',
    projectStatus: 'Internal Testing',
    priority: 'Medium',
    progressPercentage: 80,
    description: 'Zoho CRM workflow automation with WhatsApp customer notifications.',
    supportPeriod: '6 Months',
    healthStatus: 'On Track',
    healthExplanation: 'Internal QA pass rate at 92%. Client UAT set for next week.'
  },
  {
    id: 'proj-105',
    projectId: 'SYS-PRJ-2026-05',
    projectName: 'Dilmun Hotel Direct Booking Engine',
    client: 'Dilmun Hotels & Resorts',
    projectType: 'Website Development',
    projectManager: 'Aswin Kumar',
    startDate: '2026-05-10',
    expectedCompletionDate: '2026-08-30',
    contractValue: 5400,
    currency: 'BHD',
    projectStatus: 'Client UAT',
    priority: 'High',
    progressPercentage: 90,
    description: 'Bilingual booking portal with Opera PMS connector.',
    supportPeriod: '12 Months',
    healthStatus: 'Attention',
    healthExplanation: 'Client requested minor style adjustments on mobile checkout flow.'
  },
  {
    id: 'proj-106',
    projectId: 'SYS-PRJ-2026-06',
    projectName: 'Bahrain Healthcare Directory App',
    client: 'Ministry of Health Partner Network',
    projectType: 'Mobile Applications',
    projectManager: 'Aswin Kumar',
    startDate: '2026-02-01',
    expectedCompletionDate: '2026-06-30',
    actualCompletionDate: '2026-06-28',
    contractValue: 14000,
    currency: 'BHD',
    projectStatus: 'Completed',
    priority: 'Medium',
    progressPercentage: 100,
    description: 'Cross-platform mobile directory for clinics and pharmacies across Kingdom of Bahrain.',
    supportPeriod: '12 Months',
    amcStartDate: '2026-07-01',
    amcEndDate: '2027-06-30',
    healthStatus: 'On Track',
    healthExplanation: 'Live in Apple App Store and Google Play Store.'
  }
];

export const mockProjectMembers: ProjectMember[] = [
  {
    id: 'pm-1',
    projectId: 'proj-101',
    employeeName: 'Aswin Kumar',
    role: 'Project Manager',
    responsibility: 'Overall project execution, client communication, sprint planning',
    startDate: '2026-08-15',
    status: 'Working',
    currentTask: 'Conducting Sprint 1 planning workshop'
  },
  {
    id: 'pm-2',
    projectId: 'proj-101',
    employeeName: 'Mohammed Hassan',
    role: 'Frontend Developer',
    responsibility: 'React 19 storefront UI, checkout forms, product filters',
    startDate: '2026-08-15',
    status: 'Working',
    currentTask: 'Building product detail page components'
  },
  {
    id: 'pm-3',
    projectId: 'proj-101',
    employeeName: 'Priya Sharma',
    role: 'Backend Developer',
    responsibility: 'Supabase PostgreSQL database schema, Express API server, Tap payment webhooks',
    startDate: '2026-08-15',
    status: 'Working',
    currentTask: 'Setting up Tap Payment webhook route'
  },
  {
    id: 'pm-4',
    projectId: 'proj-101',
    employeeName: 'Sara Al-Mannai',
    role: 'QA',
    responsibility: 'E-commerce test suite creation, manual QA, bug tracking',
    startDate: '2026-08-20',
    status: 'Assigned',
    currentTask: 'Drafting responsive test cases'
  },
  {
    id: 'pm-5',
    projectId: 'proj-102',
    employeeName: 'Aswin Kumar',
    role: 'Project Manager',
    responsibility: 'Central bank compliance reporting & roadmap management',
    startDate: '2026-08-10',
    status: 'Working'
  },
  {
    id: 'pm-6',
    projectId: 'proj-102',
    employeeName: 'Priya Sharma',
    role: 'Backend Developer',
    responsibility: 'Security architecture & HSM API connectors',
    startDate: '2026-08-10',
    status: 'Working'
  },
  {
    id: 'pm-7',
    projectId: 'proj-102',
    employeeName: 'Vikram Singh',
    role: 'DevOps',
    responsibility: 'Kubernetes deployment, AWS cloud infrastructure hardening',
    startDate: '2026-08-10',
    status: 'Working'
  },
  {
    id: 'pm-8',
    projectId: 'proj-103',
    employeeName: 'Aswin Kumar',
    role: 'Project Manager',
    responsibility: 'Fleet ERP sprint planning & hardware API alignment',
    startDate: '2026-08-01',
    status: 'Working'
  },
  {
    id: 'pm-9',
    projectId: 'proj-103',
    employeeName: 'Mohammed Hassan',
    role: 'Frontend Developer',
    responsibility: 'GPS map tracking view & dispatch dashboard',
    startDate: '2026-08-01',
    status: 'Working'
  },
  {
    id: 'pm-10',
    projectId: 'proj-104',
    employeeName: 'Ali Ahmed',
    role: 'Project Manager',
    responsibility: 'Zoho One implementation & WhatsApp automated flows',
    startDate: '2026-06-01',
    status: 'Working'
  },
  {
    id: 'pm-11',
    projectId: 'proj-105',
    employeeName: 'Mohammed Hassan',
    role: 'Frontend Developer',
    responsibility: 'Bilingual hotel booking widget & mobile layout',
    startDate: '2026-05-10',
    status: 'Working'
  },
  {
    id: 'pm-12',
    projectId: 'proj-106',
    employeeName: 'Sara Al-Mannai',
    role: 'QA',
    responsibility: 'Healthcare app directory testing & app store certification',
    startDate: '2026-02-01',
    status: 'Working'
  }
];

export const mockResponsibilities: ResponsibilityMatrixItem[] = [
  { id: 'resp-1', projectId: 'proj-101', responsibility: 'Client Communication', primaryOwner: 'Aswin Kumar', backupOwner: 'Jerin Varghese', status: 'Assigned' },
  { id: 'resp-2', projectId: 'proj-101', responsibility: 'Project Management', primaryOwner: 'Aswin Kumar', backupOwner: 'Salman Al-Khalifa', status: 'In Progress' },
  { id: 'resp-3', projectId: 'proj-101', responsibility: 'UI/UX Design', primaryOwner: 'Mohammed Hassan', backupOwner: 'Aswin Kumar', status: 'In Progress' },
  { id: 'resp-4', projectId: 'proj-101', responsibility: 'Frontend Development', primaryOwner: 'Mohammed Hassan', backupOwner: 'Ali Ahmed', status: 'In Progress' },
  { id: 'resp-5', projectId: 'proj-101', responsibility: 'Backend & Database', primaryOwner: 'Priya Sharma', backupOwner: 'Vikram Singh', status: 'In Progress' },
  { id: 'resp-6', projectId: 'proj-101', responsibility: 'Domain & DNS', primaryOwner: 'Vikram Singh', backupOwner: 'Priya Sharma', status: 'Verified' },
  { id: 'resp-7', projectId: 'proj-101', responsibility: 'Hosting Setup', primaryOwner: 'Vikram Singh', backupOwner: 'Priya Sharma', status: 'Verified' },
  { id: 'resp-8', projectId: 'proj-101', responsibility: 'SSL Certificate', primaryOwner: 'Vikram Singh', backupOwner: 'Mohammed Hassan', status: 'Verified' },
  { id: 'resp-9', projectId: 'proj-101', responsibility: 'Payment Gateway Integration', primaryOwner: 'Priya Sharma', backupOwner: 'Mohammed Hassan', status: 'In Progress' },
  { id: 'resp-10', projectId: 'proj-101', responsibility: 'QA Testing', primaryOwner: 'Sara Al-Mannai', backupOwner: 'Aswin Kumar', status: 'Pending' },
  { id: 'resp-11', projectId: 'proj-101', responsibility: 'Backups & Disaster Recovery', primaryOwner: 'Vikram Singh', backupOwner: 'Priya Sharma', status: 'Pending' },
  { id: 'resp-12', projectId: 'proj-101', responsibility: 'Client Training', primaryOwner: 'Aswin Kumar', backupOwner: 'Mohammed Hassan', status: 'Pending' },
  { id: 'resp-13', projectId: 'proj-102', responsibility: 'Central Bank Compliance Audit', primaryOwner: 'Aswin Kumar', backupOwner: 'Priya Sharma', status: 'In Progress' },
  { id: 'resp-14', projectId: 'proj-102', responsibility: 'HSM Key Management Security', primaryOwner: 'Priya Sharma', backupOwner: 'Vikram Singh', status: 'In Progress' },
  { id: 'resp-15', projectId: 'proj-103', responsibility: 'GPS Hardware Protocol Sync', primaryOwner: 'Aswin Kumar', backupOwner: 'Mohammed Hassan', status: 'Pending' },
  { id: 'resp-16', projectId: 'proj-104', responsibility: 'Zoho CRM Webhook Setup', primaryOwner: 'Ali Ahmed', backupOwner: 'Priya Sharma', status: 'Verified' },
  { id: 'resp-17', projectId: 'proj-105', responsibility: 'Opera PMS API Connector', primaryOwner: 'Priya Sharma', backupOwner: 'Aswin Kumar', status: 'Verified' },
  { id: 'resp-18', projectId: 'proj-106', responsibility: 'Mobile Store Deployment', primaryOwner: 'Vikram Singh', backupOwner: 'Sara Al-Mannai', status: 'Verified' }
];

export const mockTasks: Task[] = [
  {
    id: 'tsk-101',
    projectId: 'proj-101',
    projectName: 'Al Reef E-Commerce Platform',
    taskName: 'Setup Supabase PostgreSQL Schemas and RLS Policies',
    module: 'Database',
    description: 'Define tables for products, orders, users, and configure Row Level Security policies.',
    assignedMember: 'Priya Sharma',
    priority: 'Critical',
    status: 'Completed',
    startDate: '2026-08-15',
    dueDate: '2026-08-18',
    estimatedHours: 12,
    actualHours: 10,
    commentsCount: 3
  },
  {
    id: 'tsk-102',
    projectId: 'proj-101',
    projectName: 'Al Reef E-Commerce Platform',
    taskName: 'Design Mobile Responsive Product Grid and Cart View',
    module: 'UI/UX',
    description: 'Implement Tailwind CSS product cards with optimistic cart item count update.',
    assignedMember: 'Mohammed Hassan',
    priority: 'High',
    status: 'In Progress',
    startDate: '2026-08-18',
    dueDate: '2026-08-22',
    estimatedHours: 16,
    actualHours: 8,
    commentsCount: 2
  },
  {
    id: 'tsk-103',
    projectId: 'proj-101',
    projectName: 'Al Reef E-Commerce Platform',
    taskName: 'Integrate Tap Payment Gateway Webhook Handler',
    module: 'Payments',
    description: 'Create server-side route `/api/payments/tap/webhook` with HMAC SHA256 signature verification.',
    assignedMember: 'Priya Sharma',
    priority: 'Critical',
    status: 'In Progress',
    startDate: '2026-08-20',
    dueDate: '2026-08-25',
    estimatedHours: 14,
    actualHours: 4,
    commentsCount: 1
  },
  {
    id: 'tsk-104',
    projectId: 'proj-103',
    projectName: 'Pearl Fleet Management ERP',
    taskName: 'Obtain GPS Hardware API Protocol Specification from Client',
    module: 'Integrations',
    description: 'Contact client lead Hassan for Teltonika GPS hardware documentation.',
    assignedMember: 'Aswin Kumar',
    priority: 'Critical',
    status: 'Blocked',
    startDate: '2026-08-05',
    dueDate: '2026-08-10',
    estimatedHours: 4,
    actualHours: 6,
    commentsCount: 5
  },
  {
    id: 'tsk-105',
    projectId: 'proj-104',
    projectName: 'Capital Motor CRM Integration',
    taskName: 'Execute End-to-End QA Test Cases for WhatsApp Lead Trigger',
    module: 'QA',
    description: 'Verify WhatsApp message is dispatched immediately when new lead is added in Zoho.',
    assignedMember: 'Sara Al-Mannai',
    priority: 'High',
    status: 'Review',
    startDate: '2026-08-10',
    dueDate: '2026-08-14',
    estimatedHours: 8,
    actualHours: 7,
    commentsCount: 2
  },
  {
    id: 'tsk-106',
    projectId: 'proj-102',
    projectName: 'Bahrain Finance Payment Gateway',
    taskName: 'Draft Central Bank Security Audit Documentation',
    module: 'Security',
    description: 'Prepare ISO27001 & PCI-DSS compliance evidence files for banking auditor.',
    assignedMember: 'Priya Sharma',
    priority: 'Critical',
    status: 'In Progress',
    startDate: '2026-08-12',
    dueDate: '2026-08-20',
    estimatedHours: 20,
    actualHours: 12,
    commentsCount: 4
  },
  {
    id: 'tsk-107',
    projectId: 'proj-105',
    projectName: 'Dilmun Hotel Direct Booking Engine',
    taskName: 'Mobile Checkout Opera PMS Latency Test',
    module: 'Performance',
    description: 'Optimize booking payload to reduce response time below 800ms.',
    assignedMember: 'Mohammed Hassan',
    priority: 'High',
    status: 'In Progress',
    startDate: '2026-08-11',
    dueDate: '2026-08-16',
    estimatedHours: 10,
    actualHours: 5,
    commentsCount: 1
  }
];

export const mockCredentials: Credential[] = [
  {
    id: 'crd-1',
    projectId: 'proj-101',
    category: 'Hosting',
    service: 'AWS Cloud Console (Bahrain me-south-1)',
    loginUrl: 'https://syskode-alreef.signin.aws.amazon.com/console',
    username: 'alreef-deploy-admin',
    passwordSecret: 'p@ssW0rd!2026#AWS',
    accountEmail: 'aws-admin@syskode.com',
    responsiblePerson: 'Vikram Singh',
    notes: 'IAM user created for CI/CD Cloud Run container deployment.',
    lastUpdated: '2026-08-15',
    updatedBy: 'Vikram Singh'
  },
  {
    id: 'crd-2',
    projectId: 'proj-101',
    category: 'Supabase',
    service: 'Supabase Database Dashboard',
    loginUrl: 'https://app.supabase.com/project/ia5y7mpj7hlnfv4xc6e27v',
    username: 'syskode-alreef-owner',
    passwordSecret: 'Sup@b@se#2026SecretKey!',
    accountEmail: 'dev@syskode.com',
    responsiblePerson: 'Priya Sharma',
    notes: 'Anon key is safe in frontend. Service role key kept strictly in Express server .env.',
    lastUpdated: '2026-08-15',
    updatedBy: 'Priya Sharma'
  },
  {
    id: 'crd-3',
    projectId: 'proj-101',
    category: 'Payment Gateway',
    service: 'Tap Payments Merchant Dashboard',
    loginUrl: 'https://dashboard.tap.company',
    username: 'yousif@alreef.bh',
    passwordSecret: 'T@pPay2026#Merchant',
    accountEmail: 'yousif@alreef.bh',
    responsiblePerson: 'Priya Sharma',
    notes: 'Production API Secret Key: sk_test_TapKey99882211.',
    lastUpdated: '2026-08-16',
    updatedBy: 'Priya Sharma'
  },
  {
    id: 'crd-4',
    projectId: 'proj-105',
    category: 'Domain',
    service: 'GoDaddy Registrar Account',
    loginUrl: 'https://sso.godaddy.com',
    username: 'dilmun-godaddy-admin',
    passwordSecret: 'D1lmun#2026Godaddy',
    accountEmail: 'faisal@dilmunhotels.com',
    responsiblePerson: 'Vikram Singh',
    notes: 'Domain dilmunhotels.com DNS managed via Cloudflare.',
    lastUpdated: '2026-05-12',
    updatedBy: 'Vikram Singh'
  }
];

export const mockDomains: DomainRecord[] = [
  {
    id: 'dom-1',
    projectId: 'proj-101',
    domainName: 'alreef.bh',
    registrar: 'TRA Bahrain / Batelco',
    accountEmail: 'yousif@alreef.bh',
    purchasedBy: 'Client',
    responsiblePerson: 'Vikram Singh',
    purchaseDate: '2025-09-01',
    renewalDate: '2026-09-01',
    autoRenewal: true,
    cost: 25,
    currency: 'BHD',
    status: 'Pending Renewal'
  },
  {
    id: 'dom-2',
    projectId: 'proj-105',
    domainName: 'dilmunhotels.com',
    registrar: 'GoDaddy',
    accountEmail: 'faisal@dilmunhotels.com',
    purchasedBy: 'Client',
    responsiblePerson: 'Vikram Singh',
    purchaseDate: '2023-08-28',
    renewalDate: '2026-08-28',
    autoRenewal: false,
    cost: 18,
    currency: 'BHD',
    status: 'Pending Renewal'
  },
  {
    id: 'dom-3',
    projectId: 'proj-104',
    domainName: 'capitalmotors.bh',
    registrar: 'TRA Bahrain',
    accountEmail: 'ebrahim@capitalmotors.bh',
    purchasedBy: 'Syskode',
    responsiblePerson: 'Vikram Singh',
    purchaseDate: '2025-06-01',
    renewalDate: '2026-08-18',
    autoRenewal: true,
    cost: 25,
    currency: 'BHD',
    status: 'Pending Renewal'
  }
];

export const mockHosting: HostingAccount[] = [
  {
    id: 'hst-1',
    projectId: 'proj-101',
    hostingProvider: 'AWS Cloud (Bahrain)',
    hostingPlan: 't4g.medium EC2 + RDS PostgreSQL',
    serverIp: '15.185.120.44',
    controlPanel: 'AWS Management Console',
    accountEmail: 'aws-admin@syskode.com',
    responsiblePerson: 'Vikram Singh',
    startDate: '2026-08-15',
    renewalDate: '2027-08-15',
    cost: 480,
    currency: 'BHD',
    billingCycle: 'Annually',
    status: 'Active'
  },
  {
    id: 'hst-2',
    projectId: 'proj-105',
    hostingProvider: 'Hostinger Business Cloud',
    hostingPlan: 'Cloud Professional',
    serverIp: '185.224.138.92',
    controlPanel: 'hPanel',
    accountEmail: 'faisal@dilmunhotels.com',
    responsiblePerson: 'Vikram Singh',
    startDate: '2025-08-20',
    renewalDate: '2026-08-20',
    cost: 120,
    currency: 'BHD',
    billingCycle: 'Annually',
    status: 'Pending Renewal'
  }
];

export const mockSSL: SSLCertificate[] = [
  {
    id: 'ssl-1',
    projectId: 'proj-101',
    provider: 'Let\'s Encrypt Wildcard SSL',
    issuedDate: '2026-08-15',
    expiryDate: '2026-11-13',
    autoRenew: true,
    responsiblePerson: 'Vikram Singh',
    status: 'Active'
  },
  {
    id: 'ssl-2',
    projectId: 'proj-105',
    provider: 'Sectigo PositiveSSL',
    issuedDate: '2025-08-25',
    expiryDate: '2026-08-25',
    autoRenew: false,
    responsiblePerson: 'Vikram Singh',
    status: 'Expiring Soon'
  }
];

export const mockRepositories: RepositoryRecord[] = [
  {
    id: 'repo-1',
    projectId: 'proj-101',
    githubUrl: 'https://github.com/syskode-tech/alreef-ecommerce-web',
    repositoryOwner: 'syskode-tech',
    mainBranch: 'main',
    developmentBranch: 'develop',
    deploymentBranch: 'production',
    responsibleDeveloper: 'Mohammed Hassan'
  },
  {
    id: 'repo-2',
    projectId: 'proj-102',
    githubUrl: 'https://github.com/syskode-tech/bfg-payment-gateway',
    repositoryOwner: 'syskode-tech',
    mainBranch: 'main',
    developmentBranch: 'staging',
    deploymentBranch: 'release/v1.0',
    responsibleDeveloper: 'Priya Sharma'
  }
];

export const mockDeployments: DeploymentRecord[] = [
  {
    id: 'dep-1',
    projectId: 'proj-101',
    productionUrl: 'https://alreef.bh',
    stagingUrl: 'https://staging.alreef.syskode.dev',
    developmentUrl: 'https://dev.alreef.syskode.dev',
    deploymentProvider: 'Google Cloud Run / Vercel',
    responsiblePerson: 'Vikram Singh',
    lastDeployment: '2026-08-11 16:30',
    deploymentNotes: 'V1.0.2 deployed. Passed health check tests.'
  }
];

export const mockTestCases: TestCase[] = [
  {
    id: 'tc-1',
    testCaseId: 'SYS-TC-101',
    projectId: 'proj-101',
    module: 'Responsive Design',
    feature: 'Mobile Viewport (390px)',
    scenario: 'Verify navigation menu transforms to mobile drawer without horizontal scroll',
    preconditions: 'Screen width set to 390px',
    steps: [
      '1. Load homepage on mobile viewport',
      '2. Tap hamburger menu icon',
      '3. Select "Categories" menu item',
      '4. Verify drawer closes and page smooth scrolls'
    ],
    expectedResult: 'Drawer opens smoothly, 0px horizontal overflow, content renders cleanly.',
    actualResult: 'Passed with zero layout shift.',
    status: 'Passed',
    priority: 'Critical',
    severity: 'Major',
    assignedQA: 'Sara Al-Mannai',
    testedDate: '2026-08-11',
    environment: 'Staging',
    browser: 'Mobile Safari (iOS 17)',
    device: 'iPhone 15 Pro'
  },
  {
    id: 'tc-2',
    testCaseId: 'SYS-TC-102',
    projectId: 'proj-101',
    module: 'E-commerce Checkout',
    feature: 'Tap Payment Gateway Integration',
    scenario: 'Verify successful order creation upon Tap payment gateway approval',
    preconditions: 'User has 2 items in cart (Total > BHD 0)',
    steps: [
      '1. Proceed to checkout page',
      '2. Enter valid Bahrain delivery address',
      '3. Select "Credit Card / BenefitPay via Tap"',
      '4. Enter test card credentials and submit'
    ],
    expectedResult: 'Tap redirects back to order success page, order status becomes "Paid", confirmation email dispatched.',
    actualResult: 'Webhook signature validation failed on first attempt due to missing secret key in headers.',
    status: 'Failed',
    priority: 'Critical',
    severity: 'Blocker',
    assignedQA: 'Sara Al-Mannai',
    testedDate: '2026-08-11',
    environment: 'Staging',
    browser: 'Chrome 127',
    device: 'Desktop MacBook Pro'
  },
  {
    id: 'tc-3',
    testCaseId: 'SYS-TC-103',
    projectId: 'proj-101',
    module: 'Security & Validation',
    feature: 'Input Sanitization',
    scenario: 'Verify customer search bar prevents XSS script injection',
    preconditions: 'User on search input bar',
    steps: [
      '1. Type `<script>alert("xss")</script>` into search input',
      '2. Press Enter or click Search icon'
    ],
    expectedResult: 'Input treats text as literal search term without executing script.',
    actualResult: 'Safely escaped and rendered as text.',
    status: 'Passed',
    priority: 'High',
    severity: 'Critical',
    assignedQA: 'Sara Al-Mannai',
    testedDate: '2026-08-10',
    environment: 'Staging',
    browser: 'Chrome 127',
    device: 'Desktop'
  },
  {
    id: 'tc-4',
    testCaseId: 'SYS-TC-104',
    projectId: 'proj-104',
    module: 'Zoho CRM Integration',
    feature: 'WhatsApp Lead Notification',
    scenario: 'Verify lead added in Zoho CRM triggers instant WhatsApp template message',
    preconditions: 'Zoho API webhook active',
    steps: [
      '1. Create test lead in Zoho CRM',
      '2. Set status to "Follow-up Required"',
      '3. Check test recipient phone WhatsApp inbox'
    ],
    expectedResult: 'WhatsApp message arrives within 5 seconds with personalized customer name.',
    actualResult: 'Message arrived in 2.8 seconds.',
    status: 'Passed',
    priority: 'High',
    severity: 'Major',
    assignedQA: 'Sara Al-Mannai',
    testedDate: '2026-08-10',
    environment: 'Production Staging',
    browser: 'N/A',
    device: 'Samsung S24'
  },
  {
    id: 'tc-5',
    testCaseId: 'SYS-TC-105',
    projectId: 'proj-105',
    module: 'Booking Engine',
    feature: 'Opera PMS Synchronization',
    scenario: 'Verify room availability updates dynamically when date range picker changes',
    preconditions: 'Connected to PMS sandbox',
    steps: [
      '1. Select check-in date: 2026-09-01, check-out date: 2026-09-05',
      '2. Observe room category cards and rates'
    ],
    expectedResult: 'Rates and available rooms refresh in <800ms with skeleton loader state.',
    actualResult: 'Loader state missing during initial API call.',
    status: 'Retest',
    priority: 'Medium',
    severity: 'Minor',
    assignedQA: 'Sara Al-Mannai',
    testedDate: '2026-08-09',
    environment: 'Staging',
    browser: 'Safari',
    device: 'iPad Air'
  }
];

export const mockComments: Comment[] = [
  {
    id: 'cmt-1',
    relatedType: 'lead',
    relatedId: 'lead-2',
    userName: 'Fatima Al-Sayed',
    userRole: 'Sales',
    content: '@Jerin I have updated the AMC discount terms as discussed during yesterday\'s client call.',
    createdAt: '2026-08-08 15:30',
    mentions: ['Jerin Varghese']
  },
  {
    id: 'cmt-2',
    relatedType: 'project',
    relatedId: 'proj-101',
    userName: 'Aswin Kumar',
    userRole: 'Project Manager',
    content: '@Priya please verify the Tap Payment webhook secret in staging environment.',
    createdAt: '2026-08-11 17:15',
    mentions: ['Priya Sharma']
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    user: 'Rashid Mahmood',
    action: 'Lead Created',
    date: '2026-08-07',
    time: '09:30 AM',
    relatedRecordType: 'lead',
    relatedRecordId: 'lead-15',
    description: 'Created new lead "Al Baraka Insurance Claims Portal" for Al Baraka Takaful B.S.C.'
  },
  {
    id: 'act-2',
    user: 'Fatima Al-Sayed',
    action: 'Status Changed',
    date: '2026-08-08',
    time: '03:45 PM',
    relatedRecordType: 'lead',
    relatedRecordId: 'lead-2',
    description: 'Status changed from "Proposal Sent" to "Negotiation"'
  },
  {
    id: 'act-3',
    user: 'Rashid Mahmood',
    action: 'Proposal Uploaded',
    date: '2026-08-01',
    time: '11:15 AM',
    relatedRecordType: 'proposal',
    relatedRecordId: 'doc-1',
    description: 'Uploaded Al Reef Proposal V2 Final (2.8 MB)'
  },
  {
    id: 'act-4',
    user: 'Jerin Varghese',
    action: 'Lead Converted to Project',
    date: '2026-08-01',
    time: '02:00 PM',
    relatedRecordType: 'project',
    relatedRecordId: 'proj-101',
    description: 'Converted won lead "Al Reef Trading" to active project SYS-PRJ-2026-01'
  },
  {
    id: 'act-5',
    user: 'Sara Al-Mannai',
    action: 'Test Case Status Updated',
    date: '2026-08-11',
    time: '04:10 PM',
    relatedRecordType: 'testCase',
    relatedRecordId: 'tc-2',
    description: 'Test case SYS-TC-102 marked as Failed (Blocker severity)'
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Follow-up Due Today',
    message: 'Follow up with Dr. Tariq regarding revised commercial proposal for Gulf Healthcare.',
    type: 'followUp',
    date: '2026-08-13 09:00',
    isRead: false,
    linkTo: '/leads?id=lead-2'
  },
  {
    id: 'notif-2',
    title: 'Upcoming Meeting Tomorrow',
    message: 'Meeting scheduled with Dilmun Hotels & Resorts (Google Meet at 11:00 AM).',
    type: 'meeting',
    date: '2026-08-12 11:00',
    isRead: false,
    linkTo: '/meetings'
  },
  {
    id: 'notif-3',
    title: 'QA Test Case Failed',
    message: 'Sara marked Tap Payment Gateway test case as Failed (Blocker severity).',
    type: 'qa',
    date: '2026-08-11 16:15',
    isRead: false,
    linkTo: '/qa'
  },
  {
    id: 'notif-4',
    title: 'Domain Expiring Soon',
    message: 'Domain "capitalmotors.bh" is expiring in 6 days (18 August 2026).',
    type: 'renewal',
    date: '2026-08-12 08:00',
    isRead: false,
    linkTo: '/infrastructure'
  }
];
