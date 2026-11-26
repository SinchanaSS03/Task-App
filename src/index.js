import * as services from "./utility-functions/crud.js" ;

services.createTask("Python" ,"Learning Python by jenny " , "pending");
services.createTask("Azure","Azure Fundamentals","done")
console.log("All Tasks" , services.getAllTasks())
console.log("=================================")
console.log("Get Task by ID" , services.getAllTaskById(2))
console.log("=================================")
console.log("Delete the Task" , services.deleteTask(5))
console.log("=================================")

let change = {};
change.title = "C#";
console.log("Update the Task Content" ,  services.updateTask(2 , change))


console.log("Get Task by ID" , services.getAllTaskById(2));




