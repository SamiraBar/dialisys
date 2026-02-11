export interface BaseDictionary {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Dialyzer extends BaseDictionary {}
export interface Concentrator extends BaseDictionary {}
export interface NeedleType extends BaseDictionary {}
export interface CatheterType extends BaseDictionary {}
export interface Drug extends BaseDictionary {}
export interface DoseUnit extends BaseDictionary {}
export interface IntakeRoute extends BaseDictionary {}
export interface Frequency extends BaseDictionary {}

export interface Needle extends BaseDictionary {
  category: 'venous' | 'arterial';
  typeId?: string;
  type?: NeedleType;
}

export interface Catheter extends BaseDictionary {
  typeId?: string;
  type?: CatheterType;
}

export interface PostSessionPrescription {
  id?: string;
  drugId: string;
  drug?: Drug;
  intakeRouteId: string;
  intakeRoute?: IntakeRoute;
  dosage: number;
  doseUnitId: string;
  doseUnit?: DoseUnit;
  sessionNumbers: number[];
  startDate: string;
  endDate: string;
}

export interface HomeTreatment {
  id?: string;
  drugId: string;
  drug?: Drug;
  intakeRouteId: string;
  intakeRoute?: IntakeRoute;
  dosage: number;
  doseUnitId: string;
  doseUnit?: DoseUnit;
  frequencyId: string;
  frequency?: Frequency;
  startDate: string;
  endDate: string;
}

export interface DialysisSession {
  id?: string;
  sessionNumber: number;
  program: 'HD' | 'HDF' | 'UF';
  dialyzerId?: string;
  dialyzer?: Dialyzer;
  concentratorId?: string;
  concentrator?: Concentrator;
  concentratorVolume?: number;
  injectionType?: 'needle' | 'catheter';
  needleId?: string;
  needle?: Needle;
  needleTypeId?: string;
  needleType?: NeedleType;
  catheterId?: string;
  catheter?: Catheter;
  catheterTypeId?: string;
  catheterType?: CatheterType;
  bicarbonateValue?: number;
  bicarbonateUnit?: string;
  dryWeight?: number;
  anticoagulation?: string;
  anticoagulationVolume?: number;
  postSessionPrescriptions?: PostSessionPrescription[];
  homeTreatments?: HomeTreatment[];
  recommendationText?: string;
  physicianRecommendation?: string;
  signedAt?: string;
  physicianName?: string;
  physicianPosition?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type DictionaryName =
  | 'dialyzers'
  | 'concentrators'
  | 'needles'
  | 'needle-types'
  | 'catheters'
  | 'catheter-types'
  | 'drugs'
  | 'dose-units'
  | 'intake-routes'
  | 'frequencies';

export interface DictionaryModalProps {
  visible: boolean;
  dictionaryName: DictionaryName;
  title: string;
  category?: string;
}
