
function setup() {
    createCanvas(400, 400);
}

function draw() {

    if (mouseIsPressed) {
        translate(random(-5, 5), random(-5, 5));
    }
    background(255)

    //Base usada
    fill(0);
    noStroke();
    beginShape();
        vertex(320, 0);
        vertex(400, 300);
        vertex(400, 0);
    endShape(CLOSE);

    fill(0);
    noStroke();
    beginShape();
        vertex(0, 0);
        vertex(320, 0);
        vertex(0, 400);
    endShape(CLOSE);

    fill(0);
    noStroke();
    beginShape();
        vertex(400, 400);
        vertex(0, 400);
        vertex(400, 300);
    endShape(CLOSE);
    //Fim

    //Triangulo de baixo
    fill(118, 28, 27); //vermelho
    noStroke();
    beginShape();
        vertex(0, 400);
        vertex(100, 400);
        vertex(91, 377);
    endShape(CLOSE);

    fill(34, 71, 142); //azul
    noStroke();
    beginShape();
        vertex(100, 400);
        vertex(90, 377);
        vertex(190, 352);
        vertex(200, 400)
    endShape(CLOSE);

    fill(12, 78, 48); //verde
    noStroke();
    beginShape();
        vertex(200, 400);
        vertex(190, 352);
        vertex(280, 329);
        vertex(300, 400)
    endShape(CLOSE);

    fill(187, 109, 30); //amarelo
    noStroke();
    beginShape();
        vertex(300, 400);
        vertex(280, 329);
        vertex(400, 300);
        vertex(400, 400);
    endShape(CLOSE);


    //triangulo da direita
    fill(118, 28, 27); //vermelho
    noStroke();
    beginShape();
        vertex(400, 300);
        vertex(400, 200);
        vertex(373, 200);
    endShape(CLOSE);

    fill(34, 71, 142); //azul
    noStroke();
    beginShape();
        vertex(400, 200);
        vertex(373, 200);
        vertex(349, 110);
        vertex(400, 100);
    endShape(CLOSE);

    fill(12, 78, 48); //verde
    noStroke();
    beginShape();
        vertex(400, 100);
        vertex(349, 110);
        vertex(320, 0);
        vertex(400, 0);
    endShape(CLOSE);


    //Triangulo da esquerda
    fill(187, 109, 30); //amarelo
    noStroke();
    beginShape();
        vertex(320, 0);
        vertex(160, 0);
        vertex(256, 80);
    endShape(CLOSE);

    fill(118, 28, 27); //vermelho
    noStroke();
    beginShape();
        vertex(160, 0);
        vertex(0, 0);
        vertex(176, 180);
        vertex(256, 80);
    endShape(CLOSE);

    fill(34, 71, 142); //azul
    noStroke();
    beginShape();
        vertex(0, 0);
        vertex(0, 140);
        vertex(112, 260);
        vertex(176, 180);
    endShape(CLOSE);

    fill(12, 78, 48); //verde
    noStroke();
    beginShape();
        vertex(0, 140);
        vertex(0, 270);
        vertex(55, 331);
        vertex(112, 260);
    endShape(CLOSE);

    fill(187, 109, 30); //amarelo
    noStroke();
    beginShape();
        vertex(0, 270);
        vertex(0, 400);
        vertex(55, 331);
    endShape(CLOSE);

    if (mouseIsPressed){
        filter(INVERT);
    }
}
