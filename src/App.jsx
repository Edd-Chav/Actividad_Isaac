import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    email: ''
  })

  const [validationStatus, setValidationStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [focusedField, setFocusedField] = useState(null)

  // Función para validar el formulario
  const validateDebitCard = async (e) => {
    e.preventDefault()
    setLoading(true)
    setValidationStatus(null)

    try {
      console.info('🔍 Iniciando validación de tarjeta de débito...')
      console.info('📋 Datos a validar:', formData)

      // Validaciones
      if (!formData.cardholderName.trim()) {
        throw new Error('El nombre del titular es obligatorio')
      }

      if (formData.cardholderName.length < 3) {
        throw new Error('El nombre debe tener al menos 3 caracteres')
      }

      // Validar número de tarjeta (16 dígitos)
      const cardNumberClean = formData.cardNumber.replace(/\s/g, '')
      if (!/^\d{16}$/.test(cardNumberClean)) {
        throw new Error('El número de tarjeta debe contener 16 dígitos')
      }

      // Validar formato de fecha (MM/YY)
      const dateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/
      if (!dateRegex.test(formData.expiryDate)) {
        throw new Error('La fecha de vencimiento debe estar en formato MM/YY')
      }

      // Validar CVV (3 o 4 dígitos)
      if (!/^\d{3,4}$/.test(formData.cvv)) {
        throw new Error('El CVV debe contener 3 o 4 dígitos')
      }

      // Validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error('Por favor ingresa un email válido')
      }

      // Si todo es válido
      console.info('✅ Validación completada exitosamente')
      console.info('💳 Tarjeta validada:', {
        cardholderName: formData.cardholderName,
        cardNumber: `****-****-****-${cardNumberClean.slice(-4)}`,
        expiryDate: formData.expiryDate,
        email: formData.email
      })

      setValidationStatus({
        type: 'success',
        message: '✅ ¡Tarjeta validada exitosamente! Acceso concedido.'
      })

      // Limpiar formulario después de 3 segundos
      setTimeout(() => {
        setFormData({
          cardholderName: '',
          cardNumber: '',
          expiryDate: '',
          cvv: '',
          email: ''
        })
        setValidationStatus(null)
      }, 3000)

    } catch (error) {
      console.error('❌ Error de validación:', error.message)
      setValidationStatus({
        type: 'error',
        message: `❌ Error: ${error.message}`
      })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    let processedValue = value

    // Formatear número de tarjeta (agregar espacios cada 4 dígitos)
    if (name === 'cardNumber') {
      processedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
      processedValue = processedValue.slice(0, 19) // Limitar a 16 dígitos + 3 espacios
    }

    // Formatear fecha (MM/YY)
    if (name === 'expiryDate') {
      processedValue = value.replace(/\D/g, '').slice(0, 4)
      if (processedValue.length >= 2) {
        processedValue = processedValue.slice(0, 2) + '/' + processedValue.slice(2)
      }
    }

    // CVV solo números
    if (name === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4)
    }

    setFormData({
      ...formData,
      [name]: processedValue
    })
  }

  return (
    <div className="app-container">
      <div className="card-container">
        <div className="header">
          <h1>💳 Validador de Tarjeta</h1>
          <p>Sistema de Registro Seguro</p>
        </div>

        <form onSubmit={validateDebitCard} className="form">
          <div className="form-group">
            <label htmlFor="cardholderName">Nombre del Titular</label>
            <input
              id="cardholderName"
              type="text"
              name="cardholderName"
              value={formData.cardholderName}
              onChange={handleInputChange}
              onFocus={() => setFocusedField('cardholderName')}
              onBlur={() => setFocusedField(null)}
              placeholder="Juan Pérez"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="cardNumber">Número de Tarjeta</label>
            <input
              id="cardNumber"
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              onFocus={() => setFocusedField('cardNumber')}
              onBlur={() => setFocusedField(null)}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              className="form-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expiryDate">Fecha de Vencimiento</label>
              <input
                id="expiryDate"
                type="text"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('expiryDate')}
                onBlur={() => setFocusedField(null)}
                placeholder="MM/YY"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                id="cvv"
                type="password"
                name="cvv"
                value={formData.cvv}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('cvv')}
                onBlur={() => setFocusedField(null)}
                placeholder="•••"
                maxLength="4"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="correo@ejemplo.com"
              className="form-input"
            />
          </div>

          <button 
            type="submit" 
            className={`submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? '⏳ Validando...' : '✓ Validar Acceso'}
          </button>
        </form>

        {validationStatus && (
          <div className={`validation-message ${validationStatus.type}`}>
            {validationStatus.message}
          </div>
        )}

        <div className="info-footer">
          <p>💡 <strong>Nota:</strong> Esta es una validación simulada. Abre la consola (F12) para ver los detalles.</p>
        </div>
      </div>
    </div>
  )
}

export default App
