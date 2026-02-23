const produtos = [
  {
    imagem: "https://picsum.photos/300/200?1",
    descricao: "Produto incrível número 1"
  },
  {
    imagem: "https://picsum.photos/300/200?2",
    descricao: "Produto incrível número 2"
  },
  {
    imagem: "https://picsum.photos/300/200?3",
    descricao: "Produto incrível número 3"
  }
];

const container = document.getElementById("cards-container");

for (let i = 0; i < produtos.length; i++) {
  const card = document.createElement("div");
  card.classList.add("card");
  const subtitulo = document.createElement("h2");
  
  const img = document.createElement("img");
  img.src = produtos[i].imagem;

  const p = document.createElement("p");
  p.textContent = produtos[i].descricao;

  const btn = document.createElement("button");
  btn.textContent = "Saiba mais";

  card.append(img, p, btn);
  container.appendChild(card);
}

//forEach
produtos.forEach(produto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${produto.imagem}">
    <p>${produto.descricao}</p>
    <button>Saiba mais</button>
  `;

  container.appendChild(card);
});
//map
const cards = produtos.map(produto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${produto.imagem}">
    <p>${produto.descricao}</p>
    <button>Saiba mais</button>
  `;

  return card;
});

cards.forEach(card => container.appendChild(card));

//usando While
let i = 0;

while (i < produtos.length) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${produtos[i].imagem}">
    <p>${produtos[i].descricao}</p>
    <button>Saiba mais</button>
  `;

  container.appendChild(card);
  i++;
}
//usando do white

let j = 0;

do {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${produtos[j].imagem}">
    <p>${produtos[j].descricao}</p>
    <button>Saiba mais</button>
  `;

  container.appendChild(card);
  j++;
} while (j < produtos.length);
