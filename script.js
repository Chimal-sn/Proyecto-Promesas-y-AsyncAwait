const mesasDisponibles = 5;

function verificarDisponibilidad(mesasSolicitadas) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (mesasDisponibles >= mesasSolicitadas) {
                resolve(`Mesas disponibles: ${mesasDisponibles}`);
            } else {
                reject(`No hay mesas disponibles`);
            }
        }, 2000);  // Simula un retraso en la verificación (2 segundos)
    });
}

function enviarConfirmacionReserva(nombreCliente) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve(`Correo enviado a ${nombreCliente}`);
            } else {
                reject(`Error al enviar correo a ${nombreCliente}`);
            }
        }, 1500);
    });
}

// Función principal para manejar una reserva
async function hacerReserva(nombreCliente, mesasSolicitadas) {
    try {
        console.log("Verificando disponibilidad de mesas...");
        const disponibilidad = await verificarDisponibilidad(mesasSolicitadas);
        console.log(disponibilidad);
        const confirmacion = await enviarConfirmacionReserva(nombreCliente);
        console.log(confirmacion);
    } catch (error) {
        console.log("Error:", error);
    }
}

hacerReserva("Juan Pérez", 6);