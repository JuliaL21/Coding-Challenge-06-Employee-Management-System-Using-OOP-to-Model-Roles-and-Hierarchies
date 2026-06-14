// Base Employee class
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  describe() {
    return `${this.name} works in the ${this.department} department.`;
  }
}

// Manager subclass that extends Employee
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  describe() {
    return `${this.name} is a manager in the ${this.department} department and manages a team of ${this.teamSize} employees.`;
  }
}

// Company class to manage employees
class Company {
  constructor() {
    this.employees = [];
  }

  addEmployee(employee) {
    this.employees.push(employee);
  }

  listEmployees() {
    console.log("Employee List:");
    this.employees.forEach(function(employee) {
      console.log(employee.describe());
    });
  }
}

// Create sample employees
const employee1 = new Employee("Maria Lopez", "Marketing");
const employee2 = new Employee("James Carter", "Finance");

// Create sample managers
const manager1 = new Manager("Sarah Johnson", "Operations", 6);
const manager2 = new Manager("David Kim", "IT", 4);

// Create company
const myCompany = new Company();

// Add employees and managers to the company
myCompany.addEmployee(employee1);
myCompany.addEmployee(employee2);
myCompany.addEmployee(manager1);
myCompany.addEmployee(manager2);

// List all employees
myCompany.listEmployees();
