export type CapabilityColor = 'green' | 'orange' | 'purple' | 'blue' | 'yellow' | 'pink';
export type ProjectKind = 'digital' | 'systems' | 'people';
export type ProjectVisual = 'dashboard' | 'structure' | 'support';

export type Capability = {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  color: CapabilityColor;
};

export type Project = {
  kind: ProjectKind;
  label: string;
  title: string[];
  description: string;
  visual: ProjectVisual;
};

export type ExperienceNiche = 'civil' | 'software' | 'operations' | 'customer';

export type Experience = {
  niche: ExperienceNiche;
  time: string;
  company: string;
  title: string;
  description: string;
  signal: string;
  tags: string[];
};

export const capabilities: Capability[] = [
  { icon: '⌘', title: 'Software', subtitle: 'development', description: 'Turning logic, data, and product intent into dependable web and mobile applications.', tags: ['JavaScript', 'React Native', 'APIs'], color: 'green' },
  { icon: '⌁', title: 'Web &', subtitle: 'experience', description: 'Designing digital spaces that feel clear, fast, and considered.', tags: ['UX / UI', 'Frontend', 'Systems'], color: 'orange' },
  { icon: '▱', title: 'Civil &', subtitle: 'construction', description: 'Connecting technical detail with practical coordination on site.', tags: ['Planning', 'Documentation', 'QA'], color: 'purple' },
  { icon: '◌', title: 'Customer', subtitle: 'success', description: 'Making every interaction an opportunity to build trust and momentum.', tags: ['Onboarding', 'Retention', 'Insight'], color: 'blue' },
  { icon: '⌕', title: 'IT & technical', subtitle: 'support', description: 'Finding the signal in the noise and getting people unstuck.', tags: ['Diagnostics', 'Systems', 'Enablement'], color: 'yellow' },
  { icon: '↝', title: 'CRM & helpdesk', subtitle: 'operations', description: 'Designing calmer workflows for teams and the customers they serve.', tags: ['Workflows', 'Data', 'Automation'], color: 'pink' },
];

export const projects: Project[] = [
  { kind: 'digital', label: 'Digital product · 2024', title: ['Fieldnote', 'operations hub'], description: 'A focused workspace concept for teams coordinating work across office and field.', visual: 'dashboard' },
  { kind: 'systems', label: 'Systems thinking · 2023', title: ['Build a better', 'handoff'], description: 'A documentation and coordination framework for complex project teams.', visual: 'structure' },
  { kind: 'people', label: 'Service design · 2023', title: ['The human', 'in the loop'], description: 'A support experience audit that puts clarity before complexity.', visual: 'support' },
];

