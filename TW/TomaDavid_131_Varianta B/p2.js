document.addEventListener('DOMContentLoaded', function() {
    const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
  
    function generateRandomColor() {
      const randomIndex = Math.floor(Math.random() * colors.length);
      return colors[randomIndex];
    }
  
    function createDiv(event) {
      const key = event.key;
  
      if (key >= '0' && key <= '9') {
        const div = document.createElement('div');
        div.classList.add('square');
        div.style.backgroundColor = generateRandomColor();
        div.textContent = key;
  
        div.addEventListener('click', function() {
          const divsWithSameContent = document.querySelectorAll('.square');
  
          divsWithSameContent.forEach(function(div) {
            if (div.textContent === key) {
              div.classList.add('click');
            }
          });
        });
  
        document.body.appendChild(div);
      }
    }
  
    document.addEventListener('keypress', createDiv);
    document.addEventListener('click', function(event) {
      if (!event.target.classList.contains('square')) {
        const divsToRemove = document.querySelectorAll('.click');
  
        divsToRemove.forEach(function(div) {
          div.remove();
        });
      }
    });
  });
  