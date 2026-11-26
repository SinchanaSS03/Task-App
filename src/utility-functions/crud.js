export const tasks = [
    {
        id:1,
        title:"Learn JavaScript",
        description:
        "Understand arrays and objects",
        status :"pending"
    }
];

export function createTask( title,description,status){
    const task = {
        id : tasks.length + 1,
        title ,
        description,
        status 
    };
    tasks.push(task);
    return task;
}

export function getAllTasks(){
    return [...tasks];
}

export function getAllTaskById(id){
    return tasks.find((task) => task.id === id) ?? null;
}


export function updateTask(id , change ){
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1 )
        return "Not Present Enter correct Id";
    tasks[index] = {...tasks[index] , ...change , id };
}

export function deleteTask(id){
    const index = tasks.findIndex((task) => task.id === id);
    if(index === -1)
        return "not present enter correct id "

    tasks.splice(index,1);
    return [...tasks];
}

export function getTasksByStatus(status){
    return tasks.filter((task) => task.status === status);
}