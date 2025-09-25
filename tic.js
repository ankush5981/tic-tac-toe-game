let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector("#new-btn")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let turn0=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=> {
   box.addEventListener("click",()=> {
    console.log("box was clicked");
    if(turn0){
        box.innerText = "O";
        turn0 = false;}
        else{
            box.innerText= "X"
            turn0 = true;
    }
    box.disabled = true;
    checkWinner();
   });
});

const showWinner=()=>{
    msg.innerText='Congratulations, Winner is ${winner}';
    msgContainer.classList.remove('hide')
}

const checkWinner = () => {
   for(let pattern of winPatterns){
     
            if((arr[0] !==null &&  arr[0]==arr[1]&&arr[1]==arr[2])||
               (arr[0] !==null &&  arr[0]==arr[3]&&arr[3]==arr[6])|| 
               (arr[0] !==null &&  arr[0]==arr[4]&&arr[4]==arr[8])||
               (arr[1] !==null &&  arr[1]==arr[4]&&arr[4]==arr[7])||
               (arr[2] !==null &&  arr[2]==arr[5]&&arr[5]==arr[8])||
               (arr[2] !==null &&  arr[2]==arr[4]&&arr[4]==arr[6])||
               (arr[3] !==null &&  arr[3]==arr[4]&&arr[4]==arr[5])||
               (arr[6] !==null &&  arr[6]==arr[7]&&arr[7]==arr[8]) 
            ){
             showWinner()
            }
   
        
        }
    }
     
