import React from 'react'

const CardAlias = ({ datos = {}, colors = {} }) => {
  const {
    nombre = '',
    alias = '',
    cvu = ''
  } = datos || {}

  const { cardbody = '' } = colors || {}

  const copyAlias = async (e) => {
    e.preventDefault()
    if (!alias) return

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(alias)
      } else {
        const ta = document.createElement('textarea')
        ta.value = alias
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }

      alert(`Alias copiado: ${alias}`)
    } catch (err) {
      console.error(err)
      alert('No fue posible copiar el alias')
    }
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-5">
          <div className="card mb-4 shadow-lg">
            <div
              className="card-body"
              style={cardbody ? { backgroundColor: cardbody } : undefined}
            >
              <h5 className="card-title text-center mb-4">
                Datos para transferencia
              </h5>

              <p className="mb-2">
                <strong>Nombre:</strong><br />
                <span className="text-break">{nombre}</span>
              </p>

              <p className="mb-2">
                <strong>CVU:</strong><br />
                <span className="text-break">{cvu}</span>
              </p>

              <p className="mb-4">
                <strong>Alias:</strong><br />
                <span className="text-break">{alias}</span>
              </p>

              <div className="d-grid">
                <button
                  onClick={copyAlias}
                  className="btn btn-primary"
                >
                  Copiar alias
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardAlias