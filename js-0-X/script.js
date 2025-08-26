
let currentPro = "X";
let arr = Array(9).fill(null);
function winner(){
    if(
        (arr[0] !== null && arr[0] == arr[3] && arr[3] == arr[6]) ||
        (arr[1] !== null && arr[1] == arr[4] && arr[4] == arr[7]) ||
        (arr[2] !== null && arr[2] == arr[5] && arr[5] == arr[8]) ||
        (arr[0] !== null && arr[0] == arr[1] && arr[1] == arr[2]) ||
        (arr[3] !== null && arr[3] == arr[4] && arr[4] == arr[5]) ||
        (arr[6] !== null && arr[6] == arr[7] && arr[7] == arr[8]) ||
        (arr[0] !== null && arr[0] == arr[4] && arr[4] == arr[8]) ||
        (arr[2] !== null && arr[2] == arr[4] && arr[4] == arr[6])
    ){
        alert(`winner is ${currentPro}`);
        currentPro = "";
        return;
    }
    if (!arr.some(e => e === null)) {
    alert("Draw !!");
    currentPro = "";
    return;
}
}
function clickHere(el){
    const id = el.id;
    if(currentPro === "")return;
    if(arr[id] !== null)
       return;
    arr[id] = currentPro;
    el.innerText = currentPro;
    winner();
    if(currentPro !== ""){
    currentPro = currentPro === "X" ? "O" : "X";  
    }
}

const reset = document.querySelector('.reset');


reset.addEventListener('click', () => {
    arr = Array(9).fill(null);
    currentPro = "X"; 
    document.querySelectorAll('.col').forEach(cell => {
        cell.innerText = "";
    });
})