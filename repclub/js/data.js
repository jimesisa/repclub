/* =========================================================
   DATOS DEL CATÁLOGO — RepClub
   ---------------------------------------------------------
   Editá directamente aquí para agregar/quitar marcas,
   modelos, colores, precios, tallas o fotos.
   No es necesario tocar script.js ni el HTML.

   Precios en colones (número, sin puntos ni ₡).
   Rutas de imagen relativas a la carpeta del proyecto.
   Usá siempre "/" (nunca "\") en las rutas de imagen: en la web
   una barra invertida no funciona y la foto no carga.
   ========================================================= */

const CATALOG = {

  ropa: {
    kicker: "01 / Ropa",
    title: "Streetwear para todos los días",
    brands: [
      {
        name: "Adidas",
        desc: "Sportswear clásico con identidad urbana.",
        thumb: "img/adidas-logo.jpg",
        models: [
          {
            name: "Adidas CNY Jacket 2026",
            thumb: "img/adicnymain.png",
            variants: [
              { color: "Amarillo", price: 38000, img: "img/Adidas-cny/adidas-cny-amarillo.jpg",  sizes: ["XS","S","M","L","XL"] },
              { color: "Blanco", price: 38000, img: "img/Adidas-cny/adidas-cny-blanco.jpg", sizes: ["XS","S","M","L","XL"] },
              { color: "Celeste",  price: 38000, img: "img/Adidas-cny/adidas-cny-celeste.jpg",  sizes: ["XS","S","M","L","XL"] },
              { color: "Verde", price: 38000, img: "img/Adidas-cny/adidas-cny-verde.jpg", sizes: ["XS","S","M","L","XL"] },
              { color: "Azul", price: 38000, img: "img/Adidas-cny/adidas-cny-azul.jpg", sizes: ["XS","S","M","L","XL"] },
              { color: "Gris", price: 38000, img: "img/Adidas-cny/adidas-cny-gris.jpg", sizes: ["XS","S","M","L","XL"] },
              { color: "Rojo", price: 38000, img: "img/Adidas-cny/adidas-cny-rojo.jpg", sizes: ["S","M","L","XL"] },
            ]
          }
        ]
      },
      {
        name: "Stüssy",
        desc: "Desplegá para ver los modelos disponibles.",
        thumb: "img/stussy.jpg",
        models: [
          {
            name: "Camiseta Stüssy",
            thumb: "img/stussy.jpg",
            variants: [
              { color: "Negro", price: 32000, img: "img/stussy-negro.jpg", sizes: ["S","M","L","XL"] },
              { color: "Crema", price: 32000, img: "img/stussy-crema.jpg", sizes: ["S","M","L","XL"] }
            ]
          }
        ]
      },
      {
        name: "Carhartt",
        desc: "Workwear esencial para todos los días.",
        thumb: "img/carhartt.jpg",
        models: [
          {
            name: "Chaqueta Detroit",
            thumb: "img/carhartt.jpg",
            variants: [
              { color: "Café", price: 39000, img: "img/carhartt-cafe.jpg", sizes: ["S","M","L","XL"] },
              { color: "Gris", price: 39000, img: "img/carhartt-gris.jpg", sizes: ["S","M","L","XL"] }
            ]
          }
        ]
      },
      {
        name: "Acne Studios",
        desc: "Minimalismo escandinavo con actitud.",
        thumb: "img/acne-negro.jpg",
        models: [
          {
            name: "Suéter Face Patch",
            thumb: "img/acne-negro.jpg",
            variants: [
              { color: "Beige", price: 36000, img: "img/acne-beige.jpg", sizes: ["S","M","L"] },
              { color: "Negro", price: 36000, img: "img/acne-negro.jpg", sizes: ["S","M","L"] }
            ]
          }
        ]
      },
      {
        name: "Ralph Lauren",
        desc: "Estilo preppy con clase atemporal.",
        thumb: "img/ralphlauren.jpg",
        models: [
          {
            name: "Polo Piqué Clásico",
            thumb: "img/ralphlauren.jpg",
            variants: [
              { color: "Vino", price: 26000, img: "img/ralphlauren-vino.jpg", sizes: ["S","M","L","XL"] },
              { color: "Azul", price: 26000, img: "img/ralphlauren-azul.jpg", sizes: ["S","M","L","XL"] }
            ]
          }
        ]
      },
      {
        name: "Scuffers",
        desc: "Streetwear con identidad local.",
        thumb: "img/scuffers.jpg",
        models: [
          {
            name: "Set Buzo + Pants",
            thumb: "img/scuffers.jpg",
            variants: [
              { color: "Negro", price: 30000, img: "img/scuffers-negro.jpg", sizes: ["S","M","L","XL"] },
              { color: "Gris",  price: 30000, img: "img/scuffers-gris.jpg",  sizes: ["S","M","L","XL"] }
            ]
          }
        ]
      }
    ]
  },

  zapatos: {
    kicker: "02 / Zapatos",
    title: "Pisada con estilo, siempre.",
    brands: [
      {
        name: "Nike",
        desc: "Siluetas icónicas para el día a día.",
        thumb: "img/nike.jpg",
        models: [
          {
            name: "Air Force 1",
            thumb: "img/nike.jpg",
            variants: [
              { color: "Blanco", price: 42000, img: "img/nike-blanco.jpg", sizes: ["38","39","40","41","42"] },
              { color: "Negro",  price: 42000, img: "img/nike-negro.jpg",  sizes: ["38","39","40","41","42"] }
            ]
          }
        ]
      },
      {
        name: "New Balance",
        desc: "Comodidad retro con estética actual.",
        thumb: "img/newbalance.jpg",
        models: [
          {
            name: "550",
            thumb: "img/newbalance.jpg",
            variants: [
              { color: "Crema", price: 45000, img: "img/newbalance-crema.jpg", sizes: ["38","39","40","41","42"] },
              { color: "Verde", price: 45000, img: "img/newbalance-verde.jpg", sizes: ["38","39","40","41","42"] }
            ]
          }
        ]
      },
      {
        name: "Adidas",
        desc: "Siluetas icónicas para el día a día.",
        thumb: "img/adidas-logo.jpg",
        models: [
          {
            name: "Air Force 1",
            thumb: "img/adidas-logo.jpg",
            variants: [
              { color: "Blanco", price: 42000, img: "img/adidas-blanco.jpg", sizes: ["38","39","40","41","42"] },
              { color: "Negro",  price: 42000, img: "img/adidas-negro.jpg",  sizes: ["38","39","40","41","42"] }
            ]
          }
        ]
      },
      {
        name: "Birkenstock",
        desc: "Comodidad en cada pisada.",
        thumb: "img/birkenstock-logo.jpg",
        models: [
          {
            name: "Boston",
            thumb: "img/birkenstock-logo.jpg",
            variants: [
              { color: "Crema", price: 45000, img: "img/birkenstock-crema.jpg", sizes: ["38","39","40","41","42"] },
              { color: "Verde", price: 45000, img: "img/birkenstock-verde.jpg", sizes: ["38","39","40","41","42"] }
            ]
          }
        ]
      },
    ]
  },


  accesorios: {
    kicker: "03 / Accesorios",
    title: "Los detalles hacen el fit.",
    brands: [
      {
        name: "New Era",
        desc: "Gorras que completan cualquier outfit.",
        thumb: "img/newera.jpg",
        models: [
          {
            name: "9FIFTY Snapback",
            thumb: "img/newera.jpg",
            variants: [
              { color: "Negro", price: 18000, img: "img/newera-negro.jpg", sizes: ["Único"] },
              { color: "Vino",  price: 18000, img: "img/newera-vino.jpg",  sizes: ["Único"] }
            ]
          }
        ]
      }
    ]
  }
};

/* Número de WhatsApp donde llegan los pedidos (formato internacional, sin +, sin espacios) */
const WHATSAPP_NUMBER = "50672748059";
