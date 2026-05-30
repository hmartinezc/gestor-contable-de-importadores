/**
 * Web Component Entry Point - API Global
 * 
 * Este archivo implementa un widget embebible que:
 * - Usa Preact para renderizar la UI
 * - Crea un portal en document.body con Shadow DOM
 * - Aísla completamente los estilos del host
 * - Expone API global: window.ImporterAccountingWidget
 * 
 * USO:
 * <script src="dist-embed/importer-accounting-widget.js"></script>
 * 
 * window.ImporterAccountingWidget.open({
 *   importers: [...],
 *   onSave: (updatedImporter) => { ... },
 *   onCancel: () => { ... }
 * });
 * 
 * window.ImporterAccountingWidget.close();
 */

import { render, h } from 'preact';
import { ImporterAccountingApp } from './ImporterAccountingApp';
import { Importer, AccountingEmail } from './types';

// Importar CSS como string para inyectar en Shadow DOM
import widgetStyles from './widget.css?inline';

// ============================================
// TIPOS
// ============================================

export interface WidgetOpenOptions {
  /** Lista de importadores a mostrar */
  importers: Importer[];
  /** Callback cuando se guarda un importador */
  onSave?: (updatedImporter: Importer) => void;
  /** Callback cuando se cancela/cierra sin guardar */
  onCancel?: () => void;
}

// Mantener compatibilidad con la API anterior
export interface WidgetInputData {
  importers?: Importer[];
  onResult?: (importer: Importer) => void;
}

// ============================================
// ESTILOS ESTRUCTURALES CRÍTICOS
// ============================================

