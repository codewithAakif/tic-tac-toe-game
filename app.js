let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset");
let newGameBtn=document.getElementById("newbtn")
let winnermsg=document.querySelector(".msg")
let msgcontainer=document.querySelector(".msg-container")
let container=document.querySelector(".container")
let buttons=document.querySelector(".buttons")
let h1=document.querySelector("h1")
let turno = true;
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turno) {
            box.innerHTML = "O"
            turno = false;
        } else {
            box.innerHTML = "X"
            turno = true;
        }
        box.disabled = true;
        wincheker();
    })
})

const wincheker = () => {
    for (let pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerText
        let pos2val = boxes[pattern[1]].innerText
        let pos3val = boxes[pattern[2]].innerText
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner", pos1val)
                showwinner(pos1val)
                container.style.display="none"
                resetButton.style.display="none"
                h1.style.display="none"

            }
        }
    }
}
// This function perform the task of showing winner on the screen
const showwinner=(winner)=>{
    winnermsg.innerText=`Congratulations! the winner is: ${winner}`
    msgcontainer.classList.remove("hide-msg")
    disablebuttons();
}
// This function is refference for disable all buttons when the winner is decleared
const disablebuttons=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
// This function is refference for enabling all buttons for new game when the winner is declared
const enablebuttons=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText=""
    }
}

// This function performing a task of reset and new game
newgame=()=>{
    turno=true
    enablebuttons();
    msgcontainer.classList.add("hide-msg")
    container.style.display="block"
    resetButton.style.display="block"
    h1.style.display="block"

}
newGameBtn.addEventListener("click",newgame)
resetButton.addEventListener("click",newgame)