const inputBlock = document.getElementById('name')
const submitButton = document.getElementById('submitButton')
const fragment = document.getElementById('toDoList');

submitButton.addEventListener('click' ,handleAddClick);

function handleAddClick(){
    
    const li = fragment.appendChild(document.createElement("li"));

    const button =fragment.appendChild(document.createElement("button"))
    fragment.appendChild(document.createElement("br"))
    const label =fragment.appendChild(document.createElement("label"))
    const checkbox =fragment.appendChild(document.createElement("input"))
    fragment.appendChild(document.createElement("br"))
    checkbox.type="checkbox";
    checkbox.name='checkbox';
    label.for="checkbox";
    label.textContent="DONE"
    document.body.appendChild(fragment);
    li.textContent=inputBlock.value;
    button.textContent='X';
    button.addEventListener('click' ,function(){
        fragment.removeChild(li)
        fragment.removeChild(button)
    });

     checkbox.addEventListener('change' ,function(){
        
        if(checkbox.checked){
       
        li.className="done"
        }else{
        li.className="none"

        }
        
        
    });
    console.log("READY")    
}


