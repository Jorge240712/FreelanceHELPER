/**
 * 🎯 REGLAS DE ORO: Funciones Puras
 */

// 1. Costo Base sin recargos
const calcularCostoBase = (horas, precioPorHora) => horas * precioPorHora;

// 2. Recargo según nivel de urgencia
const aplicarRecargoUrgencia = (costoBase, urgencia) => costoBase * urgencia;

// 3. Formateador profesional de dinero (Soporta ARS)
const formatearPresupuesto = (monto, moneda) => {
    return new Intl.NumberFormat(moneda === 'ARS' ? 'es-AR' : 'en-US', {
        style: 'currency',
        currency: moneda,
        maximumFractionDigits: 0
    }).format(monto);
};

// Función Maestra: Lógica de Negocio
const realizarCalculos = (h, p, u) => {
    const base = calcularCostoBase(h, p);
    const recargo = aplicarRecargoUrgencia(base, u);
    const subtotal = base + recargo;
    const iva = subtotal * 0.19;
    const totalFinal = subtotal + iva;

    return { base, recargo, iva, totalFinal, neto: subtotal };
};

/**
 * 🎮 INTERFAZ (DOM Handler)
 * No hay variables globales, toda la ejecución vive aquí.
 */

document.getElementById("calcular").addEventListener("click", () => {
    // Captura de datos
    const horas = Number(document.getElementById("horas").value);
    const precio = Number(document.getElementById("precio").value);
    const urgencia = Number(document.getElementById("urgencia").value);
    const moneda = document.getElementById("moneda").value;

    // Validación
    if (horas <= 0 || precio <= 0) return alert("Por favor, ingresa montos válidos.");

    // Procesamiento (Lógica Pura)
    const resultados = realizarCalculos(horas, precio, urgencia);

    // Renderizado (UI)
    document.getElementById("base").innerText = formatearPresupuesto(resultados.base, moneda);
    document.getElementById("recargo").innerText = formatearPresupuesto(resultados.recargo, moneda);
    document.getElementById("iva").innerText = formatearPresupuesto(resultados.iva, moneda);
    document.getElementById("total").innerText = formatearPresupuesto(resultados.totalFinal, moneda);
    document.getElementById("ganancia").innerText = formatearPresupuesto(resultados.neto, moneda);

    // Scroll suave aesthetic
    document.getElementById("resultados").scrollIntoView({ behavior: 'smooth' });
});

/**
 * 💡 BONUS: Exportar como texto
 */
document.getElementById("exportar").addEventListener("click", () => {
    const total = document.getElementById("total").innerText;
    const neto = document.getElementById("ganancia").innerText;
    const mensaje = `Cotización Freelance Helper:\nTotal: ${total}\nGanancia Neta (sin IVA): ${neto}\nGenerado profesionalmente ✨`;
    
    navigator.clipboard.writeText(mensaje);
    alert("¡Resumen copiado! Listo para enviar por WhatsApp.");
});