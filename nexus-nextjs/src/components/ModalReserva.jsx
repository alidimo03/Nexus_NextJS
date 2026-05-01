'use client'

import Link from 'next/link';

const ModalReserva = ({ mesa, datosReserva, onClose, onConfirmar }) => {
  // Eliminamos la lógica de isOpen porque Coworking.jsx ya controla 
  // la visibilidad con {modalVisible && ...}

  return (
    <div className="modal" style={styles.overlay}>
      <div className="modal-content" style={styles.modalContent}>
        <span className="close" onClick={onClose} style={styles.closeX}>&times;</span>
        
        {datosReserva ? (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ color: '#D97B59' }}>¡Espacio Reservado!</h2>
            <p>Has reservado la <strong>{mesa}</strong></p>
            <div style={styles.ticket}>
              <p>🕒 Hora confirmada:</p>
              <h1 style={{ margin: '10px 0' }}>{datosReserva.hora}</h1>
            </div>
            <p className="info_cursiva">Presenta este ticket al llegar al centro.</p>
            <button onClick={onClose} style={styles.btnCerrar}>Entendido</button>
          </div>
        ) : (
          <div>
            <h2>Reservar: {mesa}</h2>
            <p>Selecciona la hora de entrada:</p>
            <form 
              onSubmit={(e) => {
                onConfirmar(e); 
                // No hace falta onClose() aquí si onConfirmar ya actualiza el estado
              }} 
              style={styles.form}
            >
              <input type="time" name="hora" required style={styles.input} />
              <button type="submit" style={styles.btnConfirmar}>Confirmar Reserva</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    zIndex: 1000
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    position: 'relative',
    width: '90%',
    maxWidth: '400px'
  },
  closeX: {
    position: 'absolute',
    top: '10px', right: '15px',
    fontSize: '25px', cursor: 'pointer'
  },
  ticket: {
    backgroundColor: '#fdf2f0',
    border: '2px dashed #D97B59',
    padding: '20px',
    borderRadius: '10px',
    margin: '20px 0'
  },
  form: { 
    display: 'flex', 
    flexDirection: 'column',
    gap: '15px', 
    marginTop: '15px' 
  },
  input: { 
    padding: '10px', 
    fontSize: '1.1rem', 
    borderRadius: '5px', 
    border: '1px solid #ddd' 
  },
  btnConfirmar: { 
    backgroundColor: '#0D0D0D', 
    color: 'white', 
    padding: '12px', 
    border: 'none', 
    borderRadius: '5px', 
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  btnCerrar: {
    marginTop: '10px',
    padding: '10px 20px',
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
};

export default ModalReserva;