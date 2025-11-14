export type LeadStatus = "active" | "inactive";

export interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  status: LeadStatus;
}