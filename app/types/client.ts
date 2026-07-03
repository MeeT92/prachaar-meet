export type ClientStatus = "Active" | "Inactive";

export type Client = {
  id: number;
  firstName: string;
  email: string;
  company: string;
  status: ClientStatus;
};

export type ClientFormValues = {
  firstName: string;
  email: string;
  company: string;
  status: ClientStatus;
};
