export interface AssetClassificationRow {
  category: string;
  owned: number;
  operatingLease: number;
  dedicated3PL: number;
  spot: number;
  longTermService3PL: number;
  rental: number;
  financialLease: number;
  total: number;
}

export interface PhotoVerificationRow {
  bu: string;
  country: string;
  numberOfAssets: number;
  photoVerifiedAssets: number;
  gpsValidated: number;
  assetsOutstanding: number;
  completionPct: number;
  isSubRow?: boolean;
  isTotalRow?: boolean;
}

export const assetClassification: AssetClassificationRow[] = [
  { category: 'Asset register', owned: 102, operatingLease: 102, dedicated3PL: 120, spot: 238, longTermService3PL: 102, rental: 102, financialLease: 102, total: 868 },
  { category: 'Last audit', owned: 100, operatingLease: 103, dedicated3PL: 1, spot: 103, longTermService3PL: 102, rental: 102, financialLease: 102, total: 713 },
  { category: 'Current', owned: 100, operatingLease: 100, dedicated3PL: 5, spot: 102, longTermService3PL: 1, rental: 102, financialLease: 5, total: 415 },
  { category: 'Asset register Variance', owned: 1, operatingLease: 2, dedicated3PL: 6, spot: 1, longTermService3PL: 5, rental: 1, financialLease: 1, total: 17 },
];

export const photoVerification: PhotoVerificationRow[] = [
  { bu: 'BU SA', country: 'South Africa', numberOfAssets: 400, photoVerifiedAssets: 121, gpsValidated: 95, assetsOutstanding: 279, completionPct: 84, isSubRow: true },
  { bu: '', country: 'Eswatini', numberOfAssets: 102, photoVerifiedAssets: 1, gpsValidated: 48, assetsOutstanding: 101, completionPct: 83, isSubRow: true },
  { bu: '', country: 'Lesotho', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 37, assetsOutstanding: 97, completionPct: 24, isSubRow: true },
  { bu: '', country: 'Namibia', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 48, assetsOutstanding: 97, completionPct: 35, isSubRow: true },
  { bu: '', country: 'TOTAL', numberOfAssets: 706, photoVerifiedAssets: 5, gpsValidated: 16, assetsOutstanding: 574, completionPct: 46, isTotalRow: true },
  { bu: 'BU NG', country: 'Nigeria', numberOfAssets: 350, photoVerifiedAssets: 5, gpsValidated: 50, assetsOutstanding: 345, completionPct: 77, isSubRow: true },
  { bu: 'BU SE', country: 'Tanzania', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 37, assetsOutstanding: 97, completionPct: 11, isSubRow: true },
  { bu: '', country: 'Uganda', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 11, assetsOutstanding: 97, completionPct: 88, isSubRow: true },
  { bu: '', country: 'Mozambique', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 90, assetsOutstanding: 12, completionPct: 22, isSubRow: true },
  { bu: '', country: 'Zambia', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 55, assetsOutstanding: 47, completionPct: 22, isSubRow: true },
  { bu: '', country: 'Botswana', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 95, assetsOutstanding: 7, completionPct: 94, isSubRow: true },
  { bu: '', country: 'Ghana', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 74, assetsOutstanding: 28, completionPct: 42, isSubRow: true },
  { bu: '', country: 'TOTAL', numberOfAssets: 712, photoVerifiedAssets: 5, gpsValidated: 36, assetsOutstanding: 288, completionPct: 42, isTotalRow: true },
  { bu: '', country: 'ZONE', numberOfAssets: 102, photoVerifiedAssets: 5, gpsValidated: 68, assetsOutstanding: 34, completionPct: 42, isTotalRow: true },
];

export const dashboardStats = {
  totalTrucks: 121,
  totalTrailers: 67,
  totalForklifts: 23,
  pendingRequests: 105,
  activeDrivers: 248,
  activeCarriers: 34,
};
