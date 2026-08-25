/* =========================================
   Employee CRUD - DevOps Practice Project
   ========================================= */

/* =========================================
   API CONFIGURATION
   ========================================= */

const API_URL = "/api/employees";


/* =========================================
   DOM ELEMENTS
   ========================================= */

const employeeForm = document.getElementById("employee-form");

const employeeIdInput = document.getElementById("employee-id");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const departmentInput = document.getElementById("department");

const roleInput = document.getElementById("role");

const salaryInput = document.getElementById("salary");

const submitButton = document.getElementById("submit-button");

const cancelButton = document.getElementById("cancel-button");

const refreshButton = document.getElementById("refresh-button");

const tableBody = document.getElementById("employee-table-body");

const employeeCount = document.getElementById("employee-count");

const message = document.getElementById("message");

const apiStatus = document.getElementById("api-status");

const formTitle = document.getElementById("form-title");

const formDescription = document.getElementById("form-description");


/* =========================================
   PAGE LOAD
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadEmployees();

    checkApiStatus();

});


/* =========================================
   CREATE / UPDATE FORM SUBMIT
   ========================================= */

employeeForm.addEventListener("submit", async (event) => {

    event.preventDefault();


    const employeeId = employeeIdInput.value;


    const employeeData = {

        name: nameInput.value.trim(),

        email: emailInput.value.trim(),

        role: roleInput.value.trim(),

        department: departmentInput.value.trim(),

        salary: Number(salaryInput.value)

    };


    try {

        if (employeeId) {

            await updateEmployee(
                employeeId,
                employeeData
            );

        } else {

            await createEmployee(
                employeeData
            );

        }

    } catch (error) {

        showMessage(
            error.message,
            "error"
        );

    }

});


/* =========================================
   CREATE EMPLOYEE - POST
   ========================================= */

async function createEmployee(employeeData) {

    submitButton.disabled = true;

    submitButton.textContent = "Adding...";


    try {

        const response = await fetch(
            API_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(employeeData)
            }
        );


        if (!response.ok) {

            const errorData = await response.json();

            console.error(
                "POST error:",
                errorData
            );

            throw new Error(
                errorData.detail ||
                "Failed to create employee"
            );

        }


        await response.json();


        showMessage(
            "Employee created successfully.",
            "success"
        );


        resetForm();

        await loadEmployees();


    } finally {

        submitButton.disabled = false;

        submitButton.textContent = "Add Employee";

    }

}


/* =========================================
   READ ALL EMPLOYEES - GET
   ========================================= */

async function loadEmployees() {

    try {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    Loading employees...
                </td>
            </tr>
        `;


        const response = await fetch(
            API_URL
        );


        if (!response.ok) {

            throw new Error(
                "Failed to load employees"
            );

        }


        const employees = await response.json();


        displayEmployees(
            employees
        );


        apiStatus.textContent = "Online";

        apiStatus.className = "status online";


    } catch (error) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    Unable to load employees.
                </td>
            </tr>
        `;


        apiStatus.textContent = "Offline";

        apiStatus.className = "status offline";


        showMessage(
            error.message,
            "error"
        );

    }

}


/* =========================================
   DISPLAY EMPLOYEES
   ========================================= */

function displayEmployees(employees) {

    tableBody.innerHTML = "";


    employeeCount.textContent =
        employees.length;


    if (employees.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    No employees found.
                </td>
            </tr>
        `;

        return;

    }


    employees.forEach((employee) => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${employee.id}
            </td>

            <td>
                ${escapeHtml(employee.name)}
            </td>

            <td>
                ${escapeHtml(employee.email)}
            </td>

            <td>
                ${escapeHtml(employee.role)}
            </td>

            <td>
                ${escapeHtml(employee.department)}
            </td>

            <td>
                ₹${Number(employee.salary).toFixed(2)}
            </td>

            <td>

                <div class="action-buttons">

                    <button
                        class="btn btn-view"
                        onclick="viewEmployee(${employee.id})"
                    >
                        View
                    </button>


                    <button
                        class="btn btn-edit"
                        onclick="editEmployee(${employee.id})"
                    >
                        Edit
                    </button>


                    <button
                        class="btn btn-delete"
                        onclick="deleteEmployee(${employee.id})"
                    >
                        Delete
                    </button>

                </div>

            </td>

        `;


        tableBody.appendChild(row);

    });

}


