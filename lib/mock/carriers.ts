export type CarrierStatus = 'Active' | 'Inactive';

export interface Carrier {
  id: string;
  sn: number;
  sapCode: string;
  carrierId: string;
  site: string;
  state: string;
  region: string;
  email: string;
  status: CarrierStatus;
  country: string;
  zone: string;
  grouping: string;
  source: string;
}

export const carriers: Carrier[] = [
  { id: 'c1', sn: 1, sapCode: '100019', carrierId: 'Zikora JC', site: 'NG01', state: 'Abia State', region: 'AB', email: 'simphiwesolund@gmail.com', status: 'Active', country: 'Nigeria', zone: 'NG01', grouping: 'Z007', source: 'SAP' },
  { id: 'c2', sn: 2, sapCode: '100020', carrierId: 'Brum Limited', site: 'NG02', state: 'Lagos State', region: 'LG', email: 'contact@brum.com', status: 'Active', country: 'Nigeria', zone: 'NG02', grouping: 'Z003', source: 'SAP' },
  { id: 'c3', sn: 3, sapCode: '100021', carrierId: 'Premier Logistics', site: 'NG03', state: 'Kano State', region: 'KN', email: 'ops@premier.ng', status: 'Active', country: 'Nigeria', zone: 'NG03', grouping: 'Z005', source: 'Manual' },
  { id: 'c4', sn: 4, sapCode: '100022', carrierId: 'Nairobi Freight', site: 'KE01', state: 'Nairobi County', region: 'NA', email: 'info@nairobifr.ke', status: 'Inactive', country: 'Kenya', zone: 'KE01', grouping: 'Z014', source: 'SAP' },
  { id: 'c5', sn: 5, sapCode: '100023', carrierId: 'Accra Haulage', site: 'GH01', state: 'Greater Accra', region: 'GA', email: 'accrahaulage@gh.com', status: 'Active', country: 'Ghana', zone: 'GH01', grouping: 'Z011', source: 'SAP' },
  { id: 'c6', sn: 6, sapCode: '100024', carrierId: 'Dakar Transport', site: 'SN01', state: 'Dakar', region: 'DK', email: 'dakartransport@sn.com', status: 'Active', country: 'Senegal', zone: 'SN01', grouping: 'Z002', source: 'Manual' },
  { id: 'c7', sn: 7, sapCode: '100025', carrierId: 'Harare Haulage', site: 'ZW01', state: 'Harare Province', region: 'HR', email: 'hararehaulage@zw.co', status: 'Active', country: 'Zimbabwe', zone: 'ZW01', grouping: 'Z009', source: 'SAP' },
  { id: 'c8', sn: 8, sapCode: '100026', carrierId: 'Congo Hauliers', site: 'CD01', state: 'Kinshasa', region: 'KS', email: 'congohauliers@cd.co', status: 'Active', country: 'DRC', zone: 'CD01', grouping: 'Z010', source: 'SAP' },
  { id: 'c9', sn: 9, sapCode: '100027', carrierId: 'Freetown Cargo', site: 'SL01', state: 'Western Area', region: 'WA', email: 'freetowncargo@sl.com', status: 'Active', country: 'Sierra Leone', zone: 'SL01', grouping: 'Z006', source: 'Manual' },
  { id: 'c10', sn: 10, sapCode: '100028', carrierId: 'Kano Freight', site: 'NG05', state: 'Kano State', region: 'KN', email: 'kanofreight@ng.com', status: 'Active', country: 'Nigeria', zone: 'NG05', grouping: 'Z001', source: 'SAP' },
];
