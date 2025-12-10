// This is  full oops consept  in javascript

// class student {
//     #salary;
// constructor(salary,namess, fathernamess, address) {
//     this.#salary=salary;
//     this.namess = namess;
//     this.fathernamess = fathernamess;
//     this.address = address;
// }

// show() {
//     console.log(
//     `The namess is  ${this.namess} And Father namess is ${this.fathernamess} And address is ${this.address} And Salary is ${this.#salary}`
//     );
// }

// // using  Setter to set the  private Varibles
// setttingSalary(salary){
// this.#salary=salary;
// }

// // using getter to show  the teh,set private values .

// showSalary(){
//     console.log(`The Salary  is  ${this.#salary}`)
// }

// }

// class Feess extends student {
//     constructor(namess, fathernamess, address, Fees, subjects) {
//     super(namess, fathernamess, address);
//     this.namess = namess;
//     this.fathernamess = fathernamess;
//     this.address = address;
//     this.Fees = Fees;
//     this.subjects = subjects;
// }

// show() {
//     console.log(
//     `The namess is  ${this.names} And Father names is ${this.fathernames} And address is ${this.address} The Fees is  ${this.Fees} And Subjects is ${this.subjects} `
//     );
// }
// }

// const stu=new student(50000,"umarkh", "khan", "Bara")
// stu.setttingSalary(900000);
// stu.showSalary();
// const subject = new Feess("umarkh", "khan", "Bara", 3434, "programming coding",);

// const array = [subject,stu];

// array.forEach((element) => {
// console.log(element.show());
// });

class Introduction {
  constructor(name, fatherName) {
    this.name = name
    this.fatherName = fatherName
  }

  show() {
    console.log(`Name: ${this.name}, Father Name: ${this.fatherName}`)
  }
}

class School extends Introduction {
  constructor(name, fatherName, schoolName, className, address, age) {
    super(name, fatherName)
    this.schoolName = schoolName
    this.className = className
    this.address = address
    this.age = age
  }

  show() {
    console.log(
      `Name: ${this.name}, Father: ${this.fatherName}, School: ${this.schoolName}, Class: ${this.className}, Age: ${this.age}, Address: ${this.address}`
    )
  }
}

class Teacher extends School {
  #salary

  constructor(name, fatherName, schoolName, className, address, age, salary) {
    super(name, fatherName, schoolName, className, address, age)
    this.#salary = salary
  }

  show() {
    console.log(
      `Name: ${this.name}, Father: ${this.fatherName}, School: ${
        this.schoolName
      }, Class: ${this.className}, Age: ${this.age}, Address: ${
        this.address
      }, Salary: ${this.#salary}`
    )
  }

  setSalary(salary) {
    this.#salary = salary
  }

  getSalary() {
    return this.#salary
  }
}

// Object
const teacher1 = new Teacher(
  'Umar',
  'Khan',
  'Usmania',
  'FSc',
  'Bara',
  20,
  50000
)

teacher1.show()

// Update salary using setter
teacher1.setSalary(200000)

// Check salary using getter
console.log('Updated Salary:', teacher1.getSalary())
