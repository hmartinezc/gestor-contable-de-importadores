import React, { useState, useMemo } from 'react';
import { Importer } from '../types';
import ImporterTable from './ImporterTable';
import { X, Users, Search, Mail, ShieldAlert } from 'lucide-react';

interface ImporterListModalProps {
  isOpen: boolean;
  onClose: () => void;
  importers: Importer[];
  onEdit: (importer: Importer) => void;
}

const ImporterListModal: React.FC<ImporterListModalProps> = ({ isOpen, onClose, importers, onEdit }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate stats based on total database (before filtering)
  const stats = {
    total: importers.length,
    withEmails: importers.filter(i => i.accountingEmails && i.accountingEmails.length > 0).length,
    blocked: importers.filter(i => i.isBlocked).length
  };

  // Filter functionality
  const filteredImporters = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    return importers.filter((imp) => 
        imp.name.toLowerCase().includes(lowerTerm) ||
        imp.identificationNumber.toLowerCase().includes(lowerTerm) || // Now searching NIT
        (imp.code && imp.code.toLowerCase().includes(lowerTerm)) // Now searching Code
    );
  }, [importers, searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl flex flex-col h-[90vh] animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
        
        {/* Header Section (Fixed) */}
        <div className="flex-none bg-white z-20">
            {/* Title Bar - Restored to previous style with Icon Box */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-[#7034d5]/10 rounded-xl">
                    <Users className="w-6 h-6 text-[#7034d5]" />
                    </div>
                    <div>
                    <h2 className="text-xl font-bold text-gray-900">Listado Maestro de Importadores</h2>
                    <p className="text-sm text-gray-500">Gestione la información contable de sus clientes</p>
                    </div>
                </div>
                <button 
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Combined Stats & Search Row - Optimized for space */}
            <div className="flex flex-col lg:flex-row bg-gray-50 border-b border-gray-100">
                {/* Stats Section */}
                <div className="grid grid-cols-3 divide-x divide-gray-200 lg:w-3/5 xl:w-2/3 border-b lg:border-b-0">
                    <div className="p-3 sm:p-4 flex items-center gap-3 justify-center sm:justify-start">
                        <div className="hidden sm:flex p-2 bg-white rounded-lg shadow-sm text-gray-500 border border-gray-100">
                            <Users className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Total</p>
                            <p className="text-lg font-bold text-gray-900 leading-none">{stats.total}</p>
                        </div>
                    </div>
                    <div className="p-3 sm:p-4 flex items-center gap-3 justify-center sm:justify-start">
                        <div className="hidden sm:flex p-2 bg-white rounded-lg shadow-sm text-[#0284c7] border border-gray-100">
                            <Mail className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Con Correos</p>
                            <p className="text-lg font-bold text-[#0284c7] leading-none">{stats.withEmails}</p>
                        </div>
                    </div>
                    <div className="p-3 sm:p-4 flex items-center gap-3 justify-center sm:justify-start">
                        <div className="hidden sm:flex p-2 bg-white rounded-lg shadow-sm text-red-500 border border-gray-100">
                            <ShieldAlert className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">Bloqueados</p>
                            <p className="text-lg font-bold text-red-600 leading-none">{stats.blocked}</p>
                        </div>
                    </div>
                </div>

                {/* Search Section - Compact & Integrated */}
                <div className="p-3 lg:w-2/5 xl:w-1/3 flex items-center bg-white lg:bg-transparent lg:border-l lg:border-gray-200">
                     <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Buscar por Nombre, NIT o Código..." 
                            className="w-full pl-9 pr-10 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7034d5] focus:border-transparent transition-all bg-white"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                                title="Limpiar búsqueda"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>

        {/* Content - Table with Sticky Header */}
        <div className="flex-1 overflow-hidden bg-gray-50 relative flex flex-col">
            <ImporterTable 
                importers={filteredImporters} 
                onEdit={onEdit} 
                className="h-full border-none shadow-none rounded-none"
            />
            {filteredImporters.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                    <Search className="w-12 h-12 mb-3 opacity-20" />
                    <p>No se encontraron resultados para "{searchTerm}"</p>
                </div>
            )}
        </div>

        {/* Footer */}
        <div className="flex-none p-4 border-t border-gray-200 bg-white rounded-b-2xl flex justify-end">
            <button 
                onClick={onClose}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm transition-colors"
            >
                Cerrar Listado
            </button>
        </div>
      </div>
    </div>
  );
};

export default ImporterListModal;