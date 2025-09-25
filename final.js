
            let computerMove = '';
            let score = JSON.parse(localStorage.getItem('score'))||{
             wins:0,
            lose :0,
            tie:0
           };
           updateScore();        
     
    function scoreRecord(){
        score={
        wins : 0,
        lose : 0,
        tie : 0
    }
    localStorage.removeItem('score');
    updateScore();
}
         function finalGame(playerMove){
                selection();
                  let result='';
                if(computerMove === playerMove){
                    result = `You Tie`;
                    score.tie++;
                }
                else if(playerMove === 'rock' && computerMove === 'scissors'||
                        playerMove === 'paper'&& computerMove === 'rock'||
                        playerMove === 'scissors'&& computerMove ==='paper'
                ){
                    result = `You Win`;
                    score.wins++;
                }
                else{
                    result = `You Lose`;
                    score.lose++;
                }

              localStorage.setItem('score',JSON.stringify(score));

                document.querySelector('.js-result').innerHTML = `<p>${result} !</p>You 
                 <img class="small-css" src="${playerMove}-emoji.png">
        <img class="small-css" src="${computerMove}-emoji.png">computer`;
            
                updateScore();
         }
    

       function selection(){
            const randomNumber = Math.random();
          
            if(randomNumber >=0 && randomNumber <1/3){
                computerMove = 'rock';
            }else if(randomNumber >=1/3 && randomNumber <2/3){
                computerMove = 'paper';
            }else if(randomNumber >=2/3 && randomNumber<=1){
                computerMove = 'scissors';
            }
            return computerMove;
        }
        function updateScore(){
    document.querySelector('.js-score').innerHTML =`Wins : ${score.wins}  Lost : ${score.lose}   Tie : ${score.tie}`;
}
// document.querySelector('.js-result').innerHTML = `<p>You ${result}!<p> <br> You ${playerMove} - computer ${computerMove}computer`;
//   updateScore();
let isAuto = false;
let intervalId;
function autoplay(){
    if(!isAuto){
   intervalId = setInterval(function(){
       const playerMove = selection();
        finalGame(playerMove);
    },1000);
    isAuto = true;
    }
    else{
        clearInterval(intervalId);
        isAuto = false;
    }
}