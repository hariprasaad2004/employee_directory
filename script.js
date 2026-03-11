const employees = [
{
name:"John Doe",
role:"Frontend Developer",
department:"Engineering",
email:"john@example.com"
},
{
name:"Sarah Smith",
role:"UI Designer",
department:"Design",
email:"sarah@example.com"
},
{
name:"Michael Lee",
role:"Backend Developer",
department:"Engineering",
email:"michael@example.com"
},
{
name:"Emma Watson",
role:"HR Manager",
department:"Human Resources",
email:"emma@example.com"
},
{
name:"David Miller",
role:"Project Manager",
department:"Management",
email:"david@example.com"
}
];

const employeeList = document.querySelector("#employeeList");
const detailsCard = document.querySelector("#detailsCard");
const searchInput = document.querySelector("#search");

function displayEmployees(list){

employeeList.innerHTML = "";

list.forEach(emp => {

const card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<h3>${emp.name}</h3>
<p>${emp.role}</p>
`;

card.addEventListener("click",()=>{
showDetails(emp);
});

employeeList.appendChild(card);

});

}

function showDetails(emp){

detailsCard.innerHTML = `
<h2>${emp.name}</h2>
<p><b>Role:</b> ${emp.role}</p>
<p><b>Department:</b> ${emp.department}</p>
<p><b>Email:</b> ${emp.email}</p>
`

}

searchInput.addEventListener("input",()=>{

const searchValue = searchInput.value.toLowerCase();

const filteredEmployees = employees.filter(emp =>
emp.name.toLowerCase().includes(searchValue)
);

displayEmployees(filteredEmployees);

});

displayEmployees(employees);
