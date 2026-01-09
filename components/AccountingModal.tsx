import React, { useState, useEffect } from 'react';
import { Importer, AccountingEmail } from '../types';
import { X, Plus, Trash2, Save, Building2, User, Hash, FileText, CreditCard } from 'lucide-react';

interface AccountingModalProps {
  isOpen: boolean;
  onClose: () => void;
  importer: Importer | null;
  onSave: (updatedImporter: Importer) => void;
}

const AccountingModal: React.FC<AccountingModalProps> = ({ isOpen, onClose, importer, onSave }) => {
  const [formData, setFormData] = useState<Importer | null>(null);
  const [newEmail, setNewEmail] = useState('');

  // Reset state when modal opens with a new importer
  useEffect(() => {
    if (isOpen && importer) {
      setFormData(JSON.parse(JSON.stringify(importer))); // Deep copy
      setNewEmail('');
    }
  }, [isOpen, importer]);

  if (!isOpen || !formData) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };
    });
  };

  const handleAddEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
        alert("Por favor ingrese un correo válido");
        return;
    }

    const newEmailObj: AccountingEmail = {
      id: Date.now().toString(),
      email: newEmail.trim(),
    };

    setFormData((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        accountingEmails: [...prev.accountingEmails, newEmailObj],
      };
    });
    setNewEmail('');
  };

  const handleRemoveEmail = (idToRemove: string) => {
    setFormData((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        accountingEmails: prev.accountingEmails.filter((e) => e.id !== idToRemove),
      };
    });
  };

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop with higher z-index for the edit modal */}
      <div 
        className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header - Purple Theme #7034d5 */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100 bg-white rounded-t-2xl">
          <div className="flex gap-4">
            {/* Purple Icon Box */}
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-[#7034d5] rounded-xl text-white shadow-purple-200 shadow-lg">
              <User className="w-6 h-6" />
            </div>
            {/* Title & Subtitle */}
            <div className="flex flex-col justify-center">
              <h2 className="text-xl font-bold text-gray-900 leading-tight">
                Gestión de Cliente
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Configuración de notificaciones y estado
              </p>
            </div>
          </div>
          
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Section 1: Read-only Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 bg-[#7034d5]/5 rounded-xl border border-[#7034d5]/20">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#7034d5] uppercase tracking-wider mb-1.5">
                <User className="w-3.5 h-3.5" />
                Cliente
              </label>
              <div className="font-semibold text-gray-900 text-sm">{formData.name}</div>
            </div>
            
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#7034d5] uppercase tracking-wider mb-1.5">
                <Hash className="w-3.5 h-3.5" />
                Código
              </label>
              <div className="font-mono text-sm font-bold text-[#0284c7] bg-white/80 inline-block px-2 py-0.5 rounded border border-[#7034d5]/10">
                {formData.code || '--'}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#7034d5] uppercase tracking-wider mb-1.5">
                <FileText className="w-3.5 h-3.5" />
                ID Fiscal (Maestro)
              </label>
              <div className="font-mono text-sm font-bold text-[#0284c7]">
                {formData.identificationNumber}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#7034d5] uppercase tracking-wider mb-1.5">
                <Building2 className="w-3.5 h-3.5" />
                Dirección
              </label>
              <div className="text-sm text-gray-700 truncate" title={formData.address}>
                {formData.address}
              </div>
            </div>
          </div>

          {/* Section 2: Accounting Fields */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#7034d5]" />
              Configuración de Facturación
            </h3>

            {/* New Field: Billing ID */}
            <div>
                <label htmlFor="billingIdentificationNumber" className="block text-sm font-medium text-gray-700 mb-1">
                    ID Fiscal para Facturación
                </label>
                <div className="relative">
                    <input
                        type="text"
                        name="billingIdentificationNumber"
                        id="billingIdentificationNumber"
                        value={formData.billingIdentificationNumber || ''}
                        onChange={handleInputChange}
                        placeholder={formData.identificationNumber}
                        className="w-full pl-10 pr-4 py-2.5 text-sm font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7034d5] focus:border-[#7034d5] outline-none shadow-sm transition-all"
                    />
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                    Si se deja vacío, se utilizará el ID Maestro ({formData.identificationNumber}).
                </p>
            </div>

            {/* Blocked Status */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div>
                <span className="block text-sm font-medium text-gray-900">Estado en Contabilidad</span>
                <span className="text-xs text-gray-500">Bloquear operaciones para este cliente</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer group">
                  <input 
                    type="checkbox" 
                    name="isBlocked"
                    checked={formData.isBlocked}
                    onChange={handleInputChange}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#7034d5]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#7034d5]"></div>
              </label>
            </div>

            {/* Email Management */}
            <div>
              <label className="flex items-center justify-between text-sm font-medium text-gray-700 mb-2">
                <span>Correos para Facturas y Notificaciones</span>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                   {formData.accountingEmails.length}
                </span>
              </label>
              
              <div className="space-y-3">
                {/* List of emails */}
                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar border border-gray-100 rounded-lg p-1 bg-gray-50/50">
                    {formData.accountingEmails.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-6 text-gray-400 border border-dashed border-gray-200 rounded-lg bg-white">
                            <span className="text-xs italic">Sin correos configurados</span>
                        </div>
                    )}
                    
                    {formData.accountingEmails.map((item) => (
                        <div key={item.id} className="flex items-center justify-between bg-white border border-gray-200 px-3 py-2.5 rounded-lg group hover:border-[#7034d5]/50 hover:shadow-sm transition-all">
                        <span className="text-sm text-gray-700 font-medium">{item.email}</span>
                        <button 
                            onClick={() => handleRemoveEmail(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-md transition-colors"
                            title="Eliminar correo"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        </div>
                    ))}
                </div>

                {/* Add Email Input */}
                <form onSubmit={handleAddEmail} className="flex gap-2 mt-3">
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="ejemplo@empresa.com"
                    className="flex-1 px-4 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#7034d5] focus:border-[#7034d5] outline-none shadow-sm"
                  />
                  <button 
                    type="submit"
                    disabled={!newEmail}
                    className="px-4 py-2 bg-[#7034d5] text-white rounded-lg hover:bg-[#5b2aad] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 text-sm font-medium shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Agregar
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-800 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSave}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#7034d5] hover:bg-[#5b2aad] shadow-lg shadow-purple-200 rounded-lg transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountingModal;