# Documentación Completa - Laboratorio JavaScript + AJAX

**Autor:** Kevin Echeverri  
**Proyecto:** Laboratorio de JavaScript y AJAX  
**Tecnologías:** Next.js 15.0.3, React, TypeScript, Tailwind CSS  
**Fecha:** 14 de Noviembre, 2025

---

## Tabla de Contenidos

1. [Introducción](#introducción)
2. [Requisitos del Proyecto](#requisitos-del-proyecto)
3. [Ejercicios de JavaScript](#ejercicios-de-javascript)
4. [Módulo AJAX](#módulo-ajax)
5. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
6. [Implementación Técnica](#implementación-técnica)
7. [Conclusiones](#conclusiones)

---

## 1. Introducción

Este documento detalla la implementación completa de un laboratorio educativo que combina ejercicios de JavaScript puro con un módulo avanzado de inspección de peticiones AJAX. El proyecto fue desarrollado siguiendo las mejores prácticas de desarrollo web moderno, utilizando Next.js con App Router y TypeScript para garantizar código robusto y mantenible.

### Objetivos del Proyecto

- Implementar ejercicios fundamentales de JavaScript
- Crear un inspector AJAX completo con XMLHttpRequest
- Demostrar arquitectura limpia y componentización
- Aplicar estilos modernos con Tailwind CSS
- Separar lógica de negocio de la presentación

---

## 2. Requisitos del Proyecto

### Ejercicios de JavaScript (4)

1. ✅ **Comprobar si una cadena es un palíndromo**
2. ✅ **Pedir dos números y mostrar cuál es el mayor**
3. ✅ **Mostrar las vocales que aparecen en una frase**
4. ✅ **Contar cuántas veces aparece cada vocal en una frase**

### Módulo AJAX

✅ **Input de texto con URL prellenada** (`window.location.href`)  
✅ **Botón "Mostrar contenidos"**  
✅ **Visualización de:**
- Contenido de la respuesta
- Estados de la petición (readyState) en cada cambio
- Cabeceras HTTP de la respuesta
- Código de estado HTTP
- Texto del código de estado

✅ **Manejo de errores**  
✅ **Estilos con Tailwind CSS**  
✅ **API Route como proxy para evitar CORS**

---

## 3. Ejercicios de JavaScript

### 3.1 Detector de Palíndromos

**Archivo:** `lib/lab-js-ajax/palindrome.ts`

#### Implementación

```typescript
export function esPalindromo(texto: string): boolean {
  const normalizado = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

  const reverso = normalizado.split("").reverse().join("");
  return normalizado === reverso;
}
```

#### Proceso

1. **Conversión a minúsculas:** `toLowerCase()` - Elimina diferencias entre mayúsculas/minúsculas
2. **Normalización Unicode:** `normalize("NFD")` - Descompone caracteres con acentos
3. **Eliminación de diacríticos:** Regex `/[\u0300-\u036f]/g` - Quita tildes y acentos
4. **Limpieza de caracteres:** `/[^a-z0-9]/g` - Solo mantiene letras y números
5. **Comparación:** Compara el texto normalizado con su reverso

#### Ejemplos de Uso

| Input | Normalizado | ¿Es Palíndromo? |
|-------|-------------|-----------------|
| "Anita lava la tina" | "anitalavalatina" | ✅ Sí |
| "Reconocer" | "reconocer" | ✅ Sí |
| "Hola mundo" | "holamundo" | ❌ No |
| "A mamá Roma le aviva el amor a papá y a papá Roma le aviva el amor a mamá" | (normalizado) | ✅ Sí |

#### Componente UI

**Archivo:** `components/lab-js-ajax/PalindromeCard.tsx`

- Input de texto
- Botón de comprobación
- Resultado visual con mensaje claro

---

### 3.2 Comparador de Números

**Archivo:** `lib/lab-js-ajax/numbers.ts`

#### Implementación

```typescript
export function getMayor(a: number, b: number): "a" | "b" | "igual" {
  if (a > b) return "a";
  if (b > a) return "b";
  return "igual";
}
```

#### Lógica

- Compara dos números usando operadores relacionales
- Retorna identificador del número mayor o "igual"
- Tipo de retorno estricto con TypeScript

#### Casos de Prueba

| Número A | Número B | Resultado | Mensaje |
|----------|----------|-----------|---------|
| 10 | 5 | "a" | El primer número es mayor |
| 5 | 10 | "b" | El segundo número es mayor |
| 7 | 7 | "igual" | Ambos números son iguales |
| -5 | -10 | "a" | Funciona con negativos |

#### Componente UI

**Archivo:** `components/lab-js-ajax/NumberCompareCard.tsx`

- Dos inputs numéricos
- Validación de entrada
- Mensaje descriptivo del resultado

---

### 3.3 Mostrar Vocales Únicas

**Archivo:** `lib/lab-js-ajax/vowels.ts`

#### Implementación

```typescript
export const VOCALES = ["a", "e", "i", "o", "u"] as const;

export function getDistinctVowels(frase: string): string[] {
  const normalizada = frase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const vocalesEncontradas = new Set<string>();

  for (const char of normalizada) {
    if (VOCALES.includes(char as any)) {
      vocalesEncontradas.add(char);
    }
  }

  return Array.from(vocalesEncontradas).sort();
}
```

#### Características

- **Set:** Utiliza `Set` para eliminar duplicados automáticamente
- **Normalización:** Mismo proceso que palíndromo para manejar acentos
- **Ordenamiento:** Retorna vocales ordenadas alfabéticamente

#### Ejemplos

| Frase | Vocales Encontradas |
|-------|---------------------|
| "Hola mundo" | [a, o, u] |
| "El cielo está azul" | [a, e, i, o, u] |
| "Programación" | [a, i, o] |

#### Componente UI

**Archivo:** `components/lab-js-ajax/VowelsListCard.tsx`

- Textarea para frases largas
- Lista visual de vocales encontradas

---

### 3.4 Contador de Vocales

**Archivo:** `lib/lab-js-ajax/vowels.ts`

#### Implementación

```typescript
export function countVowels(frase: string): Record<string, number> {
  const normalizada = frase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const conteo: Record<string, number> = {
    a: 0,
    e: 0,
    i: 0,
    o: 0,
    u: 0,
  };

  for (const char of normalizada) {
    if (char in conteo) {
      conteo[char]++;
    }
  }

  return conteo;
}
```

#### Características

- **Inicialización:** Todas las vocales comienzan en 0
- **Conteo:** Incrementa contador por cada aparición
- **Tipo de retorno:** Record con clave string y valor numérico

#### Ejemplo Detallado

**Frase:** "Programación orientada a objetos"

**Resultado:**
```typescript
{
  a: 5,  // ProgrAmAción orientAdA A objetos
  e: 2,  // ProgrAmAción oriEntada a objEtos
  i: 2,  // ProgramacIón orIentada a objetos
  o: 5,  // prOgramación Orientada a ObjetOs
  u: 0   // (no aparece)
}
```

#### Componente UI

**Archivo:** `components/lab-js-ajax/VowelsCountCard.tsx`

- Grid de 5 columnas
- Cada vocal con su contador
- Diseño visual tipo dashboard

---

## 4. Módulo AJAX

### 4.1 Inspector AJAX Completo

**Archivo:** `components/lab-js-ajax/AjaxInspector.tsx`

#### Estados Gestionados

```typescript
const [url, setUrl] = useState(() => {
  if (typeof window !== "undefined") {
    return window.location.href;
  }
  return "";
});
const [loading, setLoading] = useState(false);
const [readyStateHistory, setReadyStateHistory] = useState<string[]>([]);
const [statusCode, setStatusCode] = useState<number | null>(null);
const [statusText, setStatusText] = useState("");
const [headers, setHeaders] = useState("");
const [content, setContent] = useState("");
const [error, setError] = useState("");
```

#### Inicialización de URL

La URL se prellenada con `window.location.href` usando el patrón de inicialización lazy:

```typescript
const [url, setUrl] = useState(() => {
  if (typeof window !== "undefined") {
    return window.location.href;
  }
  return "";
});
```

**Ventajas:**
- Evita problemas de SSR (Server Side Rendering)
- No causa re-renders innecesarios
- Maneja correctamente el ciclo de vida de React

---

### 4.2 XMLHttpRequest: Implementación Completa

#### Código Principal

```typescript
const xhr = new XMLHttpRequest();

xhr.onreadystatechange = () => {
  const stateText = mapReadyState(xhr.readyState);
  setReadyStateHistory((prev) => [...prev, stateText]);

  if (xhr.readyState === 2) {
    const allHeaders = xhr.getAllResponseHeaders();
    setHeaders(allHeaders || "Sin cabeceras");
  }

  if (xhr.readyState === 4) {
    setLoading(false);
    setStatusCode(xhr.status);
    setStatusText(xhr.statusText);

    if (xhr.status >= 200 && xhr.status < 300) {
      setContent(xhr.responseText);
    } else {
      setError(`Error HTTP ${xhr.status}: ${xhr.statusText || "Sin descripción"}`);
    }
  }
};

xhr.onerror = () => {
  setLoading(false);
  setError("Error de red al realizar la petición");
};

const proxyUrl = `/api/lab-js-ajax/proxy?url=${encodeURIComponent(url)}`;
xhr.open("GET", proxyUrl, true);
xhr.send();
```

---

### 4.3 Estados de readyState

**Archivo:** `lib/lab-js-ajax/ajaxStates.ts`

```typescript
export function mapReadyState(readyState: number): string {
  switch (readyState) {
    case 0:
      return "0 - No iniciada";
    case 1:
      return "1 - Cargando (open)";
    case 2:
      return "2 - Cabeceras recibidas";
    case 3:
      return "3 - Descargando (cargando cuerpo)";
    case 4:
      return "4 - Completada";
    default:
      return `${readyState} - Estado desconocido`;
  }
}
```

#### Visualización de Estados

El componente registra **todos los cambios** de estado en un array:

```typescript
setReadyStateHistory((prev) => [...prev, stateText]);
```

**Resultado visual típico:**
```
Estados de la petición:
1. 1 - Cargando (open)
2. 2 - Cabeceras recibidas
3. 3 - Descargando (cargando cuerpo)
4. 4 - Completada
```

---

### 4.4 Captura de Cabeceras HTTP

```typescript
if (xhr.readyState === 2) {
  const allHeaders = xhr.getAllResponseHeaders();
  setHeaders(allHeaders || "Sin cabeceras");
}
```

#### Ejemplo de Cabeceras

```
content-type: application/json; charset=utf-8
cache-control: max-age=3600
etag: "abc123def456"
last-modified: Thu, 14 Nov 2025 12:00:00 GMT
content-length: 1234
```

---

### 4.5 Manejo de Código de Estado

```typescript
setStatusCode(xhr.status);
setStatusText(xhr.statusText);
```

#### Códigos HTTP Comunes

| Código | Texto | Significado |
|--------|-------|-------------|
| 200 | OK | Petición exitosa |
| 404 | Not Found | Recurso no encontrado |
| 500 | Internal Server Error | Error del servidor |
| 403 | Forbidden | Acceso denegado |

---

### 4.6 API Route Proxy

**Archivo:** `app/api/lab-js-ajax/proxy/route.ts`

#### ¿Por qué un Proxy?

Las peticiones AJAX directas desde el navegador a URLs externas pueden fallar por políticas CORS (Cross-Origin Resource Sharing). El proxy resuelve esto:

1. El cliente hace petición a `/api/lab-js-ajax/proxy?url=...`
2. El servidor Next.js hace fetch a la URL externa
3. El servidor devuelve la respuesta al cliente
4. **Ventaja:** No hay problemas de CORS (same-origin)

#### Implementación

```typescript
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get("url");

  if (!url) {
    return new NextResponse("Falta el parámetro 'url'", { status: 400 });
  }

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; Lab-JS-AJAX-Proxy/1.0)",
      },
    });

    const contentType = response.headers.get("content-type") || "text/plain";
    const body = await response.text();

    const headers = new Headers();
    headers.set("Content-Type", contentType);

    const relevantHeaders = [
      "content-type",
      "content-length",
      "cache-control",
      "etag",
      "last-modified",
    ];

    relevantHeaders.forEach((header) => {
      const value = response.headers.get(header);
      if (value) {
        headers.set(header, value);
      }
    });

    return new NextResponse(body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Error desconocido";
    return new NextResponse(`Error al realizar la petición: ${errorMessage}`, {
      status: 500,
    });
  }
}
```

#### Características del Proxy

- ✅ Valida que el parámetro `url` exista
- ✅ Realiza fetch desde el servidor
- ✅ Proxyea status y statusText
- ✅ Copia cabeceras relevantes
- ✅ Maneja errores con status 500
- ✅ User-Agent personalizado

---

## 5. Arquitectura del Proyecto

### 5.1 Separación de Responsabilidades

```
┌─────────────────────────────────────────────────────┐
│                   app/layout.tsx                    │
│              (Layout global + Footer)               │
└─────────────────────────────────────────────────────┘
                         │
         ┌───────────────┴───────────────┐
         │                               │
┌────────▼────────┐            ┌────────▼────────────┐
│   app/page.tsx  │            │ app/lab-js-ajax/    │
│  (Página inicio)│            │      page.tsx       │
└─────────────────┘            └─────────────────────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    │                    │                    │
         ┌──────────▼──────────┐  ┌──────▼──────┐  ┌─────────▼─────────┐
         │  PalindromeCard     │  │ VowelsCards │  │  AjaxInspector    │
         │  NumberCompareCard  │  │             │  │                   │
         └─────────────────────┘  └─────────────┘  └───────────────────┘
                    │                    │                    │
         ┌──────────▼──────────┐  ┌──────▼──────┐  ┌─────────▼─────────┐
         │ lib/palindrome.ts   │  │ lib/vowels  │  │ lib/ajaxStates    │
         │ lib/numbers.ts      │  │    .ts      │  │        .ts        │
         └─────────────────────┘  └─────────────┘  └───────────────────┘
```

### 5.2 Principios Aplicados

#### 1. **Separation of Concerns (SoC)**
- Lógica de negocio en `/lib`
- Componentes UI en `/components`
- API Routes en `/app/api`

#### 2. **Single Responsibility Principle (SRP)**
- Cada función tiene una única responsabilidad
- Cada componente renderiza una única tarjeta/funcionalidad

#### 3. **DRY (Don't Repeat Yourself)**
- Funciones reutilizables para normalización de texto
- Mapeo centralizado de estados AJAX

#### 4. **Composición sobre Herencia**
- Componentes funcionales componibles
- Hooks de React para compartir lógica

---

### 5.3 Flujo de Datos

```
Usuario interactúa
      │
      ▼
Componente UI (useState)
      │
      ▼
Función de /lib (lógica pura)
      │
      ▼
Retorna resultado
      │
      ▼
Componente actualiza estado
      │
      ▼
React re-renderiza UI
```

---

## 6. Implementación Técnica

### 6.1 TypeScript: Tipado Fuerte

#### Ejemplo: Tipos en Funciones

```typescript
// Tipo de retorno específico
export function getMayor(a: number, b: number): "a" | "b" | "igual" {
  // ...
}

// Record para conteo
export function countVowels(frase: string): Record<string, number> {
  // ...
}

// Array de strings
export function getDistinctVowels(frase: string): string[] {
  // ...
}
```

#### Ventajas del Tipado

- ✅ Autocompletado en el IDE
- ✅ Detección de errores en tiempo de compilación
- ✅ Documentación implícita
- ✅ Refactoring seguro

---

### 6.2 Tailwind CSS: Utility-First

#### Patrón de Card Reutilizable

```tsx
<div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
  {/* contenido */}
</div>
```

#### Convenciones de Estilo

| Clase | Propósito |
|-------|-----------|
| `bg-white` | Fondo blanco |
| `rounded-2xl` | Bordes muy redondeados |
| `shadow-sm` | Sombra sutil |
| `border border-slate-200` | Borde gris claro |
| `p-6` | Padding de 1.5rem |

#### Grid Responsivo

```tsx
<div className="grid lg:grid-cols-2 gap-6">
  {/* columnas */}
</div>
```

- **Mobile:** 1 columna
- **Desktop (lg+):** 2 columnas
- **Gap:** Espaciado de 1.5rem entre items

---

### 6.3 React Hooks Utilizados

#### useState

```typescript
const [url, setUrl] = useState("");
const [loading, setLoading] = useState(false);
const [readyStateHistory, setReadyStateHistory] = useState<string[]>([]);
```

**Propósito:** Gestión de estado local en componentes funcionales

#### Lazy Initialization

```typescript
const [url, setUrl] = useState(() => {
  if (typeof window !== "undefined") {
    return window.location.href;
  }
  return "";
});
```

**Propósito:** Evitar ejecución en SSR y optimizar inicialización

---

### 6.4 Normalización de Texto Unicode

#### Problema

JavaScript maneja mal caracteres con acentos en comparaciones:

```javascript
"José" !== "Jose"  // true (son diferentes)
```

#### Solución: NFD + Regex

```typescript
const normalizado = texto
  .normalize("NFD")          // Descompone: "é" → "e" + "́"
  .replace(/[\u0300-\u036f]/g, "");  // Elimina: "́"
```

**Resultado:**
```
"José" → "Jose"
"Café" → "Cafe"
"Año" → "Ano"
```

#### Unicode NFD (Canonical Decomposition)

- **NFD:** Forma Normalizada Descompuesta
- Separa caracteres base de sus modificadores
- Range U+0300 a U+036F contiene diacríticos comunes

---

## 7. Conclusiones

### 7.1 Objetivos Cumplidos

✅ **Todos los ejercicios de JavaScript implementados**
- Palíndromo con normalización completa
- Comparador de números con tipos estrictos
- Extracción de vocales únicas
- Contador completo de vocales

✅ **Módulo AJAX completo**
- XMLHttpRequest (no fetch)
- Historial de estados readyState
- Visualización de cabeceras
- Código y texto de estado HTTP
- Manejo robusto de errores
- API Route proxy funcional

✅ **Arquitectura limpia**
- Separación de lógica y presentación
- Componentes reutilizables
- Tipado fuerte con TypeScript
- Estilos consistentes con Tailwind

### 7.2 Buenas Prácticas Aplicadas

1. **Código limpio y legible**
   - Nombres descriptivos
   - Funciones pequeñas y enfocadas
   - Comentarios cuando es necesario

2. **Componentización**
   - Cada card es un componente independiente
   - Reutilización de patrones

3. **Tipado estático**
   - TypeScript en todo el proyecto
   - Tipos explícitos en funciones

4. **Manejo de errores**
   - Try-catch en operaciones críticas
   - Mensajes descriptivos al usuario
   - Validación de inputs

5. **Accesibilidad**
   - Labels semánticos
   - Contraste de colores adecuado
   - Estados visuales claros

### 7.3 Tecnologías Dominadas

- ✅ Next.js 15 con App Router
- ✅ React 18 con Hooks
- ✅ TypeScript avanzado
- ✅ Tailwind CSS utility-first
- ✅ XMLHttpRequest API nativa
- ✅ API Routes en Next.js
- ✅ Normalización Unicode

### 7.4 Aprendizajes Clave

1. **XMLHttpRequest vs Fetch**
   - XMLHttpRequest permite tracking granular de estados
   - Útil para entender el ciclo de vida completo de peticiones HTTP

2. **Normalización de texto**
   - Crucial para comparaciones correctas en español
   - NFD + regex es el enfoque estándar

3. **Arquitectura escalable**
   - Separar lógica facilita testing
   - Componentes pequeños son más mantenibles

4. **TypeScript en React**
   - Previene errores comunes
   - Mejora experiencia de desarrollo

### 7.5 Posibles Mejoras Futuras

- 🔄 Testing con Jest/Vitest
- 🔄 Storybook para componentes
- 🔄 Internacionalización (i18n)
- 🔄 Modo oscuro
- 🔄 Animaciones con Framer Motion
- 🔄 Persistencia de historial de peticiones

---

## Referencias

- [Next.js Documentation](https://nextjs.org/docs)
- [React Hooks](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [MDN - XMLHttpRequest](https://developer.mozilla.org/es/docs/Web/API/XMLHttpRequest)
- [MDN - Unicode Normalization](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String/normalize)

---

**Documento elaborado por Kevin Echeverri**  
**Proyecto:** Laboratorio JavaScript + AJAX  
**Fecha:** 14 de Noviembre, 2025  
**Versión:** 1.0
