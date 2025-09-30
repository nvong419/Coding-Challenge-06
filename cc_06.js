// Nathan Vong
// U07506458

// Employee and Manager Classes
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }
    describe() {
        return `${this.name} works in the ${this.department} department.`
    }
}

// Manager Subclass
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe() {
        return `${this.name} manages ${this.teamSize} employees in the ${this.department} department.`;
    }
}

// Company Class
class Company {
    constructor(employees) {
        this.employees = employees;
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        for (let employee in this.employees) {
            console.log(this.employees[employee].describe());
        }
    }
}

// Initialize employee and manager objects
let Mark = new Employee("Mark Reed", "Sales");
let Jordan = new Employee("Michael Jordan", "Sales");
let Babushka = new Manager("Babushka", "Sales", 3);

// Initialize company object and add employees using company method
const company = new Company([]);
company.addEmployee(Mark);
company.addEmployee(Jordan);
company.addEmployee(Babushka);
company.addEmployee(new Employee("John Doe", "IT"));
company.addEmployee(new Manager("Jane Smith", "IT", 2));

// Company Method Call
company.listEmployees();