/**
 * Tipos para el Widget de Gestión Contable de Importadores
 */

export interface AccountingEmail {
  id: string;
  email: string;
  isActive: boolean;
}

export interface Importer {
  id: string;
  // Campos estándar (Solo lectura / Default)
  code: string;
  identificationNumber: string;
  name: string;
  address: string;
  
  // Campos específicos de contabilidad (Editables)
  billToImporterId?: string; // ID de otro importador al cual facturar (si es diferente)
  billingIdentificationNumber?: string;
  notificacaionstyleoption: 1 | 2 | 3;
  accountingEmails: AccountingEmail[];
  isBlocked: boolean;
}

export interface ImporterAccountingAppProps {
  importers: Importer[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (importer: Importer) => void;
}
