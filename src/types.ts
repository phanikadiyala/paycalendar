export interface PayPeriodRecord {
  Region: string;
  "PP#": number;
  "Begin Date": string;
  "End Date": string;
  "Timekeeping Close": string;
  "Pay View": string;
  "Pay Date": string;
  Holiday: string;
  "Closure Day": string;
  "Early Timekeeping Close": string;
  "Quarter End": string;
}

export interface DayInfo {
  periodStart?: number;
  periodEnd?: boolean;
  payViewable?: boolean;
  payDay?: boolean;
  holiday?: boolean;
  closureDay?: boolean;
  timeClose?: boolean;
  earlyTimeClose?: boolean;
  quarterEnd?: boolean;
}

export type RegionCalendar = Map<string, DayInfo>;
