"use strict";
const PRODUCTS = [
  {
    "id": "R-001",
    "name": "Distorsión",
    "category": "Playeras",
    "price": 349,
    "color": "Negro",
    "description": "Playera oversize con el logotipo central y el lema de RUIDO. Una declaración directa.",
    "alt": "Distorsión: Playera oversize con el logotipo central y el lema de RUIDO. Una declaración directa.",
    "image": "r-001.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "S": 6,
      "M": 8,
      "L": 7,
      "XL": 4
    }
  },
  {
    "id": "R-002",
    "name": "Frecuencia",
    "category": "Playeras",
    "price": 329,
    "color": "Negro",
    "description": "Playera negra con detalle de marca pequeño en el pecho y código gráfico industrial.",
    "alt": "Frecuencia: Playera negra con detalle de marca pequeño en el pecho y código gráfico industrial.",
    "image": "r-002.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "S": 5,
      "M": 8,
      "L": 6,
      "XL": 3
    }
  },
  {
    "id": "R-003",
    "name": "Interferencia",
    "category": "Playeras",
    "price": 429,
    "color": "Negro",
    "description": "Playera oversize con grafiti blanco y verde ácido en la espalda. Rompe el silencio.",
    "alt": "Interferencia: Playera oversize con grafiti blanco y verde ácido en la espalda. Rompe el silencio.",
    "image": "r-003.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "S": 4,
      "M": 5,
      "L": 4,
      "XL": 2
    }
  },
  {
    "id": "R-004",
    "name": "Corona",
    "category": "Playeras",
    "price": 299,
    "color": "Negro",
    "description": "Una corona verde ácido sobre una base negra minimalista.",
    "alt": "Corona: Una corona verde ácido sobre una base negra minimalista.",
    "image": "r-004.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "S": 7,
      "M": 8,
      "L": 7,
      "XL": 5
    }
  },
  {
    "id": "R-005",
    "name": "Ácido",
    "category": "Sudaderas",
    "price": 649,
    "color": "Verde ácido",
    "description": "Sudadera oversize verde ácido con logo negro discreto y bolsillo canguro.",
    "alt": "Ácido: Sudadera oversize verde ácido con logo negro discreto y bolsillo canguro.",
    "image": "r-005.webp",
    "width": 850,
    "height": 930,
    "limited": false,
    "stock": {
      "S": 5,
      "M": 1,
      "L": 5,
      "XL": 3
    }
  },
  {
    "id": "R-006",
    "name": "Sombra",
    "category": "Sudaderas",
    "price": 649,
    "color": "Negro",
    "description": "Sudadera negra con logo ácido pequeño, capucha y bolsillo canguro.",
    "alt": "Sombra: Sudadera negra con logo ácido pequeño, capucha y bolsillo canguro.",
    "image": "r-006.webp",
    "width": 850,
    "height": 930,
    "limited": false,
    "stock": {
      "S": 6,
      "M": 7,
      "L": 5,
      "XL": 4
    }
  },
  {
    "id": "R-007",
    "name": "Caos",
    "category": "Sudaderas",
    "price": 799,
    "color": "Negro",
    "description": "Grafiti integral, texturas industriales y contrastes en blanco y verde ácido.",
    "alt": "Caos: Grafiti integral, texturas industriales y contrastes en blanco y verde ácido.",
    "image": "r-007.webp",
    "width": 850,
    "height": 777,
    "limited": true,
    "stock": {
      "S": 3,
      "M": 3,
      "L": 2,
      "XL": 2
    }
  },
  {
    "id": "R-008",
    "name": "Disturbio",
    "category": "Sudaderas",
    "price": 749,
    "color": "Negro",
    "description": "Logo distorsionado de gran formato y trazos de grafiti en contraste.",
    "alt": "Disturbio: Logo distorsionado de gran formato y trazos de grafiti en contraste.",
    "image": "r-008.webp",
    "width": 850,
    "height": 777,
    "limited": false,
    "stock": {
      "S": 4,
      "M": 5,
      "L": 4,
      "XL": 3
    }
  },
  {
    "id": "R-009",
    "name": "Asfalto",
    "category": "Pantalones",
    "price": 699,
    "color": "Negro lavado",
    "description": "Mezclilla baggy negra con rasgados, cadena plateada y detalles gráficos.",
    "alt": "Asfalto: Mezclilla baggy negra con rasgados, cadena plateada y detalles gráficos.",
    "image": "r-009.webp",
    "width": 630,
    "height": 1050,
    "limited": false,
    "stock": {
      "28": 3,
      "30": 5,
      "32": 6,
      "34": 4,
      "36": 2
    }
  },
  {
    "id": "R-010",
    "name": "Distrito",
    "category": "Pantalones",
    "price": 749,
    "color": "Azul medio",
    "description": "Jeans baggy tipo carpenter con rasgados, cadena y costuras de acento.",
    "alt": "Distrito: Jeans baggy tipo carpenter con rasgados, cadena y costuras de acento.",
    "image": "r-010.webp",
    "width": 630,
    "height": 1050,
    "limited": false,
    "stock": {
      "28": 4,
      "30": 5,
      "32": 5,
      "34": 4,
      "36": 2
    }
  },
  {
    "id": "R-011",
    "name": "Subsuelo",
    "category": "Pantalones",
    "price": 729,
    "color": "Gris carbón",
    "description": "Mezclilla gris desgastada con rasgados, cadena y pequeñas marcas ácidas.",
    "alt": "Subsuelo: Mezclilla gris desgastada con rasgados, cadena y pequeñas marcas ácidas.",
    "image": "r-011.webp",
    "width": 630,
    "height": 1050,
    "limited": false,
    "stock": {
      "28": 4,
      "30": 4,
      "32": 5,
      "34": 3,
      "36": 2
    }
  },
  {
    "id": "R-012",
    "name": "Anarquía",
    "category": "Pantalones",
    "price": 749,
    "color": "Azul claro",
    "description": "Jeans de lavado claro con rasgados y grafiti blanco, de corte amplio.",
    "alt": "Anarquía: Jeans de lavado claro con rasgados y grafiti blanco, de corte amplio.",
    "image": "r-012.webp",
    "width": 630,
    "height": 1050,
    "limited": false,
    "stock": {
      "28": 3,
      "30": 4,
      "32": 0,
      "34": 3,
      "36": 2
    }
  },
  {
    "id": "R-013",
    "name": "Gorra Decibel",
    "category": "Complementos",
    "price": 279,
    "color": "Negro lavado",
    "description": "Gorra de mezclilla con corona de grafiti y detalles desgastados.",
    "alt": "Gorra Decibel: Gorra de mezclilla con corona de grafiti y detalles desgastados.",
    "image": "r-013.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "Única ajustable": 0
    }
  },
  {
    "id": "R-014",
    "name": "Jorts Subversión",
    "category": "Complementos",
    "price": 499,
    "color": "Azul medio",
    "description": "Shorts de mezclilla de corte amplio, rasgados, cadena y detalles de calle.",
    "alt": "Jorts Subversión: Shorts de mezclilla de corte amplio, rasgados, cadena y detalles de calle.",
    "image": "r-014.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "28": 4,
      "30": 5,
      "32": 6,
      "34": 3,
      "36": 2
    }
  },
  {
    "id": "R-015",
    "name": "Calcetas Static",
    "category": "Complementos",
    "price": 149,
    "color": "Negro",
    "description": "Calcetas negras con símbolos de grafiti en blanco y puntadas verde ácido.",
    "alt": "Calcetas Static: Calcetas negras con símbolos de grafiti en blanco y puntadas verde ácido.",
    "image": "r-015.webp",
    "width": 787,
    "height": 1050,
    "limited": false,
    "stock": {
      "22–25 cm": 10,
      "26–29 cm": 12
    }
  },
  {
    "id": "R-016",
    "name": "Tenis Underground",
    "category": "Complementos",
    "price": 999,
    "color": "Negro",
    "description": "Tenis urbanos negros con suela robusta, detalles gráficos y cadena lateral.",
    "alt": "Tenis Underground: Tenis urbanos negros con suela robusta, detalles gráficos y cadena lateral.",
    "image": "r-016.webp",
    "width": 787,
    "height": 1050,
    "limited": true,
    "stock": {
      "23 cm": 2,
      "24 cm": 2,
      "25 cm": 3,
      "26 cm": 3,
      "27 cm": 3,
      "28 cm": 2,
      "29 cm": 1
    }
  }
];
