"use strict";

/**
 * Mock database of authorized teachers
 * Each object contains a 'name' and a numeric 'ID'
 */
const teachers = [
  {
    name: "Barak Shwam",
    ID: 200567485,
  },
  {
    name: "Gilad Shwam",
    ID: 200567486,
  },
];

// --- DOM Element References ---
const btnLogin = document.getElementById("btnLogin");

// --- Event Listeners ---

btnLogin.addEventListener("click", () => {
  checkFields();
});

// --- Function Definitions ---

/**
 * Validates that both the name and ID input fields are not empty.
 * If valid, passes the data to the verification function.
 */
function checkFields() {
  let name = document.getElementById("teacherName").value;
  let idTeacher = document.getElementById("teacherId").value;

  if (name !== "" && idTeacher !== "") {
    checkDetails(name, idTeacher);
  } else {
    alert("You must enter your Name and ID!");
  }
}

/**
 * Compares provided credentials against the authorized teachers list.
 * @param {string} name - The name entered by the user.
 * @param {string|number} idTeacher - The ID entered by the user.
 */
function checkDetails(name, idTeacher) {
  let found = false;

  // Iterate through the teachers array to find a match
  for (let i = 0; i < teachers.length && !found; i++) {
    // Checking for loose equality as input value is always a string
    if (name === teachers[i].name && idTeacher == teachers[i].ID) {
      found = true;
    }
  }

  if (found) {
    goToDashboard(name);
  } else {
    alert("One of the details is wrong");
  }
}

/**
 * Stores the authenticated user's name and redirects to the dashboard.
 * @param {string} name - The authenticated teacher's name.
 */
function goToDashboard(name) {
  sessionStorage.setItem("name", name);
  window.location.href = "./dashboard.html";
}
