export interface AccountingEmail {
  id: string;
  email: string;
  isActive: boolean;
}

export interface Importer {
  id: string;
  // Standard fields (Read-only / Default)
  code: string; // Internal Code (e.g. CLT-1000)
  identificationNumber: string; // The NIT / Identification
  name: string;
  address: string;
  
  // Accounting specific fields (Editable)
  billToImporterId?: string; // ID of another importer to bill to (if different from self)
  billingIdentificationNumber?: string; // Specific ID for billing (optional, can be different)
  notificacaionstyleoption: 1 | 2 | 3; // 1: Factura+MAWB, 2: Factura+MAWB+HAWBS+Consolidado, 3: Factura+MAWB+Consolidado
  accountingEmails: AccountingEmail[]; // List of specific emails
  isBlocked: boolean; // Blocked status in accounting
}
