let userscore = 0;
let compscore = 0;
 const choices = document.querySelectorAll(".choice");
 const msg =document.querySelector(".msg");
 const userScore1=document.querySelector("#userscore");
 const compScore1=document.querySelector("#compscore");

 const genCompChoice=()=>{
    const option=["rock","paper","scissors"];
    const randIndex=Math.floor(Math.random()*3);
    return option[randIndex];
 };

 const drawGame=()=>{
    msg.innerText="Match draw! ";
    msg.style.backgroundColor="#081b31";
 }

 const showWinner=(userWin,userChoice,compChoice)=>
    {
         if(userWin)
            {
              userscore++;
              userScore1.innerText=userscore;
              msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
              msg.style.backgroundColor="green";
            }
      else
     {
        compscore++;
        compScore1.innerText=compscore;
         msg.innerText=`You Lose! ${compChoice} beats Your ${userChoice}`; 
          msg.style.backgroundColor="red";
     }
  };
 
 const playGame=(userChoice)=>{
     const compChoice=genCompChoice();
     if(userChoice===compChoice)
       {
        drawGame();
       }
       else{
        let userWin=true;
        if(userChoice==="rock"){
           userWin= compChoice==="paper"? false : true; 
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissors"? false : true;
        }
        else{
           userWin= compChoice==="rock"? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
        }
       };
 


 choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>{
       const userChoice= choice.getAttribute("id");
        playGame(userChoice);

    });
});