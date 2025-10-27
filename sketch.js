let currentStar;
let currentColor;
let currentRotation;
let bgColor;
let scaleFactor = 0.75;
let pastelPalette = []
let currentEyes;

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES); 
  colorMode(HSB,360,100,100)
  pastelPalette = [
    color(210, 25, 95), 
    color(330, 30, 95), 
    color(90, 25, 95),
    color(55, 25, 95  )    
    
  ];

  pickRandomStar();
  pickRandomEyes();
}

function draw() {
  background(bgColor);
  translate(width / 2, height / 2);
  scale(scaleFactor);
  rotate(currentRotation);          
  fill(currentColor);
  

  currentStar(); 
  
 
  currentEyes();
}


function mousePressed() {
  pickRandomStar();
  pickRandomEyes();
}

function pickRandomStar() {
  let stars = [Star1, Star2,Star3, Star4, Star5, Star6];
  currentStar = random(stars);
  let h = random(360);
  let s = random(25,45);
  let b = random(85,100);
  currentColor = color(h,s,b); 

  bgColor = random(pastelPalette);

  currentRotation = random(360); 


}

function pickRandomEyes(){
  let eyes = [Eyes1,Eyes2,Eyes3,Eyes4,Eyes5,Eyes6
  ]
  currentEyes = random(eyes);
}


function Star1() {
  beginShape();
  vertex(0, -173);
  vertex(-44, -42);
  vertex(-190, -39);
  vertex(-71, 38);
  vertex(-113, 174);
  vertex(0, 94);
  vertex(109, 170);
  vertex(71, 45);
  vertex(176, -38);
  vertex(42, -41);
  endShape(CLOSE);
}

function Star2() {
  beginShape();
  vertex(-12, -189);
  vertex(-59, -142);
  vertex(-132, -142);
  vertex(-138, -74);
  vertex(-195, -24);
  vertex(-164, 29);
  vertex(-171, 109);
  vertex(-106, 132);
  vertex(-73, 188);
  vertex(-12, 168);
  vertex(63, 188);
  vertex(101, 126);
  vertex(165, 108);
  vertex(151, 26);
  vertex(194, -28);
  vertex(135, -71);
  vertex(125, -145);
  vertex(47, -143);
  endShape(CLOSE);
}

function Star3() {
  beginShape();
  vertex(-2, -163);
  vertex(-52, -103);
  vertex(-137, -107);
  vertex(-118, -26);
  vertex(-169, 34);
  vertex(-94, 71);
  vertex(-80, 148);
  vertex(-2, 115);
  vertex(68, 150);
  vertex(81, 73);
  vertex(155, 34);
  vertex(107, -24);
  vertex(122, -103);
  vertex(44, -103);
  endShape(CLOSE);
}

function Star4() {
  beginShape();
  vertex(0, -182);
  vertex(-26, -55);
  vertex(-148, -110);
  vertex(-71, -10);
  vertex(-180, 49);
  vertex(-59, 53);
  vertex(-84, 180);
  vertex(-6, 81);
  vertex(82, 180);
  vertex(56, 52);
  vertex(185, 53);
  vertex(66, -6);
  vertex(157, -110);
  vertex(27, -53);
  endShape(CLOSE);
}

function Star5() {
  beginShape();
  vertex(7, -82);
  vertex(-68, -156);
  vertex(-69, -49);
  vertex(-171, -48);
  vertex(-103, 30);
  vertex(-171, 104);
  vertex(-66, 100);
  vertex(-66, 210);
  vertex(7, 132);
  vertex(83, 204);
  vertex(84, 103);
  vertex(187, 99);
  vertex(116, 27);
  vertex(187, -42);
  vertex(83, -45);
  vertex(83, -156);
  vertex(7, -82);
  endShape(CLOSE);
}

function Star6( ){
  beginShape();
  vertex(0,-176)
  vertex(-19,-117)
  vertex(-57,-167)
  vertex(-57,-104)
  vertex(-109,-139)
  vertex(-88,-80)
  vertex(-148,-96)
  vertex(-109,-47)
  vertex(-172,-42)
  vertex(-119,-8)
  vertex(-177,15)
  vertex(-116,30)
  vertex(-163,72)
  vertex(-100,66)
  vertex(-131,121)
  vertex(-73,95)
  vertex(-84,157)
  vertex(-39,114)
  vertex(-29,176)
  vertex(0,121)
  vertex(29,176)
  vertex(38,114)
  vertex(84,157)
  vertex(73,95)
  vertex(130,121)
  vertex(100,66)
  vertex(162,72)
  vertex(116,30)
  vertex(177,16)
  vertex(119,-8)
  vertex(172,-42)
  vertex(109,-46)
  vertex(149,-96)
  vertex(88,-79)
  vertex(109,-139)
  vertex(57,-106)
  vertex(57,-167)
  vertex(19,-117)
  endShape(CLOSE);
}


function Eyes1(){
  noStroke();
  fill('white')
  ellipse(0,0,123,145)
  fill('Black')
  ellipse(4,22,64,64)
  fill('white')
  ellipse(12,27,11,31)

}

function Eyes2(){
  fill('white')
  noStroke()
  beginShape()
  vertex(-60,-22)
  vertex(-107,-13)
  vertex(-81,22)
  vertex(-11,22)
  endShape(CLOSE)

  beginShape()
  vertex(60,-22)
  vertex(11,22)
  vertex(81,21)
  vertex(107,-13)
  endShape(CLOSE)

  fill('black')
  beginShape()
  vertex(45,-8)
  vertex(45,21)
  vertex(64,21)
  vertex(75,-19)
  vertex(60,-22)
  endShape(CLOSE)

  fill('black')
  beginShape()
  vertex(-60,-22)
  vertex(-75,-19)
  vertex(-64,22)
  vertex(-45,21)
  vertex(-45,-8)
  endShape(CLOSE)

}
function Eyes3(){
fill('black')
rect(-31,0,20,79)
rect(31,0,20,79)

fill('white')
ellipse(-27,20,5,30)
ellipse(36,20,5,30)
}

function Eyes4(){
fill('black')
ellipse(-51,-21,66,66)
ellipse(51,13,66,66)

fill('white')
ellipse(-42,-20,29,29)
ellipse(42,13,29,29)
}
function Eyes5(){
fill('black')
ellipse(34,-9,45,45)
ellipse(-34,9,45,45)
}

function Eyes6(){
fill('black')
ellipse(65,-9,45,45)
ellipse(-34,9,45,45)
fill('white')
ellipse(65,-8,3,3)
ellipse(-35,9,3,3)
}