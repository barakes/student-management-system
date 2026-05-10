"use strict";

/**
 * Global state and edit tracking
 */
let students = [];
let assignments = [];
let editIndex = -1; // Tracks student edit mode (-1 = Add Mode)
let editAssignmentIndex = -1; // Tracks assignment edit mode (-1 = Add Mode)

/**
 * Authentication check and UI initialization
 */
const user = sessionStorage.getItem("name");
if (user) {
  document.getElementById("logo").innerHTML = `Hello ${user}`;
} else {
  window.location.href = "./index.html";
}

// --- DOM References ---
const btnLogout = document.getElementById("btnLogout");
const btnProfile = document.getElementById("btnUpdateProfile");
const btnAssignment = document.getElementById("btnAddAssignment");
const btnCancel = document.getElementById("btnCancelModal");
const btnSave = document.getElementById("btnSaveAssignment");
const modal = document.getElementById("assignmentModal");

// --- Event Listeners ---

btnLogout.addEventListener("click", () => {
  sessionStorage.removeItem("name");
  window.location.href = "./index.html";
});

btnProfile.addEventListener("click", () => {
  checkFields();
});

btnAssignment.addEventListener("click", () => {
  openModalAssignment();
});

btnCancel.addEventListener("click", () => {
  closeModal();
});

btnSave.addEventListener("click", () => {
  checkAssignmentFields();
});

// --- Student Core Functions ---

/**
 * Validates student fields and handles Add vs Update logic.
 */
function checkFields() {
  const name = document.getElementById("studentName").value;
  const sClass = document.getElementById("studentClass").value;
  const phone = document.getElementById("studentPhone").value;

  if (name !== "" && sClass !== "" && phone !== "") {
    if (editIndex === -1) {
      addStudent(name, sClass, phone);
    } else {
      updateStudent(name, sClass, phone);
    }
    clearInputs();
  } else {
    alert("Please fill all fields");
  }
}

/**
 * Adds a new student and persists data.
 * @param {string} name - Student name.
 * @param {string} sClass - Student class.
 * @param {string} phone - Student phone.
 */
function addStudent(name, sClass, phone) {
  students.push({ name, class: sClass, phone });
  saveData();
  displayStudents();
}

/**
 * Updates existing student and resets edit state.
 */
function updateStudent(name, sClass, phone) {
  students[editIndex] = { name, class: sClass, phone };
  editIndex = -1;
  btnProfile.innerText = "Save Changes";
  saveData();
  displayStudents();
}

/**
 * Prepares the profile form for editing a student.
 * @param {number} index - Index in the students array.
 */
function startEditStudent(index) {
  const student = students[index];
  document.getElementById("studentName").value = student.name;
  document.getElementById("studentClass").value = student.class;
  document.getElementById("studentPhone").value = student.phone;

  editIndex = index;
  btnProfile.innerText = "Update Student Info";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Renders the student list to the UI.
 */
function displayStudents() {
  const list = document.getElementById("studentsList");
  if (!list) return;

  if (students.length === 0) {
    list.innerHTML = `<li class="assignment-item"><p style="font-style: italic;">No students yet...</p></li>`;
    return;
  }

  list.innerHTML = "";
  students.forEach((s, i) => {
    list.innerHTML += `
            <li class="assignment-item fade-in">
                <div class="assignment-content">
                    <h3 class="assignment-title">${s.name}</h3>
                    <p>Class: ${s.class} | Tel: ${s.phone}</p>
                </div>
                <div class="assignment-actions">
                    <button class="btn btn-icon btn-edit" onclick="startEditStudent(${i})">Edit</button>
                    <button class="btn btn-icon btn-danger" onclick="deleteStudent(${i})">Delete</button>
                </div>
            </li>
        `;
  });
}

/**
 * Deletes student and updates UI/Storage.
 * @param {number} index - Array index.
 */
function deleteStudent(index) {
  students.splice(index, 1);
  saveData();
  displayStudents();
}

// --- Assignments Core Functions ---

/**
 * Validates assignment modal fields and handles Add vs Update logic.
 */
function checkAssignmentFields() {
  const title = document.getElementById("taskTitle").value;
  const desc = document.getElementById("taskDesc").value;

  if (title !== "" && desc !== "") {
    if (editAssignmentIndex === -1) {
      addAssignment(title, desc);
    } else {
      updateAssignment(title, desc);
    }
    closeModal();
  } else {
    alert("Please fill in both fields");
  }
}

/**
 * Adds a new assignment.
 * @param {string} title - Task title.
 * @param {string} desc - Task description.
 */
function addAssignment(title, desc) {
  assignments.push({ title, description: desc, status: "Pending" });
  saveData();
  displayAssignments();
}

/**
 * Updates existing assignment and resets edit state.
 */
function updateAssignment(title, desc) {
  assignments[editAssignmentIndex] = {
    ...assignments[editAssignmentIndex],
    title: title,
    description: desc,
  };
  saveData();
  displayAssignments();
}

/**
 * Prepares the modal for editing an assignment.
 * @param {number} index - Index in the assignments array.
 */
function startEditAssignment(index) {
  const task = assignments[index];
  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskDesc").value = task.description;

  editAssignmentIndex = index;
  btnSave.innerText = "Update Task";
  openModalAssignment();
}

/**
 * Renders assignments to the UI.
 */
function displayAssignments() {
  const list = document.getElementById("assignmentsList");
  if (!list) return;

  if (assignments.length === 0) {
    list.innerHTML = `<li class="assignment-item"><p style="font-style: italic;">No tasks yet...</p></li>`;
    return;
  }

  list.innerHTML = "";
  assignments.forEach((task, index) => {
    list.innerHTML += `
            <li class="assignment-item fade-in">
                <div class="assignment-content">
                    <span class="status-badge pending">${task.status}</span>
                    <h3 class="assignment-title">${task.title}</h3>
                    <p class="assignment-desc">${task.description}</p>
                </div>
                <div class="assignment-actions">
                    <button class="btn btn-icon btn-edit" onclick="startEditAssignment(${index})">Edit</button>
                    <button class="btn btn-icon btn-danger" onclick="deleteAssignment(${index})">Delete</button>
                </div>
            </li>
        `;
  });
}

/**
 * Deletes assignment and updates UI/Storage.
 * @param {number} index - Array index.
 */
function deleteAssignment(index) {
  assignments.splice(index, 1);
  saveData();
  displayAssignments();
}

// --- Storage & Helpers ---

/**
 * Persists data to LocalStorage.
 */
function saveData() {
  localStorage.setItem("stored_students", JSON.stringify(students));
  localStorage.setItem("stored_assignments", JSON.stringify(assignments));
}

/**
 * Loads data from LocalStorage on initialization.
 */
function loadData() {
  const sData = localStorage.getItem("stored_students");
  const aData = localStorage.getItem("stored_assignments");

  if (sData) students = JSON.parse(sData);
  if (aData) assignments = JSON.parse(aData);

  displayStudents();
  displayAssignments();
}

/**
 * Clears student form inputs.
 */
function clearInputs() {
  document.getElementById("studentName").value = "";
  document.getElementById("studentClass").value = "";
  document.getElementById("studentPhone").value = "";
}

/**
 * Displays assignment modal.
 */
function openModalAssignment() {
  modal.style.display = "flex";
}

/**
 * Closes modal and resets assignment edit state.
 */
function closeModal() {
  modal.style.display = "none";
  editAssignmentIndex = -1;
  btnSave.innerText = "Create Task";
  clearModalFields();
}

/**
 * Clears assignment modal inputs.
 */
function clearModalFields() {
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
}

// Initial Load
loadData();
