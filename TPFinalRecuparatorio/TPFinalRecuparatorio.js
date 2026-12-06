let fondo;
let spritesPistas = {};
let spriteDetective;
let sonidoPop;
let musicaFondo;
let pistas = [];
let cantidadPistas = 0;
let inicioEn;
let ultimaAparicion;
let terminado = false;
let gano = false;
let musicaIniciada = false;
let mouseEstabaPresionado = false;
let interfaz;

const duracionJuego = 60;
const pistasNecesarias = 30;
const tamanoObjeto = 92;
const tamanoDetective = 210;

const tiposPistas = [
  { imagen: "pistacorrecta1.png", correcta: true },
  { imagen: "pistacorrecta2.png", correcta: true },
  { imagen: "pistacorrecta3.png", correcta: true },
  { imagen: "pistaincorrecta1.png", correcta: false },
  { imagen: "pistaincorrecta2.png", correcta: false },
  { imagen: "pistaincorrecta3.png", correcta: false }
];

function preload() {
  fondo = loadImage("fondo.png");
  spriteDetective = loadImage("detectivesprite1.png");

  for (let tipo of tiposPistas) {
    spritesPistas[tipo.imagen] = loadImage(tipo.imagen);
  }
}

function setup() {
  createCanvas(800, 450);
  textFont("Georgia");

  sonidoPop = new Audio("popsoundeffect.mp3");
  musicaFondo = new Audio("musicadefondo.mp3");
  musicaFondo.loop = true;
  musicaFondo.volume = 0.3;

  interfaz = new Interfaz();
  inicioEn = millis();
  ultimaAparicion = inicioEn;
}

function draw() {
  if (mouseIsPressed && !mouseEstabaPresionado) {
    clic(mouseX, mouseY);
  }
  mouseEstabaPresionado = mouseIsPressed;

  actualizar();

  image(fondo, 0, 0, 800, 450);
  interfaz.dibujar(cantidadPistas, segundosRestantes());

  for (let pista of pistas) {
    pista.dibujar();
  }

  interfaz.dibujarDetective();

  if (terminado) {
    interfaz.dibujarResultado(gano, cantidadPistas);
  }
}

function actualizar() {
  for (let i = pistas.length - 1; i >= 0; i--) {
    if (pistas[i].terminoTiempo()) {
      pistas.splice(i, 1);
    }
  }

  if (terminado) {
    return;
  }

  const segundos = duracionJuego - floor((millis() - inicioEn) / 1000);

  if (cantidadPistas >= pistasNecesarias || segundos <= 0) {
    terminado = true;
    gano = cantidadPistas >= pistasNecesarias;
    return;
  }

  if (pistas.length < 8 && millis() - ultimaAparicion > random(550, 850)) {
    const tipo = random(tiposPistas);
    const x = random(60, 740);
    const y = random(112, 292);

    if (tipo.correcta) {
      pistas.push(new PistaCorrecta(x, y, tipo.imagen));
    } else {
      pistas.push(new PistaIncorrecta(x, y, tipo.imagen));
    }

    ultimaAparicion = millis();
  }
}

function reiniciar() {
  pistas = [];
  cantidadPistas = 0;
  inicioEn = millis();
  ultimaAparicion = inicioEn;
  terminado = false;
  gano = false;
}

function segundosRestantes() {
  return max(0, duracionJuego - floor((millis() - inicioEn) / 1000));
}

function clic(x, y) {
  if (!musicaIniciada) {
    musicaFondo.play().then(() => {
      musicaIniciada = true;
    }).catch(() => {});
  }

  if (terminado) {
    if (x >= 290 && x <= 510 && y >= 320 && y <= 374) {
      reiniciar();
    }
    return;
  }

  for (let i = pistas.length - 1; i >= 0; i--) {
    const pista = pistas[i];

    if (pista.contiene(x, y)) {
      pistas.splice(i, 1);
      cantidadPistas += pista.correcta ? 1 : -1;
      sonidoPop.currentTime = 0;
      sonidoPop.play().catch(() => {});
      break;
    }
  }
}