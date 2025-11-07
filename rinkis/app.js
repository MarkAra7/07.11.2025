const inputBlock = document.getElementById('radius')
const outputBlock = document.getElementById('output')
const submitButton = document.getElementById('submitButton')
const historyBlock = document.getElementById('history')

submitButton.addEventListener('click' ,handleClick);

deleteButton.addEventListener('click' ,handleClick);

function handleClick(){
    console.log(Math.PI) 
     laukums =2*Math.PI*inputBlock.value 
    outputBlock.innerHTML= laukums



    const fragment = document.getElementById('histor');
    const li = fragment.appendChild(document.createElement("li"));
    li.textContent =' Radius: '+ inputBlock.value +' Rinķa Linijas Garums: '+laukums;
    document.body.appendChild(fragment);
}

