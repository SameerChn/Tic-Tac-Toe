const btn = document.querySelectorAll(".box");
let clear = document.querySelector(".restart");
let msg = document.querySelector("#winner");
let reset = document.querySelector(".restart");
let turn0 = true;

let winPattern = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

btn.forEach(ele => {
    ele.addEventListener("click", () => {
        if(turn0 === true){
        ele.innerText = "X";
        console.log("button was clicked!");
        turn0 = false;
        msg.innerText = `O turn`;
    }
    else{
        ele.innerText = "O";
        msg.innerText = `X turn`;      
        turn0 = true;
    }
    ele.disabled = true;
    winner ()
    });
    
});

const winner = () => {
    hasWinner = false;
    for (let pattern of winPattern) {
    let pos1 = btn[pattern[0]].innerText;
    let pos2 = btn[pattern[1]].innerText;
    let pos3 = btn[pattern[2]].innerText;   

    if ( pos1 !== "" && pos2 !== "" && pos3 !== ""){
        if (pos1 == pos2 && pos2 == pos3){
            msg.innerText = `The winner is ${pos1}`;
            hasWinner = true;
            disableBox ();
            return ;
        } 
    let allFilled = Array.from(btn).every(box => box.innerText !== "");
    if (allFilled && !hasWinner) {
        msg.innerText = "It's a draw! Rematch?";
        disableBox();   
    }};
}};

const disableBox = () => {
    btn.forEach(box => {
        box.disabled = true ;
    });
};

const enableBox = () => {
    btn.forEach(box => {
        box.disabled = false ;
        box.innerText = ""; 
    });
};

reset.addEventListener("click", () => {
    enableBox();
    msg.innerText = `X turn`;
    turn0 = true;
    btn.enabled = true;
});