const STRUCTURAL_STYLES = `
  :host {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: 2147483647;
    isolation: isolate;
    contain: layout style;
    pointer-events: none;
    display: block;
  }

  :host([data-visible="true"]) {
    pointer-events: auto;
  }

  .widget-root {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

// Combinar estilos estructurales + estilos del widget
const EMBEDDED_STYLES = STRUCTURAL_STYLES + '\n' + widgetStyles;

// ============================================
// DATOS DEMO
// ============================================

function getDemoImporters(): Importer[] {
  return [
    {
      id: '1',
      code: 'IMP-001',
      identificationNumber: '900123456-1',
      name: 'Importadora Demo S.A.S.',
      address: 'Calle 100 #15-20, Bogotá',
      billingIdentificationNumber: '',
      notificacaionstyleoption: 1,
      accountingEmails: [
        { id: 'e1', email: 'contabilidad@demo.com', isActive: true },
        { id: 'e2', email: 'facturas@demo.com', isActive: true }
      ],
      isBlocked: false
    },
    {
      id: '2',
      code: 'IMP-002',
      identificationNumber: '800987654-2',
      name: 'Comercializadora Global Ltda.',
      address: 'Av. El Dorado #68-51, Bogotá',
      billingIdentificationNumber: '800987654-2',
      notificacaionstyleoption: 2,
      accountingEmails: [],
      isBlocked: true
    },
    {
      id: '3',
      code: 'IMP-003',
      identificationNumber: '901234567-3',
      name: 'Trading International Corp.',
      address: 'Zona Franca de Barranquilla',
      billingIdentificationNumber: '',
      notificacaionstyleoption: 3,
      accountingEmails: [
        { id: 'e3', email: 'accounting@trading.com', isActive: true }
      ],
      isBlocked: false
    }
  ];
}

// ============================================
// PORTAL ID
// ============================================

const PORTAL_ID = 'importer-accounting-widget-portal';

function normalizeNotificacaionstyleoption(value: unknown): 1 | 2 | 3 {
  return value === 2 || value === 3 ? value : 1;
}

function normalizeImporter(importer: Importer): Importer {
  return {
    ...importer,
    notificacaionstyleoption: normalizeNotificacaionstyleoption(importer.notificacaionstyleoption),
    accountingEmails: (importer.accountingEmails || []).map(e => ({
      ...e,
      isActive: e.isActive !== undefined ? e.isActive : true,
    })),
  };
}

function normalizeImporters(importers: Importer[]): Importer[] {
  return (importers || []).map(normalizeImporter);
}

// ============================================
// CUSTOM ELEMENT
// ============================================

class ImporterAccountingWidgetElement extends HTMLElement {
  private shadowRoot_: ShadowRoot;
  private mountPoint: HTMLDivElement;
  private portal: HTMLDivElement | null = null;
  private portalShadow: ShadowRoot | null = null;
  private portalMount: HTMLDivElement | null = null;
  
  private importers: Importer[] = [];
  private isVisible: boolean = false;
  private onResultCallback: ((importer: Importer) => void) | null = null;

  constructor() {
    super();
    
    // Shadow local (mínimo, solo para el slot/referencia)
    this.shadowRoot_ = this.attachShadow({ mode: 'open' });
    
    // Punto de montaje local (no usado para UI real)
    this.mountPoint = document.createElement('div');
    this.mountPoint.setAttribute('data-widget-mount', 'true');
    this.shadowRoot_.appendChild(this.mountPoint);
  }

  // ========================================
  // LIFECYCLE
  // ========================================

  connectedCallback(): void {
    // No renderizamos nada hasta que se llame a open()
  }

  disconnectedCallback(): void {
    // Cleanup completo
    this.cleanup();
  }

  // ========================================
  // PORTAL MANAGEMENT
  // ========================================

  /**
   * Obtiene o crea el portal en document.body con Shadow DOM
   */
  private getOrCreatePortal(): { portal: HTMLDivElement; mount: HTMLDivElement } {
    // Reutilizar portal existente si existe
    let portal = document.getElementById(PORTAL_ID) as HTMLDivElement | null;
    
    if (!portal) {
      // Crear nuevo portal
      portal = document.createElement('div');
      portal.id = PORTAL_ID;
      portal.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        pointer-events: none;
      `;
      document.body.appendChild(portal);
      
      // Crear Shadow DOM para el portal
      const shadow = portal.attachShadow({ mode: 'open' });
      
      // Inyectar estilos
      const styleEl = document.createElement('style');
      styleEl.textContent = EMBEDDED_STYLES;
      shadow.appendChild(styleEl);
      
      // Crear punto de montaje dentro del shadow
      const mount = document.createElement('div');
      mount.id = `${PORTAL_ID}-mount`;
      mount.className = 'widget-root';
      shadow.appendChild(mount);
      
      this.portal = portal;
      this.portalShadow = shadow;
      this.portalMount = mount;
    } else {
      // Reutilizar portal existente
      this.portal = portal;
      this.portalShadow = portal.shadowRoot;
      this.portalMount = this.portalShadow?.getElementById(`${PORTAL_ID}-mount`) as HTMLDivElement || null;
    }

    return {
      portal: this.portal,
      mount: this.portalMount!
    };
  }

  /**
   * Actualiza pointer-events del portal según visibilidad
   */
  private updatePortalVisibility(): void {
    if (this.portal) {
      this.portal.style.pointerEvents = this.isVisible ? 'auto' : 'none';
    }
  }

  /**
   * Renderiza la app Preact en el Shadow DOM del portal
   */
  private renderApp(): void {
    const { mount } = this.getOrCreatePortal();
    
    this.updatePortalVisibility();

    render(
      h(ImporterAccountingApp, {
        importers: this.importers,
        isOpen: this.isVisible,
        onClose: () => this.handleClose(),
        onSave: (importer: Importer) => this.handleSave(importer)
      }),
      mount
    );
  }

  /**
   * Limpia el portal completamente
   */
  private cleanup(): void {
    if (this.portalMount) {
      render(null, this.portalMount);
    }
    if (this.portal) {
      this.portal.remove();
      this.portal = null;
      this.portalShadow = null;
      this.portalMount = null;
    }
    this.importers = [];
    this.isVisible = false;
    this.onResultCallback = null;
  }

  // ========================================
  // API PÚBLICA
  // ========================================

  /**
   * Abre el widget con datos demo
   */
  public open(): void {
    this.importers = normalizeImporters(getDemoImporters());
    this.isVisible = true;
    this.onResultCallback = null;
    this.renderApp();
    this.dispatchOpenEvent();
  }

  /**
   * Abre el widget con datos del host
   * @param data - Datos opcionales: { importers?, onResult? }
   */
  public openWithData(data?: WidgetInputData): void {
    this.importers = normalizeImporters(data?.importers || getDemoImporters());
    this.isVisible = true;
    this.onResultCallback = data?.onResult || null;
    this.renderApp();
    this.dispatchOpenEvent();
  }

  /**
   * Abre el widget con una lista de importadores
   * @param importers - Array de importadores
   */
  public openWithItems(importers: Importer[]): void {
    this.importers = normalizeImporters(importers || []);
    this.isVisible = true;
    this.onResultCallback = null;
    this.renderApp();
    this.dispatchOpenEvent();
  }

  /**
   * Cierra el widget y limpia
   */
  public close(): void {
    this.handleClose();
  }

  /**
   * Retorna si el widget está abierto
   */
  public isOpen(): boolean {
    return this.isVisible;
  }

  /**
   * Obtiene la lista actual de importadores
   */
  public getImporters(): Importer[] {
    return [...this.importers];
  }

  // ========================================
  // EVENT DISPATCHING
  // ========================================

  private dispatchOpenEvent(): void {
    this.dispatchEvent(new CustomEvent('widget-opened', {
      bubbles: true,
      composed: true,
      detail: {
        count: this.importers.length,
        timestamp: Date.now()
      }
    }));
  }

  private dispatchCloseEvent(): void {
    this.dispatchEvent(new CustomEvent('widget-closed', {
      bubbles: true,
      composed: true,
      detail: {
        timestamp: Date.now()
      }
    }));
  }

  private dispatchResultEvent(importer: Importer): void {
    this.dispatchEvent(new CustomEvent('widget-result', {
      bubbles: true,
      composed: true,
      detail: importer
    }));
  }

  // ========================================
  // HANDLERS INTERNOS
  // ========================================

  private handleClose(): void {
    this.isVisible = false;
    this.renderApp();
    this.dispatchCloseEvent();
    
    // Limpiar callback
    this.onResultCallback = null;
  }

  private handleSave(updatedImporter: Importer): void {
    const normalizedImporter = normalizeImporter(updatedImporter);

    // Actualizar en la lista local
    this.importers = this.importers.map(imp =>
      imp.id === normalizedImporter.id ? normalizedImporter : imp
    );
    this.renderApp();

    // Llamar callback si existe
    if (this.onResultCallback) {
      this.onResultCallback(normalizedImporter);
    }

    // Siempre disparar evento
    this.dispatchResultEvent(normalizedImporter);
  }
}

