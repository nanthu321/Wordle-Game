const wordArr = [
    "acquire", "acknowledge", "adequate", "adjacent", "adverse",
    "allocate", "annual", "anticipate", "apparent", "appropriate",
    "assess", "assume", "authoritative", "beneficial", "capable",
    "cease", "clarify", "commence", "comprehensive", "conduct",
    "consequence", "considerable", "consistent", "construct", "contribute",
    "convey", "criteria", "dedicate", "demonstrate", "derive",
    "detect", "disclose", "distinguish", "emphasize", "enable",
    "enhance", "ensure", "establish", "evaluate", "evident",
    "facilitate", "formal", "generate", "implement", "indicate",
    "interpret", "maintain", "monitor", "negligible", "obtain"
];

let randomWord = wordArr[Math.floor(Math.random() * wordArr.length)].toUpperCase();
let health = randomWord.length;
let selectedBtn = "";
let eventName = "";
let selectedLetter = "";

console.log(randomWord);
for (let i = 0; i < randomWord.length; i++) {
    let letterDiv = Object.assign(document.createElement("div"), {
        className: "letterDiv"
    });
    outputContainer.append(letterDiv);
}
let outputContainerChild = document.getElementById("outputContainer").children;
let inputContainerChild = document.getElementById("inputContainer").children;

document.getElementById("inputContainer").addEventListener("click", fun);

function fun(e) {
    if (e.target.tagName == "DIV" || "abcdefghijklmnopqrstuvwxyz".includes(e.key)) {
        selectedLetter = "";
        eventName = e.type;
        if (eventName == "keydown") {
            selectedLetter = e.key.toUpperCase();
            for (let i of inputContainerChild) {
                if (i.innerText === selectedLetter)
                    selectedBtn = i;
            }
        }
        else
            selectedLetter = e.target.innerText;
        
        let indexArr = [];
        randomWord.split(""), randomWord.split("").filter((letr, inx) => {
            if (letr == selectedLetter)
                indexArr.push(inx)
        });

        if (randomWord.includes(selectedLetter)) {
            if (eventName == "keydown")
                selectedBtn.style.cssText = "background-color:#57509d;color:black";
            else
                e.target.style.cssText = "background-color:#57509d;color:black";
            
            for (let inx of indexArr) {
                outputContainerChild[inx].innerText = selectedLetter;
                outputContainerChild[inx].style.cssText = "background-color:#2463ff;color:white";
            }
            if (checkGameWin() == 1) {
               
                setTimeout(() => {
                    popupMsg.innerText = "Congratulation you won!!";
                    successPopup.style.display = "flex";
                }, 400);
            }
        }
        else {
            if (eventName == "keydown") 
                selectedBtn.style.cssText = "background-color:red;color:black";
            else 
                e.target.style.cssText = "background-color:red;color:black";

            if (document.getElementById("healthRange").value == 1) {
                setTimeout(() => {
                    popupMsg.innerText = "Game over, try again :)";
                    successPopup.style.display = "flex";
                }, 100);

            }
            document.getElementById("healthRange").value -= 1;
            health--;
        }
    }
};

let checkGameWin = () => {
    for (let box of outputContainerChild) {
        if (box.innerText.length == 0) {
            return 0;
        }
    }
    return 1;
}

document.getElementById("healthRange").setAttribute("max", health - 3);

document.addEventListener("keydown", fun);

btnSuccessOk.addEventListener("click",()=>{
    successPopup.style.display = "none";
    window.location.reload();
})