document.addEventListener('DOMContentLoaded', function() {
    const numberForm = document.getElementById('numberForm');
    const resultDiv = document.getElementById('result');
  
    numberForm.addEventListener('submit', function(event) {
      event.preventDefault();
  
      const numberInput = document.getElementById('numberInput');
      const orderRadios = document.querySelectorAll('input[name="order"]');
      const selectedOrder = Array.from(orderRadios).find(radio => radio.checked);
  
      const numbers = numberInput.value.split(';').map(Number);
  
      if (!numbers.every(Number.isInteger)) {
        resultDiv.textContent = 'Date invalide';
        return;
      }
  
      if (selectedOrder.value === 'asc') {
        numbers.sort((a, b) => a - b);
      } else if (selectedOrder.value === 'desc') {
        numbers.sort((a, b) => b - a);
      }
  
      resultDiv.textContent = numbers.join('; ');
    });
  });
  