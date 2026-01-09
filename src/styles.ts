/**
 * Estilos CSS encapsulados para el Widget
 * 
 * Estos estilos usan el prefijo .iaw-root para aislamiento del CSS
 * del sitio padre sin usar Shadow DOM.
 */

export function getWidgetStyles(): string {
  return `
    /* ============================================
       RESET Y BASE CON PREFIJO .iaw-root
       ============================================ */
    .iaw-root {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.5;
      color: #1f2937;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .iaw-root *, .iaw-root *::before, .iaw-root *::after {
      box-sizing: border-box;
    }

    /* ============================================
       UTILIDADES TAILWIND-LIKE (con prefijo .iaw-root)
       ============================================ */
    
    /* Colores principales */
    .iaw-root .text-primary { color: #7034d5; }
    .iaw-root .bg-primary { background-color: #7034d5; }
    .iaw-root .bg-primary-hover:hover { background-color: #5b2aad; }
    .iaw-root .border-primary { border-color: #7034d5; }
    
    .iaw-root .text-gray-400 { color: #9ca3af; }
    .iaw-root .text-gray-500 { color: #6b7280; }
    .iaw-root .text-gray-600 { color: #4b5563; }
    .iaw-root .text-gray-700 { color: #374151; }
    .iaw-root .text-gray-900 { color: #111827; }
    
    .iaw-root .bg-white { background-color: #ffffff; }
    .iaw-root .bg-gray-50 { background-color: #f9fafb; }
    .iaw-root .bg-gray-100 { background-color: #f3f4f6; }
    
    .iaw-root .text-red-500 { color: #ef4444; }
    .iaw-root .text-red-600 { color: #dc2626; }
    .iaw-root .text-red-700 { color: #b91c1c; }
    .iaw-root .bg-red-50 { background-color: #fef2f2; }
    .iaw-root .bg-red-100 { background-color: #fee2e2; }
    
    .iaw-root .text-emerald-700 { color: #047857; }
    .iaw-root .bg-emerald-100 { background-color: #d1fae5; }
    
    .iaw-root .text-sky-600 { color: #0284c7; }

    /* Espaciado */
    .iaw-root .p-1 { padding: 0.25rem; }
    .iaw-root .p-2 { padding: 0.5rem; }
    .iaw-root .p-3 { padding: 0.75rem; }
    .iaw-root .p-4 { padding: 1rem; }
    .iaw-root .p-5 { padding: 1.25rem; }
    .iaw-root .p-6 { padding: 1.5rem; }
    
    .iaw-root .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
    .iaw-root .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
    .iaw-root .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .iaw-root .px-5 { padding-left: 1.25rem; padding-right: 1.25rem; }
    .iaw-root .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
    
    .iaw-root .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem; }
    .iaw-root .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
    .iaw-root .py-2\\.5 { padding-top: 0.625rem; padding-bottom: 0.625rem; }
    .iaw-root .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
    
    .iaw-root .m-0 { margin: 0; }
    .iaw-root .mt-1 { margin-top: 0.25rem; }
    .iaw-root .mt-3 { margin-top: 0.75rem; }
    .iaw-root .mb-1 { margin-bottom: 0.25rem; }
    .iaw-root .mb-2 { margin-bottom: 0.5rem; }
    .iaw-root .mb-3 { margin-bottom: 0.75rem; }
    .iaw-root .mr-3 { margin-right: 0.75rem; }
    .iaw-root .ml-2 { margin-left: 0.5rem; }
    
    .iaw-root .gap-1 { gap: 0.25rem; }
    .iaw-root .gap-2 { gap: 0.5rem; }
    .iaw-root .gap-3 { gap: 0.75rem; }
    .iaw-root .gap-4 { gap: 1rem; }

    /* Flexbox */
    .iaw-root .flex { display: flex; }
    .iaw-root .inline-flex { display: inline-flex; }
    .iaw-root .flex-col { flex-direction: column; }
    .iaw-root .flex-1 { flex: 1 1 0%; }
    .iaw-root .flex-shrink-0 { flex-shrink: 0; }
    .iaw-root .items-center { align-items: center; }
    .iaw-root .items-start { align-items: flex-start; }
    .iaw-root .justify-center { justify-content: center; }
    .iaw-root .justify-between { justify-content: space-between; }
    .iaw-root .justify-end { justify-content: flex-end; }
    
    /* Grid */
    .iaw-root .grid { display: grid; }
    .iaw-root .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }

    /* Posicionamiento */
    .iaw-root .relative { position: relative; }
    .iaw-root .absolute { position: absolute; }
    .iaw-root .fixed { position: fixed; }
    .iaw-root .sticky { position: sticky; }
    .iaw-root .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
    .iaw-root .top-0 { top: 0; }
    .iaw-root .left-3 { left: 0.75rem; }
    .iaw-root .right-2 { right: 0.5rem; }
    
    /* Z-index - MUY IMPORTANTE para el modal */
    .iaw-root .z-10 { z-index: 10; }
    .iaw-root .z-20 { z-index: 20; }
    .iaw-root .z-40 { z-index: 40; }
    .iaw-root .z-50 { z-index: 50; }
    .iaw-root .z-60 { z-index: 60; }

    /* Tamaños */
    .iaw-root .w-full { width: 100%; }
    .iaw-root .w-3 { width: 0.75rem; }
    .iaw-root .w-4 { width: 1rem; }
    .iaw-root .w-5 { width: 1.25rem; }
    .iaw-root .w-6 { width: 1.5rem; }
    .iaw-root .w-11 { width: 2.75rem; }
    .iaw-root .w-12 { width: 3rem; }
    
    .iaw-root .h-5 { height: 1.25rem; }
    .iaw-root .h-6 { height: 1.5rem; }
    .iaw-root .h-12 { height: 3rem; }
    .iaw-root .h-full { height: 100%; }
    
    .iaw-root .min-w-\\[16px\\] { min-width: 16px; }
    .iaw-root .max-w-6xl { max-width: 72rem; }
    .iaw-root .max-w-2xl { max-width: 42rem; }
    .iaw-root .max-w-\\[200px\\] { max-width: 200px; }
    .iaw-root .max-w-\\[150px\\] { max-width: 150px; }
    .iaw-root .max-h-\\[90vh\\] { max-height: 90vh; }
    .iaw-root .max-h-\\[180px\\] { max-height: 180px; }

    /* Tipografía */
    .iaw-root .text-xs { font-size: 0.75rem; line-height: 1rem; }
    .iaw-root .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .iaw-root .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
    .iaw-root .text-xl { font-size: 1.25rem; line-height: 1.75rem; }
    
    .iaw-root .font-medium { font-weight: 500; }
    .iaw-root .font-semibold { font-weight: 600; }
    .iaw-root .font-bold { font-weight: 700; }
    .iaw-root .font-mono { font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace; }
    
    .iaw-root .uppercase { text-transform: uppercase; }
    .iaw-root .italic { font-style: italic; }
    .iaw-root .tracking-wide { letter-spacing: 0.025em; }
    .iaw-root .tracking-wider { letter-spacing: 0.05em; }
    .iaw-root .leading-none { line-height: 1; }
    .iaw-root .leading-tight { line-height: 1.25; }
    .iaw-root .text-left { text-align: left; }
    .iaw-root .text-right { text-align: right; }
    .iaw-root .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .iaw-root .whitespace-nowrap { white-space: nowrap; }

    /* Bordes */
    .iaw-root .border { border-width: 1px; border-style: solid; }
    .iaw-root .border-b { border-bottom-width: 1px; border-bottom-style: solid; }
    .iaw-root .border-t { border-top-width: 1px; border-top-style: solid; }
    .iaw-root .border-gray-100 { border-color: #f3f4f6; }
    .iaw-root .border-gray-200 { border-color: #e5e7eb; }
    .iaw-root .border-gray-300 { border-color: #d1d5db; }
    .iaw-root .border-dashed { border-style: dashed; }
    .iaw-root .border-collapse { border-collapse: collapse; }
    
    .iaw-root .rounded { border-radius: 0.25rem; }
    .iaw-root .rounded-md { border-radius: 0.375rem; }
    .iaw-root .rounded-lg { border-radius: 0.5rem; }
    .iaw-root .rounded-xl { border-radius: 0.75rem; }
    .iaw-root .rounded-2xl { border-radius: 1rem; }
    .iaw-root .rounded-full { border-radius: 9999px; }
    .iaw-root .rounded-t-2xl { border-top-left-radius: 1rem; border-top-right-radius: 1rem; }
    .iaw-root .rounded-b-2xl { border-bottom-left-radius: 1rem; border-bottom-right-radius: 1rem; }

    /* Sombras */
    .iaw-root .shadow-sm { box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); }
    .iaw-root .shadow-lg { box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); }
    .iaw-root .shadow-2xl { box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25); }
    .iaw-root .shadow-purple-200 { --tw-shadow-color: #e9d5ff; }

    /* Overflow */
    .iaw-root .overflow-hidden { overflow: hidden; }
    .iaw-root .overflow-auto { overflow: auto; }
    .iaw-root .overflow-y-auto { overflow-y: auto; }

    /* Transiciones */
    .iaw-root .transition-all { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .iaw-root .transition-colors { transition-property: color, background-color, border-color; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .iaw-root .transition-transform { transition-property: transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 150ms; }
    .iaw-root .duration-200 { transition-duration: 200ms; }

    /* Transforms */
    .iaw-root .-translate-y-1\\/2 { transform: translateY(-50%); }
    .iaw-root .translate-x-full { transform: translateX(100%); }

    /* Opacity */
    .iaw-root .opacity-20 { opacity: 0.2; }
    .iaw-root .opacity-50 { opacity: 0.5; }

    /* Cursor */
    .iaw-root .cursor-pointer { cursor: pointer; }
    .iaw-root .cursor-not-allowed { cursor: not-allowed; }

    /* Outline */
    .iaw-root .outline-none { outline: 2px solid transparent; outline-offset: 2px; }
    
    /* Focus ring */
    .iaw-root .focus\\:ring-2:focus { box-shadow: 0 0 0 2px rgba(112, 52, 213, 0.3); }
    .iaw-root .focus\\:border-primary:focus { border-color: #7034d5; }

    /* Hover states */
    .iaw-root .hover\\:bg-gray-50:hover { background-color: #f9fafb; }
    .iaw-root .hover\\:bg-gray-100:hover { background-color: #f3f4f6; }
    .iaw-root .hover\\:bg-gray-200:hover { background-color: #e5e7eb; }
    .iaw-root .hover\\:text-gray-600:hover { color: #4b5563; }
    .iaw-root .hover\\:text-gray-800:hover { color: #1f2937; }
    .iaw-root .hover\\:text-red-500:hover { color: #ef4444; }
    
    /* Disabled states */
    .iaw-root .disabled\\:opacity-50:disabled { opacity: 0.5; }
    .iaw-root .disabled\\:cursor-not-allowed:disabled { cursor: not-allowed; }

    /* ============================================
       COMPONENTES ESPECÍFICOS (con prefijo .iaw-root)
       ============================================ */

    /* Backdrop del modal - Z-INDEX MUY ALTO */
    .iaw-root .modal-backdrop {
      position: fixed;
      inset: 0;
      background-color: rgba(17, 24, 39, 0.5);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      z-index: 99990;
    }

    .iaw-root .modal-backdrop-dark {
      background-color: rgba(17, 24, 39, 0.7);
      z-index: 99995;
    }

    /* Contenedor del modal */
    .iaw-root .modal-container {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 99991;
    }

    .iaw-root .modal-container-elevated {
      z-index: 99996;
    }

    /* Panel del modal */
    .iaw-root .modal-panel {
      position: relative;
      width: 100%;
      background-color: white;
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
      display: flex;
      flex-direction: column;
      animation: iaw-modalEnter 0.2s ease-out;
    }

    .iaw-root .modal-panel-list {
      max-width: 72rem;
      max-height: 90vh;
    }

    .iaw-root .modal-panel-edit {
      max-width: 42rem;
      max-height: 90vh;
    }

    @keyframes iaw-modalEnter {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    /* Header del modal */
    .iaw-root .modal-header {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem;
      border-bottom: 1px solid #f3f4f6;
      background-color: white;
      border-radius: 1rem 1rem 0 0;
    }

    .iaw-root .modal-header-icon {
      padding: 0.75rem;
      background-color: rgba(112, 52, 213, 0.1);
      border-radius: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .iaw-root .modal-header-icon-filled {
      background-color: #7034d5;
      color: white;
      box-shadow: 0 10px 15px -3px rgba(112, 52, 213, 0.3);
    }

    /* Footer del modal */
    .iaw-root .modal-footer {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      border-top: 1px solid #e5e7eb;
      background-color: #f9fafb;
      border-radius: 0 0 1rem 1rem;
    }

    /* Tabla */
    .iaw-root .table-container {
      flex: 1;
      overflow: auto;
      width: 100%;
    }

    .iaw-root table {
      width: 100%;
      text-align: left;
      border-collapse: collapse;
    }

    .iaw-root thead {
      background-color: #f9fafb;
      border-bottom: 1px solid #e5e7eb;
    }

    .iaw-root th {
      position: sticky;
      top: 0;
      z-index: 10;
      background-color: #f9fafb;
      padding: 1rem 1.5rem;
      font-size: 0.75rem;
      font-weight: 600;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    .iaw-root tbody {
      background-color: white;
    }

    .iaw-root tbody tr {
      border-bottom: 1px solid #f3f4f6;
      transition: background-color 0.15s;
    }

    .iaw-root tbody tr:hover {
      background-color: rgba(112, 52, 213, 0.03);
    }

    .iaw-root tbody tr.blocked {
      background-color: rgba(254, 242, 242, 0.3);
    }

    .iaw-root td {
      padding: 1rem 1.5rem;
    }

    /* Botones */
    .iaw-root .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      font-weight: 500;
      border-radius: 0.5rem;
      transition: all 0.15s;
      cursor: pointer;
      border: none;
      outline: none;
    }

    .iaw-root .btn:focus {
      box-shadow: 0 0 0 3px rgba(112, 52, 213, 0.3);
    }

    .iaw-root .btn-primary {
      background-color: #7034d5;
      color: white;
      box-shadow: 0 4px 6px -1px rgba(112, 52, 213, 0.3);
    }

    .iaw-root .btn-primary:hover {
      background-color: #5b2aad;
    }

    .iaw-root .btn-secondary {
      background-color: #f3f4f6;
      color: #374151;
    }

    .iaw-root .btn-secondary:hover {
      background-color: #e5e7eb;
    }

    .iaw-root .btn-outline {
      background-color: white;
      color: #7034d5;
      border: 1px solid rgba(112, 52, 213, 0.2);
    }

    .iaw-root .btn-outline:hover {
      background-color: rgba(112, 52, 213, 0.1);
    }

    .iaw-root .btn-icon {
      padding: 0.5rem;
      color: #9ca3af;
    }

    .iaw-root .btn-icon:hover {
      color: #4b5563;
      background-color: #f3f4f6;
    }

    .iaw-root .btn-danger-icon:hover {
      color: #ef4444;
      background-color: #fef2f2;
    }

    .iaw-root .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Input */
    .iaw-root .input {
      width: 100%;
      padding: 0.625rem 1rem;
      font-size: 0.875rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      outline: none;
      transition: all 0.15s;
      background-color: white;
    }

    .iaw-root .input:focus {
      border-color: #7034d5;
      box-shadow: 0 0 0 3px rgba(112, 52, 213, 0.2);
    }

    .iaw-root .input-with-icon {
      padding-left: 2.5rem;
    }

    /* Toggle switch */
    .iaw-root .toggle {
      position: relative;
      display: inline-flex;
      align-items: center;
      cursor: pointer;
    }

    .iaw-root .toggle input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .iaw-root .toggle-track {
      width: 2.75rem;
      height: 1.5rem;
      background-color: #e5e7eb;
      border-radius: 9999px;
      transition: background-color 0.2s;
      position: relative;
    }

    .iaw-root .toggle input:checked + .toggle-track {
      background-color: #7034d5;
    }

    .iaw-root .toggle input:focus + .toggle-track {
      box-shadow: 0 0 0 3px rgba(112, 52, 213, 0.3);
    }

    .iaw-root .toggle-thumb {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 1.25rem;
      height: 1.25rem;
      background-color: white;
      border-radius: 9999px;
      transition: transform 0.2s;
      border: 1px solid #d1d5db;
    }

    .iaw-root .toggle input:checked ~ .toggle-thumb,
    .iaw-root .toggle input:checked + .toggle-track .toggle-thumb {
      transform: translateX(1.25rem);
      border-color: white;
    }

    /* Badge/Pill */
    .iaw-root .badge {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
      padding: 0.25rem 0.625rem;
      font-size: 0.75rem;
      font-weight: 500;
      border-radius: 9999px;
    }

    .iaw-root .badge-success {
      background-color: #d1fae5;
      color: #047857;
    }

    .iaw-root .badge-danger {
      background-color: #fee2e2;
      color: #b91c1c;
    }

    .iaw-root .badge-neutral {
      background-color: #f3f4f6;
      color: #4b5563;
      border: 1px solid #e5e7eb;
    }

    /* Stats cards */
    .iaw-root .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }

    .iaw-root .stat-card {
      padding: 0.75rem 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      justify-content: center;
    }

    @media (min-width: 640px) {
      .iaw-root .stat-card {
        justify-content: flex-start;
      }
    }

    .iaw-root .stat-icon {
      display: none;
      padding: 0.5rem;
      background-color: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
      border: 1px solid #f3f4f6;
    }

    @media (min-width: 640px) {
      .iaw-root .stat-icon {
        display: flex;
      }
    }

    /* Email list */
    .iaw-root .email-list {
      max-height: 180px;
      overflow-y: auto;
      padding: 0.25rem;
      border: 1px solid #f3f4f6;
      border-radius: 0.5rem;
      background-color: rgba(249, 250, 251, 0.5);
    }

    .iaw-root .email-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: white;
      border: 1px solid #e5e7eb;
      padding: 0.625rem 0.75rem;
      border-radius: 0.5rem;
      margin-bottom: 0.5rem;
      transition: all 0.15s;
    }

    .iaw-root .email-item:last-child {
      margin-bottom: 0;
    }

    .iaw-root .email-item:hover {
      border-color: rgba(112, 52, 213, 0.5);
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
    }

    /* Read-only info section */
    .iaw-root .info-section {
      padding: 1.25rem;
      background-color: rgba(112, 52, 213, 0.05);
      border-radius: 0.75rem;
      border: 1px solid rgba(112, 52, 213, 0.2);
    }

    /* Scrollbar personalizado */
    .iaw-root .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    .iaw-root .custom-scrollbar::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 3px;
    }

    .iaw-root .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #c4c4c4;
      border-radius: 3px;
    }

    .iaw-root .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }

    /* Empty state */
    .iaw-root .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      color: #9ca3af;
      border: 1px dashed #e5e7eb;
      border-radius: 0.5rem;
      background-color: white;
    }

    /* Divide */
    .iaw-root .divide-x > * + * {
      border-left-width: 1px;
      border-left-style: solid;
      border-left-color: #e5e7eb;
    }

    /* Icon sizes */
    .iaw-root .icon-xs { width: 0.875rem; height: 0.875rem; }
    .iaw-root .icon-sm { width: 1rem; height: 1rem; }
    .iaw-root .icon-md { width: 1.25rem; height: 1.25rem; }
    .iaw-root .icon-lg { width: 1.5rem; height: 1.5rem; }
  `;
}
