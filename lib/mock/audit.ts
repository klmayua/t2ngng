export type AuditStatus = 'Approved' | 'Declined' | 'Pending';
export type ValidationStatus = 'Verified' | 'Outstanding';

export interface AuditRecord {
  id: string;
  sn: number;
  country: string;
  site: string;
  licensePlate: string;
  assetType: string;
  ownershipType: string;
  validationStatus: ValidationStatus;
  photoVerification: string;
  lastVerification: string;
  lastQuarterValidation: string;
  lastPhotoVerifiedDate: string;
  lastAuditStatus: AuditStatus;
  currentAuditDate: string;
  validated: boolean;
}

export const auditRecords: AuditRecord[] = [
  { id: 'a1', sn: 1, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: false },
  { id: 'a2', sn: 2, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: false },
  { id: 'a3', sn: 3, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'CHG', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: false },
  { id: 'a4', sn: 4, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Verified', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: true },
  { id: 'a5', sn: 5, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'CHG', lastVerification: '', lastQuarterValidation: 'Q3-2026', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Declined', currentAuditDate: '14/05/25', validated: false },
  { id: 'a6', sn: 6, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Verified', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: true },
  { id: 'a7', sn: 7, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Declined', currentAuditDate: '14/05/25', validated: false },
  { id: 'a8', sn: 8, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q1-2025', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: false },
  { id: 'a9', sn: 9, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', validationStatus: 'Outstanding', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q4-2024', lastPhotoVerifiedDate: '12/06/24', lastAuditStatus: 'Approved', currentAuditDate: '14/05/25', validated: false },
  { id: 'a10', sn: 10, country: 'Tanzania', site: 'Arusha TBL', licensePlate: 'TZ4421MP', assetType: 'Medium duty', ownershipType: 'Owned', validationStatus: 'Verified', photoVerification: 'AUD', lastVerification: '', lastQuarterValidation: 'Q2-2025', lastPhotoVerifiedDate: '15/04/24', lastAuditStatus: 'Approved', currentAuditDate: '01/06/25', validated: true },
];

export interface ExpiryRecord {
  id: string;
  sn: number;
  country: string;
  site: string;
  licensePlate: string;
  assetType: string;
  ownershipType: string;
  expiryDate: string;
  daysToExpiry: number;
  status: 'Expiring soon' | 'Expired' | 'Valid';
  carrier: string;
  zone: string;
}

export const expiryRecords: ExpiryRecord[] = [
  { id: 'e1', sn: 1, country: 'Nigeria', site: 'Abuja depot', licensePlate: 'KCP899MP', assetType: 'Heavy duty', ownershipType: 'Leased', expiryDate: '30/07/2025', daysToExpiry: 14, status: 'Expiring soon', carrier: 'Premier', zone: 'NG01' },
  { id: 'e2', sn: 2, country: 'Nigeria', site: 'Benin Depot', licensePlate: 'LSD234KJ', assetType: 'Heavy duty', ownershipType: 'Owned', expiryDate: '15/06/2025', daysToExpiry: -5, status: 'Expired', carrier: 'Brum Limited', zone: 'NG02' },
  { id: 'e3', sn: 3, country: 'Ghana', site: 'Accra Hub', licensePlate: 'GH7712B', assetType: 'Medium duty', ownershipType: 'Hired', expiryDate: '01/08/2025', daysToExpiry: 28, status: 'Expiring soon', carrier: 'Accra Haulage', zone: 'GH01' },
  { id: 'e4', sn: 4, country: 'Kenya', site: 'Nairobi Hub', licensePlate: 'KAA123B', assetType: 'Heavy duty', ownershipType: 'Leased', expiryDate: '12/06/2025', daysToExpiry: -8, status: 'Expired', carrier: 'Nairobi Freight', zone: 'KE01' },
  { id: 'e5', sn: 5, country: 'Tanzania', site: 'Arusha TBL', licensePlate: 'TZ4421MP', assetType: 'Medium duty', ownershipType: 'Owned', expiryDate: '25/07/2025', daysToExpiry: 9, status: 'Expiring soon', carrier: 'Zikora JC', zone: 'TZ01' },
  { id: 'e6', sn: 6, country: 'Nigeria', site: 'Lagos Depot', licensePlate: 'LGT442KL', assetType: 'Heavy duty', ownershipType: 'Dedicated', expiryDate: '10/09/2025', daysToExpiry: 87, status: 'Valid', carrier: 'Premier Logistics', zone: 'NG05' },
];
