let name="dhashinesh"
console.log(name)
const Id=1234
console.log(Id)
var deparment="developer"
console.log(deparment)
var salary=50000
console.log(salary)
var permantentEmployee=confirm("permantent Employee are not")
console.log(permantentEmployee)
var skill=["HTML","CSS","JavaScript","React","Git","Node.js"]
console.log(skill[0])
console.log(skill[2])
console.log(skill[skill.length-1])
console.log(skill)
var Company={companyName:"stackly",
    location:"chennai",
    employees:"dhaju",
    technologies:["front-end developer","back-end developer","full stack developer"]}
console.log(Company.companyName)
console.log(Company.location)
console.log(Company.technologies[1])
console.log(Company.technologies)
let basicSalary = 30000
let bonus = 5000
let TotalSalary=basicSalary + bonus
let Tax=TotalSalary*0.10
let FinalSalary=TotalSalary-Tax
console.log("Basic Salary:", basicSalary);
console.log("Bonus:", bonus);
console.log("Total Salary:", TotalSalary);
console.log("Tax (10%):", Tax);
console.log("Final Salary:", FinalSalary);
let attendance=92
let result=attendance>=75?"Eligible for Exam":"Not Eligible"
console.log(result)
let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}
let ProductName="Laptop"
let ProductPrice=45000
let Quantity=2
let TotalBill=(ProductPrice*Quantity)
console.log(TotalBill)
let visitors = 100
console.log("Initial Value:", visitors)
console.log("Pre Increment:", ++visitors)  // 101
console.log("Post Increment:", visitors++) // 101
console.log("Value after Post Increment:", visitors) // 102
console.log("Pre Decrement:", --visitors)  // 101
console.log("Post Decrement:", visitors--) // 101
console.log("Value after Post Decrement:", visitors) // 100
console.log(10 == "10");//true
console.log(10 === "10"); //false
console.log(20 != "20");//false
console.log(20 !== "20");//true
console.log(5 < 10);//true
console.log(15 >= 20);//false
console.log(100 <= 100);//true
let c=prompt("Ask Employee Name")
prompt("Ask Employee age")
let a=confirm("Do you want to join our company?")
if (a) {
    alert("Welcome " + c);
} else {
    alert("Thank you " + c);
}
console.clear()
