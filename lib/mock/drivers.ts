export type DriverStatus = 'Active' | 'Inactive' | 'Expiring soon';

export interface Driver {
  id: string;
  sn: number;
  driverName: string;
  driverCode: string;
  grouping: string;
  email: string;
  licenceNumber: string;
  companyCarrier: string;
  site: string;
  opType: string;
  status: DriverStatus;
  country: string;
  zone: string;
}

export const drivers: Driver[] = [
  { id: 'd1', sn: 1, driverName: 'Simphiwe Solund', driverCode: '934', grouping: 'Z007', email: 'simphiwesolund@gmail.com', licenceNumber: '40460015240R', companyCarrier: 'Brum Limited', site: 'NG01', opType: 'T1', status: 'Active', country: 'Nigeria', zone: 'NG01' },
  { id: 'd2', sn: 2, driverName: 'Chukwuemeka Obi', driverCode: '210', grouping: 'Z003', email: 'emeka.obi@carrier.com', licenceNumber: '31220018500K', companyCarrier: 'Premier Logistics', site: 'NG02', opType: 'T2', status: 'Active', country: 'Nigeria', zone: 'NG02' },
  { id: 'd3', sn: 3, driverName: 'Kwame Asante', driverCode: '445', grouping: 'Z011', email: 'k.asante@transport.gh', licenceNumber: '90110034200G', companyCarrier: 'Zikora JC', site: 'GH01', opType: 'T1', status: 'Active', country: 'Ghana', zone: 'GH01' },
  { id: 'd4', sn: 4, driverName: 'Blessing Nwosu', driverCode: '312', grouping: 'Z005', email: 'bnwosu@brum.com', licenceNumber: '55340021900R', companyCarrier: 'Brum Limited', site: 'NG03', opType: 'T2', status: 'Inactive', country: 'Nigeria', zone: 'NG03' },
  { id: 'd5', sn: 5, driverName: 'Tendai Moyo', driverCode: '778', grouping: 'Z009', email: 'tmoyo@zw.carrier', licenceNumber: '12780044100Z', companyCarrier: 'Harare Haulage', site: 'ZW01', opType: 'T2', status: 'Expiring soon', country: 'Zimbabwe', zone: 'ZW01' },
  { id: 'd6', sn: 6, driverName: 'Fatima Diallo', driverCode: '156', grouping: 'Z002', email: 'fdiallo@senegal.tr', licenceNumber: '67890012300S', companyCarrier: 'Dakar Transport', site: 'SN01', opType: 'T1', status: 'Active', country: 'Senegal', zone: 'SN01' },
  { id: 'd7', sn: 7, driverName: 'Moses Kamau', driverCode: '589', grouping: 'Z014', email: 'mkamau@ke.carrier', licenceNumber: '24560078900K', companyCarrier: 'Nairobi Freight', site: 'KE01', opType: 'T2', status: 'Active', country: 'Kenya', zone: 'KE01' },
  { id: 'd8', sn: 8, driverName: 'Amara Sesay', driverCode: '401', grouping: 'Z006', email: 'asesay@sl.carrier', licenceNumber: '98230056700A', companyCarrier: 'Freetown Cargo', site: 'SL01', opType: 'T1', status: 'Active', country: 'Sierra Leone', zone: 'SL01' },
  { id: 'd9', sn: 9, driverName: 'Lionel Mutombo', driverCode: '633', grouping: 'Z010', email: 'lmutombo@cd.tr', licenceNumber: '34120089400C', companyCarrier: 'Congo Hauliers', site: 'CD01', opType: 'T2', status: 'Active', country: 'DRC', zone: 'CD01' },
  { id: 'd10', sn: 10, driverName: 'Nkechi Eze', driverCode: '720', grouping: 'Z008', email: 'neze@premier.ng', licenceNumber: '78450031200N', companyCarrier: 'Premier Logistics', site: 'NG04', opType: 'T2', status: 'Active', country: 'Nigeria', zone: 'NG04' },
  { id: 'd11', sn: 11, driverName: 'Samuel Boakye', driverCode: '867', grouping: 'Z015', email: 'sboakye@gh.transport', licenceNumber: '56780023400B', companyCarrier: 'Accra Haulage', site: 'GH02', opType: 'T1', status: 'Expiring soon', country: 'Ghana', zone: 'GH02' },
  { id: 'd12', sn: 12, driverName: 'Aisha Bello', driverCode: '290', grouping: 'Z001', email: 'abello@ng.carrier', licenceNumber: '12340056700A', companyCarrier: 'Kano Freight', site: 'NG05', opType: 'T2', status: 'Active', country: 'Nigeria', zone: 'NG05' },
];
