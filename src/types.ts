/**
 * Tipos para el Widget de Gestión Contable de Importadores
 */

export interface AccountingEmail {
  id: string;
  email: string;
}

export interface Importer {
  id: string;
  // Campos estándar (Solo lectura / Default)
  code: string;
  identificationNumber: string;
  name: string;
  address: string;
  
  // Campos específicos de contabilidad (Editables)
  billingIdentificationNumber?: string;
  accountingEmails: AccountingEmail[];
  isBlocked: boolean;
}

export interface ImporterAccountingAppProps {
  importers: Importer[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (importer: Importer) => void;
}
