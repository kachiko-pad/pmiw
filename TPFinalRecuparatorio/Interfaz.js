class Interfaz {
  dibujarDetective() {
    imageMode(CENTER);
    image(spriteDetective, 710, 395, tamanoDetective, tamanoDetective);
    imageMode(CORNER);
  }

  dibujar(puntaje, segundos) {
    noStroke();
    fill(255, 239, 226, 235);
    rect(0, 0, 800, 72);
    rect(0, 334, 800, 116);

    fill(226, 91, 91);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(16);
    text("TIEMPO", 400, 19);
    textSize(30);
    text(nf(floor(segundos / 60), 2) + ":" + nf(segundos % 60, 2), 400, 48);

    fill(72, 131, 104);
    textAlign(RIGHT, CENTER);
    textSize(26);
    text("Pistas: " + puntaje + " / " + pistasNecesarias, 778, 37);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Recolecta las pistas correctas", 370, 380);
    textStyle(NORMAL);
  }

  dibujarResultado(victoria, puntaje) {
    noStroke();
    fill(30, 30, 30, 190);
    rect(0, 0, 800, 450);
    fill(255);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(30);
    text(victoria ? "CASO RESUELTO" : "SE ACABO EL TIEMPO", 400, 112);
    textStyle(NORMAL);
    textSize(18);
    text("Pistas reunidas: " + puntaje, 400, 155);

    textStyle(BOLD);
    textSize(19);
    text("Creditos", 400, 205);
    textStyle(NORMAL);
    textSize(14);
    text("Minijuego realizado con p5.js", 400, 232);
    text("Historia base: ¿Quién comió el pastel de la Nona?", 400, 254);
    text("Novela visual: Maia Florencia Romero", 400, 276);

    const encima = mouseX >= 290 && mouseX <= 510 && mouseY >= 320 && mouseY <= 374;
    fill(encima ? 83 : 62, encima ? 137 : 116, encima ? 99 : 78);
    rect(290, 320, 220, 54, 10);
    fill(255);
    textStyle(BOLD);
    textSize(17);
    text("JUGAR DE NUEVO", 400, 347);
    textStyle(NORMAL);
  }
}