/* =========================================
   READ ONE EMPLOYEE - GET /{id}
   ========================================= */

async function viewEmployee(id) {

    try {

        const response = await fetch(
            `${API_URL}/${id}`
        );


        if (!response.ok) {

            const errorData =
                await response.json();

            throw new Error(
                errorData.detail ||
                "Employee not found"
            );

        }


        const employee =
            await response.json();


        alert(
            `Employee Details\n\n` +

            `ID: ${employee.id}\n` +

            `Name: ${employee.name}\n` +

            `Email: ${employee.email}\n` +

            `Role: ${employee.role}\n` +

            `Department: ${employee.department}\n` +

            `Salary: ₹${Number(
                employee.salary
            ).toFixed(2)}`
        );


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );

    }

}


/* =========================================
   EDIT EMPLOYEE
   ========================================= */

async function editEmployee(id) {

    try {

        const response = await fetch(
            `${API_URL}/${id}`
        );


        if (!response.ok) {

            const errorData =
                await response.json();

            throw new Error(
                errorData.detail ||
                "Employee not found"
            );

        }


        const employee =
            await response.json();


        employeeIdInput.value =
            employee.id;


        nameInput.value =
            employee.name;


        emailInput.value =
            employee.email;


        roleInput.value =
            employee.role;


        departmentInput.value =
            employee.department;


        salaryInput.value =
            employee.salary;


        formTitle.textContent =
            "Update Employee";


        formDescription.textContent =
            "Update employee record";


        submitButton.textContent =
            "Update Employee";


        cancelButton.classList.remove(
            "hidden"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );

    }

}


/* =========================================
   UPDATE EMPLOYEE - PUT
   ========================================= */

async function updateEmployee(
    id,
    employeeData
) {

    submitButton.disabled = true;

    submitButton.textContent =
        "Updating...";


    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(
                        employeeData
                    )
            }
        );


        if (!response.ok) {

            const errorData =
                await response.json();

            console.error(
                "PUT error:",
                errorData
            );

            throw new Error(
                errorData.detail ||
                "Failed to update employee"
            );

        }


        await response.json();


        showMessage(
            "Employee updated successfully.",
            "success"
        );


        resetForm();

        await loadEmployees();


    } finally {

        submitButton.disabled =
            false;

        submitButton.textContent =
            "Add Employee";

    }

}


/* =========================================
   DELETE EMPLOYEE - DELETE
   ========================================= */

async function deleteEmployee(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this employee?"
        );


    if (!confirmed) {

        return;

    }


    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );


        if (!response.ok) {

            const errorData =
                await response.json();

            throw new Error(
                errorData.detail ||
                "Failed to delete employee"
            );

        }


        showMessage(
            "Employee deleted successfully.",
            "success"
        );


        await loadEmployees();


    } catch (error) {

        showMessage(
            error.message,
            "error"
        );

    }

}


/* =========================================
   RESET FORM
   ========================================= */

function resetForm() {

    employeeForm.reset();

    employeeIdInput.value = "";


    formTitle.textContent =
        "Add Employee";


    formDescription.textContent =
        "Create a new employee record";


    submitButton.textContent =
        "Add Employee";


    cancelButton.classList.add(
        "hidden"
    );

}


/* =========================================
   CANCEL UPDATE
   ========================================= */

cancelButton.addEventListener(
    "click",
    () => {

        resetForm();

    }
);


/* =========================================
   REFRESH BUTTON
   ========================================= */

if (refreshButton) {

    refreshButton.addEventListener(
        "click",
        () => {

            loadEmployees();

        }
    );

}


/* =========================================
   API STATUS
   ========================================= */

async function checkApiStatus() {

    try {

        const response =
            await fetch(API_URL);


        if (response.ok) {

            apiStatus.textContent =
                "Online";

            apiStatus.className =
                "status online";

        } else {

            throw new Error();

        }

    } catch {

        apiStatus.textContent =
            "Offline";

        apiStatus.className =
            "status offline";

    }

}


/* =========================================
   MESSAGE
   ========================================= */

function showMessage(
    text,
    type
) {

    message.textContent = text;

    message.className =
        `message ${type}`;


    setTimeout(() => {

        message.textContent = "";

        message.className =
            "message";

    }, 4000);

}


/* =========================================
   HTML ESCAPE
   ========================================= */

function escapeHtml(value) {

    if (value === null ||
        value === undefined) {

        return "";

    }


    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}