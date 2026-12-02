const STORAGE_KEY = "student-management-records";
const form = document.getElementById("studentForm");
const rows = document.getElementById("studentRows");
const search = document.getElementById("search");
const message = document.getElementById("message");
let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  render();
}
function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = students.filter(s =>
    [s.name, s.studentId, s.department, s.email].some(v => v.toLowerCase().includes(query))
  );
  rows.innerHTML = "";
  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("emptyState").hidden = filtered.length > 0;
  filtered.forEach(s => {
    const tr = document.createElement("tr");
    [s.name, s.studentId, s.department, s.year, s.email].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });
    const actions = document.createElement("td");
    const wrap = document.createElement("div");
    wrap.className = "actions";
    [["Edit","edit"],["Delete","delete"]].forEach(([label,action]) => {
      const button = document.createElement("button");
      button.className = "action " + action;
      button.dataset.action = action;
      button.dataset.id = s.id;
      button.textContent = label;
      wrap.appendChild(button);
    });
    actions.appendChild(wrap);
    tr.appendChild(actions);
    rows.appendChild(tr);
  });
}
function resetForm() {
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formHeading").textContent = "Add a student";
  document.getElementById("saveButton").textContent = "Add Student";
  document.getElementById("cancelButton").hidden = true;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const editId = document.getElementById("editId").value;
  const record = {
    id: editId || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name: document.getElementById("name").value.trim(),
    studentId: document.getElementById("studentId").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    phone: document.getElementById("phone").value.trim()
  };
  const duplicate = students.some(s => s.studentId.toLowerCase() === record.studentId.toLowerCase() && s.id !== editId);
  if (duplicate) { message.textContent = "That Student ID already exists. Please use a unique ID."; return; }
  students = editId ? students.map(s => s.id === editId ? record : s) : [...students, record];
  save();
  resetForm();
  message.textContent = editId ? "Student details updated." : "Student added successfully.";
});
rows.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const student = students.find(s => s.id === button.dataset.id);
  if (!student) return;
  if (button.dataset.action === "delete") {
    if (!confirm(`Delete the record for ${student.name}?`)) return;
    students = students.filter(s => s.id !== student.id);
    save();
    message.textContent = "Student record deleted.";
  } else {
    document.getElementById("editId").value = student.id;
    ["name","studentId","email","department","year","phone"].forEach(field => {
      document.getElementById(field).value = student[field];
    });
    document.getElementById("formHeading").textContent = "Edit student";
    document.getElementById("saveButton").textContent = "Save Changes";
    document.getElementById("cancelButton").hidden = false;
    document.getElementById("name").focus();
    message.textContent = "";
  }
});
document.getElementById("cancelButton").addEventListener("click", resetForm);
search.addEventListener("input", render);
render();