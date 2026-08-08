export const AI_DISCLAIMER =
  "AI-generated observations are preliminary and require verification by a qualified engineer. NimaStruct does not replace professional structural assessment.";

export const overviewStats = [
  {
    id: "total",
    label: "Total Inspections",
    value: "24",
    change: "+4 this month",
    tone: "neutral",
    icon: "ClipboardList",
    trend: [8, 11, 9, 14, 16, 15, 19, 24],
  },
  {
    id: "active",
    label: "Active Inspections",
    value: "08",
    change: "+12% this month",
    tone: "brand",
    icon: "Activity",
    trend: [3, 4, 4, 6, 5, 7, 6, 8],
  },
  {
    id: "priority",
    label: "High-Priority Findings",
    value: "06",
    change: "2 require review",
    tone: "critical",
    icon: "TriangleAlert",
    trend: [2, 3, 2, 4, 3, 5, 4, 6],
  },
  {
    id: "reports",
    label: "Reports Generated",
    value: "18",
    change: "+3 this month",
    tone: "neutral",
    icon: "FileText",
    trend: [5, 7, 8, 9, 11, 13, 15, 18],
  },
];

export const inspectionFocus = [
  {
    building: "Green View Society",
    type: "Structural Audit",
    description: "Column and beam audit across Wing B, 4 findings pending sign-off.",
    status: "In Progress",
    priority: "High Priority",
    action: "View",
  },
  {
    building: "Sunrise Towers",
    type: "Crack Inspection",
    description: "AI flagged possible diagonal cracking on the 7th floor shear wall.",
    status: "Needs Review",
    priority: "Critical",
    action: "Review",
  },
  {
    building: "Orchid Residency",
    type: "Routine Inspection",
    description: "Building details captured, awaiting structural image upload.",
    status: "Draft",
    priority: "Low",
    action: "Continue",
  },
];

export const inspections = [
  {
    id: "INS-1042",
    building: "Green View Society",
    type: "Structural Audit",
    date: "2026-07-24",
    findings: 4,
    status: "In Progress",
    severity: "High",
    location: "Mumbai",
    buildingType: "Residential",
    age: "15 Years Old",
    inspector: "Ar. Nikita Rao",
  },
  {
    id: "INS-1041",
    building: "Sunrise Towers",
    type: "Crack Inspection",
    date: "2026-07-21",
    findings: 6,
    status: "Needs Review",
    severity: "Critical",
    location: "Pune",
    buildingType: "Commercial",
    age: "22 Years Old",
    inspector: "Er. Aditya Menon",
  },
  {
    id: "INS-1040",
    building: "Orchid Residency",
    type: "Routine Inspection",
    date: "2026-07-18",
    findings: 1,
    status: "Draft",
    severity: "Low",
    location: "Thane",
    buildingType: "Residential",
    age: "8 Years Old",
    inspector: "Er. Priya Nair",
  },
  {
    id: "INS-1039",
    building: "Lakeview Apartments",
    type: "Post-Monsoon Audit",
    date: "2026-07-12",
    findings: 3,
    status: "Completed",
    severity: "Moderate",
    location: "Nashik",
    buildingType: "Residential",
    age: "11 Years Old",
    inspector: "Er. Aditya Menon",
  },
  {
    id: "INS-1038",
    building: "Harbour Industrial Shed",
    type: "Structural Audit",
    date: "2026-07-06",
    findings: 5,
    status: "Completed",
    severity: "High",
    location: "Navi Mumbai",
    buildingType: "Industrial",
    age: "27 Years Old",
    inspector: "Er. Sameer Kulkarni",
  },
  {
    id: "INS-1037",
    building: "Civic Centre Annexe",
    type: "Crack Inspection",
    date: "2026-06-29",
    findings: 2,
    status: "Completed",
    severity: "Moderate",
    location: "Mumbai",
    buildingType: "Institutional",
    age: "34 Years Old",
    inspector: "Ar. Nikita Rao",
  },
];

export const reports = [
  {
    id: "RPT-2041",
    inspectionId: "INS-1039",
    building: "Lakeview Apartments",
    inspectionDate: "2026-07-12",
    engineer: "Er. Aditya Menon",
    status: "Approved",
    generatedAt: "2026-07-14",
  },
  {
    id: "RPT-2040",
    inspectionId: "INS-1038",
    building: "Harbour Industrial Shed",
    inspectionDate: "2026-07-06",
    engineer: "Er. Sameer Kulkarni",
    status: "Pending Approval",
    generatedAt: "2026-07-08",
  },
  {
    id: "RPT-2039",
    inspectionId: "INS-1037",
    building: "Civic Centre Annexe",
    inspectionDate: "2026-06-29",
    engineer: "Ar. Nikita Rao",
    status: "Approved",
    generatedAt: "2026-06-30",
  },
  {
    id: "RPT-2038",
    inspectionId: "INS-1042",
    building: "Green View Society",
    inspectionDate: "2026-07-24",
    engineer: "Ar. Nikita Rao",
    status: "Draft",
    generatedAt: "2026-07-25",
  },
];

