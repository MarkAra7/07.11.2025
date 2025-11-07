const inputBlock = document.getElementById('name')
const submitButton = document.getElementById('submitButton')


submitButton.addEventListener('click' ,handleAddClick);
deleteButton=null;
let id =0;
function handleAddClick(){
    const fragment = document.getElementById('toDoList');
    const li = fragment.appendChild(document.createElement("li"));
    const button =fragment.appendChild(document.createElement("button"))
    li.id=id.toString()
    button.className='dele'
    li.textContent = inputBlock.value;
    button.type='submit'
    button.textContent='delete'
    button.value=id
    id++;
    document.body.appendChild(fragment);
    deleteButton = document.getElementsByClassName('dele')
    deleteButton.addEventListener('click' ,handleDeleteClick);
    console.log("READY")
}

function handleDeleteClick(){
const fragment = document.getElementById('toDoList');
const child = document.getElementById(parseInt(deleteButton.value));
const throwawayNode = fragment.removeChild(child);
const throwAw = fragment.removeChild(deleteButton);

if(throwawayNode && throwAw){
    console.log("DELETED")
}
}
