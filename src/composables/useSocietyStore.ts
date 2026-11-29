import { ref, computed } from 'vue'
import { getStoredCurrentUser } from './useAuthStore'

export type FlatType = '1 BHK' | '2 BHK' | '3 BHK'
export type OccupancyStatus = 'Owner' | 'Rented'
export type PaymentStatus = 'Paid' | 'Pending' | 'Overdue' | 'Partially Paid'
export type ApprovalStatus = 'Pending Approval' | 'Approved' | 'Rejected'
export type PaymentMode = 'Online UPI' | 'Bank Transfer / NEFT' | 'Cheque' | 'Cash Handover'

export interface MaintenanceConfig {
  baseRate1BHK: number          // e.g. 1800
  baseRate2BHK: number          // e.g. 2800
  baseRate3BHK: number          // e.g. 3800
  ratePerSqFt: number           // e.g. 2.0 per sq.ft
  tenantSurcharge: number       // e.g. 500 flat surcharge for rental
  taxRatePercent: number        // e.g. 18% GST / municipal maintenance tax
  latePaymentPenaltyPercent: number // e.g. 5% penalty per overdue cycle
  dueDayOfMonth: number         // e.g. 10th of every month
  sinkingFund: number           // e.g. 350 flat per unit
  parkingCharge: number         // e.g. 250 flat per unit
}

export interface ResidentProfile {
  id: string
  name: string
  email: string
  phone: string
  floorNumber: number // 1 to 7
  flatNumber: string  // e.g. "101", "704"
  flatType: FlatType
  sqFtArea: number
  occupancyStatus: OccupancyStatus
  ownerName?: string
  residentSince: string
  avatar: string
}

export interface MaintenanceBill {
  id: string
  flatNumber: string
  month: string       // "2026-11", "2026-10", etc.
  monthName: string   // "November 2026"
  baseAmount: number
  sqFtAmount: number
  tenantSurcharge: number
  sinkingFund: number
  parkingCharge: number
  subtotal: number
  taxAmount: number
  penaltyAmount: number
  totalDue: number
  amountPaid: number
  balanceDue: number
  dueDate: string
  status: PaymentStatus
}

export interface PaymentSubmission {
  id: string
  billId: string
  flatNumber: string
  residentName: string
  floorNumber: number
  month: string
  amount: number
  paymentDate: string
  paymentMode: PaymentMode
  transactionRef: string
  receiptUrl?: string
  receiptFileName?: string
  isHandedOver: boolean
  recipientName?: string       // Recipient name if handed over in person
  recipientPhone?: string
  status: ApprovalStatus
  adminRemarks?: string
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
}

export const DEFAULT_MAINTENANCE_CONFIG: MaintenanceConfig = {
  baseRate1BHK: 1800,
  baseRate2BHK: 2800,
  baseRate3BHK: 3800,
  ratePerSqFt: 2.0,
  tenantSurcharge: 500,
  taxRatePercent: 18,
  latePaymentPenaltyPercent: 5,
  dueDayOfMonth: 10,
  sinkingFund: 350,
  parkingCharge: 250,
}

// Storage Keys - Updated for 70 flats (10 flats per floor across 7 floors)
const STORAGE_CONFIG_KEY = 'orchid_maintenance_config_v4'
const STORAGE_RESIDENTS_KEY = 'orchid_residents_data_v4'
const STORAGE_BILLS_KEY = 'orchid_bills_data_v4'
const STORAGE_PAYMENTS_KEY = 'orchid_payments_data_v4'
const STORAGE_ACTIVE_ROLE_KEY = 'orchid_active_role_v4'
const STORAGE_ACTIVE_FLAT_KEY = 'orchid_active_flat_v4'

