let addToDoButton = document.getElementById("addToDo");
let toDoContainer = document.getElementById("toDoContainer");
let inputField = document.getElementById("inputField");

addToDoButton.addEventlistener("click", function(){
    var paragraph =document.createElement("p")
    paragraph.classlist.add("paragraph-styling")
    paragraph.innerText = inputField.value;
    toDoContainer.appendchild(paragraph);
    inputField.value = "";
    paragraph.addEventlistener("click", function(){
        paragraph.style.textDecoration = "line-through"
    })
    paragraph.addEventlistener("dblclick", function(){
        toDoContainer.removechild(paragraph);
    })
})