export const monthlyInspections = [
  { month: "Feb", inspections: 9, defects: 14, reports: 7, critical: 2 },
  { month: "Mar", inspections: 12, defects: 19, reports: 10, critical: 3 },
  { month: "Apr", inspections: 11, defects: 15, reports: 9, critical: 1 },
  { month: "May", inspections: 16, defects: 24, reports: 13, critical: 4 },
  { month: "Jun", inspections: 14, defects: 21, reports: 12, critical: 3 },
  { month: "Jul", inspections: 24, defects: 31, reports: 18, critical: 6 },
];

export const defectCategories = [
  { name: "Cracking", value: 34 },
  { name: "Spalling", value: 21 },
  { name: "Corrosion", value: 17 },
  { name: "Dampness", value: 15 },
  { name: "Deflection", value: 13 },
];

export const severityBreakdown = [
  { name: "Low", value: 22, color: "var(--color-chart-5)" },
  { name: "Moderate", value: 31, color: "var(--color-warning)" },
  { name: "High", value: 19, color: "var(--color-brand)" },
  { name: "Critical", value: 8, color: "var(--color-critical)" },
];

export const upcomingInspections = [
  {
    building: "Green View Society",
    type: "Structural Audit",
    date: "30 Jul 2026",
    time: "10:30 AM",
    status: "Scheduled",
  },
  {
    building: "Sunrise Towers",
    type: "Crack Inspection",
    date: "02 Aug 2026",
    time: "09:00 AM",
    status: "Needs Review",
  },
  {
    building: "Orchid Residency",
    type: "Routine Inspection",
    date: "05 Aug 2026",
    time: "02:15 PM",
    status: "Draft",
  },
];

export const structuralComponents = [
  "Wall",
  "Column",
  "Beam",
  "Slab",
  "Ceiling",
  "Staircase",
  "Balcony",
  "Other",
];

export const severityOptions = ["Low", "Moderate", "High", "Critical"];

export const defectOptions = [
  "Crack",
  "Spalling",
  "Corrosion",
  "Dampness / Seepage",
  "Deflection",
  "Honeycombing",
  "Other",
];

export const workflowSteps = [
  "Building Details",
  "Image Upload",
  "AI Analysis",
  "Engineer Verification",
  "Report Generation",
];

export const reportDetail = {
  id: "RPT-2041",
  inspectionId: "INS-1039",
  building: "Lakeview Apartments",
  location: "Sector 12, Nashik, Maharashtra",
  buildingType: "Residential",
  buildingAge: "11 Years",
  owner: "Lakeview Co-operative Housing Society",
  inspectionDate: "12 Jul 2026",
  inspectionType: "Post-Monsoon Structural Audit",
  inspector: "Er. Aditya Menon",
  licence: "MH/SE/2019/4471",
  generatedAt: "14 Jul 2026",
  status: "Approved",
  summary:
    "A post-monsoon visual structural audit was carried out across the podium, stilt columns and terrace slab. Three findings were recorded, of which one is rated High and requires time-bound remedial action.",
  findings: [
    {
      component: "Column C-14 (Stilt)",
      aiObservation: "Possible visible surface crack detected along the column face.",
      aiCategory: "Crack",
      aiSeverity: "Moderate",
      confidence: "82%",
      verifiedObservation:
        "Vertical hairline crack ~0.4 mm wide over 600 mm length on the north face of column C-14. No cover spalling or exposed reinforcement observed.",
      category: "Crack",
      finalSeverity: "Moderate",
      recommendation:
        "Seal with low-viscosity epoxy injection and apply protective coating. Re-inspect after one monsoon cycle.",
      remarks: "Non-structural at present. Monitor crack width with a tell-tale gauge.",
    },
    {
      component: "Terrace Slab (Bay 3)",
      aiObservation: "Possible dampness and efflorescence pattern detected on the soffit.",
      aiCategory: "Dampness / Seepage",
      aiSeverity: "Moderate",
      confidence: "76%",
      verifiedObservation:
        "Persistent seepage staining with efflorescence across roughly 2.5 sq.m of the slab soffit; early-stage reinforcement corrosion staining at two locations.",
      category: "Dampness / Seepage",
      finalSeverity: "High",
      recommendation:
        "Redo terrace waterproofing over Bay 3, provide adequate slope to drain, and treat corroded reinforcement with polymer-modified mortar.",
      remarks: "Priority action within 60 days, before the next monsoon.",
    },
    {
      component: "Parapet Wall (South)",
      aiObservation: "Possible plaster delamination detected.",
      aiCategory: "Spalling",
      aiSeverity: "Low",
      confidence: "69%",
      verifiedObservation: "Localised plaster debonding over 0.8 sq.m; masonry below is sound.",
      category: "Spalling",
      finalSeverity: "Low",
      recommendation: "Remove loose plaster and re-plaster with waterproofing admixture.",
      remarks: "Routine maintenance item.",
    },
  ],
  conclusion:
    "The building is presently serviceable. One High-severity seepage finding requires time-bound remediation. No signs of distress affecting the overall structural stability were observed during this visual inspection.",
};
