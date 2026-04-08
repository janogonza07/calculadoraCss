document.getElementById('CalculadoraForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const numero1 = parseFloat(document.getElementById('num1').value);
    const numero2 = parseFloat(document.getElementById('num2').value);
    const operacion = document.getElementById('operacion').value;
    const displayResultado = document.getElementById('resultado');

    let resultado;

    switch (operacion) {
        case 'suma':
            resultado = numero1 + numero2; // Corregido: antes decía num1
            break;
        case 'resta':
            resultado = numero1 - numero2;
            break;
        case 'multiplicacion':
            resultado = numero1 * numero2;
            break;
        case 'division':
            resultado = numero2 !== 0 ? (numero1 / numero2).toFixed(2) : 'Error: División por cero';
            break;
        default:
            resultado = 'Operación no válida';
    }

    // Efecto visual: Reinicia la animación y muestra el texto
    displayResultado.classList.remove('show-result');
    void displayResultado.offsetWidth; // Truco para reiniciar la animación CSS
    
    displayResultado.textContent = `Resultado: ${resultado}`;
    displayResultado.classList.add('show-result');
});