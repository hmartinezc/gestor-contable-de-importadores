import React from 'react';
import { Importer } from '../types';
import { Edit2, ShieldAlert, CheckCircle, Mail } from 'lucide-react';

interface ImporterTableProps {
  importers: Importer[];
  onEdit: (importer: Importer) => void;
  className?: string;
}

const ImporterTable: React.FC<ImporterTableProps> = ({ importers, onEdit, className = "" }) => {
  return (
    <div className={`bg-white shadow-sm border border-gray-200 rounded-xl flex flex-col overflow-hidden ${className}`}>
      <div className="overflow-auto flex-1 w-full">
        <table className="w-full text-left border-collapse relative">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)] w-28">Estado</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)] w-32">Código</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)]">Importador</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)] w-40">NIT</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)] w-40">NIT Facturación</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider shadow-[0_1px_2px_rgba(0,0,0,0.05)]">Correos Contables</th>
              <th className="sticky top-0 z-10 bg-gray-50 px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right shadow-[0_1px_2px_rgba(0,0,0,0.05)] w-24">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {importers.map((importer) => (
              <tr 
                key={importer.id} 
                className={`hover:bg-[#7034d5]/5 transition-colors ${importer.isBlocked ? 'bg-red-50/30' : ''}`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                   {importer.isBlocked ? (
                     <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                       <ShieldAlert className="w-3.5 h-3.5" />
                       Bloqueado
                     </span>
                   ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                       <CheckCircle className="w-3.5 h-3.5" />
                       Activo
                     </span>
                   )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold text-[#0284c7]">
                        {importer.code || '--'}
                    </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{importer.name}</div>
                  <div className="text-xs text-gray-500 truncate max-w-[200px]">{importer.address}</div>
                </td>
                <td className="px-6 py-4 text-sm font-mono font-bold text-[#0284c7]">
                  {importer.identificationNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {importer.billingIdentificationNumber ? (
                    <span className="text-sm font-mono font-bold text-emerald-600">
                      {importer.billingIdentificationNumber}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400 italic">Usa NIT principal</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                   {importer.accountingEmails.length > 0 ? (
                     <div className="flex items-start gap-2">
                        <div className="mt-0.5 min-w-[16px]">
                            <Mail className="w-4 h-4 text-[#7034d5]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium text-[#7034d5] text-xs">
                              {importer.accountingEmails.filter(e => e.isActive).length} activos / {importer.accountingEmails.length} total
                            </span>
                            <span className="text-xs text-gray-400 truncate max-w-[150px]">{importer.accountingEmails[0].email}</span>
                        </div>
                     </div>
                   ) : (
                     <span className="text-gray-400 text-xs italic pl-6">Sin configurar</span>
                   )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onEdit(importer)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#7034d5] bg-white border border-[#7034d5]/20 rounded-lg hover:bg-[#7034d5]/10 transition-colors shadow-sm"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ImporterTable;