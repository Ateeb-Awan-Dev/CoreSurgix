export const surgeryKPIs = {
  todaySurgeries: 22,
  orUtilization: 84,
  avgCaseDuration: 138,
  complicationRate: 1.6,
  pendingPreOp: 11,
  recoveryBeds: 17,
  activeORs: 8,
  totalORs: 10,
};

export const orUtilizationTrend = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  utilization: 68 + Math.random() * 22,
  target: 85,
}));

export const todaysSurgeries = [
  { id: "SRG-2026-001", patient: "Robert Mitchell", procedure: "Total Knee Arthroplasty", surgeon: "Dr. Sarah Chen", or: "OR-1", time: "07:30 AM", status: "In Progress", duration: "2h 15m" },
  { id: "SRG-2026-002", patient: "Maria Santos", procedure: "Laparoscopic Cholecystectomy", surgeon: "Dr. James Wilson", or: "OR-2", time: "08:00 AM", status: "Completed", duration: "1h 45m" },
  { id: "SRG-2026-003", patient: "David Johnson", procedure: "Coronary Artery Bypass", surgeon: "Dr. Aisha Patel", or: "OR-3", time: "08:30 AM", status: "In Progress", duration: "4h 30m" },
  { id: "SRG-2026-004", patient: "Jennifer Lee", procedure: "Spinal Fusion L4-L5", surgeon: "Dr. Michael Brooks", or: "OR-4", time: "09:00 AM", status: "Pre-Op", duration: "3h 00m" },
  { id: "SRG-2026-005", patient: "Thomas Wright", procedure: "Rotator Cuff Repair", surgeon: "Dr. Sarah Chen", or: "OR-5", time: "10:30 AM", status: "Scheduled", duration: "2h 00m" },
  { id: "SRG-2026-006", patient: "Lisa Anderson", procedure: "Hip Replacement", surgeon: "Dr. James Wilson", or: "OR-1", time: "11:00 AM", status: "Scheduled", duration: "2h 30m" },
  { id: "SRG-2026-007", patient: "Carlos Rivera", procedure: "Appendectomy", surgeon: "Dr. Emily Nakamura", or: "OR-6", time: "07:45 AM", status: "Completed", duration: "0h 55m" },
  { id: "SRG-2026-008", patient: "Patricia Moore", procedure: "Cataract Surgery", surgeon: "Dr. Richard Kim", or: "OR-7", time: "09:30 AM", status: "In Progress", duration: "0h 40m" },
];

export const surgeonLeaderboard = [
  { name: "Dr. Sarah Chen", specialty: "Orthopedic Surgery", surgeries: 342, successRate: 99.1, avgDuration: "2h 10m", rating: 4.9 },
  { name: "Dr. James Wilson", specialty: "General Surgery", surgeries: 289, successRate: 98.7, avgDuration: "1h 45m", rating: 4.8 },
  { name: "Dr. Aisha Patel", specialty: "Cardiac Surgery", surgeries: 256, successRate: 98.9, avgDuration: "4h 20m", rating: 4.9 },
  { name: "Dr. Michael Brooks", specialty: "Neurosurgery", surgeries: 198, successRate: 99.3, avgDuration: "3h 30m", rating: 4.7 },
  { name: "Dr. Emily Nakamura", specialty: "General Surgery", surgeries: 312, successRate: 98.5, avgDuration: "1h 30m", rating: 4.8 },
];

export const equipmentAlerts = [
  { equipment: "Arthroscopy Tower #3", status: "Maintenance Due", severity: "warning", details: "Preventive service window opens in 48 hours" },
  { equipment: "Sterilization Unit B", status: "Cycle Complete", severity: "success", details: "Batch cleared for next case cart" },
  { equipment: "C-Arm Fluoroscopy", status: "In Use — OR-3", severity: "info", details: "Linked to active cardiac case" },
  { equipment: "Electrosurgical Unit #7", status: "Calibration Required", severity: "warning", details: "Biomed ticket auto-created" },
];

export const postOpRecovery = [
  { patient: "Maria Santos", procedure: "Lap. Cholecystectomy", surgeon: "Dr. Wilson", recoveryBed: "RB-04", vitalStatus: "Stable", painLevel: 3, timeInRecovery: "1h 20m" },
  { patient: "Anna Chen", procedure: "Knee Arthroscopy", surgeon: "Dr. Chen", recoveryBed: "RB-07", vitalStatus: "Stable", painLevel: 4, timeInRecovery: "2h 05m" },
  { patient: "Carlos Rivera", procedure: "Appendectomy", surgeon: "Dr. Nakamura", recoveryBed: "RB-02", vitalStatus: "Monitoring", painLevel: 5, timeInRecovery: "0h 45m" },
];

