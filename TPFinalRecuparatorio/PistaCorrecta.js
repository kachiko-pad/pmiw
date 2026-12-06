class PistaCorrecta {
  constructor(x, y, nombreImagen) {
    this.x = x;
    this.y = y;
    this.correcta = true;
    this.imagen = spritesPistas[nombreImagen];
    this.aparecioEn = millis();
    this.duracion = random(2500, 4300);
  }

  aura() {
    push();
    translate(this.x, this.y);
    noStroke();
    fill(color(80, 255, 116, 80));
    ellipse(0, 0, tamanoObjeto * 1.35, tamanoObjeto * 1.35);
    imageMode(CENTER);
    image(this.imagen, 0, 0, tamanoObjeto, tamanoObjeto);
    imageMode(CORNER);
    pop();
  }

  terminoTiempo() {
    return millis() - this.aparecioEn > this.duracion;
  }

  contiene(x, y) {
    return dist(x, y, this.x, this.y) < tamanoObjeto * 0.48;
  }
}