// ============================================
// REGISTRAR CUSTOM ELEMENT
// ============================================

if (!customElements.get('importer-accounting-widget')) {
  customElements.define('importer-accounting-widget', ImporterAccountingWidgetElement);
}

// ============================================
// API GLOBAL: window.ImporterAccountingWidget
// ============================================

interface ImporterAccountingWidgetAPI {
  open: (options: WidgetOpenOptions) => void;
  close: () => void;
  isOpen: () => boolean;
}

declare global {
  interface Window {
    ImporterAccountingWidget: ImporterAccountingWidgetAPI;
  }
}

// Estado global del widget
let globalWidgetElement: ImporterAccountingWidgetElement | null = null;
let globalOnCancelCallback: (() => void) | null = null;

/**
 * Obtiene o crea el elemento widget global
 */
function getOrCreateGlobalWidget(): ImporterAccountingWidgetElement {
  if (!globalWidgetElement) {
    // Crear el elemento si no existe
    globalWidgetElement = document.createElement('importer-accounting-widget') as ImporterAccountingWidgetElement;
    globalWidgetElement.id = 'importer-accounting-widget-global';
    document.body.appendChild(globalWidgetElement);
    
    // Escuchar evento de cierre para llamar onCancel
    globalWidgetElement.addEventListener('widget-closed', () => {
      if (globalOnCancelCallback) {
        globalOnCancelCallback();
        globalOnCancelCallback = null;
      }
    });
  }
  return globalWidgetElement;
}

// Exponer API global
window.ImporterAccountingWidget = {
  /**
   * Abre el modal con la lista de importadores
   * @param options - { importers: [], onSave: (importer) => {}, onCancel: () => {} }
   */
  open(options: WidgetOpenOptions): void {
    const widget = getOrCreateGlobalWidget();
    
    // Guardar callback de cancelación
    globalOnCancelCallback = options.onCancel || null;
    
    // Abrir con los datos y callback de guardado
    widget.openWithData({
      importers: options.importers || [],
      onResult: options.onSave
    });
  },

  /**
   * Cierra el modal
   */
  close(): void {
    if (globalWidgetElement) {
      globalWidgetElement.close();
    }
  },

  /**
   * Retorna si el modal está abierto
   */
  isOpen(): boolean {
    return globalWidgetElement?.isOpen() || false;
  }
};

// Exportar tipos para uso externo
export { ImporterAccountingWidgetElement };
export type { Importer, AccountingEmail };
