class PistaIncorrecta {
  constructor(x, y, nombreImagen) {
    this.x = x;
    this.y = y;
    this.correcta = false;
    this.imagen = spritesPistas[nombreImagen];
    this.aparecioEn = millis();
    this.duracion = random(2500, 4300);
  }

  aura() {
    push();
    translate(this.x, this.y);
    noStroke();
    fill(color(255, 55, 70, 80));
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
