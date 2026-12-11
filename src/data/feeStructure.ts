export interface FeeRow {
  grade: string;
  category: 'Foundational' | 'Primary' | 'Middle' | 'Secondary' | 'Senior Secondary';
  inst1: number;
  inst2to6: number;
  totalAnnual: number;
  newAdmissionFee?: number;
}

export const FEE_INSTALLMENT_SCHEDULE = [
  { installment: '1st Installment', dueDate: '10th May 2026' },
  { installment: '2nd Installment', dueDate: '10th July 2026' },
  { installment: '3rd Installment', dueDate: '10th September 2026' },
  { installment: '4th Installment', dueDate: '10th November 2026' },
  { installment: '5th Installment', dueDate: '10th January 2027' },
  { installment: '6th Installment', dueDate: '10th March 2027' },
];

export const CLASS_WISE_FEES: FeeRow[] = [
  { grade: 'Nursery', category: 'Foundational', inst1: 3075, inst2to6: 1845, totalAnnual: 12300, newAdmissionFee: 3300 },
  { grade: 'KG-I', category: 'Foundational', inst1: 3277, inst2to6: 1967, totalAnnual: 13112, newAdmissionFee: 3300 },
  { grade: 'KG-II', category: 'Foundational', inst1: 3525, inst2to6: 2115, totalAnnual: 14100, newAdmissionFee: 3300 },
  { grade: 'Class 1', category: 'Primary', inst1: 4434, inst2to6: 2661, totalAnnual: 17739, newAdmissionFee: 3300 },
  { grade: 'Class 2', category: 'Primary', inst1: 4500, inst2to6: 2700, totalAnnual: 18000, newAdmissionFee: 3300 },
  { grade: 'Class 3', category: 'Primary', inst1: 4779, inst2to6: 2867, totalAnnual: 19114, newAdmissionFee: 3300 },
  { grade: 'Class 4', category: 'Primary', inst1: 5198, inst2to6: 3118, totalAnnual: 20788, newAdmissionFee: 3300 },
  { grade: 'Class 5', category: 'Primary', inst1: 5266, inst2to6: 3160, totalAnnual: 21066, newAdmissionFee: 3300 },
  { grade: 'Class 6', category: 'Middle', inst1: 5407, inst2to6: 3244, totalAnnual: 21627, newAdmissionFee: 5300 },
  { grade: 'Class 7', category: 'Middle', inst1: 5892, inst2to6: 3535, totalAnnual: 23567, newAdmissionFee: 5300 },
  { grade: 'Class 8', category: 'Middle', inst1: 6959, inst2to6: 4174, totalAnnual: 27829, newAdmissionFee: 5300 },
  { grade: 'Class 9', category: 'Secondary', inst1: 8103, inst2to6: 4861, totalAnnual: 32408, newAdmissionFee: 7000 },
  { grade: 'Class 10', category: 'Secondary', inst1: 8215, inst2to6: 4929, totalAnnual: 32860, newAdmissionFee: 7000 },
  { grade: 'Class 11 (CBSE)', category: 'Senior Secondary', inst1: 9263, inst2to6: 5557, totalAnnual: 37048, newAdmissionFee: 8000 },
  { grade: 'Class 12 (CBSE)', category: 'Senior Secondary', inst1: 9939, inst2to6: 5963, totalAnnual: 39754, newAdmissionFee: 8000 },
];
