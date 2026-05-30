/**
 * Componente Principal del Widget
 * 
 * Gestiona el estado de los modales y la lógica de negocio.
 */

import { h, Fragment } from 'preact';
import { useState, useMemo, useEffect } from 'preact/hooks';
import { Importer, ImporterAccountingAppProps, AccountingEmail } from './types';
import {
  IconX, IconUsers, IconSearch, IconMail, IconShieldAlert,
  IconCheckCircle, IconEdit2, IconUser, IconHash, IconFileText,
  IconBuilding2, IconCreditCard, IconPlus, IconTrash2, IconSave,
  IconToggleLeft, IconToggleRight, IconChevronDown
} from './icons';

function normalizeNotificacaionstyleoption(value: unknown): 1 | 2 | 3 {
  return value === 2 || value === 3 ? value : 1;
}

function withNotificationStyleDefault(importer: Importer): Importer {
  return {
    ...importer,
    notificacaionstyleoption: normalizeNotificacaionstyleoption(importer.notificacaionstyleoption),
  };
}

export function ImporterAccountingApp({
  importers,
  isOpen,
  onClose,
  onSave
}: ImporterAccountingAppProps) {
  // Estado para el modal de edición
  const [selectedImporter, setSelectedImporter] = useState<Importer | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Estado para búsqueda
  const [searchTerm, setSearchTerm] = useState('');

  // Calcular estadísticas
  const stats = useMemo(() => ({
    total: importers.length,
    withEmails: importers.filter(i => i.accountingEmails && i.accountingEmails.length > 0).length,
    blocked: importers.filter(i => i.isBlocked).length
  }), [importers]);

  // Filtrar importadores
  const filteredImporters = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    return importers.filter((imp) =>
      imp.name.toLowerCase().includes(lowerTerm) ||
      imp.identificationNumber.toLowerCase().includes(lowerTerm) ||
      (imp.code && imp.code.toLowerCase().includes(lowerTerm))
    );
  }, [importers, searchTerm]);

  const handleEditClick = (importer: Importer) => {
    setSelectedImporter(withNotificationStyleDefault(JSON.parse(JSON.stringify(importer)))); // Deep copy
    setIsEditModalOpen(true);
  };

  const handleEditClose = () => {
    setIsEditModalOpen(false);
    setTimeout(() => setSelectedImporter(null), 200);
  };

  const handleSaveChanges = (updatedImporter: Importer) => {
    onSave(updatedImporter);
    handleEditClose();
  };

  if (!isOpen) return null;

  return (
    <Fragment>
      {/* Modal de Listado */}
      <ListModal
        isOpen={isOpen}
        onClose={onClose}
        importers={filteredImporters}
        stats={stats}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onEdit={handleEditClick}
      />

      {/* Modal de Edición (se apila encima) */}
      {isEditModalOpen && selectedImporter && (
        <EditModal
          importer={selectedImporter}
          allImporters={importers}
          onClose={handleEditClose}
          onSave={handleSaveChanges}
        />
      )}
    </Fragment>
  );
}

// ============================================
// MODAL DE LISTADO
// ============================================

interface ListModalProps {
  isOpen: boolean;
  onClose: () => void;
  importers: Importer[];
  stats: { total: number; withEmails: number; blocked: number };
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onEdit: (importer: Importer) => void;
}

