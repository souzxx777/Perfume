// Base de dados expandida para 23 perfumes
const perfumes = [
    { id: 1, nome: "Oud Royale", preco: 750, genero: "masculino", familia: "amadeirado", img: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=600", desc: "Notas profundas de Agarwood e Tabaco.", reviews: ["Riqueza pura", "O melhor que já tive"] },
    { id: 2, nome: "Amber Silk", preco: 380, genero: "feminino", familia: "doce", img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600", desc: "Âmbar suave com toques de Baunilha.", reviews: ["Doce e elegante"] },
    { id: 3, nome: "Sultan Musk", preco: 450, genero: "masculino", familia: "amadeirado", img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600", desc: "Almíscar Branco com Sândalo Real.", reviews: ["Cheiro de limpeza e poder"] }
];

// Preenchendo até 23 perfumes
for(let i=4; i<=23; i++) {
    perfumes.push({
        id: i,
        nome: `Essência Al-Majed ${i}`,
        preco: i % 2 === 0 ? 320 : 590,
        genero: i % 2 === 0 ? "masculino" : "feminino",
        familia: i % 3 === 0 ? "doce" : "amadeirado",
        img: "https://images.unsplash.com/photo-1592914610354-fd35984456b0?w=600",
        desc: "Fragrância importada de Dubai com selo de autenticidade.",
        reviews: ["Maravilhoso", "Fixação impecável"]
    });
}

let cart = [];

function showSection(id) {
    document.querySelectorAll('.section-container').forEach(s => s.style.display = 'none');
    document.getElementById(id + '-section').style.display = 'block';
    window.scrollTo(0,0);
}

function renderGrid(list) {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${p.img}" onclick="showDetails(${p.id})">
            <h4 style="margin: 15px 0; font-family: 'Cinzel Decorative'">${p.nome}</h4>
            <p style="color:var(--gold); margin-bottom:15px;">R$ ${p.preco},00</p>
            <button class="btn-primary" style="padding:10px; font-size:0.7rem; width:100%" onclick="addToCart(${p.id})">ADICIONAR</button>
        </div>
    `).join('');
}

function showDetails(id) {
    const p = perfumes.find(i => i.id === id);
    const content = document.getElementById('detail-content');
    content.innerHTML = `
        <button class="close-overlay" onclick="closeDetails()">FECHAR ✥</button>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:40px;">
            <img src="${p.img}" style="width:100%">
            <div>
                <h2 style="font-family:'Playfair Display'; font-size:2.5rem">${p.nome}</h2>
                <p style="margin:20px 0; color:#aaa">${p.desc}</p>
                <div style="background:#111; padding:20px; border-left:3px solid var(--gold)">
                    <strong>AROMA:</strong> ${p.familia.toUpperCase()}
                </div>
                <h3 style="margin-top:30px; font-size:2rem">R$ ${p.preco},00</h3>
                <button class="btn-primary" style="width:100%; margin-top:20px" onclick="addToCart(${p.id})">ADICIONAR AO CARRINHO</button>
            </div>
        </div>
    `;
    document.getElementById('product-detail-view').style.display = 'block';
}

function closeDetails() { document.getElementById('product-detail-view').style.display = 'none'; }

function applyFilters() {
    const gender = document.getElementById('filter-gender').value;
    const scent = document.getElementById('filter-scent').value;
    const filtered = perfumes.filter(p => (gender === 'all' || p.genero === gender) && (scent === 'all' || p.familia === scent));
    renderGrid(filtered);
}

function addToCart(id) {
    const p = perfumes.find(i => i.id === id);
    cart.push(p);
    updateCart();
    alert(p.nome + " adicionado ao carrinho!");
}

function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('cart-items').innerHTML = cart.map((p, i) => `
        <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #222; padding:5px;">
            <span>${p.nome}</span>
            <span>R$ ${p.preco} <button onclick="remove(${i})" style="color:red; background:none; border:none; cursor:pointer">X</button></span>
        </div>`).join('');
    const total = cart.reduce((s, p) => s + p.preco, 0);
    document.getElementById('total-price').innerText = `R$ ${total},00`;
}

function remove(i) { cart.splice(i, 1); updateCart(); }

function toggleCart() {
    const el = document.getElementById('cart-overlay');
    el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
    if(cart.length === 0) return alert("Carrinho vazio!");
    const msg = encodeURIComponent("Olá, gostaria de reservar: " + cart.map(p => p.nome).join(", "));
    window.open("https://wa.me/5511999999999?text=" + msg);
}

window.onload = () => renderGrid(perfumes);