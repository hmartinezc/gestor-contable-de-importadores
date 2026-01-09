/**
 * Web Component Entry Point (Legacy)
 * 
 * NOTA: Este archivo ha sido reemplazado por webcomponent.tsx
 * que implementa el patrón de doble Shadow DOM para mejor aislamiento.
 * 
 * Para el build embebible usar: npm run build:embed
 * 
 * Mantenido para compatibilidad con build:widget existente.
 */

import { render, h } from 'preact';
import { ImporterAccountingApp } from './ImporterAccountingApp';
import { Importer } from './types';

// Importar CSS como string
import widgetStyles from './widget.css?inline';

// Declarar la variable global donde se almacena el CSS
declare global {
  interface Window {
    __WIDGET_CSS__?: string;
    __IMPORTER_WIDGET_STYLES_INJECTED__?: boolean;
  }
}

/**
 * Inyecta los estilos globalmente en el documento (una sola vez)
 * Los estilos están prefijados para no afectar al sitio padre
 */
function injectGlobalStyles(): void {
  if (window.__IMPORTER_WIDGET_STYLES_INJECTED__) return;
  
  const style = document.createElement('style');
  style.id = 'importer-accounting-widget-styles';
  
  // Usar CSS inyectado por el plugin o fallback a estilos inline
  const cssFromPlugin = window.__WIDGET_CSS__ || '';
  
  style.textContent = `
    /* Widget Contable de Importadores - Estilos Aislados */
    .iaw-root {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      font-size: 14px !important;
      line-height: 1.5 !important;
      color: #1f2937 !important;
      -webkit-font-smoothing: antialiased !important;
      -moz-osx-font-smoothing: grayscale !important;
    }
    .iaw-root *, .iaw-root *::before, .iaw-root *::after {
      box-sizing: border-box !important;
    }
    ${widgetStyles.replace(/:host/g, '.iaw-root')}
    ${cssFromPlugin}
  `;
  
  document.head.appendChild(style);
  window.__IMPORTER_WIDGET_STYLES_INJECTED__ = true;
}

/**
 * Custom Element que encapsula el widget
 */
class ImporterAccountingWidget extends HTMLElement {
  private modalContainer: HTMLDivElement | null = null;
  private importers: Importer[] = [];
  private isModalOpen: boolean = false;

  constructor() {
    super();
  }

  /**
   * Lifecycle: cuando el elemento se conecta al DOM
   */
  connectedCallback(): void {
    // Inyectar estilos globales (solo una vez)
    injectGlobalStyles();
    
    // Crear contenedor del modal en el body
    this.createModalContainer();
  }

  /**
   * Lifecycle: cuando el elemento se desconecta del DOM
   */
  disconnectedCallback(): void {
    this.destroyModalContainer();
  }

  /**
   * Crea el contenedor del modal directamente en el body
   * Esto evita problemas de z-index y stacking context
   */
  private createModalContainer(): void {
    if (this.modalContainer) return;
    
    this.modalContainer = document.createElement('div');
    this.modalContainer.id = `iaw-modal-${Date.now()}`;
    this.modalContainer.className = 'iaw-root';
    document.body.appendChild(this.modalContainer);
  }

  /**
   * Destruye el contenedor del modal
   */
  private destroyModalContainer(): void {
    if (this.modalContainer) {
      render(null, this.modalContainer);
      this.modalContainer.remove();
      this.modalContainer = null;
    }
  }

  /**
   * Renderiza la aplicación Preact en el contenedor del modal
   */
  private renderApp(): void {
    if (!this.modalContainer) {
      this.createModalContainer();
    }
    if (!this.modalContainer) return;
    
    render(
      h(ImporterAccountingApp, {
        importers: this.importers,
        isOpen: this.isModalOpen,
        onClose: () => this.handleClose(),
        onSave: (importer: Importer) => this.handleSave(importer)
      }),
      this.modalContainer
    );
  }

  // ========================================
  // API PÚBLICA - Métodos expuestos al padre
  // ========================================

  /**
   * Abre el modal con el listado de importadores
   * @param importers Array de importadores a mostrar
   */
  public open(importers: Importer[]): void {
    this.importers = importers || [];
    this.isModalOpen = true;
    this.renderApp();
    
    // Disparar evento de apertura
    this.dispatchEvent(new CustomEvent('widget-open', {
      bubbles: true,
      composed: true,
      detail: { count: this.importers.length }
    }));
  }

  /**
   * Cierra el modal
   */
  public close(): void {
    this.isModalOpen = false;
    this.renderApp();
    
    // Disparar evento de cierre
    this.dispatchEvent(new CustomEvent('widget-close', {
      bubbles: true,
      composed: true
    }));
  }

  /**
   * Actualiza el listado de importadores sin cerrar el modal
   * @param importers Nuevo array de importadores
   */
  public updateImporters(importers: Importer[]): void {
    this.importers = importers || [];
    this.renderApp();
  }

  /**
   * Obtiene el estado actual del modal
   */
  public get isOpen(): boolean {
    return this.isModalOpen;
  }

  /**
   * Obtiene el listado actual de importadores
   */
  public getImporters(): Importer[] {
    return [...this.importers];
  }

  // ========================================
  // Handlers internos
  // ========================================

  private handleClose(): void {
    this.isModalOpen = false;
    this.renderApp();
    
    this.dispatchEvent(new CustomEvent('widget-close', {
      bubbles: true,
      composed: true
    }));
  }

  private handleSave(updatedImporter: Importer): void {
    // Actualizar el importador en el array local
    this.importers = this.importers.map(imp => 
      imp.id === updatedImporter.id ? updatedImporter : imp
    );
    this.renderApp();

    // ¡IMPORTANTE! Disparar evento para que el padre capture los cambios
    this.dispatchEvent(new CustomEvent('importer-save', {
      bubbles: true,
      composed: true,
      detail: updatedImporter
    }));

    // También disparar un evento genérico de cambio
    this.dispatchEvent(new CustomEvent('importer-change', {
      bubbles: true,
      composed: true,
      detail: {
        action: 'update',
        importer: updatedImporter,
        allImporters: this.importers
      }
    }));
  }
}

// Registrar el Custom Element
if (!customElements.get('importer-accounting-widget')) {
  customElements.define('importer-accounting-widget', ImporterAccountingWidget);
}

// Exportar para uso como módulo si es necesario
export { ImporterAccountingWidget };
export type { Importer };
