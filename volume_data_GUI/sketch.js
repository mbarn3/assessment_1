let inPersonData;
let callData;
let inPersonBtn;
let callBtn;
let show1 = false;
let show2 = false;
let inPersonPauses = 0;
let callPauses = 0;

async function setup() {
    createCanvas(windowWidth,windowHeight);

//  store JSON data in variables
    callData = await loadJSON("assets/call_data.json");
    inPersonData = await loadJSON("assets/in_person_data.json");

    inPersonBtn = createButton("in person");
    inPersonBtn.position(290,85);
//  call function to change button state
    inPersonBtn.mousePressed(view1);
    
    callBtn = createButton("video call");
    callBtn.position(460,85);
//  call function to change button state
    callBtn.mousePressed(view2);

//  count pauses to store in variables
    getPauseData()
}

function view1() {
//  change show state (true or false) to turn off in person data
    show1 = !show1;
}

function view2() {
//  change show state to turn off video call data
    show2 = !show2;
}

function fetchInPersonData() {
//  plot graph for in person data
    stroke(0,255,0);
    strokeWeight(0.5);
    
    //  set variables for start point and previous point
    let px = 100;
    let py = 500;
    
    // for loop to read JSON values
    for(i=0; i<inPersonData.length; i++){
        
        //  calculate x and y values to plot
        let x = i*(600/inPersonData.length)+100;
        let y = (-inPersonData[i].value*3) + 500;
                
        line(px,py,x,y);
        
        //  store data for previous point
        px = x;
        py = y;
    }
}

function fetchCallData() {
//  plot graph for call data
    stroke(0,0,255);
    strokeWeight(0.5);
    
    //  set variables for start point and previous point
    let px = 100;
    let py = 500;
    
    //  for loop to read JSON values
    for(i=0; i<callData.length; i++){
        
        let x = i*(600/callData.length)+100;
        let y = (-callData[i].value*3) + 500;
                
        line(px,py,x,y);
        
        //  store data for previous point
        px = x;
        py = y;

    }
}

function getPauseData() {
//  work out how many 0s (pauses) are in the data
    for(i=0; i<inPersonData.length; i++){
        if(inPersonData[i].value == 0){
            inPersonPauses++
        }
    }

    for(i=0; i<callData.length; i++){
        if(callData[i].value == 0){
            callPauses++
        }
    }
}

function drawTables() {
//  draw the table
    stroke(255);
    strokeWeight(0.2);
    
    line(100,200,100,500);
    line(100,500,700,500);

    line(800,200,800,500);
    line(800,500,1000,500);
}

function draw() {
    background(0);

//  draw graph labels
    noStroke();
    fill(255);
    textFont("monospace");
    textSize(15);
    
    text("toggle data:",100,100);
    
    text("time",380,550);

    push();
        translate(60,370);
        rotate(-HALF_PI);
        text("volume",0,0);
    pop();

    push();
        translate(800,500);
        rotate(-HALF_PI);
        text("in person",-80,64);
        text("video call",-85,165);
        text("frequency of pauses",80,-40);
    pop();

//  show in person pauses data
    push();
        fill(0,255,0)
        rect(850,500,20,-inPersonPauses/5)
    pop();
    let x = round((inPersonPauses/inPersonData.length)*100)
    text(`${x}%`,850,500-(inPersonPauses/5)-10)
//  show video call pauses data
    push();   
        fill(0,0,255);
        rect(950,500,20,-callPauses/5)
    pop();
    let y = round((callPauses/callData.length)*100)
    text(`${y}%`,950,500-(callPauses/5)-10)

//  call function to draw the tables
    drawTables();

//  if button state is true, show in person data
    if(show1){
        fetchInPersonData()
    }

//  if button state is true, show call data
    if(show2){
        fetchCallData()
    }
}


