# 🧮 Widget Contable de Importadores

Un **Web Component** embebible para gestionar información contable de importadores. Construido con **Preact** + **Shadow DOM** para máximo aislamiento y rendimiento.

## ✨ Características

- ✅ **Doble Shadow DOM** - Portal aislado del host con z-index máximo
- ✅ **CSS totalmente encapsulado** - No afecta ni es afectado por el sitio padre
- ✅ **Un solo archivo JS (IIFE)** - Fácil integración (~42KB / ~12KB gzip)
- ✅ **Basado en Preact** - Más rápido y ligero que React
- ✅ **API pública imperativa** - Métodos y eventos intuitivos
- ✅ **CustomEvents con bubbles+composed** - Atraviesan Shadow DOM
- ✅ **Compatible** con Razor/ASP.NET, Vue, React, Angular, PHP, Vanilla JS, etc.

## 📦 Build e Instalación

### Build del Widget Embebible

```bash
npm install
npm run build:embed
```

Esto genera: `dist-embed/importer-accounting-widget.js`

### Integración en tu proyecto

1. Copia el archivo a tu proyecto:
   - ASP.NET: `wwwroot/js/importer-accounting-widget.js`
   - Otro: carpeta de assets/scripts

2. Incluye el script en tu HTML:
   ```html
   <script src="./js/importer-accounting-widget.js"></script>
   <importer-accounting-widget id="widget"></importer-accounting-widget>
   ```

## 🚀 Uso Básico

### 1. Agregar el componente

```html
<importer-accounting-widget id="widget"></importer-accounting-widget>
```

### 2. Abrir el modal

```javascript
const widget = document.getElementById('widget');

// Opción 1: Abrir con datos demo
widget.open();

// Opción 2: Abrir con datos del host
widget.openWithData({
  importers: [...],  // Array de importadores
  onResult: (importer) => {
    // Callback opcional cuando se guarda
    console.log('Guardado:', importer);
  }
});

// Opción 3: Abrir con lista de importadores
widget.openWithItems([...]);
```

### 3. Escuchar eventos (CustomEvents)

```javascript
// Cuando el widget se abre
widget.addEventListener('widget-opened', (e) => {
  console.log('Abierto con', e.detail.count, 'importadores');
});

// Cuando el widget se cierra
widget.addEventListener('widget-closed', (e) => {
  console.log('Widget cerrado');
});

// Cuando se guarda un importador (IMPORTANTE)
widget.addEventListener('widget-result', (e) => {
  const importador = e.detail;
  console.log('Guardando:', importador);
  
  // Enviar a tu API
  fetch('/api/importadores/' + importador.id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(importador)
  });
});
```

## 📋 API Completa

### Métodos

| Método | Descripción |
|--------|-------------|
| `widget.open()` | Abre el modal con datos demo |
| `widget.openWithData({ importers?, onResult? })` | Abre con datos del host y callback opcional |
| `widget.openWithItems(importers[])` | Abre con array de importadores |
| `widget.close()` | Cierra el modal y limpia |
| `widget.isOpen()` | Retorna boolean del estado |
| `widget.getImporters()` | Retorna copia del array actual |

### Eventos (bubbles: true, composed: true)

| Evento | Detail | Descripción |
|--------|--------|-------------|
| `widget-opened` | `{ count, timestamp }` | Se dispara al abrir |
| `widget-closed` | `{ timestamp }` | Se dispara al cerrar |
| `widget-result` | `Importer` | Se dispara al guardar cambios |
| `widget.updateImporters(importers[])` | Actualiza los datos sin cerrar el modal |
| `widget.getImporters()` | Obtiene el listado actual de importadores |
| `widget.isOpen` | Propiedad que indica si el modal está abierto |

### Eventos

| Evento | Detalle | Descripción |
|--------|---------|-------------|
| `importer-save` | `Importer` | Disparado al guardar un importador |
| `importer-change` | `{ action, importer, allImporters }` | Cualquier cambio en los datos |
| `widget-open` | `{ count }` | Cuando se abre el modal |
| `widget-close` | - | Cuando se cierra el modal |

### Estructura de un Importador

```typescript
interface Importer {
  id: string;
  code: string;                          // Código interno
  identificationNumber: string;          // NIT / ID fiscal
  name: string;
  address: string;
  billingIdentificationNumber?: string;  // ID para facturación (opcional)
  notificacaionstyleoption: 1 | 2 | 3;   // 1=FACTURA+MAWB, 2=FACTURA+MAWB+HAWBS+CONSOLIDADO, 3=FACTURA+MAWB+CONSOLIDADO
  accountingEmails: AccountingEmail[];   // Lista de correos
  isBlocked: boolean;                    // Estado bloqueado
}

interface AccountingEmail {
  id: string;
  email: string;
}
```

## 🔧 Integración con Vue.js

```javascript
// En tu componente Vue
export default {
  mounted() {
    const widget = this.$refs.widgetContable;
    
    widget.addEventListener('importer-save', (e) => {
      this.guardarImportador(e.detail);
    });
  },
  methods: {
    abrirWidget() {
      this.$refs.widgetContable.open(this.importadores);
    },
    async guardarImportador(importador) {
      await this.$axios.put(`/api/importadores/${importador.id}`, importador);
    }
  }
}
```

## 🔧 Integración con ASP.NET Razor

```html
@page
@model MiPaginaModel

<button id="btnAbrir" class="btn btn-primary">Abrir Gestor</button>

<importer-accounting-widget id="widget-contable"></importer-accounting-widget>

@section Scripts {
  <script src="~/js/importer-accounting-widget.js"></script>
  <script>
    document.getElementById('btnAbrir').addEventListener('click', async () => {
      // Cargar datos desde tu API
      const response = await fetch('/api/importadores');
      const importadores = await response.json();
      
      // Abrir widget
      document.getElementById('widget-contable').open(importadores);
    });
    
    document.getElementById('widget-contable').addEventListener('importer-save', async (e) => {
      await fetch('/api/importadores/' + e.detail.id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(e.detail)
      });
    });
  </script>
}
```

## 🛠️ Desarrollo

```bash
# Instalar dependencias
npm install

# Modo desarrollo (con hot reload)
npm run dev

# Build del widget (archivo único)
npm run build:widget

# Build estándar
npm run build
```

## 📁 Estructura del Proyecto

```
├── src/
│   ├── widget-entry.tsx       # Entry point del Web Component
│   ├── ImporterAccountingApp.tsx  # Componente principal
│   ├── icons.tsx              # Iconos SVG inline
│   ├── styles.ts              # CSS encapsulado
│   ├── types.ts               # Tipos TypeScript
│   └── dev-entry.tsx          # Entry para desarrollo
├── dist/
│   └── importer-accounting-widget.js  # Bundle final
├── index.html                 # Demo de desarrollo
├── example-aspnet-integration.html  # Ejemplo para ASP.NET
├── vite.config.ts            # Configuración de Vite
└── package.json
```

## 🎨 Personalización

El widget usa Shadow DOM, por lo tanto los estilos están completamente aislados. Si necesitas personalizar colores, puedes modificar `src/styles.ts` y reconstruir.

Colores principales:
- **Primario**: `#7034d5` (púrpura)
- **Secundario**: `#0284c7` (azul)
- **Peligro**: `#ef4444` (rojo)
- **Éxito**: `#047857` (verde)

## 📄 Licencia

MIT
