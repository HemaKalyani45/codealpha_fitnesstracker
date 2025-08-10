  
    const loginForm = document.getElementById("login-form");
    const loginContainer = document.getElementById("login-container");
    const mainContainer = document.getElementById("main-container");

    // Check login status on load
    // if (localStorage.getItem("loggedIn") === "true") {
    //   loginContainer.classList.add("d-none");
    //   mainContainer.classList.remove("d-none");
    // }

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
      const loginSuccessMsg = document.getElementById("login-success-msg");

      if (username !== "" && password !== "") {
        loginSuccessMsg.classList.remove("d-none");
        localStorage.setItem("loggedIn", "true"); // remember login
        setTimeout(() => {
          loginContainer.classList.add("d-none");
          mainContainer.classList.remove("d-none");
        }, 1000);
      } else {
        alert("Please enter both username and password.");
      }
    });

    // ---------------- Fitness Tracker ----------------
    const form = document.getElementById("fitness-form");
    const logDiv = document.getElementById("log");
    const summaryText = document.getElementById("summary-text");
    const ctx = document.getElementById("workoutChart").getContext("2d");

    let chart;
    let logs = JSON.parse(localStorage.getItem("fitnessLogs")) || [];

    function drawChart() {
      const labels = logs.map(log => log.date);
      const stepsData = logs.map(log => parseInt(log.steps));
      const caloriesData = logs.map(log => parseInt(log.calories));

      if (chart) {
        chart.destroy();
      }

      chart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: labels,
          datasets: [
            {
              label: "Steps",
              data: stepsData,
              backgroundColor: "rgba(54, 162, 235, 0.5)",
              borderColor: "rgba(54, 162, 235, 1)",
              borderWidth: 1
            },
            {
              label: "Calories",
              data: caloriesData,
              backgroundColor: "rgba(255, 99, 132, 0.5)",
              borderColor: "rgba(255, 99, 132, 1)",
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            title: {
              display: true,
              text: 'Daily Workout Progress'
            }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
    }

//     function updateLogs() {
//       logDiv.innerHTML = "";
//       let totalSteps = 0, totalCalories = 0;

//       logs.forEach((entry, index) => {
//         const div = document.createElement("div");
//         div.className = "entry";
//         div.innerHTML = `
//           <div>
//             <strong>Date:</strong> ${entry.date} <br>
//             <strong>Steps:</strong> ${entry.steps} <br>
//             <strong>Calories:</strong> ${entry.calories} <br>
//             <strong>Workout:</strong> ${entry.workout}
//           </div>
//           <div style="display: flex;  flex-direction: row; gap:10px;">
//             <button class="delete-btn btn" data-index="${index}">Delete</button>
//             <button class="edit-btn btn" data-index="${index}">Edit</button>
//           </div>
//         `;
//         logDiv.appendChild(div);
//         totalSteps += parseInt(entry.steps);
//         totalCalories += parseInt(entry.calories);
//       });

//       summaryText.innerText = `Total Entries: ${logs.length}
// Total Steps: ${totalSteps}
// Total Calories: ${totalCalories}`;

//       drawChart();
//     }

    function updateLogs() {
  logDiv.innerHTML = "";
  let totalSteps = 0, totalCalories = 0;

  logs.forEach((entry, index) => {
    const div = document.createElement("div");
    div.className = "entry";
    div.innerHTML = `
      <div>
        <strong>Date:</strong> ${entry.date} <br>
        <strong>Steps:</strong> ${entry.steps} <br>
        <strong>Calories:</strong> ${entry.calories} <br>
        <strong>Workout:</strong> ${entry.workout}
      </div>
      <div style="display: flex; flex-direction: row; gap:10px;">
        <button class="delete-btn btn" data-index="${index}">Delete</button>
        <button class="edit-btn btn" data-index="${index}">Edit</button>
      </div>
    `;
    logDiv.appendChild(div);

    totalSteps += parseInt(entry.steps);
    totalCalories += parseInt(entry.calories);

    // ✅ Attach delete button event listener
    div.querySelector(".delete-btn").addEventListener("click", () => {
      logs.splice(index, 1);
      localStorage.setItem("fitnessLogs", JSON.stringify(logs));
      updateLogs();
    });

    // ✅ Attach edit button event listener
    div.querySelector(".edit-btn").addEventListener("click", () => {
      const entryToEdit = logs[index];
      document.getElementById("date").value = entryToEdit.date;
      document.getElementById("steps").value = entryToEdit.steps;
      document.getElementById("calories").value = entryToEdit.calories;
      document.getElementById("workout").value = entryToEdit.workout;

      logs.splice(index, 1); // remove old entry before saving edited one
      localStorage.setItem("fitnessLogs", JSON.stringify(logs));
      updateLogs();
    });
  });

  summaryText.innerText = `Total Entries: ${logs.length}
Total Steps: ${totalSteps}
Total Calories: ${totalCalories}`;

  drawChart();
}


    // Add log
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const newLog = {
        date: document.getElementById("date").value,
        steps: document.getElementById("steps").value,
        calories: document.getElementById("calories").value,
        workout: document.getElementById("workout").value
      };
      logs.push(newLog);
      localStorage.setItem("fitnessLogs", JSON.stringify(logs));
      form.reset();
      updateLogs();
    });

    // Handle edit and delete using event delegation
  // Delete button listener
// logDiv.addEventListener("click", function (e) {
//   if (e.target.classList.contains("delete-btn")) {
//     const index = e.target.getAttribute("data-index");
//     logs.splice(index, 1);
//     localStorage.setItem("fitnessLogs", JSON.stringify(logs));
//     updateLogs();
//   }
// });

// // Edit button listener
// logDiv.addEventListener("click", function (e) {
//   if (e.target.classList.contains("edit-btn")) {
//     const index = e.target.getAttribute("data-index");
//     const entry = logs[index];
//     document.getElementById("date").value = entry.date;
//     document.getElementById("steps").value = entry.steps;
//     document.getElementById("calories").value = entry.calories;
//     document.getElementById("workout").value = entry.workout;

//     // Optional: remove the old entry so user can re-add with changes
//     logs.splice(index, 1);
//     localStorage.setItem("fitnessLogs", JSON.stringify(logs));
//     updateLogs();
//   }
// });

    updateLogs();