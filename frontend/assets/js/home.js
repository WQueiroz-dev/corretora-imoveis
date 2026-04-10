
// Criando dados fakes para o aparência da seção de destaques

const imoveis = [
    {
        id: "1",
        titulo: "Casa de Luxo",
        cidade: "Foz do iguaçu",
        bairro: "Centro",
        preco: "1000000",
        tipo: "Comprar",
        quartos: 4,
        banheiros: 3,
        area: 250,
        imagem: "../assets/images/casa.jpg"
    },

    {
        id: "2",
        titulo: "Apartamento Moderno",
        cidade: "Curitiba",
        bairro: "Centro",
        preco: "500000",
        tipo: "Aluguel",
        quartos: 2,
        banheiros: 2,
        area: 45,
        imagem: "../assets/images/apartamento.jpg"
    },

    {
        id: "3",
        titulo: "Casa de Luxo",
        cidade: "Foz do iguaçu",
        bairro: "Centro",
        preco: "1000000",
        tipo: "Comprar",
        quartos: 4,
        banheiros: 3,
        area: 250,
        imagem: "../assets/images/casa.jpg"
    },

    {
        id: "4",
        titulo: "Apartamento Moderno",
        cidade: "Curitiba",
        bairro: "Centro",
        preco: "500000",
        tipo: "Aluguel",
        quartos: 2,
        banheiros: 2,
        area: 45,
        imagem: "../assets/images/apartamento.jpg"
    }

    
];

function renderImoveis(lista) {
    const grid = document.getElementById("featuredGrid");

      grid.innerHTML = "";

    lista.forEach(imovel => {
       grid.innerHTML += `
<article class="property-card" onclick="irParaImovel('${imovel.id}')">
    
    <div class="image-container">
        <img src="${imovel.imagem}" alt="${imovel.titulo}">
        
        <span class="badge">${imovel.tipo}</span>
        <span class="favorite">❤</span>
        
        <div class="price-overlay">
            R$ ${imovel.preco.toLocaleString()}
        </div>
    </div>

    <div class="property-info">
        <h3>${imovel.titulo}</h3>
        <p class="location">${imovel.cidade} – ${imovel.bairro}</p>

        <div class="details">
            <span>🛏 ${imovel.quartos}</span>
            <span>🛁 ${imovel.banheiros}</span>
            <span>📐 ${imovel.area}m²</span>
        </div>
    </div>

</article>
`;
    });
}

function irParaImovel(id) {
  window.location.href = `imovel.html?id=${id}`;
}

renderImoveis(imoveis);