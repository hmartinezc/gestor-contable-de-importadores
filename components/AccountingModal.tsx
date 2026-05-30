import React, { useState, useEffect } from 'react';
import { Importer, AccountingEmail } from '../types';
import { X, Plus, Trash2, Save, Building2, User, Hash, FileText, CreditCard, ToggleLeft, ToggleRight, ChevronDown, Search } from 'lucide-react';

interface AccountingModalProps {
  isOpen: boolean;
  onClose: () => void;
  importer: Importer | null;
  allImporters: Importer[];
  onSave: (updatedImporter: Importer) => void;
}

const normalizeNotificacaionstyleoption = (value: unknown): 1 | 2 | 3 => {
  return value === 2 || value === 3 ? value : 1;
};

const withNotificationStyleDefault = (importer: Importer): Importer => ({
  ...importer,
  notificacaionstyleoption: normalizeNotificacaionstyleoption(importer.notificacaionstyleoption),
});

const AccountingModal: React.FC<AccountingModalProps> = ({ isOpen, onClose, importer, allImporters, onSave }) => {
  const [formData, setFormData] = useState<Importer | null>(null);
  const [newEmail, setNewEmail] = useState('');
  const [billToSearch, setBillToSearch] = useState('');
  const [isBillToOpen, setIsBillToOpen] = useState(false);

  // Reset state when modal opens with a new importer
  useEffect(() => {
    if (isOpen && importer) {
      setFormData(withNotificationStyleDefault(JSON.parse(JSON.stringify(importer)))); // Deep copy
      setNewEmail('');
      setBillToSearch('');
      setIsBillToOpen(false);
    }
  }, [isOpen, importer]);

  if (!isOpen || !formData) return null;

  // Bill To logic
  const selectedBillTo = (() => {
    if (!formData.billToImporterId || formData.billToImporterId === formData.id) return null;
    return allImporters.find(i => i.id === formData.billToImporterId) || null;
  })();

  const filteredBillToOptions = (() => {
    if (!billToSearch.trim()) return allImporters;
    const term = billToSearch.toLowerCase();
    return allImporters.filter(i =>
      i.name.toLowerCase().includes(term) ||
      i.code.toLowerCase().includes(term) ||
      i.identificationNumber.toLowerCase().includes(term)
    );
  })();

  const handleBillToSelect = (imp: Importer) => {
    setFormData(prev => prev ? { ...prev, billToImporterId: imp.id } : null);
    setBillToSearch('');
    setIsBillToOpen(false);
  };

  const handleBillToReset = () => {
    setFormData(prev => prev ? { ...prev, billToImporterId: undefined } : null);
    setBillToSearch('');
    setIsBillToOpen(false);
  };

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
      isActive: true,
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

  const handleToggleEmail = (idToToggle: string) => {
    setFormData((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        accountingEmails: prev.accountingEmails.map((e) =>
          e.id === idToToggle ? { ...e, isActive: !e.isActive } : e
        ),
      };
    });
  };

  const handleSave = () => {
    if (formData) {
      onSave(withNotificationStyleDefault(formData));
      onClose();
    }
  };

  const handleNotificationStyleChange = (option: 1 | 2 | 3) => {
    setFormData((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        notificacaionstyleoption: option,
      };
    });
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

            {/* Bill To - Searchable Select */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bill To (Facturar a)
              </label>
              <div
                onClick={() => setIsBillToOpen(!isBillToOpen)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg border cursor-pointer shadow-sm transition-all ${
                  isBillToOpen ? 'border-2 border-[#7034d5] ring-2 ring-[#7034d5]/20' : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <User className="w-4 h-4 text-[#7034d5] flex-shrink-0" />
                  {selectedBillTo ? (
                    <span className="text-sm truncate">
                      <span className="font-mono font-bold text-[#0284c7]">{selectedBillTo.code}</span>
                      <span className="text-gray-400"> — </span>
                      <span className="text-gray-900">{selectedBillTo.name}</span>
                    </span>
                  ) : (
                    <span className="text-sm truncate">
                      <span className="font-mono font-bold text-[#0284c7]">{formData.code}</span>
                      <span className="text-gray-400"> — </span>
                      <span className="text-gray-900">{formData.name}</span>
                      <span className="text-gray-400 italic ml-1.5">(mismo cliente)</span>
                    </span>
                  )}
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 flex-shrink-0 transition-transform ${isBillToOpen ? 'rotate-180' : ''}`} />
              </div>

              {/* Dropdown */}
              {isBillToOpen && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">
                  {/* Search */}
                  <div className="p-2 border-b border-gray-100">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                      <input
                        type="text"
                        value={billToSearch}
                        onChange={(e) => setBillToSearch(e.target.value)}
                        placeholder="Buscar por código, nombre o NIT..."
                        onClick={(e) => e.stopPropagation()}
                        className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md outline-none focus:ring-1 focus:ring-[#7034d5]"
                      />
                    </div>
                  </div>
                  {/* Self option */}
                  <div
                    onClick={(e) => { e.stopPropagation(); handleBillToReset(); }}
                    className={`px-3 py-2 cursor-pointer text-xs border-b border-gray-100 flex items-center gap-1.5 hover:bg-[#7034d5]/5 ${
                      !formData.billToImporterId ? 'bg-[#7034d5]/5' : ''
                    }`}
                  >
                    <span className="font-mono font-bold text-[#0284c7]">{formData.code}</span>
                    <span className="text-gray-400">—</span>
                    <span className="text-gray-900">{formData.name}</span>
                    <span className="text-emerald-600 italic text-[0.65rem] ml-auto">(mismo cliente)</span>
                  </div>
                  {/* Options */}
                  <div className="max-h-[144px] overflow-y-auto">
                    {filteredBillToOptions.filter(i => i.id !== formData.id).map(imp => (
                      <div
                        key={imp.id}
                        onClick={(e) => { e.stopPropagation(); handleBillToSelect(imp); }}
                        className={`px-3 py-2 cursor-pointer text-xs flex items-center gap-1.5 hover:bg-[#7034d5]/5 border-b border-gray-50 ${
                          formData.billToImporterId === imp.id ? 'bg-[#7034d5]/5' : ''
                        }`}
                      >
                        <span className="font-mono font-bold text-[#0284c7]">{imp.code}</span>
                        <span className="text-gray-400">—</span>
                        <span className="text-gray-900 truncate">{imp.name}</span>
                      </div>
                    ))}
                    {filteredBillToOptions.filter(i => i.id !== formData.id).length === 0 && (
                      <div className="p-4 text-center text-gray-400 text-xs">Sin resultados</div>
                    )}
                  </div>
                </div>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Cliente al que se facturará. Por defecto es el mismo cliente.
              </p>
            </div>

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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estilo de Notificaciones
              </label>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(1)}
                  className={`text-left p-2.5 rounded-lg transition-all border min-h-11 ${formData.notificacaionstyleoption === 1 ? 'border-[#7034d5] ring-1 ring-inset ring-[#7034d5] bg-[#7034d5]/5' : 'border-gray-300 bg-white hover:border-[#7034d5]/40'}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${formData.notificacaionstyleoption === 1 ? 'bg-[#7034d5] text-white' : 'bg-[#7034d5]/10 text-[#7034d5]'}`}>1</span>
                    <span className="text-[13px] leading-tight font-semibold text-gray-900">FACTURA + MAWB</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(2)}
                  className={`text-left p-2.5 rounded-lg transition-all border min-h-11 ${formData.notificacaionstyleoption === 2 ? 'border-[#7034d5] ring-1 ring-inset ring-[#7034d5] bg-[#7034d5]/5' : 'border-gray-300 bg-white hover:border-[#7034d5]/40'}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${formData.notificacaionstyleoption === 2 ? 'bg-[#7034d5] text-white' : 'bg-[#7034d5]/10 text-[#7034d5]'}`}>2</span>
                    <span className="text-[13px] leading-tight font-semibold text-gray-900">FACTURA + MAWB + HAWBS + CONSOLIDADO</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(3)}
                  className={`text-left p-2.5 rounded-lg transition-all border min-h-11 ${formData.notificacaionstyleoption === 3 ? 'border-[#7034d5] ring-1 ring-inset ring-[#7034d5] bg-[#7034d5]/5' : 'border-gray-300 bg-white hover:border-[#7034d5]/40'}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${formData.notificacaionstyleoption === 3 ? 'bg-[#7034d5] text-white' : 'bg-[#7034d5]/10 text-[#7034d5]'}`}>3</span>
                    <span className="text-[13px] leading-tight font-semibold text-gray-900">FACTURA + MAWB + CONSOLIDADO</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Email Management */}
            <div>
              <label className="flex items-center justify-between text-sm font-medium text-gray-700 mb-2">
                <span>Correos para Facturas y Notificaciones</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                    {formData.accountingEmails.filter(e => e.isActive).length} activos
                  </span>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                    {formData.accountingEmails.length} total
                  </span>
                </div>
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
                        <div key={item.id} className={`flex items-center justify-between px-3 py-2.5 rounded-lg group transition-all ${
                          item.isActive 
                            ? 'bg-white border border-gray-200 hover:border-[#7034d5]/50 hover:shadow-sm' 
                            : 'bg-gray-100/80 border border-dashed border-gray-300 opacity-60'
                        }`}>
                        <span className={`text-sm font-medium ${item.isActive ? 'text-gray-700' : 'text-gray-400 line-through'}`}>{item.email}</span>
                        <div className="flex items-center gap-1">
                          <button 
                              onClick={() => handleToggleEmail(item.id)}
                              className={`p-1.5 rounded-md transition-colors ${
                                item.isActive 
                                  ? 'text-emerald-500 hover:text-amber-500 hover:bg-amber-50' 
                                  : 'text-gray-400 hover:text-emerald-500 hover:bg-emerald-50'
                              }`}
                              title={item.isActive ? 'Desactivar correo' : 'Activar correo'}
                          >
                              {item.isActive ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                          </button>
                          <button 
                              onClick={() => handleRemoveEmail(item.id)}
                              className="text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-md transition-colors"
                              title="Eliminar correo"
                          >
                              <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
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