export const allSurgeries = [
  ...todaysSurgeries,
  { id: "SRG-2026-009", patient: "William Harris", procedure: "ACL Reconstruction", surgeon: "Dr. Sarah Chen", or: "OR-2", time: "01:00 PM", status: "Scheduled", duration: "2h 30m" },
  { id: "SRG-2026-010", patient: "Sarah Kim", procedure: "Thyroidectomy", surgeon: "Dr. Emily Nakamura", or: "OR-5", time: "02:00 PM", status: "Scheduled", duration: "1h 45m" },
];

export const patients = [
  { id: "PT-10001", name: "Robert Mitchell", age: 67, gender: "Male", bloodType: "O+", allergies: "Penicillin", preOpStatus: "Cleared", surgeries: 2, lastVisit: "2026-04-12", insurance: "BlueCross PPO" },
  { id: "PT-10002", name: "Maria Santos", age: 45, gender: "Female", bloodType: "A+", allergies: "None", preOpStatus: "Cleared", surgeries: 1, lastVisit: "2026-04-11", insurance: "Aetna HMO" },
  { id: "PT-10003", name: "David Johnson", age: 72, gender: "Male", bloodType: "B+", allergies: "Latex, Sulfa", preOpStatus: "Pending Labs", surgeries: 3, lastVisit: "2026-04-14", insurance: "Medicare" },
  { id: "PT-10004", name: "Jennifer Lee", age: 55, gender: "Female", bloodType: "AB-", allergies: "None", preOpStatus: "Cleared", surgeries: 1, lastVisit: "2026-04-10", insurance: "UnitedHealth" },
  { id: "PT-10005", name: "Thomas Wright", age: 38, gender: "Male", bloodType: "O-", allergies: "Iodine", preOpStatus: "Cleared", surgeries: 1, lastVisit: "2026-04-14", insurance: "Cigna" },
  { id: "PT-10006", name: "Lisa Anderson", age: 61, gender: "Female", bloodType: "A-", allergies: "None", preOpStatus: "Pending Cardiology", surgeries: 2, lastVisit: "2026-04-09", insurance: "BlueCross PPO" },
];

export const billingData = [
  { id: "INV-5001", patient: "Robert Mitchell", procedure: "Total Knee Arthroplasty", amount: 45200, insurance: "BlueCross PPO", status: "Paid", date: "2026-04-02" },
  { id: "INV-5002", patient: "Maria Santos", procedure: "Lap. Cholecystectomy", amount: 18500, insurance: "Aetna HMO", status: "Pending", date: "2026-04-11" },
  { id: "INV-5003", patient: "David Johnson", procedure: "CABG", amount: 125000, insurance: "Medicare", status: "In Review", date: "2026-04-14" },
  { id: "INV-5004", patient: "Anna Chen", procedure: "Knee Arthroscopy", amount: 12800, insurance: "UnitedHealth", status: "Paid", date: "2026-03-28" },
  { id: "INV-5005", patient: "Carlos Rivera", procedure: "Appendectomy", amount: 22100, insurance: "Cigna", status: "Paid", date: "2026-04-11" },
];

export const revenueByProcedure = [
  { procedure: "Orthopedic", revenue: 2450000, cases: 156 },
  { procedure: "Cardiac", revenue: 3200000, cases: 89 },
  { procedure: "General", revenue: 1800000, cases: 234 },
  { procedure: "Neuro", revenue: 2100000, cases: 67 },
  { procedure: "Ophthalmic", revenue: 890000, cases: 312 },
];

export const staffMembers = [
  { id: "STF-001", name: "Dr. Sarah Chen", role: "Lead Orthopedic Surgeon", department: "Orthopedics", status: "On Duty", shift: "Day", experience: "15 years", surgeriesToday: 3 },
  { id: "STF-002", name: "Dr. James Wilson", role: "General Surgeon", department: "General Surgery", status: "On Duty", shift: "Day", experience: "12 years", surgeriesToday: 2 },
  { id: "STF-003", name: "Dr. Aisha Patel", role: "Cardiac Surgeon", department: "Cardiology", status: "In Surgery", shift: "Day", experience: "18 years", surgeriesToday: 1 },
  { id: "STF-004", name: "Nurse Rachel Green", role: "OR Nurse Manager", department: "Nursing", status: "On Duty", shift: "Day", experience: "10 years", surgeriesToday: 0 },
  { id: "STF-005", name: "Dr. Mark Stevens", role: "Anesthesiologist", department: "Anesthesiology", status: "On Duty", shift: "Day", experience: "14 years", surgeriesToday: 4 },
  { id: "STF-006", name: "Tech. Lisa Park", role: "Surgical Technologist", department: "OR Support", status: "On Duty", shift: "Day", experience: "8 years", surgeriesToday: 3 },
];

export const inventoryItems = [
  { id: "INV-001", name: "Titanium Knee Implant (Size M)", category: "Implants", stock: 12, minStock: 5, status: "In Stock", sterilized: true, expiry: "2027-06-15", lastUsed: "2026-04-13" },
  { id: "INV-002", name: "Surgical Suture Kit (Vicryl 3-0)", category: "Consumables", stock: 245, minStock: 100, status: "In Stock", sterilized: true, expiry: "2027-03-20", lastUsed: "2026-04-14" },
  { id: "INV-003", name: "Laparoscopic Trocar Set", category: "Instruments", stock: 8, minStock: 4, status: "In Stock", sterilized: true, expiry: "N/A", lastUsed: "2026-04-13" },
  { id: "INV-004", name: "Bone Cement (Simplex P)", category: "Consumables", stock: 3, minStock: 10, status: "Low Stock", sterilized: true, expiry: "2026-09-30", lastUsed: "2026-04-12" },
  { id: "INV-005", name: "Cardiac Stent (DES 3.0x18mm)", category: "Implants", stock: 15, minStock: 8, status: "In Stock", sterilized: true, expiry: "2027-12-01", lastUsed: "2026-04-14" },
  { id: "INV-006", name: "Sterile Drape Pack (Universal)", category: "Consumables", stock: 2, minStock: 20, status: "Critical", sterilized: true, expiry: "2026-08-15", lastUsed: "2026-04-14" },
];

export const analyticsData = {
  caseDurationTrend: Array.from({ length: 12 }, (_, i) => ({
    month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
    orthopedic: 120 + Math.random() * 40,
    cardiac: 200 + Math.random() * 60,
    general: 80 + Math.random() * 30,
    neuro: 180 + Math.random() * 50,
  })),
  outcomeDistribution: [
    { outcome: "Successful", count: 1842 },
    { outcome: "Minor Complication", count: 34 },
    { outcome: "Major Complication", count: 8 },
    { outcome: "Readmission", count: 12 },
  ],
  surgeonBenchmark: surgeonLeaderboard.map(s => ({
    ...s,
    casesThisMonth: Math.floor(Math.random() * 30) + 15,
    complications: Math.floor(Math.random() * 3),
    patientSatisfaction: (4.5 + Math.random() * 0.5).toFixed(1),
  })),
};

export const testimonials = [
  { name: "Dr. Richard Hartley", role: "Chief of Surgery, Northbridge Health", quote: "CoreSurgix gave us one live picture of block time, staffing, and supply readiness. We recovered meaningful OR minutes within the first month.", avatar: "RH" },
  { name: "Dr. Priya Sharma", role: "VP Surgical Services, Lakeside Medical", quote: "Scheduling finally matches reality—case templates, realistic buffers, and fewer last-minute scrambles for the team.", avatar: "PS" },
  { name: "Michael Torres", role: "COO, Harborlight ASC", quote: "We compared several perioperative suites. CoreSurgix was the only one our frontline leaders actually wanted to keep open all day.", avatar: "MT" },
  { name: "Dr. Amanda Foster", role: "Orthopedic Surgeon", quote: "I see my week, my patients, and the metrics that matter without digging through five different systems.", avatar: "AF" },
];