export const experience: Experience[] = [
  { niche: 'software', time: 'Independent build', company: 'Selected software project', title: 'Fieldnote Ops Hub', description: 'A React and Node.js operations dashboard for coordinating work, tracking progress, and turning field updates into clear decisions.', signal: 'PRODUCT / OPERATIONS UI', tags: ['React', 'Node.js', 'REST APIs'] },
  { niche: 'software', time: 'Independent build', company: 'Selected mobile project', title: 'Kora Commerce Mobile', description: 'A React Native mobile commerce experience designed around quick discovery, smooth order flows, and useful customer updates.', signal: 'MOBILE / CUSTOMER FLOW', tags: ['React Native', 'Mobile UX', 'API integration'] },
  { niche: 'software', time: 'Independent build', company: 'Selected support project', title: 'SignalDesk Console', description: 'A focused helpdesk workspace that organizes tickets, customer context, and escalation signals into one calmer support surface.', signal: 'SYSTEM / SUPPORT SIGNAL', tags: ['React', 'CRM workflows', 'Helpdesk UI'] },
  { niche: 'software', time: 'Independent build', company: 'Selected field project', title: 'SiteFlow Tracker', description: 'A lightweight PHP and MySQL coordination tool for documenting site activity, team assignments, materials, and progress notes.', signal: 'FIELD / DATA SYSTEMS', tags: ['PHP', 'MySQL', 'Site operations'] },
  { niche: 'operations', time: 'Jun 2026 — Jul 2026', company: 'Avant Cyber Space UK', title: 'Team Manager', description: 'Led day-to-day operations, allocated responsibilities, supported recruitment, and coordinated team delivery.', signal: 'COMMAND / COORDINATION', tags: ['Team leadership', 'Operations', 'Recruitment'] },
  { niche: 'operations', time: 'Mar 2024 — Nov 2024', company: 'The VA Group · USA / Remote', title: 'Virtual Assistant', description: 'Kept client communication, calendars, appointments, chat support, and administrative workflows moving with precision.', signal: 'FLOW / ADMIN SYSTEMS', tags: ['Client support', 'Scheduling', 'Coordination'] },
  { niche: 'customer', time: 'Jan 2024 — Feb 2024', company: 'Report Owls · USA / Remote', title: 'Account Executive, Inside Sales', description: 'Ran credit consultations, daily upsell conversations, and retention-focused guidance for multiple prospects.', signal: 'CONVERSION / RETENTION', tags: ['Inside sales', 'Consultation', 'Retention'] },
  { niche: 'customer', time: 'Jan 2023 — Jan 2024', company: 'Konga · Remote', title: 'Support & Retention Executive', description: 'Resolved high-volume order and fulfilment tickets through live chat and helpdesk systems while protecting customer loyalty.', signal: 'SIGNAL / RESOLUTION', tags: ['Helpdesk', 'Live chat', 'Customer recovery'] },
  { niche: 'operations', time: 'Oct 2021 — Jan 2023', company: 'Crowdforce · USA / Nigeria', title: 'Customer Support & Operations', description: 'Handled escalations, supported sales and growth teams, and helped improve mapping processes and service timelines.', signal: 'MAP / SERVICE DELIVERY', tags: ['Escalations', 'Mapping', 'Growth support'] },
  { niche: 'customer', time: 'Oct 2021 — Jan 2023', company: 'Ravendex · Remote', title: 'Senior Community Manager', description: 'Built a community strategy that increased engagement by 25% and used feedback loops to improve future programming.', signal: 'COMMUNITY / +25% ENGAGEMENT', tags: ['Community', 'Feedback loops', 'Programming'] },
  { niche: 'customer', time: 'Nov 2020 — Jan 2023', company: 'Fox Finance · Remote', title: 'Community Engagement Specialist', description: 'Maintained brand consistency across events and secured 15+ partnerships with professionals and businesses.', signal: 'NETWORK / 15+ PARTNERSHIPS', tags: ['Partnerships', 'Brand voice', 'Engagement'] },
  { niche: 'customer', time: 'Jan 2019 — Jan 2021', company: 'Xdef Finance · Remote', title: 'Community Manager', description: 'Managed community growth, social engagement, conflict resolution, and initiatives that increased user interaction.', signal: 'GROWTH / COMMUNITY HEALTH', tags: ['Social media', 'Conflict resolution', 'Growth'] },
  { niche: 'customer', time: 'Jun 2017 — Oct 2019', company: 'MultiChoice Nigeria · Abuja', title: 'Sales Retention Executive (CVM)', description: 'Delivered outbound recovery initiatives, promoted packages, supported KYC processes, and cleaned customer databases.', signal: 'RECOVERY / CUSTOMER VALUE', tags: ['Retention', 'KYC', 'Data quality'] },
];

export const toolkitGroups = [
  {
    label: 'Software development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Node.js', 'React.js', 'React Native', 'Mobile app development', 'Responsive web apps', 'REST APIs', 'API integration', 'Database design', 'Git', 'Web application support'],
  },
  {
    label: 'IT & technical support',
    items: ['IT troubleshooting', 'Helpdesk support', 'Ticket management', 'Application support', 'Data management', 'Technical research', 'Reporting', 'Digital documentation'],
  },
  {
    label: 'CRM & business systems',
    items: ['Salesforce', 'Freshdesk', 'Zendesk', 'Zoho CRM', 'Shopify', 'Pipedrive', 'Bitrix24', 'Slack', 'Notion', 'CRM administration'],
  },
  {
    label: 'Operations & productivity',
    items: ['Microsoft Office', 'Google Workspace', 'Excel reporting', 'QuickBooks', 'Data entry', 'Scheduling', 'Workflow coordination', 'Recruitment support'],
  },
  {
    label: 'Civil & site operations',
    items: ['Construction support', 'Site operations', 'CAD / drawings', 'Site coordination', 'Mapping workflows', 'Quality documentation', 'Industrial operations', 'Team coordination'],
  },
  {
    label: 'Customer & growth',
    items: ['Customer service', 'Inside sales', 'Customer retention', 'KYC processes', 'Community management', 'Partnerships', 'Escalation handling', 'Client communication'],
  },
];
