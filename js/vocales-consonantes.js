
// 1. Selección de elementos del DOM
const input = document.getElementById('texto');
const btnCalcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

// 2. Función lógica principal (el proceso)
const contarVocalesYConsonantes = (cadena = "") => {
  if (!cadena) return "Por favor, ingresa un texto válido.";

  let vocales = 0,
      consonantes = 0;

  const textoLimpio = cadena.toLowerCase();

  for (let letra of textoLimpio) {
    if (/[aeiouáéíóúü]/.test(letra)) {
      vocales++;
    } else if (/[b-df-hj-np-tv-z]/.test(letra)) {
      consonantes++;
    }
  }

  return `Vocales: ${vocales}, Consonantes: ${consonantes}`;
};

// 3. Definición de la acción separada
const miAccion = () => {
  const texto = input.value;
  resultado.textContent = contarVocalesYConsonantes(texto);
};

// 4. Asignación al evento (sin paréntesis)
btnCalcular.addEventListener("click", miAccion);
