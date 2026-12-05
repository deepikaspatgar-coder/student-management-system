
let students = [];

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        course: document.getElementById("course").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (students.some(s => s.roll.toLowerCase() === student.roll.toLowerCase())) {
        alert("Roll number already exists!");
        return;
    }

    students.push(student);
    studentForm.reset();
    displayStudents();
});

function displayStudents() {
    const searchText = searchInput.value.toLowerCase();
    studentList.innerHTML = "";

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.roll.toLowerCase().includes(searchText) ||
        student.course.toLowerCase().includes(searchText)
    );

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        [student.name, student.roll, student.course, student.email]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            students = students.filter(s => s !== student);
            displayStudents();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        studentList.appendChild(row);
    });
}

searchInput.addEventListener("input", displayStudents);
