let EmployeeName = "dhashinesh"
let employeeID = "csa22031"
let department = "Development"
let experience = "fresher"
let salary = 50000
let bonus = 5000
let finalSalary = salary + bonus
let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"]
let attendance = 92
let examStatus = attendance >= 75 ? "Eligible" : "Not Eligible"
let username = "admin"
let password = "12345"
let loginStatus =username === "admin" && password === "12345"? "Success": "Failed"
let company = "Stackly IT"
let comlocation = "Coimbatore"
console.log(`Employee Name : ${EmployeeName}
Employee ID   : ${employeeID}
Department    : ${department}
Experience    : ${experience} Years
Salary        : ₹${salary}
Bonus         : ₹${bonus}
Final Salary  : ₹${finalSalary}
Skills        : ${skills}
Attendance    : ${attendance}%
Exam Status   : ${examStatus}
Login Status  : ${loginStatus}
Company       : ${company}
Location      : ${comlocation}`)