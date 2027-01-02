// CONFIGURACIÓN: reemplaza el número con el WhatsApp real, en formato internacional sin + ni espacios.
const WHATSAPP_NUMBER = '584249514791';

// REEMPLAZA las rutas image por tus fotografías individuales.
// Si todavía no tienes la foto, deja image: '' para mostrar un espacio reservado.
const products = [
  {
    name: 'Jabón de Avena y Miel',
    tagline: 'Humecta y suaviza',
    description: 'Una combinación inspirada en la avena y la miel para convertir la limpieza cotidiana en un momento de suavidad y cuidado.',
    image: 'assets/img/avena.png',
    alt: 'Jabón artesanal de avena y miel'
  },
  {
    name: 'Jabón de Sábila',
    tagline: 'Frescura y cuidado',
    description: 'Inspirado en la sábila, este jabón es una invitación a disfrutar de una rutina de cuidado sencilla y natural.',
    image: 'assets/img/sabila.png',
    alt: 'Jabón artesanal de sábila'
  },
  {
    name: 'Jabón de Aceite de Coco',
    tagline: 'Un toque de suavidad',
    description: 'Una variedad inspirada en el coco para acompañar tu ritual diario con una experiencia agradable y delicada.',
    image: 'assets/img/coco.png',
    alt: 'Jabón artesanal de aceite de coco'
  },
  {
    name: 'Jabón de Arroz',
    tagline: 'Suavidad y luminosidad',
    description: 'Inspirado en las propiedades tradicionales del arroz, ideal para brindar una limpieza delicada que acompaña el cuidado diario de tu piel.',
    image: 'assets/img/arroz.png',
    alt: 'Jabón artesanal de arroz'
  }
];

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const root = document.getElementById('products');

products.forEach((product, index) => {
  const article = document.createElement('article');
  article.className = 'product';

  const photo = document.createElement('div');
  photo.className = 'product-photo' + (product.image ? '' : ' placeholder');

  if (product.image) {
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.alt;
    img.loading = 'lazy';
    photo.append(img);
  }

  const info = document.createElement('div');
  info.className = 'product-info';

  const number = document.createElement('span');
  number.className = 'product-number';
  number.textContent = `${String(index + 1).padStart(2, '0')} / COLECCIÓN MAGUCHI`;

  const heading = document.createElement('h3');
  heading.textContent = product.name;

  const tag = document.createElement('span');
  tag.className = 'product-tag';
  tag.textContent = product.tagline;

  const description = document.createElement('p');
  description.textContent = product.description;

  const link = document.createElement('a');
  link.className = 'product-button';
  link.target = '_blank';
  link.rel = 'noopener';
  link.href = whatsappUrl(`Hola, quiero comprar el ${product.name}.`);
  link.textContent = 'Lo quiero ↗';

  info.append(number, heading, tag, description, link);
  article.append(photo, info);
  root.append(article);
});

document.getElementById('general-whatsapp').href = whatsappUrl('Hola, estoy interesado en los jabones.');
document.getElementById('year').textContent = new Date().getFullYear();