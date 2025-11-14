# Laboratorio JavaScript + AJAX

**Autor:** Kevin Echeverri
**Tecnologías:** Next.js 16.0.3, React, TypeScript, Tailwind CSS
**Fecha:** Noviembre 2025

## 📋 Descripción

Este proyecto es un laboratorio interactivo que implementa ejercicios de JavaScript puro y un módulo de inspección AJAX usando XMLHttpRequest. Está construido con Next.js 16 utilizando App Router y estilizado con Tailwind CSS.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Compilar para producción
pnpm build

# Ejecutar en producción
pnpm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
app/
├── layout.tsx              # Layout principal con footer
├── globals.css             # Estilos globales de Tailwind
├── page.tsx                # Página de inicio
├── lab-js-ajax/
│   └── page.tsx            # Página principal del laboratorio
└── api/
    └── lab-js-ajax/
        └── proxy/
            └── route.ts    # API Route proxy para peticiones AJAX

components/
├── Footer.tsx              # Componente de footer
└── lab-js-ajax/
    ├── PalindromeCard.tsx      # Ejercicio 1: Palíndromo
    ├── NumberCompareCard.tsx   # Ejercicio 2: Comparar números
    ├── VowelsListCard.tsx      # Ejercicio 3: Mostrar vocales
    ├── VowelsCountCard.tsx     # Ejercicio 4: Contar vocales
    └── AjaxInspector.tsx       # Módulo AJAX completo

lib/
└── lab-js-ajax/
    ├── palindrome.ts       # Lógica de palíndromo
    ├── numbers.ts          # Lógica de comparación
    ├── vowels.ts           # Lógica de vocales
    └── ajaxStates.ts       # Mapeo de estados AJAX
```

## 🎯 Ejercicios Implementados

### 1. Detector de Palíndromos

**Ubicación:** `components/lab-js-ajax/PalindromeCard.tsx`
**Lógica:** `lib/lab-js-ajax/palindrome.ts`

Detecta si una cadena es un palíndromo. Características:

- Normalización de acentos usando `normalize("NFD")`
- Eliminación de caracteres especiales
- Conversión a minúsculas
- Comparación con su reverso

**Ejemplo:**

```typescript
esPalindromo("Anita lava la tina") // true
esPalindromo("Reconocer") // true
```

### 2. Comparador de Números

**Ubicación:** `components/lab-js-ajax/NumberCompareCard.tsx`
**Lógica:** `lib/lab-js-ajax/numbers.ts`

Pide dos números y muestra cuál es el mayor o si son iguales.

**Función:**

```typescript
getMayor(5, 10) // "b"
getMayor(10, 5) // "a"
getMayor(5, 5) // "igual"
```

### 3. Mostrar Vocales Únicas

**Ubicación:** `components/lab-js-ajax/VowelsListCard.tsx`
**Lógica:** `lib/lab-js-ajax/vowels.ts`

Muestra las vocales distintas que aparecen en una frase.

**Ejemplo:**

```typescript
getDistinctVowels("Hola mundo") // ["a", "o", "u"]
```

### 4. Contador de Vocales

**Ubicación:** `components/lab-js-ajax/VowelsCountCard.tsx`
**Lógica:** `lib/lab-js-ajax/vowels.ts`

Cuenta cuántas veces aparece cada vocal en una frase.

**Ejemplo:**

```typescript
countVowels("Hola mundo")
// { a: 1, e: 0, i: 0, o: 2, u: 1 }
```

## 🌐 Módulo AJAX

### Inspector AJAX con XMLHttpRequest

**Ubicación:** `components/lab-js-ajax/AjaxInspector.tsx`

Módulo completo para inspeccionar peticiones AJAX que incluye:

#### Características Implementadas

1. **Input de URL Prellenada**
   - Se inicializa automáticamente con `window.location.href`
   - Permite ingresar cualquier URL válida

2. **Estados de la Petición (readyState)**
   - Registra y muestra todos los cambios de estado
   - Mapeo descriptivo en español:
     - 0 - No iniciada
     - 1 - Cargando (open)
     - 2 - Cabeceras recibidas
     - 3 - Descargando (cargando cuerpo)
     - 4 - Completada

3. **Visualización del Contenido**
   - Muestra el cuerpo completo de la respuesta
   - Formateado en bloque `<pre>` con scroll

4. **Cabeceras HTTP**
   - Obtiene todas las cabeceras con `getAllResponseHeaders()`
   - Muestra en formato legible

5. **Código y Texto de Estado**
   - Código HTTP (200, 404, 500, etc.)
   - Texto descriptivo del estado (OK, Not Found, etc.)

6. **Manejo de Errores**
   - Captura errores de red
   - Manejo de excepciones
   - Mensajes descriptivos

### API Route Proxy

**Ubicación:** `app/api/lab-js-ajax/proxy/route.ts`

Endpoint que actúa como proxy para evitar problemas de CORS:

```typescript
GET /api/lab-js-ajax/proxy?url=https://ejemplo.com
```

**Funcionalidad:**

- Recibe la URL como query parameter
- Realiza el fetch en el servidor
- Proxyea el status, statusText y headers
- Devuelve el contenido tal cual
- Manejo de errores con status 500

## 🎨 Diseño y Estilos

- **Framework CSS:** Tailwind CSS
- **Componentes:** Cards con bordes redondeados, sombras y padding consistente
- **Layout:** Grid responsivo de 2 columnas en desktop
- **Colores:** Paleta slate/blue para consistencia visual
- **Tipografía:** Sistema de fuentes por defecto optimizado

## 🛠️ Tecnologías

- **Next.js 16.0.3** - Framework React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de estilos utility-first
- **XMLHttpRequest** - API nativa para peticiones AJAX (no fetch)

## 📝 Notas Técnicas

### Normalización de Texto

Para detectar palíndromos y vocales, se usa:

```typescript
texto
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
```

Esto convierte "José" → "jose" eliminando tildes y diacríticos.

### Estados de Cliente

Todos los componentes del laboratorio usan la directiva `"use client"` para:

- Gestión de estado con `useState`
- Interacción con APIs del navegador
- Manejo de eventos de usuario

### Arquitectura Limpia

- **Lógica separada:** Funciones puras en `/lib`
- **Componentes reutilizables:** UI desacoplada en `/components`
- **API Routes:** Backend en `/app/api`

## 📦 Comandos Disponibles

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Compilar para producción
pnpm start        # Ejecutar build de producción
pnpm lint         # Ejecutar ESLint
```

## 🔗 Enlaces Útiles

- [Documentación de Next.js](https://nextjs.org/docs)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
- [MDN - XMLHttpRequest](https://developer.mozilla.org/es/docs/Web/API/XMLHttpRequest)

---

**Desarrollado por Kevin Echeverri** © 2025
