var task = [];

function add(){
    var add = document.getElementById("adder");
    var text = add.value.trim();
    if(text === ""){
        alert("Write something to do.");
        return;
    }
    task.push(text);
    add.value = "";
    showTask();

   
}


function editTask(i){
    var neww = prompt("Edit" , task[i]);

    if(neww !== null && neww.trim() !== ""){
        task[i] = neww.trim();
        showTask();
    }

}


function deleteTask(i){
    task.splice(i,1);
    showTask();

}


function showTask(){
    var list =  document.getElementById("taskList");
    list.innerHTML = "";

    for(var i = 0; i < task.length; i++){
        list.innerHTML += "<li>" + task[i] + "<button onclick = 'editTask("+i+")'>Edit</button>" + "<button onclick = 'deleteTask("+i+")'>Delete</button></li>";
        
    }

}

function delAll(){
    var del = document.getElementById("taskList");
    del.remove();
}