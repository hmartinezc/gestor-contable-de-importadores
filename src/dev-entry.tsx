/**
 * Entrada para modo desarrollo
 * 
 * Permite probar el widget con la misma API que usarás en producción:
 * window.ImporterAccountingWidget.open({ importers, onSave, onCancel })
 */

import './webcomponent'; // Registra el web component y expone window.ImporterAccountingWidget
import type { Importer } from './types';

// Datos de prueba - Estructura JSON que debe pasarse al widget
const mockImporters: Importer[] = [
  {
    id: 'IMP-1',
    code: 'CLT-1000',
    identificationNumber: '900.456.100-0',
    name: 'Importadora Global 1 S.A.S',
    address: 'Calle 10 # 45-20, Zona Franca',
    billingIdentificationNumber: '900.456.100-0',
    notificacaionstyleoption: 1,
    accountingEmails: [{ id: 'm-0', email: 'facturacion@imp1.com', isActive: true }],
    isBlocked: false
  },
  {
    id: 'IMP-2',
    code: 'CLT-1001',
    identificationNumber: '900.456.101-1',
    name: 'Importadora Global 2 S.A.S',
    address: 'Calle 11 # 45-21, Zona Franca',
    billingIdentificationNumber: '900.456.101-1',
    notificacaionstyleoption: 1,
    accountingEmails: [{ id: 'm-1', email: 'facturacion@imp2.com', isActive: true }],
    isBlocked: false
  },
  {
    id: 'IMP-3',
    code: 'CLT-1002',
    identificationNumber: '900.456.102-2',
    name: 'Importadora Global 3 S.A.S',
    address: 'Calle 12 # 45-22, Zona Franca',
    billingIdentificationNumber: '800.111.222-3',
    notificacaionstyleoption: 3,
    accountingEmails: [],
    isBlocked: false
  },
  {
    id: 'IMP-4',
    code: 'CLT-1003',
    identificationNumber: '900.456.103-3',
    name: 'Importadora Global 4 S.A.S',
    address: 'Calle 13 # 45-23, Zona Franca',
    billingIdentificationNumber: '900.456.103-3',
    notificacaionstyleoption: 1,
    accountingEmails: [{ id: 'm-3', email: 'facturacion@imp4.com', isActive: true }],
    isBlocked: false
  },
  {
    id: 'IMP-5',
    code: 'CLT-1004',
    identificationNumber: '900.456.104-4',
    name: 'Importadora Bloqueada S.A.S',
    address: 'Calle 14 # 45-24, Zona Franca',
    billingIdentificationNumber: '900.456.104-4',
    notificacaionstyleoption: 2,
    accountingEmails: [{ id: 'm-4', email: 'facturacion@imp5.com', isActive: true }],
    isBlocked: true
  }
];

// Simular el comportamiento del sitio padre (ASP.NET Razor + Vue 3)
document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('open-widget-btn');
  const statusEl = document.getElementById('status');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      // ========================================
      // USAR EXACTAMENTE COMO EN TU SITIO ASP.NET
      // ========================================
      window.ImporterAccountingWidget.open({
        importers: mockImporters,
        
        onSave: async (updatedImporter) => {
          console.log('📦 Importador guardado:', updatedImporter);
          
          // Aquí enviarías a tu API:
          // await fetch('/api/importadores/' + updatedImporter.id, {
          //   method: 'PUT',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify(updatedImporter)
          // });
          
          if (statusEl) {
            statusEl.innerHTML = `
              <div style="background: #d1fae5; border: 1px solid #10b981; padding: 1rem; border-radius: 0.5rem; margin-top: 1rem; color: #065f46;">
                <strong>✅ Importador guardado:</strong><br>
                <pre style="background: #ecfdf5; padding: 0.5rem; border-radius: 0.25rem; margin-top: 0.5rem; overflow-x: auto; font-size: 0.75rem;">${JSON.stringify(updatedImporter, null, 2)}</pre>
              </div>
            `;
          }
        },
        
        onCancel: () => {
          console.log('📦 Modal cerrado/cancelado por el usuario');
          if (statusEl) {
            statusEl.innerHTML = `
              <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 1rem; border-radius: 0.5rem; margin-top: 1rem; color: #92400e;">
                <strong>ℹ️ Modal cerrado</strong>
              </div>
            `;
          }
        }
      });
    });
  }
});