export const blogPosts = [
  { id: 1, title: "Block Time Reclaimed: Running the OR Like a Command Center", excerpt: "How a single operational view helps perioperative leaders protect first-case starts and reduce hidden delays.", category: "Operations", date: "Apr 2, 2026", readTime: "7 min", author: "Dr. Sarah Chen" },
  { id: 2, title: "Forecasting Case Length Without the Spreadsheet Guessing Game", excerpt: "Blending historical duration, acuity, and team mix to build schedules people can trust.", category: "Technology", date: "Mar 28, 2026", readTime: "11 min", author: "James Morton" },
  { id: 3, title: "Zero Trust for Clinical Workflows: What It Means on the Floor", excerpt: "Practical access, logging, and vendor controls that satisfy security teams and nurses alike.", category: "Compliance", date: "Mar 21, 2026", readTime: "9 min", author: "Dr. Lisa Park" },
  { id: 4, title: "Sterile Supply Chains Auditors Actually Want to See", excerpt: "Lot traceability, sterilization evidence, and exception handling that turns prep into a repeatable system.", category: "Patient Safety", date: "Mar 14, 2026", readTime: "6 min", author: "Dr. Michael Brooks" },
  { id: 5, title: "OR Leadership in Ten Focused Minutes a Day", excerpt: "A simple cadence for huddles, escalation paths, and same-day adjustments without meeting fatigue.", category: "Management", date: "Mar 6, 2026", readTime: "8 min", author: "Amanda Foster" },
  { id: 6, title: "ASC Cash Flow: Fewer Denials, Cleaner Handoffs to Finance", excerpt: "Linking documentation, coding touchpoints, and payer rules earlier in the episode.", category: "Finance", date: "Feb 26, 2026", readTime: "10 min", author: "Robert Kim" },
];

export const doctors = [
  { name: "Dr. Sarah Chen", specialty: "Orthopedic Surgery", experience: "15 years", education: "Harvard Medical School", certifications: ["ABOS Board Certified", "Sports Medicine Fellowship"], bio: "Focuses on complex joint reconstruction and same-day pathways that keep patients moving safely after surgery." },
  { name: "Dr. James Wilson", specialty: "General Surgery", experience: "12 years", education: "Johns Hopkins School of Medicine", certifications: ["ABS Board Certified", "FACS"], bio: "Minimally invasive and robotic-assisted approaches with an emphasis on predictable recovery timelines." },
  { name: "Dr. Aisha Patel", specialty: "Cardiac Surgery", experience: "18 years", education: "Stanford School of Medicine", certifications: ["ABTS Board Certified", "Cardiac Surgery Fellowship"], bio: "High-acuity cardiac procedures with structured handoffs between OR, ICU, and step-down teams." },
  { name: "Dr. Michael Brooks", specialty: "Neurosurgery", experience: "20 years", education: "Columbia University", certifications: ["ABNS Board Certified", "Spine Fellowship"], bio: "Spine program lead specializing in navigated and MIS techniques with clear consent and imaging workflows." },
  { name: "Dr. Emily Nakamura", specialty: "General Surgery", experience: "10 years", education: "UCLA School of Medicine", certifications: ["ABS Board Certified"], bio: "Emergency and elective general surgery with a calm, communication-forward style for patients and families." },
  { name: "Dr. Richard Kim", specialty: "Ophthalmology", experience: "14 years", education: "Yale School of Medicine", certifications: ["ABO Board Certified", "Retina Fellowship"], bio: "High-volume cataract and retina surgery supported by streamlined pre-op testing and lane efficiency." },
];

export const services = [
  { title: "Operating Room Command", description: "Live boards for room state, milestones, turnover, and equipment readiness—so coordinators act before delays compound.", icon: "Monitor" },
  { title: "Perioperative Scheduling", description: "Template-driven blocks, conflict checks, and duration intelligence that respects surgeon preference cards and staffing reality.", icon: "Calendar" },
  { title: "Patient Episode Management", description: "Pre-admission tasks, consents, risk flags, and recovery checkpoints in one longitudinal record.", icon: "Users" },
  { title: "Surgical Analytics", description: "Utilization, on-time starts, variance to schedule, and outcome proxies with exportable governance views.", icon: "BarChart3" },
  { title: "Sterile Processing & Inventory", description: "Instrument sets, implant lots, par levels, and recall workflows tied to the case cart—not a side spreadsheet.", icon: "Package" },
  { title: "Revenue & Payer Readiness", description: "Charge capture hooks, authorization status, and denial patterns surfaced while the case is still fresh.", icon: "DollarSign" },
  { title: "Teams & Credentials", description: "Roles, privileges, and workload visibility across services without duplicating HR systems of record.", icon: "UserCheck" },
  { title: "Audit & Policy Controls", description: "Immutable activity trails, break-glass rules, and policy packs aligned to HIPAA and modern zero-trust expectations.", icon: "Shield" },
];
