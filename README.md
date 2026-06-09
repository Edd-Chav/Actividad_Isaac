# 💳 Validador de Tarjeta de Débito

Un proyecto React moderno con validación de tarjeta de débito simulada, diseñado como un sistema de acceso con interfaz hermosa y funcionalidad completa de console logging.

## 🚀 Características

- ✅ **Validación Simulada**: No realiza peticiones reales, solo simula validaciones
- 🎨 **Interfaz Hermosa**: Diseño moderno con gradientes, sombras y animaciones suaves
- 📝 **Console Logging**: Utiliza `console.info()` y `console.error()` para debug
- 🛡️ **Try-Catch**: Manejo completo de errores con try-catch
- 📱 **Responsive**: Se adapta a cualquier tamaño de pantalla
- ✨ **Animaciones**: Efectos visuales smooth y profesionales

## 📋 Campos del Formulario

1. **Nombre del Titular**: Mínimo 3 caracteres
2. **Número de Tarjeta**: 16 dígitos (formateado automáticamente con espacios)
3. **Fecha de Vencimiento**: Formato MM/YY (formateado automáticamente)
4. **CVV**: 3 o 4 dígitos (oculto por seguridad)
5. **Email**: Email válido

## 🔍 Validaciones

El formulario valida:
- ✓ Nombre no vacío y mínimo 3 caracteres
- ✓ Número de tarjeta con exactamente 16 dígitos
- ✓ Fecha en formato MM/YY
- ✓ CVV de 3 o 4 dígitos
- ✓ Email válido

## 🔧 Console Output

### Validación Exitosa
```
🔍 Iniciando validación de tarjeta de débito...
📋 Datos a validar: { cardholderName, cardNumber, expiryDate, cvv, email }
✅ Validación completada exitosamente
💳 Tarjeta validada: { ... datos enmascarados ... }
```

### Error de Validación
```
❌ Error de validación: [Mensaje del error específico]
```

## 💻 Cómo Usar

1. **Instalar dependencias** (ya instaladas):
```bash
npm install
```

2. **El servidor ya está ejecutándose en**:
```
http://localhost:5173/
```

3. **Abrir consola del navegador**:
Presiona `F12` o `Ctrl+Shift+I` (Windows/Linux) / `Cmd+Option+I` (Mac)

4. **Probar validación**:
- Completa el formulario con datos válidos
- Haz clic en "Validar Acceso"
- Observa los mensajes en la consola

## 📂 Estructura del Proyecto

```
├── src/
│   ├── App.jsx          # Componente principal con lógica de validación
│   ├── App.css          # Estilos personalizados
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── package.json         # Dependencias
├── vite.config.js       # Configuración de Vite
└── README.md            # Este archivo
```

## 🎯 Ejemplo de Datos Válidos

```
Nombre del Titular: Juan Pérez García
Número de Tarjeta: 4532 1234 5678 9012
Fecha de Vencimiento: 12/26
CVV: 123
Email: juan.perez@example.com
```

## 🔐 Nota Importante

⚠️ **Esta es una validación SIMULADA**. No envía datos reales a servidores. Es solo para propósitos educativos/demostración.

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework JavaScript
- **Vite**: Build tool rápido
- **CSS Moderno**: Gradientes, animaciones y flexbox
- **JavaScript ES6+**: Features modernos

## 📝 Ejemplo de Código

La validación utiliza try-catch para manejar errores:

```javascript
const validateDebitCard = async (e) => {
  e.preventDefault()
  setLoading(true)
  
  try {
    console.info('🔍 Iniciando validación...')
    
    if (!formData.cardholderName.trim()) {
      throw new Error('El nombre del titular es obligatorio')
    }
    
    console.info('✅ Validación completada exitosamente')
  } catch (error) {
    console.error('❌ Error de validación:', error.message)
  } finally {
    setLoading(false)
  }
}
```

## 📞 Soporte

Para reportar bugs o sugerencias, abre un issue en el repositorio.

---

**Versión**: 1.0.0  
**Última actualización**: Junio 2026  
**Estado**: ✅ Funcional y ejecutándose en localhost:5173
