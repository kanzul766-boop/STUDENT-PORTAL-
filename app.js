
var names = [];
var classes = [];


function addStudent() {
    var nameInput = document.getElementById("stuName").value; 
    var classInput = document.getElementById("stuClass").value;

    
    if (nameInput === "" || classInput === "") {
        alert("Please fill all fields!"); 
    } else {
      
        names.push(nameInput);
        classes.push(classInput);
       
        document.getElementById("stuName").value = "";
        document.getElementById("stuClass").value = "";
        
        renderTable();
    }
}


function renderTable() {
    var tableBody = document.getElementById("tBody");
    tableBody.innerHTML = "";

    for (var i = 0; i < names.length; i++) {
       
        tableBody.innerHTML += `<tr><td>${names[i]}</td><td>${classes[i]}</td><td><button class="btn" onclick='editRow(${i})'>Edit</button> <button class="btn" onclick='deleteRow(${i})'>Delete</button></td></tr>`;
    }
}


function deleteRow(index) {
    names.splice(index, 1);
    classes.splice(index, 1);
    renderTable();
}


function editRow(index) {
    var editDiv = document.getElementById("editArea");
    editDiv.className = "show"; 


    document.getElementById("editIndex").value = index;
    document.getElementById("editName").value = names[index];
    document.getElementById("editClass").value = classes[index];
}


function saveEdit() {
    var index = document.getElementById("editIndex").value;
    

    names[index] = document.getElementById("editName").value;
    classes[index] = document.getElementById("editClass").value;

    cancelEdit();
    renderTable(); 
}

function cancelEdit() {
    document.getElementById("editArea").className = "hidden";
}
