let userscore=0;
let compscore=0;

const userscorepara=document.querySelector("#u-s");
const compscorepara=document.querySelector("#c-s");
const choices=document.querySelectorAll(".choice");
  
const gencompchoice=()=>{
    const options=["rock","paper","scissors"];
   const indx=Math.floor(Math.random()*3);
   console.log("computer choice is:",options[indx]);
     return options[indx];
};

const winnerpara= document.querySelector("#winner-para");
   const drawGame=(userchoice, compchoice)=>{
    winnerpara.innerText="Game draw both cancel each other";
    winnerpara.style.backgroundColor="orange";
   };

    const showwinner=(userwin,userchoice,compchoice)=>{
     if(userwin){
        winnerpara.innerText=`You win! your ${userchoice} beats ${compchoice}`;
        userscore++;
        userscorepara.innerText=userscore;
        winnerpara.style.backgroundColor="green";
     }
     else{
        winnerpara.innerText=`Comp win! comp ${compchoice} beats ${userchoice}`;
        compscore++;
        compscorepara.innerText=compscore;
        winnerpara.style.backgroundColor="red";
     }
    };
const playgame=(userchoice)=>{
  const compchoice=gencompchoice();
  if(userchoice===compchoice){
    drawGame();
  }
    else {
        let userwin=true;
        if(userchoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }
        else if(userchoice==="paper"){
                userwin=compchoice==="scissors"?false:true;
            }
        
            else{
                    userwin=compchoice==="rock"?true:false;
                }
                showwinner(userwin,userchoice,compchoice);
            }
    
        };
choices.forEach( (choice)  =>  {
choice.addEventListener("click"  , ()=>{
    const userchoice=choice.getAttribute("id");
     playgame(userchoice);
});
});
