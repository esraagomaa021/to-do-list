let tasks = []
let input = document.getElementById("taskinput");
function addTask(){
    let tasktext = input.value;

    let task ={
        text : tasktext ,
        completed : false 

    };
    if (tasktext===""){
       return text;

    }
    tasks.push(task);
    input.value="";

    display();

}
 function display(){
     let taskList = document.getElementById("taskList");
     taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {

         // element contain(checkbox , Text , delete)
        let li = document.createElement("li");

         // checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        // checkbox.style.marginLeft="20px";
        checkbox.checked= tasks[i].completed;

         // save value of checkbox
        checkbox.onchange = function () {
        tasks[i].completed = checkbox.checked;

        display();
        };
        //Text
        let taskSpan = document.createElement("span");
        taskSpan.style.marginLeft="15px";
        taskSpan.style.marginRight="0";

        taskSpan.style.fontSize="18px";
        taskSpan.innerText = tasks[i].text;
        // delete
        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML="X";
        deleteBtn.classList.add("delete");
        deleteBtn.onclick = () =>{
            tasks.splice(i , 1);
            display();
        }

        let line = document.createElement("hr");

        li.appendChild(checkbox);
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

        taskList.appendChild(line);
 }

}
input.addEventListener("keydown" , (event) => {
    if(event.key === "Enter"){
        addTask();
    }
});