function ListModal({ isOpen, onClose, importers, stats, searchTerm, onSearchChange, onEdit }: ListModalProps) {
  if (!isOpen) return null;

  return (
    <div class="modal-container">
      {/* Backdrop */}
      <div class="modal-backdrop" onClick={onClose} />

      {/* Panel del Modal */}
      <div class="modal-panel modal-panel-list">
        {/* Header */}
        <div class="modal-header">
          <div class="flex items-center gap-4">
            <div class="modal-header-icon">
              <IconUsers size={24} className="text-primary" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827', margin: 0 }}>
                Listado Maestro de Importadores
              </h2>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                Gestione la información contable de sus clientes
              </p>
            </div>
          </div>
          <button class="btn btn-icon" onClick={onClose}>
            <IconX size={24} />
          </button>
        </div>

        {/* Stats y Búsqueda - En una sola fila equilibrada */}
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', borderBottom: '1px solid #e5e7eb', padding: '0.5rem 1rem', gap: '1rem' }}>
          {/* Stats - Distribuidos uniformemente */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div class="stat-icon">
                <IconUsers size={16} className="text-gray-500" />
              </div>
              <div>
                <p style={{ fontSize: '0.625rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', margin: 0 }}>Total</p>
                <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#111827', margin: 0 }}>{stats.total}</p>
              </div>
            </div>
            
            <div style={{ width: '1px', height: '2rem', backgroundColor: '#e5e7eb' }} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div class="stat-icon" style={{ backgroundColor: '#e0f2fe' }}>
                <IconMail size={16} style={{ color: '#0284c7' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.625rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', margin: 0 }}>Con Correos</p>
                <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0284c7', margin: 0 }}>{stats.withEmails}</p>
              </div>
            </div>
            
            <div style={{ width: '1px', height: '2rem', backgroundColor: '#e5e7eb' }} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div class="stat-icon" style={{ backgroundColor: '#fee2e2' }}>
                <IconShieldAlert size={16} style={{ color: '#ef4444' }} />
              </div>
              <div>
                <p style={{ fontSize: '0.625rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', margin: 0 }}>Bloqueados</p>
                <p style={{ fontSize: '1.125rem', fontWeight: 700, color: '#dc2626', margin: 0 }}>{stats.blocked}</p>
              </div>
            </div>
          </div>

          {/* Separador vertical */}
          <div style={{ width: '1px', height: '2.5rem', backgroundColor: '#e5e7eb' }} />

          {/* Search - Tamaño fijo a la derecha */}
          <div style={{ position: 'relative', width: '320px', flexShrink: 0 }}>
            <IconSearch size={16} className="text-gray-400" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchTerm}
              onInput={(e) => onSearchChange((e.target as HTMLInputElement).value)}
              placeholder="Buscar por Nombre, NIT o Código..."
              class="input input-with-icon"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange('')}
                class="btn btn-icon"
                style={{ position: 'absolute', right: '0.25rem', top: '50%', transform: 'translateY(-50%)', padding: '0.25rem' }}
              >
                <IconX size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Tabla */}
        <div style={{ flex: 1, overflow: 'hidden', backgroundColor: '#f9fafb', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div class="table-container custom-scrollbar">
            <table>
              <thead>
                <tr>
                  <th style={{ width: '7rem' }}>Estado</th>
                  <th style={{ width: '5.5rem' }}>Código</th>
                  <th>Importador</th>
                  <th style={{ width: '9rem' }}>NIT</th>
                  <th style={{ width: '9rem' }}>NIT Facturación</th>
                  <th>Correos Contables</th>
                  <th style={{ width: '6rem', textAlign: 'right' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {importers.map((importer) => (
                  <tr key={importer.id} class={importer.isBlocked ? 'blocked' : ''}>
                    <td>
                      {importer.isBlocked ? (
                        <span class="badge badge-danger">
                          <IconShieldAlert size={14} />
                          Bloqueado
                        </span>
                      ) : (
                        <span class="badge badge-success">
                          <IconCheckCircle size={14} />
                          Activo
                        </span>
                      )}
                    </td>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', fontWeight: 700, color: '#0284c7' }}>
                        {importer.code || '--'}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#111827' }}>{importer.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{importer.address}</div>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 700, color: '#0284c7' }}>
                      {importer.identificationNumber}
                    </td>
                    <td>
                      {importer.billingIdentificationNumber ? (
                        <span style={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 700, color: '#059669' }}>
                          {importer.billingIdentificationNumber}
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af', fontStyle: 'italic' }}>Usa NIT principal</span>
                      )}
                    </td>
                    <td>
                      {importer.accountingEmails.length > 0 ? (
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <div style={{ marginTop: '0.125rem' }}>
                            <IconMail size={16} className="text-primary" />
                          </div>
                          <div>
                            <span style={{ fontWeight: 500, color: '#7034d5', fontSize: '0.75rem' }}>{importer.accountingEmails.filter(e => e.isActive).length} activos / {importer.accountingEmails.length} total</span>
                            <span style={{ display: 'block', fontSize: '0.75rem', color: '#9ca3af', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{importer.accountingEmails[0].email}</span>
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: '#9ca3af', fontSize: '0.75rem', fontStyle: 'italic', paddingLeft: '1.5rem' }}>Sin configurar</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button class="btn btn-outline" onClick={() => onEdit(importer)}>
                        <IconEdit2 size={14} />
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {importers.length === 0 && searchTerm && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#9ca3af' }}>
              <IconSearch size={48} style={{ marginBottom: '0.75rem', opacity: 0.2 }} />
              <p>No se encontraron resultados para "{searchTerm}"</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div class="modal-footer">
          <button class="btn btn-secondary" onClick={onClose}>
            Cerrar Listado
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MODAL DE EDICIÓN
// ============================================

interface EditModalProps {
  importer: Importer;
  allImporters: Importer[];
  onClose: () => void;
  onSave: (importer: Importer) => void;
}

function EditModal({ importer, allImporters, onClose, onSave }: EditModalProps) {
  const [formData, setFormData] = useState<Importer>(withNotificationStyleDefault(importer));
  const [newEmail, setNewEmail] = useState('');
  const [billToSearch, setBillToSearch] = useState('');
  const [isBillToOpen, setIsBillToOpen] = useState(false);

  // Resolve the selected Bill To importer for display
  const selectedBillTo = useMemo(() => {
    if (!formData.billToImporterId || formData.billToImporterId === formData.id) return null;
    return allImporters.find(i => i.id === formData.billToImporterId) || null;
  }, [formData.billToImporterId, formData.id, allImporters]);

  // Filter importers for Bill To dropdown
  const filteredBillToOptions = useMemo(() => {
    if (!billToSearch.trim()) return allImporters;
    const term = billToSearch.toLowerCase();
    return allImporters.filter(i =>
      i.name.toLowerCase().includes(term) ||
      i.code.toLowerCase().includes(term) ||
      i.identificationNumber.toLowerCase().includes(term)
    );
  }, [allImporters, billToSearch]);

  const handleBillToSelect = (imp: Importer) => {
    setFormData(prev => ({ ...prev, billToImporterId: imp.id }));
    setBillToSearch('');
    setIsBillToOpen(false);
  };

  const handleBillToReset = () => {
    setFormData(prev => ({ ...prev, billToImporterId: undefined }));
    setBillToSearch('');
    setIsBillToOpen(false);
  };

  const handleInputChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAddEmail = (e: Event) => {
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

    setFormData((prev) => ({
      ...prev,
      accountingEmails: [...prev.accountingEmails, newEmailObj],
    }));
    setNewEmail('');
  };

  const handleRemoveEmail = (idToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      accountingEmails: prev.accountingEmails.filter((e) => e.id !== idToRemove),
    }));
  };

  const handleToggleEmail = (idToToggle: string) => {
    setFormData((prev) => ({
      ...prev,
      accountingEmails: prev.accountingEmails.map((e) =>
        e.id === idToToggle ? { ...e, isActive: !e.isActive } : e
      ),
    }));
  };

  const handleSave = () => {
    onSave(withNotificationStyleDefault(formData));
  };

  const handleNotificationStyleChange = (option: 1 | 2 | 3) => {
    setFormData((prev) => ({
      ...prev,
      notificacaionstyleoption: option,
    }));
  };

  return (
    <div class="modal-container modal-container-elevated">
      {/* Backdrop más oscuro */}
      <div class="modal-backdrop modal-backdrop-dark" onClick={onClose} />

      {/* Panel */}
      <div class="modal-panel modal-panel-edit">
        {/* Header */}
        <div class="modal-header">
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div class="modal-header-icon modal-header-icon-filled">
              <IconUser size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827', margin: 0 }}>
                Gestión de Cliente
              </h2>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', margin: '0.25rem 0 0 0' }}>
                Configuración de notificaciones y estado
              </p>
            </div>
          </div>
          <button class="btn btn-icon" onClick={onClose}>
            <IconX size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }} class="custom-scrollbar">
          {/* Sección: Info de solo lectura */}
          <div class="info-section" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', fontWeight: 700, color: '#7034d5', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                  <IconUser size={14} />
                  Cliente
                </label>
                <div style={{ fontWeight: 600, color: '#111827', fontSize: '0.875rem' }}>{formData.name}</div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', fontWeight: 700, color: '#7034d5', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                  <IconHash size={14} />
                  Código
                </label>
                <div style={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 700, color: '#0284c7', backgroundColor: 'white', display: 'inline-block', padding: '0.125rem 0.5rem', borderRadius: '0.25rem' }}>
                  {formData.code || '--'}
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', fontWeight: 700, color: '#7034d5', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                  <IconFileText size={14} />
                  ID Fiscal (Maestro)
                </label>
                <div style={{ fontFamily: 'monospace', fontSize: '0.875rem', fontWeight: 700, color: '#0284c7' }}>
                  {formData.identificationNumber}
                </div>
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', fontWeight: 700, color: '#7034d5', textTransform: 'uppercase', marginBottom: '0.375rem' }}>
                  <IconBuilding2 size={14} />
                  Dirección
                </label>
                <div style={{ fontSize: '0.875rem', color: '#374151' }} title={formData.address}>
                  {formData.address}
                </div>
              </div>
            </div>
          </div>

          {/* Sección: Campos editables */}
          <div>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#111827', borderBottom: '1px solid #f3f4f6', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <IconCreditCard size={16} className="text-primary" />
              Configuración de Facturación
            </h3>

            {/* Bill To - Searchable Select */}
            <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>
                Bill To (Facturar a)
              </label>
              <div
                onClick={() => setIsBillToOpen(!isBillToOpen)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0.625rem 0.75rem', borderRadius: '0.5rem',
                  border: isBillToOpen ? '2px solid #7034d5' : '1px solid #d1d5db',
                  backgroundColor: 'white', cursor: 'pointer', fontSize: '0.875rem',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                  <IconUser size={16} style={{ color: '#7034d5', flexShrink: 0 }} />
                  {selectedBillTo ? (
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0284c7' }}>{selectedBillTo.code}</span>
                      <span style={{ color: '#6b7280' }}> — </span>
                      <span style={{ color: '#111827' }}>{selectedBillTo.name}</span>
                    </span>
                  ) : (
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0284c7' }}>{formData.code}</span>
                      <span style={{ color: '#6b7280' }}> — </span>
                      <span style={{ color: '#111827' }}>{formData.name}</span>
                      <span style={{ color: '#9ca3af', fontStyle: 'italic', marginLeft: '0.375rem' }}>(mismo cliente)</span>
                    </span>
                  )}
                </div>
                <IconChevronDown size={16} style={{ color: '#6b7280', flexShrink: 0, transform: isBillToOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </div>

              {/* Dropdown */}
              {isBillToOpen && (
                <Fragment>
                  {/* Invisible backdrop to close dropdown */}
                  <div
                    onClick={(e) => { e.stopPropagation(); setIsBillToOpen(false); setBillToSearch(''); }}
                    style={{ position: 'fixed', inset: 0, zIndex: 49 }}
                  />
                  <div style={{
                    position: 'absolute', left: 0, right: 0, top: '100%', marginTop: '0.25rem',
                    backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '0.5rem',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 50, overflow: 'hidden'
                  }}>
                  {/* Search input */}
                  <div style={{ padding: '0.5rem', borderBottom: '1px solid #f3f4f6' }}>
                    <div style={{ position: 'relative' }}>
                      <IconSearch size={14} style={{ position: 'absolute', left: '0.625rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                      <input
                        type="text"
                        value={billToSearch}
                        onInput={(e) => setBillToSearch((e.target as HTMLInputElement).value)}
                        placeholder="Buscar por código, nombre o NIT..."
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          width: '100%', padding: '0.5rem 0.5rem 0.5rem 2rem', fontSize: '0.8rem',
                          border: '1px solid #e5e7eb', borderRadius: '0.375rem', outline: 'none', boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>
                  {/* Reset to self option */}
                  <div
                    onClick={(e) => { e.stopPropagation(); handleBillToReset(); }}
                    style={{
                      padding: '0.5rem 0.75rem', cursor: 'pointer', fontSize: '0.8rem',
                      backgroundColor: !formData.billToImporterId ? '#f5f3ff' : 'transparent',
                      borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: '0.375rem'
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#f5f3ff'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = !formData.billToImporterId ? '#f5f3ff' : 'transparent'; }}
                  >
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0284c7' }}>{formData.code}</span>
                    <span style={{ color: '#6b7280' }}>—</span>
                    <span style={{ color: '#111827' }}>{formData.name}</span>
                    <span style={{ color: '#059669', fontStyle: 'italic', fontSize: '0.7rem', marginLeft: 'auto' }}>(mismo cliente)</span>
                  </div>
                  {/* Options list */}
                  <div style={{ maxHeight: '144px', overflowY: 'auto' }}>
                    {filteredBillToOptions.filter(i => i.id !== formData.id).map(imp => (
                      <div
                        key={imp.id}
                        onClick={(e) => { e.stopPropagation(); handleBillToSelect(imp); }}
                        style={{
                          padding: '0.5rem 0.75rem', cursor: 'pointer', fontSize: '0.8rem',
                          display: 'flex', alignItems: 'center', gap: '0.375rem',
                          backgroundColor: formData.billToImporterId === imp.id ? '#f5f3ff' : 'transparent',
                          borderBottom: '1px solid #f9fafb'
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#f5f3ff'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = formData.billToImporterId === imp.id ? '#f5f3ff' : 'transparent'; }}
                      >
                        <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#0284c7' }}>{imp.code}</span>
                        <span style={{ color: '#6b7280' }}>—</span>
                        <span style={{ color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{imp.name}</span>
                      </div>
                    ))}
                    {filteredBillToOptions.filter(i => i.id !== formData.id).length === 0 && (
                      <div style={{ padding: '1rem', textAlign: 'center', color: '#9ca3af', fontSize: '0.8rem' }}>
                        Sin resultados
                      </div>
                    )}
                  </div>
                </div>
                </Fragment>
              )}
              <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#6b7280' }}>
                Cliente al que se facturará. Por defecto es el mismo cliente.
              </p>
            </div>

            {/* Billing ID */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>
                ID Fiscal para Facturación
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  name="billingIdentificationNumber"
                  value={formData.billingIdentificationNumber || ''}
                  onInput={handleInputChange}
                  placeholder={formData.identificationNumber}
                  class="input input-with-icon"
                  style={{ fontFamily: 'monospace' }}
                />
                <IconFileText size={16} className="text-gray-400" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
              <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#6b7280' }}>
                Si se deja vacío, se utilizará el ID Maestro ({formData.identificationNumber}).
              </p>
            </div>

            {/* Blocked Status */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', border: '1px solid #f3f4f6', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#111827' }}>Estado en Contabilidad</span>
                <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Bloquear operaciones para este cliente</span>
              </div>
              <label class="toggle">
                <input
                  type="checkbox"
                  name="isBlocked"
                  checked={formData.isBlocked}
                  onChange={handleInputChange}
                />
                <div class="toggle-track">
                  <div class="toggle-thumb" />
                </div>
              </label>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                Estilo de Notificaciones
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(1)}
                  style={{
                    textAlign: 'left',
                    padding: '0.625rem',
                    borderRadius: '0.5rem',
                    border: '1px solid',
                    borderColor: formData.notificacaionstyleoption === 1 ? '#7034d5' : '#d1d5db',
                    backgroundColor: formData.notificacaionstyleoption === 1 ? '#f5f3ff' : '#ffffff',
                    cursor: 'pointer',
                    boxShadow: formData.notificacaionstyleoption === 1 ? '0 0 0 1px #7034d5 inset' : 'none',
                    minHeight: '2.75rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ flex: '0 0 auto', width: '1.25rem', height: '1.25rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 700, color: formData.notificacaionstyleoption === 1 ? '#ffffff' : '#7034d5', backgroundColor: formData.notificacaionstyleoption === 1 ? '#7034d5' : '#ede9fe' }}>1</span>
                    <span style={{ fontSize: '0.8125rem', lineHeight: 1.25, fontWeight: 600, color: '#111827' }}>FACTURA + MAWB</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(2)}
                  style={{
                    textAlign: 'left',
                    padding: '0.625rem',
                    borderRadius: '0.5rem',
                    border: '1px solid',
                    borderColor: formData.notificacaionstyleoption === 2 ? '#7034d5' : '#d1d5db',
                    backgroundColor: formData.notificacaionstyleoption === 2 ? '#f5f3ff' : '#ffffff',
                    cursor: 'pointer',
                    boxShadow: formData.notificacaionstyleoption === 2 ? '0 0 0 1px #7034d5 inset' : 'none',
                    minHeight: '2.75rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ flex: '0 0 auto', width: '1.25rem', height: '1.25rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 700, color: formData.notificacaionstyleoption === 2 ? '#ffffff' : '#7034d5', backgroundColor: formData.notificacaionstyleoption === 2 ? '#7034d5' : '#ede9fe' }}>2</span>
                    <span style={{ fontSize: '0.8125rem', lineHeight: 1.25, fontWeight: 600, color: '#111827' }}>FACTURA + MAWB + HAWBS + CONSOLIDADO</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleNotificationStyleChange(3)}
                  style={{
                    textAlign: 'left',
                    padding: '0.625rem',
                    borderRadius: '0.5rem',
                    border: '1px solid',
                    borderColor: formData.notificacaionstyleoption === 3 ? '#7034d5' : '#d1d5db',
                    backgroundColor: formData.notificacaionstyleoption === 3 ? '#f5f3ff' : '#ffffff',
                    cursor: 'pointer',
                    boxShadow: formData.notificacaionstyleoption === 3 ? '0 0 0 1px #7034d5 inset' : 'none',
                    minHeight: '2.75rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ flex: '0 0 auto', width: '1.25rem', height: '1.25rem', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 700, color: formData.notificacaionstyleoption === 3 ? '#ffffff' : '#7034d5', backgroundColor: formData.notificacaionstyleoption === 3 ? '#7034d5' : '#ede9fe' }}>3</span>
                    <span style={{ fontSize: '0.8125rem', lineHeight: 1.25, fontWeight: 600, color: '#111827' }}>FACTURA + MAWB + CONSOLIDADO</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Email Management */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.5rem' }}>
                <span>Correos para Facturas y Notificaciones</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <span class="badge badge-success" style={{ fontSize: '0.7rem' }}>{formData.accountingEmails.filter(e => e.isActive).length} activos</span>
                  <span class="badge badge-neutral">{formData.accountingEmails.length} total</span>
                </div>
              </label>

              {/* Lista de emails */}
              <div class="email-list custom-scrollbar" style={{ marginBottom: '0.75rem' }}>
                {formData.accountingEmails.length === 0 && (
                  <div class="empty-state">
                    <span style={{ fontSize: '0.75rem', fontStyle: 'italic' }}>Sin correos configurados</span>
                  </div>
                )}

                {formData.accountingEmails.map((item) => (
                  <div key={item.id} class={`email-item ${!item.isActive ? 'email-item-inactive' : ''}`}
                    style={!item.isActive ? { opacity: 0.55, borderStyle: 'dashed', backgroundColor: '#f3f4f6' } : {}}
                  >
                    <span style={{
                      fontSize: '0.875rem',
                      color: item.isActive ? '#374151' : '#9ca3af',
                      fontWeight: 500,
                      textDecoration: item.isActive ? 'none' : 'line-through'
                    }}>{item.email}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.125rem' }}>
                      <button
                        onClick={() => handleToggleEmail(item.id)}
                        class="btn btn-icon"
                        title={item.isActive ? 'Desactivar correo' : 'Activar correo'}
                        style={{ color: item.isActive ? '#059669' : '#9ca3af' }}
                      >
                        {item.isActive ? <IconToggleRight size={20} /> : <IconToggleLeft size={20} />}
                      </button>
                      <button
                        onClick={() => handleRemoveEmail(item.id)}
                        class="btn btn-icon btn-danger-icon"
                        title="Eliminar correo"
                      >
                        <IconTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Agregar Email */}
              <form onSubmit={handleAddEmail} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  value={newEmail}
                  onInput={(e) => setNewEmail((e.target as HTMLInputElement).value)}
                  placeholder="ejemplo@empresa.com"
                  class="input"
                />
                <button type="submit" disabled={!newEmail} class="btn btn-primary">
                  <IconPlus size={16} />
                  Agregar
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div class="modal-footer">
          <button class="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button class="btn btn-primary" onClick={handleSave}>
            <IconSave size={16} />
            Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
}
