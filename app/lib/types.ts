export interface Load {
  id: string;
  age: string;
  rate: number | null;
  ratePerMile: number | null;
  verified: boolean;
  bookable: boolean;
  tripMiles: number;
  origin: {
    city: string;
    state: string;
  };
  destination: {
    city: string;
    state: string;
  };
  dhO: number;
  dhOCount: number;
  dhD: number;
  dhDCount: number;
  pickupDate: string;
  equipmentType: string;
  equipmentCode: string;
  weight: number;
  length: number;
  loadType: string;
  company: {
    name: string;
    contact: string;
    email?: string;
    mcNumber?: string;
    location?: string;
    rating?: number;
  };
  creditScore: number;
  dtp: number;
  commodity?: string;
  referenceId?: string;
  comments?: string;
  spotRate?: {
    rate: number;
    perMile: number;
    rangeMin: number;
    rangeMax: number;
    rangePerMileMin: number;
    rangePerMileMax: number;
    companies: number;
    reports: number;
    miles: number;
    average: string;
    market: string;
  };
  contractRate?: {
    rate: number;
    perMile: number;
    rangeMin: number;
    rangeMax: number;
    rangePerMileMin: number;
    rangePerMileMax: number;
    companies: number;
    reports: number;
    miles: number;
    average: string;
    market: string;
  };
}
