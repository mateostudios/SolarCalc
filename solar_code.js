document.addEventListener("DOMContentLoaded", () => {
    // Referencias a las vistas (Formulario y Resultados)
    const solarForm = document.getElementById("solar-form");
    const resultsView = document.getElementById("results-view");

    // Referencias a los botones
    const btnCalcular = document.getElementById("btn-calcular");
    const btnModificar = document.getElementById("btn-modificar");
    const btnNuevo = document.getElementById("btn-nuevo");

    // Clave para guardar datos en memoria del navegador
    const STORAGE_KEY = "solarcalc_datos_guardados";

    // =========================================================
    // 1. FUNCIÓN PARA CAPTURAR TODAS LAS VARIABLES DEL FORMULARIO
    // =========================================================
    function obtenerVariables() {
        const datos = {};

        // Capturar los 20 inputs de texto (var1 a var20)
        for (let i = 1; i <= 20; i++) {
            const id = `var${i}`;
            const valorTexto = document.getElementById(id).value.trim();
            // Si es un número válido lo guarda como Number, si no, como texto (o 0 si está vacío)
            const numero = parseFloat(valorTexto.replace(",", "."));
            datos[id] = isNaN(numero) ? valorTexto : numero;
            datos[`${id}_raw`] = valorTexto; // Conserva el texto original para restaurar tal cual
        }

        // Capturar los 10 selects (sel1 a sel10)
        for (let i = 1; i <= 10; i++) {
            const id = `sel${i}`;
            datos[id] = document.getElementById(id).value;
        }

        // Capturar los 5 checkboxes (chk1 a chk5) -> devuelve true o false
        for (let i = 1; i <= 5; i++) {
            const id = `chk${i}`;
            datos[id] = document.getElementById(id).checked;
        }

        return datos;
    }

    // =========================================================
    // 2. FUNCIÓN PARA RESTAURAR LOS DATOS EN LOS INPUTS
    // =========================================================
    function restaurarVariables(datos) {
        if (!datos) return;

        for (let i = 1; i <= 20; i++) {
            const id = `var${i}`;
            if (datos[`${id}_raw`] !== undefined) {
                document.getElementById(id).value = datos[`${id}_raw`];
            }
        }

        for (let i = 1; i <= 10; i++) {
            const id = `sel${i}`;
            if (datos[id] !== undefined) {
                document.getElementById(id).value = datos[id];
            }
        }

        for (let i = 1; i <= 5; i++) {
            const id = `chk${i}`;
            if (datos[id] !== undefined) {
                document.getElementById(id).checked = datos[id];
            }
        }
    }

    // =========================================================
    // 3. FUNCIÓN PRINCIPAL DE CÁLCULO (ACÁ VAN TUS FÓRMULAS)
    // =========================================================
    function ejecutarCalculos(datos) {
        /* 
           A partir de acá tenés disponibles todas tus variables:
           - Texto/Números: datos.var1, datos.var2, ..., datos.var20
           - Selecciones:   datos.sel1, datos.sel2, ..., datos.sel10
           - Checkboxes:    datos.chk1, datos.chk2, ..., datos.chk5 (true / false)
        */

        // --- EJEMPLO DE FÓRMULAS (Reemplazar luego por las reales) ---
        const v1 = Number(datos.var1) || 0;
        const v2 = Number(datos.var2) || 0;
        const factorCheckbox = datos.chk1 ? 1.15 : 1;

        const resultado1 = (v1 * v2 * factorCheckbox).toFixed(2);
        const resultado2 = (v1 + v2).toFixed(2);
        const resultado3 = datos.sel1 || "Sin seleccionar";
        const resultado4 = datos.chk1 ? "Activado" : "Desactivado";

        // Mostrar resultados en pantalla
        document.getElementById("res1").textContent = resultado1;
        document.getElementById("res2").textContent = resultado2;
        document.getElementById("res3").textContent = resultado3;
        document.getElementById("res4").textContent = resultado4;
    }

    // =========================================================
    // 4. NAVEGACIÓN ENTRE VISTAS Y EVENTOS DE BOTONES
    // =========================================================
    function mostrarResultados() {
        solarForm.style.display = "none";
        resultsView.style.display = "flex";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function mostrarFormulario() {
        resultsView.style.display = "none";
        solarForm.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Botón CALCULAR: guarda datos, calcula y pasa a la vista de resultados
    btnCalcular.addEventListener("click", () => {
        const datosActuales = obtenerVariables();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(datosActuales));
        ejecutarCalculos(datosActuales);
        mostrarResultados();
    });

    // Botón DERECHO (Modificar datos): vuelve al formulario manteniendo todo cargado
    btnModificar.addEventListener("click", () => {
        const datosGuardados = JSON.parse(localStorage.getItem(STORAGE_KEY));
        restaurarVariables(datosGuardados);
        mostrarFormulario();
    });

    // Botón IZQUIERDO (Calcular de cero): borra memoria, limpia inputs y vuelve al inicio
    btnNuevo.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        solarForm.reset();
        mostrarFormulario();
    });
});