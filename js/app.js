// ===================================
// CALCULADORA
// ===================================
function calcular(operacion) {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(num1) || isNaN(num2)) {
    resultado.textContent = 'Por favor ingresa dos numeros';
    resultado.style.color = 'red';
    return;
  }

  let respuesta, simbolo;
  switch (operacion) {
    case '+': respuesta = num1 + num2; simbolo = '+'; break;
    case '-': respuesta = num1 - num2; simbolo = '-'; break;
    case '*': respuesta = num1 * num2; simbolo = 'x'; break;
    case '/':
      if (num2 === 0) { resultado.textContent = 'No se puede dividir entre cero'; resultado.style.color = 'red'; return; }
      respuesta = (num1 / num2).toFixed(2); simbolo = '/'; break;
  }
  resultado.textContent = num1 + ' ' + simbolo + ' ' + num2 + ' = ' + respuesta;
  resultado.style.color = '#667eea';
}

// ===================================
// LISTA DE TAREAS
// ===================================
function agregarTarea() {
  const input = document.getElementById('nueva-tarea');
  const lista = document.getElementById('lista');
  const texto = input.value.trim();
  if (texto === '') { alert('Escribe una tarea primero'); return; }

  const li = document.createElement('li');
  li.innerHTML = '<span onclick="this.parentElement.classList.toggle(\'hecho\')" style="cursor:pointer">✅ ' + texto + '</span><button onclick="this.parentElement.remove()">🗑️ Eliminar</button>';
  lista.appendChild(li);
  input.value = '';
  input.focus();
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('nueva-tarea').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') agregarTarea();
  });
});

// ===================================
// CAMBIAR COLOR DE FONDO
// ===================================
function cambiarColor(color) {
  document.body.style.background = 'linear-gradient(135deg, ' + color + ' 0%, #764ba2 100%)';
}
