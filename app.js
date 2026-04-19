const fs = require("fs");
const readline = require("readline");

// File to store data
const FILE = "employees.json";

// Load employees from file
let employees = [];
if (fs.existsSync(FILE)) {
    const data = fs.readFileSync(FILE);
    employees = JSON.parse(data);
}

// Save to file
function saveData() {
    fs.writeFileSync(FILE, JSON.stringify(employees, null, 2));
}

// Create CLI interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Menu
function showMenu() {
    console.log("\nEmployee Management System");
    console.log("1. Add Employee");
    console.log("2. List Employees");
    console.log("3. Update Employee");
    console.log("4. Delete Employee");
    console.log("5. Exit");

    rl.question("Select an option: ", handleMenu);
}

// Handle Menu Input
function handleMenu(option) {
    switch (option) {
        case "1":
            addEmployee();
            break;
        case "2":
            listEmployees();
            break;
        case "3":
            updateEmployee();
            break;
        case "4":
            deleteEmployee();
            break;
        case "5":
            console.log("Exiting...");
            rl.close();
            break;
        default:
            console.log("Invalid option!");
            showMenu();
    }
}

// Add Employee
function addEmployee() {
    rl.question("Employee Name: ", (name) => {
        if (!name) {
            console.log("Name cannot be empty!");
            return showMenu();
        }

        rl.question("Position: ", (position) => {
            rl.question("Salary: ", (salary) => {
                if (isNaN(salary) || salary <= 0) {
                    console.log("Invalid salary!");
                    return showMenu();
                }

                const employee = {
                    id: Date.now(),
                    name,
                    position,
                    salary: Number(salary)
                };

                employees.push(employee);
                saveData();

                console.log("Employee added successfully!");
                showMenu();
            });
        });
    });
}

// List Employees
function listEmployees() {
    if (employees.length === 0) {
        console.log("No employees found.");
    } else {
        console.log("\nEmployee List:");
        employees.forEach(emp => {
            console.log(
                `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`
            );
        });
        console.log(`Total employees: ${employees.length}`);
    }
    showMenu();
}

// Update Employee
function updateEmployee() {
    rl.question("Enter Employee ID to update: ", (id) => {
        const emp = employees.find(e => e.id == id);

        if (!emp) {
            console.log("Employee not found!");
            return showMenu();
        }

        rl.question("New Name: ", (name) => {
            rl.question("New Position: ", (position) => {
                rl.question("New Salary: ", (salary) => {
                    if (name) emp.name = name;
                    if (position) emp.position = position;
                    if (!isNaN(salary) && salary > 0) {
                        emp.salary = Number(salary);
                    }

                    saveData();
                    console.log("Employee updated successfully!");
                    showMenu();
                });
            });
        });
    });
}

// Delete Employee
function deleteEmployee() {
    rl.question("Enter Employee ID to delete: ", (id) => {
        const index = employees.findIndex(e => e.id == id);

        if (index === -1) {
            console.log("Employee not found!");
        } else {
            employees.splice(index, 1);
            saveData();
            console.log("Employee deleted successfully!");
        }

        showMenu();
    });
}

// Start program
showMenu();