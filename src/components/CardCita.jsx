
const CardCita = ({ citas, eliminarCita }) => {

  return (
    <div className="card text-center my-4">
      <div className="card-header">
        {citas.length === 0 ? (
          <p>No hay citas</p>
        ) : (
          <p>Administra las citas aquí</p>
        )}
      </div>
      <div className="card-body bg-info-subtle d-flex flex-wrap justify-content-center">
        {citas.map((cita) => (
          <div key={cita.id} className="card my-3 mx-2" style={{ minWidth: '300px', maxWidth: '300px' }}>
            {/* Card Header para la imagen y nombres */}
            <div className="card-header d-flex align-items-center">
              <img
                src="https://svgsilh.com/png-512/1084899.png" // URL de la huella de perro
                alt="perro avatar"
                className="img-fluid rounded-5 me-3"
                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
              />
              <div>
                <h6 className="card-title text-dark mb-0">Mascota: {cita.nombreMascota}</h6>
                <p className="card-text text-secondary mb-0">Dueño: {cita.nombreDueno}</p>
              </div>
            </div>
            <div className="card-body bg-info-subtle text-start">
              <p className="card-text mb-1"><strong>Fecha:</strong> {cita.fecha}</p>
              <p className="card-text mb-1"><strong>Hora:</strong> {cita.hora}</p>
              <p className="card-text mb-1"><strong>Síntomas:</strong> {cita.sintomas}</p>
            </div>

            {/* Card Footer para el botón de borrar */}
            <div className="card-footer">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => eliminarCita(cita.id)}
              >
                Borrar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardCita;