document.addEventListener("DOMContentLoaded", function() {
    const checkbox = document.getElementById("stop");
    const list = document.querySelector("ul");
    let intervalId;
  
    function moveFirstElementToEnd() {
      const firstElement = list.firstElementChild;
      list.removeChild(firstElement);
      list.appendChild(firstElement);
    }
  
    function startMovingElements() {
      intervalId = setInterval(moveFirstElementToEnd, 3000);
    }
  
    function stopMovingElements() {
      clearInterval(intervalId);
    }
  
    checkbox.addEventListener("change", function() {
      if (checkbox.checked) {
        stopMovingElements();
      } else {
        startMovingElements();
      }
    });
  
    if (!checkbox.checked) {
      startMovingElements();
    }
  });
  