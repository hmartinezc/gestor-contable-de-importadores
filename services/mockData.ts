import { Importer } from '../types';

export const generateMockImporters = (): Importer[] => {
  return Array.from({ length: 25 }, (_, i) => ({
    id: `IMP-${i + 1}`,
    code: `CLT-${1000 + i}`,
    identificationNumber: `900.456.${100 + i}-${i % 9}`, // Formatted like a real NIT
    name: `Importadora Global ${i + 1} S.A.S`,
    address: `Calle ${i + 10} # 45-${i + 20}, Zona Franca`,
    // Algunos tienen NIT de facturación diferente, otros usan el principal (undefined)
    billingIdentificationNumber: i === 2 ? `800.111.222-3` : (i === 5 ? `801.222.333-4` : (i % 3 === 0 ? undefined : undefined)),
    notificacaionstyleoption: ((i % 3) + 1) as 1 | 2 | 3,
    accountingEmails: i % 3 !== 0 ? [{ id: `m-${i}`, email: `facturacion@imp${i+1}.com`, isActive: true }] : [], // Some have emails, some don't
    isBlocked: i === 4 || i === 12 || i === 20, // Mark a few as blocked
  }));
};
