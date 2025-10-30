const GAMEBOARD = document.getElementById('gameboard');
const CONTEXT = GAMEBOARD.getContext('2d');
const SCORETEXT = document.getElementById('scoreValue');


const WIDTH = GAMEBOARD.width;
alert(WIDTH);
const HEIGHT = GAMEBOARD.height;
const UNIT =25;

let FOODX;
let FOODY;
let XVEL = 25;
let YVEL = 0;
let SCORE = 0;
let ACTIVE=true;
let STARTED=false

let SNACK=[
    {X:UNIT*3,Y:0},
    {X:UNIT*2,Y:0},
    {X:UNIT,Y:0},
    {X:0,Y:0}
];
window.addEventListener('keydown',KEYPRESS)



STARTGAME();

function STARTGAME(){
    CONTEXT.fillStyle='#212121';
    CONTEXT.fillRect(0,0,WIDTH,HEIGHT);

    CREATEFOOD();
    DISPLAYFOOD();
    DRAWSNACK();
   

}

function CLEARBOARD(){
    CONTEXT.fillStyle='#212121';
    CONTEXT.fillRect(0,0,WIDTH,HEIGHT);
}

function CREATEFOOD(){
    FOODX = Math.floor(Math.random()* WIDTH/UNIT) * UNIT;
    FOODY = Math.floor(Math.random()* HEIGHT/UNIT) * UNIT;
}
function DISPLAYFOOD(){
    CONTEXT.fillStyle = 'red';
    CONTEXT.fillRect(FOODX,FOODY,UNIT,UNIT);
    
}
function DRAWSNACK(){
    CONTEXT.fillStyle = 'aqua';
    CONTEXT.strokeStyle = '#212121';

    SNACK.forEach((SNACKPART)=>{
        CONTEXT.fillRect(SNACKPART.X,SNACKPART.Y,UNIT,UNIT);
        CONTEXT.strokeRect(SNACKPART.X,SNACKPART.Y,UNIT,UNIT);
    })
}
function MOVESNAKE(){
    const HEAD={X:SNACK[0].X+XVEL,
                Y:SNACK[0].Y+YVEL} 

    SNACK.unshift(HEAD);

    if(SNACK[0].X==FOODX && SNACK[0].Y==FOODY)
    {
        SCORE += 1;
        SCORETEXT.textContent=SCORE;
        CREATEFOOD();
    }
    else
    SNACK.pop();

}

function NEXTTICK(){

    if(ACTIVE){
    setTimeout(()=>{
        CLEARBOARD();
        DISPLAYFOOD();
        MOVESNAKE();
        DRAWSNACK();
        CHECKGAMEOVER();
        NEXTTICK();
    },200)
}
else{
    CLEARBOARD();
    CONTEXT.font='bold 50px Poppins';
    CONTEXT.fillStyle = "White";
    CONTEXT.textAlign = "center";
    CONTEXT.fillText("Game Over!!",WIDTH/2,HEIGHT/2)
}
}

function KEYPRESS(event){
        if(!STARTED){
            STARTED = true;
            NEXTTICK();
        }
        const LEFT = 37;
        const UP = 38;
        const RIGHT = 39;
        const DOWN = 40;

        switch(true){
            case(event.keyCode==LEFT && XVEL!=UNIT):
            XVEL=-UNIT;
            YVEL=0;
            break;

            case(event.keyCode==RIGHT && XVEL!=-UNIT):
            XVEL=UNIT;
            YVEL=0;
            break;

            case(event.keyCode==UP && YVEL!=UNIT):
            XVEL=0;
            YVEL=-UNIT;
            break;

            case(event.keyCode==DOWN && YVEL!=-UNIT):
            XVEL=0;
            YVEL=UNIT;
            break;
        }
}

function CHECKGAMEOVER(){
    switch(true){
        case(SNACK[0].X<0):
        case(SNACK[0].X>=WIDTH):
        case(SNACK[0].Y<0):
        case(SNACK[0].Y>=HEIGHT):
        ACTIVE=false;
        break;
    }
}