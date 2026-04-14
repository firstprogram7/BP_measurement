const btn = document.getElementById("submit-btn");

btn.addEventListener("click", (e) => {
  e.preventDefault();

  const high = +document.getElementById("high").value;
  const low = +document.getElementById("low").value;
  const resultElement = document.querySelector(".result"); // Selected the H3
  const showModal = document.getElementById("modal");
  const clearBtn = document.getElementById("clear-btn");
  const resetBtn = document.getElementById("reset-btn");

  if (high <= 0 || low <= 0) {
    alert("Please enter valid numbers");
    return;
  }

  // Create a variable to hold the message
  let message = "";
  let modalColor = "";
  if (high >= 180 || low >= 120) {
    message = "CRISIS: Seek medical help immediately! 🚨";
    modalColor = "#ef233c";
  } else if (high >= 140 || low >= 90) {
    message = "Stage 2 Hypertension 🚨";
    modalColor = "#ef233c";
  } else if (high >= 130 || low >= 80) {
    message = "Stage 1 Hypertension ⚠︎";
    modalColor = "#ef233c";
  } else if (high >= 120 && low < 80) {
    message = "Elevated Blood Pressure ❗";
    modalColor = "#f6aa1c";
  } else if (high < 120 && low < 80) {
    message = "Normal Blood Pressure ⭐";
    modalColor = "#7ae582";
  } else {
    message = "Stage 1 Hypertension (Diastolic focus)";
    modalColor = "#ef233c";
  }

  // 1. Put the message into the HTML element
  resultElement.textContent = message;

  // 2. Now show the modal
  showModal.classList.add("active");
  clearBtn.addEventListener("click", () => {
    showModal.classList.remove("active");
  });
  // 3. Reset the input values
  resetBtn.addEventListener("click", () => {
    document.getElementById("high").value = "";
    document.getElementById("low").value = "";
  });
  // 4. Update modal color
  showModal.style.backgroundColor = modalColor;
});
