// 1. Create an object with the help of a constructor in which will be stored
// basic employee data:
// - Name
// - Company name
// - Job position (job position can be: employee, director or boss).
// - Salary.
// Instance 3 new objects, enter the data for each employee, then print a list
// (<ul>) with all the details of each employee (in HTML).


function employeeData(_name, _company, _position, _salary) {
    this.name = _name,
    this.companyName = _company,
    this.jobPosition = _position,
    this.salary = _salary

    this.printData = () => {
        let myList = document.createElement('ul')
        myList.innerHTML = `
        <li>Name: ${this.name}</li>
        <li>Company Name: ${this.companyName}</li>
        <li>Job Position: ${this.jobPosition}</li>
        <li>Salary: ${this.salary}$</li>
        ` 
    document.body.appendChild(myList)
    }
};

const employeeOne = new employeeData('Olgica', 'Microsoft', 'Front-End Developer', '4600');
const employeeTwo = new employeeData('Roza', 'Instagram', 'Back-end Developer', '2500');
const employeeThree = new employeeData('Ana', 'Apple', 'UX/UI Design', '6000');

employeeOne.printData();
employeeTwo.printData();
employeeThree.printData();