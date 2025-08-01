let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#resetbutton");
let newGame = document.querySelector("#newgame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let mainSection = document.querySelector("#main-section");



let turn0 = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]


const reset =() =>{
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
     document.querySelector("#main-section").classList.remove("blur")
}

boxes.forEach ((box) => {
    box.addEventListener("click", () =>{
      console.log("box was Clicked");
      
      if (turn0 == true ) {
        box.innerHTML = "0";
        turn0 = false;
      }else{
        box.innerHTML = "x"
        turn0 = true;
      }
      box.disabled = true;

      checkWinner();
    })
})

const enableBoxes = () =>{
     for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
 
const disableBoxs = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const isDraw = () => {
    return [...boxes].every(box => box.innerText !== "");
};


const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxs();
    document.querySelector("#main-section").classList.add("blur");
}

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    mainSection.classList.add("blur");
    disableBoxes();
};


const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1); // someone won
            return;
        }
    }

    // No winner found, check for draw
    if (isDraw()) {
        showDraw();
    }
};


newgame.addEventListener("click", reset);
resetbutton.addEventListener("click", reset);