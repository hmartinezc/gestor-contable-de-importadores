export interface AccountingEmail {
  id: string;
  email: string;
}

export interface Importer {
  id: string;
  // Standard fields (Read-only / Default)
  code: string; // Internal Code (e.g. CLT-1000)
  identificationNumber: string; // The NIT / Identification
  name: string;
  address: string;
  
  // Accounting specific fields (Editable)
  billingIdentificationNumber?: string; // Specific ID for billing (optional, can be different)
  accountingEmails: AccountingEmail[]; // List of specific emails
  isBlocked: boolean; // Blocked status in accounting
}