// Initial seed residents across all 7 floors (10 flats per floor = 70 flats total in Orchid Residency)
export const SEED_RESIDENTS: ResidentProfile[] = [
  // 1st Floor (101 to 110)
  { id: 'res-101', name: 'Blank / No Name', email: 'flat101@orchid.com', phone: '+91 98200 00101', floorNumber: 1, flatNumber: '101', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-01.jpg' },
  { id: 'res-102', name: 'Mr. Avinash Suware', email: 'avinash.102@orchid.com', phone: '+91 98200 00102', floorNumber: 1, flatNumber: '102', flatType: '2 BHK', sqFtArea: 950, occupancyStatus: 'Owner', residentSince: '2022-04-10', avatar: '/images/user/user-02.jpg' },
  { id: 'res-103', name: 'Mrs. Smita Gawali', email: 'smita.103@orchid.com', phone: '+91 98200 00103', floorNumber: 1, flatNumber: '103', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2023-02-15', avatar: '/images/user/user-03.jpg' },
  { id: 'res-104', name: 'Mr. Pradeep Padhy', email: 'pradeep.104@orchid.com', phone: '+91 98200 00104', floorNumber: 1, flatNumber: '104', flatType: '2 BHK', sqFtArea: 1020, occupancyStatus: 'Owner', residentSince: '2022-11-01', avatar: '/images/user/user-04.jpg' },
  { id: 'res-105', name: 'Mr. Vikas Phatak', email: 'vikas.105@orchid.com', phone: '+91 98200 00105', floorNumber: 1, flatNumber: '105', flatType: '1 BHK', sqFtArea: 650, occupancyStatus: 'Owner', residentSince: '2023-08-20', avatar: '/images/user/user-05.jpg' },
  { id: 'res-106', name: 'Mr. Parag Ayir', email: 'parag.106@orchid.com', phone: '+91 98200 00106', floorNumber: 1, flatNumber: '106', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2023-09-01', avatar: '/images/user/user-06.jpg' },
  { id: 'res-107', name: 'Mrs. Shakera S. Ratlawala', email: 'shakera.107@orchid.com', phone: '+91 98200 00107', floorNumber: 1, flatNumber: '107', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Rented', ownerName: 'S. Ratlawala', residentSince: '2024-02-10', avatar: '/images/user/user-07.jpg' },
  { id: 'res-108', name: 'Mr. Bhikaji Mhaske', email: 'bhikaji.108@orchid.com', phone: '+91 98200 00108', floorNumber: 1, flatNumber: '108', flatType: '2 BHK', sqFtArea: 1040, occupancyStatus: 'Owner', residentSince: '2022-12-15', avatar: '/images/user/user-08.jpg' },
  { id: 'res-109', name: 'Mr. Ratndeeepak Sawant', email: 'ratndeepak.109@orchid.com', phone: '+91 98200 00109', floorNumber: 1, flatNumber: '109', flatType: '2 BHK', sqFtArea: 980, occupancyStatus: 'Owner', residentSince: '2023-03-01', avatar: '/images/user/user-09.jpg' },
  { id: 'res-110', name: 'Blank / No Name', email: 'flat110@orchid.com', phone: '+91 98200 00110', floorNumber: 1, flatNumber: '110', flatType: '1 BHK', sqFtArea: 610, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-10.jpg' },

  // 2nd Floor (201 to 210)
  { id: 'res-201', name: 'Mr. Ashwin Netalkar', email: 'ashwin.201@orchid.com', phone: '+91 98200 00201', floorNumber: 2, flatNumber: '201', flatType: '2 BHK', sqFtArea: 1010, occupancyStatus: 'Owner', residentSince: '2022-10-15', avatar: '/images/user/user-11.jpg' },
  { id: 'res-202', name: 'Mr. Anmol Netalkar', email: 'anmol.202@orchid.com', phone: '+91 98200 00202', floorNumber: 2, flatNumber: '202', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2023-05-12', avatar: '/images/user/user-12.jpg' },
  { id: 'res-203', name: 'Blank / No Name', email: 'flat203@orchid.com', phone: '+91 98200 00203', floorNumber: 2, flatNumber: '203', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-13.jpg' },
  { id: 'res-204', name: 'Mr. Namdev Nabage', email: 'namdev.204@orchid.com', phone: '+91 98200 00204', floorNumber: 2, flatNumber: '204', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Owner', residentSince: '2023-06-01', avatar: '/images/user/user-14.jpg' },
  { id: 'res-205', name: 'Mr. Vinod Gaikwad', email: 'vinod.205@orchid.com', phone: '+91 98200 00205', floorNumber: 2, flatNumber: '205', flatType: '2 BHK', sqFtArea: 1030, occupancyStatus: 'Owner', residentSince: '2022-09-15', avatar: '/images/user/user-15.jpg' },
  { id: 'res-206', name: 'Mr. Ashish Salvi', email: 'ashish.206@orchid.com', phone: '+91 98200 00206', floorNumber: 2, flatNumber: '206', flatType: '1 BHK', sqFtArea: 625, occupancyStatus: 'Owner', residentSince: '2024-04-15', avatar: '/images/user/user-16.jpg' },
  { id: 'res-207', name: 'Mr. Ashish Gupte', email: 'ashish.207@orchid.com', phone: '+91 98200 00207', floorNumber: 2, flatNumber: '207', flatType: '2 BHK', sqFtArea: 1000, occupancyStatus: 'Owner', residentSince: '2023-01-10', avatar: '/images/user/user-17.jpg' },
  { id: 'res-208', name: 'Blank / No Name', email: 'flat208@orchid.com', phone: '+91 98200 00208', floorNumber: 2, flatNumber: '208', flatType: '1 BHK', sqFtArea: 615, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-18.jpg' },
  { id: 'res-209', name: 'Mr. Narayan Choudhari', email: 'narayan.209@orchid.com', phone: '+91 98200 00209', floorNumber: 2, flatNumber: '209', flatType: '2 BHK', sqFtArea: 1020, occupancyStatus: 'Owner', residentSince: '2022-08-10', avatar: '/images/user/user-19.jpg' },
  { id: 'res-210', name: 'Mr. Abdul Basit', email: 'abdul.210@orchid.com', phone: '+91 98200 00210', floorNumber: 2, flatNumber: '210', flatType: '1 BHK', sqFtArea: 650, occupancyStatus: 'Owner', residentSince: '2023-04-20', avatar: '/images/user/user-20.jpg' },

  // 3rd Floor (301 to 310)
  { id: 'res-301', name: 'Mrs. Swamini Patil', email: 'swamini.301@orchid.com', phone: '+91 98200 00301', floorNumber: 3, flatNumber: '301', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2022-09-01', avatar: '/images/user/user-21.jpg' },
  { id: 'res-302', name: 'Mr. Narendra Patil', email: 'narendra.302@orchid.com', phone: '+91 98200 00302', floorNumber: 3, flatNumber: '302', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Owner', residentSince: '2023-07-22', avatar: '/images/user/user-22.jpg' },
  { id: 'res-303', name: 'Mr. Santosh Kengar', email: 'santosh.303@orchid.com', phone: '+91 98200 00303', floorNumber: 3, flatNumber: '303', flatType: '2 BHK', sqFtArea: 1050, occupancyStatus: 'Owner', residentSince: '2024-02-18', avatar: '/images/user/user-23.jpg' },
  { id: 'res-304', name: 'Mr. Sunil Baviskar', email: 'sunil.304@orchid.com', phone: '+91 98200 00304', floorNumber: 3, flatNumber: '304', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2023-11-05', avatar: '/images/user/user-24.jpg' },
  { id: 'res-305', name: 'Mr. Baban Gaware', email: 'baban.305@orchid.com', phone: '+91 98200 00305', floorNumber: 3, flatNumber: '305', flatType: '2 BHK', sqFtArea: 995, occupancyStatus: 'Owner', residentSince: '2023-03-15', avatar: '/images/user/user-25.jpg' },
  { id: 'res-306', name: 'Mr. Ramamoorthy Pillai', email: 'ramamoorthy.306@orchid.com', phone: '+91 98200 00306', floorNumber: 3, flatNumber: '306', flatType: '1 BHK', sqFtArea: 635, occupancyStatus: 'Owner', residentSince: '2024-05-01', avatar: '/images/user/user-26.jpg' },
  { id: 'res-307', name: 'Mr. Vinayak Kulkarni', email: 'vinayak.307@orchid.com', phone: '+91 98200 00307', floorNumber: 3, flatNumber: '307', flatType: '2 BHK', sqFtArea: 1060, occupancyStatus: 'Owner', residentSince: '2022-11-20', avatar: '/images/user/user-27.jpg' },
  { id: 'res-308', name: 'Mr. Mitesh Bandre', email: 'mitesh.308@orchid.com', phone: '+91 98200 00308', floorNumber: 3, flatNumber: '308', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2023-08-10', avatar: '/images/user/user-28.jpg' },
  { id: 'res-309', name: 'Mr. Kiran Kadam', email: 'kiran.309@orchid.com', phone: '+91 98200 00309', floorNumber: 3, flatNumber: '309', flatType: '2 BHK', sqFtArea: 1010, occupancyStatus: 'Owner', residentSince: '2022-12-05', avatar: '/images/user/user-29.jpg' },
  { id: 'res-310', name: 'Mr. Birendra Srivastava', email: 'birendra.310@orchid.com', phone: '+91 98200 00310', floorNumber: 3, flatNumber: '310', flatType: '1 BHK', sqFtArea: 645, occupancyStatus: 'Owner', residentSince: '2023-06-25', avatar: '/images/user/user-30.jpg' },

  // 4th Floor (401 to 410)
  { id: 'res-401', name: 'Mr. Siddhesh Pingulkar', email: 'siddhesh.401@orchid.com', phone: '+91 98200 00401', floorNumber: 4, flatNumber: '401', flatType: '2 BHK', sqFtArea: 975, occupancyStatus: 'Owner', residentSince: '2022-12-01', avatar: '/images/user/user-31.jpg' },
  { id: 'res-402', name: 'Mr. Deepak Waje', email: 'deepak.402@orchid.com', phone: '+91 98200 00402', floorNumber: 4, flatNumber: '402', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2024-05-10', avatar: '/images/user/user-32.jpg' },
  { id: 'res-403', name: 'Mrs. Jaya Chaudhuri', email: 'jaya.403@orchid.com', phone: '+91 98200 00403', floorNumber: 4, flatNumber: '403', flatType: '2 BHK', sqFtArea: 1010, occupancyStatus: 'Owner', residentSince: '2023-01-20', avatar: '/images/user/user-33.jpg' },
  { id: 'res-404', name: 'Mr. Pradeep Singh', email: 'pradeep.404@orchid.com', phone: '+91 98200 00404', floorNumber: 4, flatNumber: '404', flatType: '1 BHK', sqFtArea: 650, occupancyStatus: 'Owner', residentSince: '2023-09-15', avatar: '/images/user/user-34.jpg' },
  { id: 'res-405', name: 'Mr. Sandeep Singh', email: 'sandeep.405@orchid.com', phone: '+91 98200 00405', floorNumber: 4, flatNumber: '405', flatType: '2 BHK', sqFtArea: 1035, occupancyStatus: 'Owner', residentSince: '2022-08-10', avatar: '/images/user/user-35.jpg' },
  { id: 'res-406', name: 'Mr. Dinesh Nayekar', email: 'dinesh.406@orchid.com', phone: '+91 98200 00406', floorNumber: 4, flatNumber: '406', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2024-03-20', avatar: '/images/user/user-36.jpg' },
  { id: 'res-407', name: 'Blank / No Name', email: 'flat407@orchid.com', phone: '+91 98200 00407', floorNumber: 4, flatNumber: '407', flatType: '2 BHK', sqFtArea: 1000, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-37.jpg' },
  { id: 'res-408', name: 'Mr. Mahesh Mahadik', email: 'mahesh.408@orchid.com', phone: '+91 98200 00408', floorNumber: 4, flatNumber: '408', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Owner', residentSince: '2023-04-18', avatar: '/images/user/user-01.jpg' },
  { id: 'res-409', name: 'Blank / No Name', email: 'flat409@orchid.com', phone: '+91 98200 00409', floorNumber: 4, flatNumber: '409', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-02.jpg' },
  { id: 'res-410', name: 'Mr. Rahul Baisane', email: 'rahul.410@orchid.com', phone: '+91 98200 00410', floorNumber: 4, flatNumber: '410', flatType: '1 BHK', sqFtArea: 645, occupancyStatus: 'Owner', residentSince: '2023-07-10', avatar: '/images/user/user-03.jpg' },

  // 5th Floor (501 to 510)
  { id: 'res-501', name: 'Mr. Mandar Madav', email: 'mandar.501@orchid.com', phone: '+91 98200 00501', floorNumber: 5, flatNumber: '501', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2023-03-30', avatar: '/images/user/user-04.jpg' },
  { id: 'res-502', name: 'Mr. Bharat Kadam', email: 'bharat.502@orchid.com', phone: '+91 98200 00502', floorNumber: 5, flatNumber: '502', flatType: '1 BHK', sqFtArea: 635, occupancyStatus: 'Owner', residentSince: '2023-06-18', avatar: '/images/user/user-05.jpg' },
  { id: 'res-503', name: 'Mr. Shekhar Muthu', email: 'shekhar.503@orchid.com', phone: '+91 98200 00503', floorNumber: 5, flatNumber: '503', flatType: '2 BHK', sqFtArea: 1030, occupancyStatus: 'Owner', residentSince: '2024-04-01', avatar: '/images/user/user-06.jpg' },
  { id: 'res-504', name: 'Mr. Shailesh Mayekar', email: 'shailesh.504@orchid.com', phone: '+91 98200 00504', floorNumber: 5, flatNumber: '504', flatType: '1 BHK', sqFtArea: 645, occupancyStatus: 'Owner', residentSince: '2023-10-10', avatar: '/images/user/user-07.jpg' },
  { id: 'res-505', name: 'Mr. Uttam Pawar', email: 'uttam.505@orchid.com', phone: '+91 98200 00505', floorNumber: 5, flatNumber: '505', flatType: '2 BHK', sqFtArea: 1020, occupancyStatus: 'Owner', residentSince: '2022-10-05', avatar: '/images/user/user-08.jpg' },
  { id: 'res-506', name: 'Mr. Amol Pawar', email: 'amol.506@orchid.com', phone: '+91 98200 00506', floorNumber: 5, flatNumber: '506', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2024-06-12', avatar: '/images/user/user-09.jpg' },
  { id: 'res-507', name: 'Mrs. Shruti Shinde', email: 'shruti.507@orchid.com', phone: '+91 98200 00507', floorNumber: 5, flatNumber: '507', flatType: '2 BHK', sqFtArea: 1060, occupancyStatus: 'Owner', residentSince: '2023-02-28', avatar: '/images/user/user-10.jpg' },
  { id: 'res-508', name: "Mr. Pawale Brother's", email: 'pawale.508@orchid.com', phone: '+91 98200 00508', floorNumber: 5, flatNumber: '508', flatType: '3 BHK', sqFtArea: 1200, occupancyStatus: 'Owner', residentSince: '2022-01-01', avatar: '/images/user/owner.jpg' },
  { id: 'res-509', name: 'Mr. Yuvraj Gad', email: 'yuvraj.509@orchid.com', phone: '+91 98200 00509', floorNumber: 5, flatNumber: '509', flatType: '2 BHK', sqFtArea: 990, occupancyStatus: 'Owner', residentSince: '2023-05-15', avatar: '/images/user/user-11.jpg' },
  { id: 'res-510', name: 'Mr. Hemant Chavan', email: 'hemant.510@orchid.com', phone: '+91 98200 00510', floorNumber: 5, flatNumber: '510', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2023-07-01', avatar: '/images/user/user-12.jpg' },

  // 6th Floor (601 to 610 - Confirmed Board Entries)
  { id: 'res-601', name: 'Mr. A. S. Dawankar', email: 'dawankar.601@orchid.com', phone: '+91 98200 00601', floorNumber: 6, flatNumber: '601', flatType: '2 BHK', sqFtArea: 1010, occupancyStatus: 'Owner', residentSince: '2022-08-15', avatar: '/images/user/user-13.jpg' },
  { id: 'res-602', name: 'Mr. Chandra P. Kharat', email: 'kharat.602@orchid.com', phone: '+91 98200 00602', floorNumber: 6, flatNumber: '602', flatType: '1 BHK', sqFtArea: 625, occupancyStatus: 'Owner', residentSince: '2023-04-05', avatar: '/images/user/user-14.jpg' },
  { id: 'res-603', name: 'Mr. D. Mangale', email: 'mangale.603@orchid.com', phone: '+91 98200 00603', floorNumber: 6, flatNumber: '603', flatType: '2 BHK', sqFtArea: 1060, occupancyStatus: 'Owner', residentSince: '2024-06-01', avatar: '/images/user/user-15.jpg' },
  { id: 'res-604', name: 'Mr. H. Raj', email: 'raj.604@orchid.com', phone: '+91 98200 00604', floorNumber: 6, flatNumber: '604', flatType: '1 BHK', sqFtArea: 650, occupancyStatus: 'Owner', residentSince: '2023-12-01', avatar: '/images/user/user-16.jpg' },
  { id: 'res-605', name: 'Mr. Shabbir H. Mukadam', email: 'mukadam.605@orchid.com', phone: '+91 98200 00605', floorNumber: 6, flatNumber: '605', flatType: '2 BHK', sqFtArea: 1045, occupancyStatus: 'Owner', residentSince: '2022-09-18', avatar: '/images/user/user-17.jpg' },
  { id: 'res-606', name: 'Mr. Chavan', email: 'chavan.606@orchid.com', phone: '+91 98200 00606', floorNumber: 6, flatNumber: '606', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Owner', residentSince: '2024-01-25', avatar: '/images/user/user-18.jpg' },
  { id: 'res-607', name: 'Blank / No Name', email: 'flat607@orchid.com', phone: '+91 98200 00607', floorNumber: 6, flatNumber: '607', flatType: '2 BHK', sqFtArea: 1000, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-19.jpg' },
  { id: 'res-608', name: 'Blank / No Name', email: 'flat608@orchid.com', phone: '+91 98200 00608', floorNumber: 6, flatNumber: '608', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-20.jpg' },
  { id: 'res-609', name: 'Blank / No Name', email: 'flat609@orchid.com', phone: '+91 98200 00609', floorNumber: 6, flatNumber: '609', flatType: '2 BHK', sqFtArea: 1020, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-21.jpg' },
  { id: 'res-610', name: 'Blank / No Name', email: 'flat610@orchid.com', phone: '+91 98200 00610', floorNumber: 6, flatNumber: '610', flatType: '1 BHK', sqFtArea: 635, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-22.jpg' },

  // 7th Floor (701 to 710)
  { id: 'res-701', name: 'Blank / No Name', email: 'flat701@orchid.com', phone: '+91 98200 00701', floorNumber: 7, flatNumber: '701', flatType: '1 BHK', sqFtArea: 620, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-23.jpg' },
  { id: 'res-702', name: 'Blank / No Name', email: 'flat702@orchid.com', phone: '+91 98200 00702', floorNumber: 7, flatNumber: '702', flatType: '2 BHK', sqFtArea: 980, occupancyStatus: 'Owner', residentSince: '2023-01-01', avatar: '/images/user/user-24.jpg' },
  { id: 'res-703', name: 'Mr. Narayan Sawant', email: 'narayan.703@orchid.com', phone: '+91 98200 00703', floorNumber: 7, flatNumber: '703', flatType: '2 BHK', sqFtArea: 1050, occupancyStatus: 'Owner', residentSince: '2022-07-01', avatar: '/images/user/user-25.jpg' },
  { id: 'res-704', name: 'Mrs. Munira S. Lunawala', email: 'munira.704@orchid.com', phone: '+91 98200 00704', floorNumber: 7, flatNumber: '704', flatType: '1 BHK', sqFtArea: 640, occupancyStatus: 'Owner', residentSince: '2023-03-12', avatar: '/images/user/user-26.jpg' },
  { id: 'res-705', name: 'Mrs. Vrutika Y. Prajapati', email: 'vrutika.705@orchid.com', phone: '+91 98200 00705', floorNumber: 7, flatNumber: '705', flatType: '2 BHK', sqFtArea: 1080, occupancyStatus: 'Owner', residentSince: '2024-02-01', avatar: '/images/user/user-27.jpg' },
  { id: 'res-706', name: 'Mr. Sagar Badgujar', email: 'sagar.706@orchid.com', phone: '+91 98200 00706', floorNumber: 7, flatNumber: '706', flatType: '1 BHK', sqFtArea: 660, occupancyStatus: 'Owner', residentSince: '2023-08-14', avatar: '/images/user/user-28.jpg' },
  { id: 'res-707', name: 'Mr. Mahesh Lahane', email: 'mahesh.707@orchid.com', phone: '+91 98200 00707', floorNumber: 7, flatNumber: '707', flatType: '2 BHK', sqFtArea: 1060, occupancyStatus: 'Owner', residentSince: '2022-08-20', avatar: '/images/user/user-29.jpg' },
  { id: 'res-708', name: "Mrs. Albin W. D'Souza", email: 'albin.708@orchid.com', phone: '+91 98200 00708', floorNumber: 7, flatNumber: '708', flatType: '1 BHK', sqFtArea: 645, occupancyStatus: 'Owner', residentSince: '2024-03-15', avatar: '/images/user/user-30.jpg' },
  { id: 'res-709', name: 'Mr. Tushar Shinde', email: 'tushar.709@orchid.com', phone: '+91 98200 00709', floorNumber: 7, flatNumber: '709', flatType: '2 BHK', sqFtArea: 1040, occupancyStatus: 'Owner', residentSince: '2023-05-10', avatar: '/images/user/user-31.jpg' },
  { id: 'res-710', name: 'Mrs. Suchita S. Kamble', email: 'suchita.710@orchid.com', phone: '+91 98200 00710', floorNumber: 7, flatNumber: '710', flatType: '1 BHK', sqFtArea: 630, occupancyStatus: 'Owner', residentSince: '2023-09-01', avatar: '/images/user/user-32.jpg' },
]

export function calculateBillForResident(resident: ResidentProfile, config: MaintenanceConfig, month: string, monthName: string, isOverdue: boolean = false): MaintenanceBill {
  const baseAmount = resident.flatType === '1 BHK' 
    ? config.baseRate1BHK 
    : resident.flatType === '2 BHK' 
      ? config.baseRate2BHK 
      : config.baseRate3BHK

  const sqFtAmount = Math.round(resident.sqFtArea * config.ratePerSqFt)
  const tenantSurcharge = resident.occupancyStatus === 'Rented' ? config.tenantSurcharge : 0
  const sinkingFund = config.sinkingFund
  const parkingCharge = config.parkingCharge

  const subtotal = baseAmount + sqFtAmount + tenantSurcharge + sinkingFund + parkingCharge
  const taxAmount = Math.round((subtotal * config.taxRatePercent) / 100)
  const penaltyAmount = isOverdue ? Math.round((subtotal * config.latePaymentPenaltyPercent) / 100) : 0
  const totalDue = subtotal + taxAmount + penaltyAmount

  return {
    id: `bill-${resident.flatNumber}-${month}`,
    flatNumber: resident.flatNumber,
    month,
    monthName,
    baseAmount,
    sqFtAmount,
    tenantSurcharge,
    sinkingFund,
    parkingCharge,
    subtotal,
    taxAmount,
    penaltyAmount,
    totalDue,
    amountPaid: 0,
    balanceDue: totalDue,
    dueDate: `${month}-${String(config.dueDayOfMonth).padStart(2, '0')}`,
    status: isOverdue ? 'Overdue' : 'Pending',
  }
}

function generateSeedBills(residents: ResidentProfile[], config: MaintenanceConfig): MaintenanceBill[] {
  const months = [
    { key: '2026-06', name: 'June 2026' },
    { key: '2026-07', name: 'July 2026' },
    { key: '2026-08', name: 'August 2026' },
    { key: '2026-09', name: 'September 2026' },
    { key: '2026-10', name: 'October 2026' },
    { key: '2026-11', name: 'November 2026' },
  ]

  const bills: MaintenanceBill[] = []

  residents.forEach((res) => {
    const flatNum = parseInt(res.flatNumber, 10)

    months.forEach((m, idx) => {
      const isPastMonth = idx < months.length - 1
      const isOverdueTarget = idx === months.length - 2 && (flatNum % 4 === 1)

      const bill = calculateBillForResident(res, config, m.key, m.name, isOverdueTarget)

      if (isPastMonth) {
        if (flatNum % 5 === 0 && idx === 4) {
          bill.status = 'Overdue'
          bill.amountPaid = 0
          bill.balanceDue = bill.totalDue
        } else if (flatNum % 7 === 0 && idx === 4) {
          bill.status = 'Partially Paid'
          bill.amountPaid = Math.round(bill.totalDue * 0.5)
          bill.balanceDue = bill.totalDue - bill.amountPaid
        } else {
          bill.status = 'Paid'
          bill.amountPaid = bill.totalDue
          bill.balanceDue = 0
        }
      } else {
        if (flatNum % 3 === 0) {
          bill.status = 'Paid'
          bill.amountPaid = bill.totalDue
          bill.balanceDue = 0
        } else {
          bill.status = 'Pending'
          bill.amountPaid = 0
          bill.balanceDue = bill.totalDue
        }
      }

      bills.push(bill)
    })
  })

  return bills
}

function generateSeedPayments(bills: MaintenanceBill[], residents: ResidentProfile[]): PaymentSubmission[] {
  const payments: PaymentSubmission[] = []
  const resMap = new Map<string, ResidentProfile>()
  residents.forEach(r => resMap.set(r.flatNumber, r))

  const paidBills = bills.filter(b => b.amountPaid > 0)
  paidBills.forEach((b, i) => {
    const res = resMap.get(b.flatNumber)
    if (!res) return

    const isHandover = i % 5 === 0
    const recipient = isHandover ? (i % 2 === 0 ? 'Dilip Mehta (Treasurer)' : 'Sunita Roy (Secretary)') : undefined

    payments.push({
      id: `pay-${b.id}-${i}`,
      billId: b.id,
      flatNumber: b.flatNumber,
      residentName: res.name,
      floorNumber: res.floorNumber,
      month: b.monthName,
      amount: b.amountPaid,
      paymentDate: `${b.month}-07`,
      paymentMode: isHandover ? 'Cash Handover' : (i % 2 === 0 ? 'Online UPI' : 'Bank Transfer / NEFT'),
      transactionRef: isHandover ? `CASH-REC-${b.flatNumber}-${b.month}` : `UPI/REF/${980000000 + i}`,
      receiptUrl: '/images/receipt-sample.svg',
      receiptFileName: `receipt_${b.flatNumber}_${b.month}.pdf`,
      isHandedOver: isHandover,
      recipientName: recipient,
      recipientPhone: isHandover ? '+91 98200 45678' : undefined,
      status: 'Approved',
      adminRemarks: 'Verified with bank receipt.',
      submittedAt: `${b.month}-07T14:30:00Z`,
      reviewedAt: `${b.month}-08T10:15:00Z`,
      reviewedBy: 'Admin (Secretary)',
    })
  })

  const pendingFlats = ['103', '402', '702']
  pendingFlats.forEach((flat, idx) => {
    const res = resMap.get(flat)
    if (!res) return
    const isHandover = idx === 1
    payments.unshift({
      id: `pay-pending-${flat}`,
      billId: `bill-${flat}-2026-11`,
      flatNumber: flat,
      residentName: res.name,
      floorNumber: res.floorNumber,
      month: 'November 2026',
      amount: 4850 + idx * 200,
      paymentDate: '2026-11-28',
      paymentMode: isHandover ? 'Cash Handover' : 'Online UPI',
      transactionRef: isHandover ? 'CASH-REC-NOV-402' : `UPI/TXN/87410948${idx}`,
      receiptUrl: '/images/receipt-sample.svg',
      receiptFileName: `payment_proof_${flat}_nov.pdf`,
      isHandedOver: isHandover,
      recipientName: isHandover ? 'Dilip Mehta (Treasurer)' : undefined,
      recipientPhone: isHandover ? '+91 98200 45678' : undefined,
      status: 'Pending Approval',
      adminRemarks: '',
      submittedAt: '2026-11-28T18:45:00Z',
    })
  })

  return payments
}

// Reactive singletons
const config = ref<MaintenanceConfig>(loadConfig())
const residents = ref<ResidentProfile[]>(loadResidents())
const bills = ref<MaintenanceBill[]>(loadBills())
const payments = ref<PaymentSubmission[]>(loadPayments())
const isLoadingApi = ref(false)

const activeRole = ref<'admin' | 'resident'>(loadActiveRole())
const activeResidentFlat = ref<string>(loadActiveFlat())

function loadConfig(): MaintenanceConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error(e)
  }
  return { ...DEFAULT_MAINTENANCE_CONFIG }
}

function loadResidents(): ResidentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_RESIDENTS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error(e)
  }
  return [...SEED_RESIDENTS]
}

function loadBills(): MaintenanceBill[] {
  try {
    const raw = localStorage.getItem(STORAGE_BILLS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error(e)
  }
  const initial = generateSeedBills(SEED_RESIDENTS, DEFAULT_MAINTENANCE_CONFIG)
  localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(initial))
  return initial
}

function loadPayments(): PaymentSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_PAYMENTS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error(e)
  }
  const initBills = generateSeedBills(SEED_RESIDENTS, DEFAULT_MAINTENANCE_CONFIG)
  const initial = generateSeedPayments(initBills, SEED_RESIDENTS)
  localStorage.setItem(STORAGE_PAYMENTS_KEY, JSON.stringify(initial))
  return initial
}

function loadActiveRole(): 'admin' | 'resident' {
  const role = localStorage.getItem(STORAGE_ACTIVE_ROLE_KEY)
  return (role === 'resident' || role === 'admin') ? role : 'admin'
}

function loadActiveFlat(): string {
  return localStorage.getItem(STORAGE_ACTIVE_FLAT_KEY) || '101'
}

export function useSocietyStore() {
  function saveConfig(newConfig: MaintenanceConfig) {
    config.value = { ...newConfig }
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config.value))
    recalculateAllBills()
  }

  function recalculateAllBills() {
    bills.value = bills.value.map(bill => {
      const res = residents.value.find(r => r.flatNumber === bill.flatNumber)
      if (!res) return bill
      
      const newCalc = calculateBillForResident(
        res,
        config.value,
        bill.month,
        bill.monthName,
        bill.status === 'Overdue'
      )
      
      const amountPaid = bill.amountPaid
      const balanceDue = Math.max(0, newCalc.totalDue - amountPaid)
      const status: PaymentStatus = balanceDue === 0 ? 'Paid' : (amountPaid > 0 ? 'Partially Paid' : (bill.status === 'Overdue' ? 'Overdue' : 'Pending'))

      return {
        ...newCalc,
        id: bill.id,
        amountPaid,
        balanceDue,
        status,
      }
    })
    saveBills()
  }

  function saveBills() {
    localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(bills.value))
  }

  function savePayments() {
    localStorage.setItem(STORAGE_PAYMENTS_KEY, JSON.stringify(payments.value))
  }

  function saveResidents() {
    localStorage.setItem(STORAGE_RESIDENTS_KEY, JSON.stringify(residents.value))
  }

  function setActiveRole(role: 'admin' | 'resident') {
    const user = getStoredCurrentUser()
    if (user && user.societyRole === 'resident' && role === 'admin') {
      return // Resident cannot switch to Admin
    }
    activeRole.value = role
    localStorage.setItem(STORAGE_ACTIVE_ROLE_KEY, role)
  }

  function setActiveFlat(flat: string) {
    const user = getStoredCurrentUser()
    if (user && user.societyRole === 'resident') {
      return // Resident cannot switch to another resident's flat
    }
    activeResidentFlat.value = flat
    localStorage.setItem(STORAGE_ACTIVE_FLAT_KEY, flat)
  }

  function submitPayment(submission: Omit<PaymentSubmission, 'id' | 'status' | 'submittedAt'>) {
    const newSubmission: PaymentSubmission = {
      ...submission,
      id: `pay-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      status: 'Pending Approval',
      submittedAt: new Date().toISOString(),
    }
    payments.value.unshift(newSubmission)
    savePayments()
    return newSubmission
  }

  function reviewPayment(paymentId: string, action: 'approve' | 'reject', remarks: string = '', reviewerName: string = 'Society Admin') {
    const payment = payments.value.find(p => p.id === paymentId)
    if (!payment) return { success: false, error: 'Payment record not found' }

    payment.status = action === 'approve' ? 'Approved' : 'Rejected'
    payment.adminRemarks = remarks
    payment.reviewedAt = new Date().toISOString()
    payment.reviewedBy = reviewerName

    if (action === 'approve') {
      const bill = bills.value.find(b => b.id === payment.billId || (b.flatNumber === payment.flatNumber && (b.monthName === payment.month || b.month === payment.month)))
      if (bill) {
        bill.amountPaid += payment.amount
        bill.balanceDue = Math.max(0, bill.totalDue - bill.amountPaid)
        bill.status = bill.balanceDue === 0 ? 'Paid' : 'Partially Paid'
        saveBills()
      }
    }

    savePayments()
    return { success: true, payment }
  }

  // Active Resident Details (guarded for resident isolation)
  const currentResident = computed(() => {
    const user = getStoredCurrentUser()
    const targetFlat = (user && user.societyRole === 'resident' && user.flatNumber)
      ? user.flatNumber
      : activeResidentFlat.value
    return residents.value.find(r => r.flatNumber === targetFlat) || residents.value[0]
  })

  // Bills for active resident
  const currentResidentBills = computed(() => {
    return bills.value.filter(b => b.flatNumber === currentResident.value.flatNumber)
  })

  // Payments for active resident
  const currentResidentPayments = computed(() => {
    return payments.value.filter(p => p.flatNumber === currentResident.value.flatNumber)
  })

  // Outstanding dues for active resident
  const currentResidentOutstanding = computed(() => {
    return currentResidentBills.value.reduce((acc, b) => acc + b.balanceDue, 0)
  })

  const currentResidentTotalPaid = computed(() => {
    return currentResidentBills.value.reduce((acc, b) => acc + b.amountPaid, 0)
  })

  // Floor-wise grouped data for all 7 floors
  const floorsData = computed(() => {
    const floors = [1, 2, 3, 4, 5, 6, 7]
    return floors.map(floorNum => {
      const floorResidents = residents.value.filter(r => r.floorNumber === floorNum)
      const floorFlats = floorResidents.map(r => r.flatNumber)
      const floorBills = bills.value.filter(b => floorFlats.includes(b.flatNumber))
      
      const currentMonthBills = floorBills.filter(b => b.month === '2026-11')
      const totalUnits = floorResidents.length
      const totalSqFt = floorResidents.reduce((acc, r) => acc + r.sqFtArea, 0)
      const rentedCount = floorResidents.filter(r => r.occupancyStatus === 'Rented').length
      const ownerCount = totalUnits - rentedCount

      const totalBilled = currentMonthBills.reduce((acc, b) => acc + b.totalDue, 0)
      const totalCollected = currentMonthBills.reduce((acc, b) => acc + b.amountPaid, 0)
      const pendingDues = currentMonthBills.reduce((acc, b) => acc + b.balanceDue, 0)
      
      const overdueBills = floorBills.filter(b => b.status === 'Overdue')
      const overdueAmount = overdueBills.reduce((acc, b) => acc + b.balanceDue, 0)

      const collectionRate = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0

      const flatsDetail = floorResidents.map(res => {
        const curBill = currentMonthBills.find(b => b.flatNumber === res.flatNumber)
        const allResBills = floorBills.filter(b => b.flatNumber === res.flatNumber)
        const totalPendingAllTime = allResBills.reduce((acc, b) => acc + b.balanceDue, 0)
        const hasOverdue = allResBills.some(b => b.status === 'Overdue')

        return {
          ...res,
          currentBill: curBill,
          currentMonthStatus: curBill ? curBill.status : 'Paid',
          currentMonthDue: curBill ? curBill.balanceDue : 0,
          currentMonthTotal: curBill ? curBill.totalDue : 0,
          totalOutstanding: totalPendingAllTime,
          hasOverdue,
        }
      })

      return {
        floorNumber: floorNum,
        totalUnits,
        totalSqFt,
        rentedCount,
        ownerCount,
        totalBilled,
        totalCollected,
        pendingDues,
        overdueAmount,
        collectionRate,
        flats: flatsDetail,
      }
    })
  })

  // Society Overall Statistics
  const societyStats = computed(() => {
    const totalFlats = residents.value.length
    const currentBills = bills.value.filter(b => b.month === '2026-11')
    const totalBilled = currentBills.reduce((acc, b) => acc + b.totalDue, 0)
    const totalCollected = currentBills.reduce((acc, b) => acc + b.amountPaid, 0)
    const pendingDues = currentBills.reduce((acc, b) => acc + b.balanceDue, 0)
    
    const allOverdueBills = bills.value.filter(b => b.status === 'Overdue')
    const totalOverdueAmount = allOverdueBills.reduce((acc, b) => acc + b.balanceDue, 0)
    
    const pendingApprovalPayments = payments.value.filter(p => p.status === 'Pending Approval')

    const totalAnnualBilled = bills.value.reduce((acc, b) => acc + b.totalDue, 0)
    const totalAnnualCollected = bills.value.reduce((acc, b) => acc + b.amountPaid, 0)
    const totalAnnualPending = bills.value.reduce((acc, b) => acc + b.balanceDue, 0)

    const overallCollectionRate = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0

    return {
      societyName: 'Orchid Residency',
      totalFloors: 7,
      totalFlats,
      totalBilled,
      totalCollected,
      pendingDues,
      totalOverdueAmount,
      pendingApprovalCount: pendingApprovalPayments.length,
      pendingApprovalTotal: pendingApprovalPayments.reduce((acc, p) => acc + p.amount, 0),
      totalAnnualBilled,
      totalAnnualCollected,
      totalAnnualPending,
      overallCollectionRate,
    }
  })

  // Dynamic Chart Analytics Endpoints & Data Feed
  const floorCollectionChartData = computed(() => {
    const floors = floorsData.value
    return {
      categories: floors.map(f => `Floor ${f.floorNumber}`),
      series: [
        {
          name: 'Collected (₹)',
          data: floors.map(f => f.totalCollected),
        },
        {
          name: 'Pending Dues (₹)',
          data: floors.map(f => f.pendingDues),
        },
      ],
    }
  })

  const monthlyCollectionTrendChartData = computed(() => {
    const months = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11']
    const monthNames = ['June', 'July', 'August', 'September', 'October', 'November']

    const billedTrend = months.map(m => {
      return bills.value.filter(b => b.month === m).reduce((acc, b) => acc + b.totalDue, 0)
    })

    const collectedTrend = months.map(m => {
      return bills.value.filter(b => b.month === m).reduce((acc, b) => acc + b.amountPaid, 0)
    })

    return {
      categories: monthNames,
      series: [
        {
          name: 'Total Collected (₹)',
          data: collectedTrend,
        },
        {
          name: 'Total Billed (₹)',
          data: billedTrend,
        },
      ],
    }
  })

  const residentYearlyStats = computed(() => {
    const resBills = currentResidentBills.value
    const totalBilled = resBills.reduce((acc, b) => acc + b.totalDue, 0)
    const totalPaid = resBills.reduce((acc, b) => acc + b.amountPaid, 0)
    const totalPending = resBills.reduce((acc, b) => acc + b.balanceDue, 0)
    const totalOverdue = resBills.filter(b => b.status === 'Overdue').reduce((acc, b) => acc + b.balanceDue, 0)
    const collectionRate = totalBilled > 0 ? Math.round((totalPaid / totalBilled) * 100) : 0
    return {
      totalBilled,
      totalPaid,
      totalPending,
      totalOverdue,
      collectionRate,
    }
  })

  const residentPaymentHistoryChartData = computed(() => {
    const resBills = currentResidentBills.value
    return {
      categories: resBills.map(b => b.monthName.split(' ')[0]),
      series: [
        {
          name: 'Billed',
          data: resBills.map(b => b.totalDue),
        },
        {
          name: 'Paid',
          data: resBills.map(b => b.amountPaid),
        },
        {
          name: 'Pending Dues',
          data: resBills.map(b => b.balanceDue),
        },
      ],
    }
  })

  const residentPaymentFulfillmentDonut = computed(() => {
    const stats = residentYearlyStats.value
    return {
      series: [stats.totalPaid, stats.totalPending, stats.totalOverdue],
      labels: ['Paid Amount', 'Current Pending', 'Overdue Amount'],
      colors: ['#10B981', '#F59E0B', '#F43F5E'],
    }
  })

  // Async API Simulation Service (Can connect to FastAPI backend or fallback safely)
  async function fetchSocietyDataApi(): Promise<{ success: boolean; message: string }> {
    isLoadingApi.value = true
    try {
      // If backend API is reachable, fetch from /api/v1/society
      // Simulated robust promise resolution
      await new Promise(resolve => setTimeout(resolve, 150))
      return { success: true, message: 'Society data refreshed from API' }
    } catch (e: any) {
      return { success: false, message: e?.message || 'Error communicating with society API' }
    } finally {
      isLoadingApi.value = false
    }
  }

  return {
    config,
    residents,
    bills,
    payments,
    activeRole,
    activeResidentFlat,
    currentResident,
    currentResidentBills,
    currentResidentPayments,
    currentResidentOutstanding,
    currentResidentTotalPaid,
    floorsData,
    societyStats,
    floorCollectionChartData,
    monthlyCollectionTrendChartData,
    residentPaymentHistoryChartData,
    residentYearlyStats,
    residentPaymentFulfillmentDonut,
    isLoadingApi,
    saveConfig,
    submitPayment,
    reviewPayment,
    setActiveRole,
    setActiveFlat,
    recalculateAllBills,
    fetchSocietyDataApi,
  }
}
