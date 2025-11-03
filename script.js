let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choices");

const getcomputerchoice = () => {
    const options = ["rock","paper","scissors"];
    let rindex = Math.floor(Math.random() * 3);
    return options[rindex];

}

function winner (uc,cc) {
    if(uc==="rock" && cc === "scissors") return 1 ;
    else if(uc==="paper" && cc === "rock")  return 1;
    else if(uc==="scissors" && cc === "paper") return 1;
    else return 0;
}

const checkwinner = (uc,cc) => {
    const winneris = winner(uc,cc);
    if(winneris){
        document.getElementById("result").innerText = "Congratulations You are the winner";
        document.getElementById("myScore").innerText = Number(document.getElementById("myScore").innerText) + 1;
    }
    else {
        document.getElementById("result").innerText = "Sorry  You lost the game";
        document.getElementById("computerScore").innerText = Number(document.getElementById("computerScore").innerText) + 1;
    }
}

const drawgame = () =>{
    document.getElementById("result").innerText = "It's a DRAW";
}

const playgame = (userchoice) => {
    const cc =getcomputerchoice();
    const uc = userchoice;
    if(uc === cc){
        drawgame();
    }
    else {
        checkwinner(uc,cc);
    }
}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});


const reset = () => {
    document.getElementById("result").innerText = "play your move";
    document.getElementById("myScore").innerText = "0";
    document.getElementById("computerScore").innerText ="0";
}
