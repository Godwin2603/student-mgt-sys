const studentMap = new Map();
const courseSet = new Set();
const passwordSymbol = Symbol('password');
const form = document.querySelector('form');
const list = document.getElementById('list');
const displayBtn = document.getElementById('display');
const deleteBtn = document.getElementById('delete');

let error = document.getElementById('error');
let error1 = document.getElementById('error1');
let error2 = document.getElementById('error2');
let error3 = document.getElementById('error3');
let error4 = document.getElementById('error4');

function addStudent(name, age, course, password) {
  error.textContent = "";
  error1.textContent = "";
  error2.textContent = "";
  error3.textContent = "";
  error4.textContent = "";
  error.textContent = "";

  let isvalid = true;

   if (studentMap.has(name)) {
    error.innerHTML = `<p>The student ${name} already exists.</p>`;
    isvalid = false;
  }

  if (name.length < 3) {
    error1.textContent = `Username must be at least 3 characters.`;
    isvalid = false;
  } if (/^\d+$/.test(name)) {
    error1.textContent = `Username cannot contain only numbers.`;
    isvalid = false;
  }if (!/^\d+$/.test(age) || age < 1 || age > 99) {
    error2.textContent = `Please enter a valid age between 1 and 99`;
    isvalid = false;
  }if (/^\d+$/.test(course)) {
    error3.textContent = `Course cannot be only numbers`;
    isvalid = false;
  }if (password.length < 6) {
    error4.textContent = `Password must be at least 6 characters long`;
    isvalid = false;
  }

  if (!isvalid) return;

  const student = {
    name,
    age,
    course,
    [passwordSymbol]: password
  };

  studentMap.set(name, student);
  courseSet.add(course);

  error.innerHTML = `<p style="color:black;">Student "${name}" added successfully!</p>`;
}

function showStudents() {
  list.innerHTML = "";

  if (studentMap.size === 0) {
    list.innerHTML = `<p style="color:gray;">No students added yet.</p>`;
    return;
  }

  const table = document.createElement('table');
  table.border = "1";

  const headerRow = document.createElement('tr');
  headerRow.innerHTML = `
    <th>Name</th>
    <th>Age</th>
    <th>Course</th>
    <th>Action</th>
  `;
  table.appendChild(headerRow);

  studentMap.forEach((student, name) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td><button class="delete-btn" data-name="${name}">Delete</button></td>
    `;
    table.appendChild(row);
  });

  list.appendChild(table);
}

list.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const name = e.target.getAttribute('data-name');
    deleteStudent(name);
  }
});

function deleteStudent(name) {
  studentMap.delete(name);
  showStudents();
}

function clearStudents() {
  studentMap.clear();
  courseSet.clear();
  list.innerHTML = "";
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('user-name').value.trim();
  const age = document.getElementById('user-age').value.trim();
  const course = document.getElementById('user-course').value.trim();
  const password = document.getElementById('password').value.trim();

  addStudent(name, age, course, password);
  form.reset();
});

displayBtn.addEventListener('click', showStudents);
deleteBtn.addEventListener('click', clearStudents);

const toggleBtn = document.querySelector('.menu-toggle');
const sidebar = document.querySelector("nav ul");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});
