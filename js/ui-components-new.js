/* Componentes UI - Funciones para renderizar componentes */

class UIComponents {
    // Crear tarjeta de jugador
    static crearTarjetaJugador(jugador) {
        const estadisticas = dataManager.getEstadisticasJugador(jugador.id);
        const statActual = estadisticas.length > 0 ? estadisticas[0] : null;

        let statsHTML = '';
        if (statActual) {
            statsHTML = `
                <div class="player-info-item" style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #eee;">
                    <span class="player-info-label">PPG (${statActual.temporada}):</span>
                    <span style="color: #1f41bf; font-weight: bold;">${statActual.ppg}</span>
                </div>
            `;
        }

        return `
            <div class="player-card fade-in" onclick="mostrarDetallesJugador(${jugador.id})">
                <h3>${jugador.nombre}</h3>
                <div class="player-info">
                    <div class="player-info-item">
                        <span class="player-info-label">Equipo:</span>
                        <span>${jugador.equipo}</span>
                    </div>
                    <div class="player-info-item">
                        <span class="player-info-label">Posición:</span>
                        <span>${jugador.posicion}</span>
                    </div>
                    <div class="player-info-item">
                        <span class="player-info-label">Número:</span>
                        <span>#${jugador.numero}</span>
                    </div>
                    <div class="player-info-item">
                        <span class="player-info-label">Altura:</span>
                        <span>${jugador.altura}</span>
                    </div>
                    <div class="player-info-item">
                        <span class="player-info-label">País:</span>
                        <span>${jugador.pais}</span>
                    </div>
                    ${statsHTML}
                </div>
            </div>
        `;
    }

    // Crear tarjeta de curiosidad
    static crearTarjetaCuriosidad(curiosidad) {
        return `
            <div class="curiosity-card fade-in">
                <h3>${curiosidad.titulo}</h3>
                <p>${curiosidad.descripcion}</p>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">📅 ${curiosidad.fecha}</p>
            </div>
        `;
    }

    // Crear elemento de récord
    static crearElementoRecord(record) {
        return `
            <div class="record-item fade-in">
                <div style="display: flex; align-items: flex-start; gap: 15px;">
                    <div class="record-rank">#${record.posicion}</div>
                    <div class="record-player" style="flex: 1;">
                        <h4>${record.jugador}</h4>
                        <p style="font-size: 12px; color: #999;">${record.equipo} • ${record.periodo}</p>
                    </div>
                    <div class="record-value">${record.valor.toLocaleString()}</div>
                </div>
            </div>
        `;
    }
}

// Limpiar elemento
function limpiarElemento(selector) {
    const elemento = document.querySelector(selector);
    if (elemento) {
        elemento.innerHTML = '';
    }
}

// Mostrar mensaje vacío
function mostrarEstadoVacio(selector, mensaje) {
    limpiarElemento(selector);
    const elemento = document.querySelector(selector);
    if (elemento) {
        elemento.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <h3>${mensaje}</h3>
                <p>Intenta con otros filtros o búsqueda</p>
            </div>
        `;
    }
}

// Mostrar cargando
function mostrarCargando(selector) {
    limpiarElemento(selector);
    const elemento = document.querySelector(selector);
    if (elemento) {
        elemento.innerHTML = '<div class="spinner"></div>';
    }
}

