/* ---- DADOS ---- */
const produtos = [
    { emoji: '🖍️', nome: 'Kit Canetas Coloridas 24 Cores', cat: 'Canetas & Lápis', preco: 49.90, de: 69.90, badge: 'pop', rating: 4.8, reviews: 123 },
    { emoji: '📓', nome: 'Caderno Inteligente A5 Personalizado', cat: 'Cadernos & Blocos', preco: 89.90, de: 119.90, badge: 'new', rating: 4.9, reviews: 87 },
    { emoji: '🎨', nome: 'Estojo de Pintura Profissional 72 Peças', cat: 'Materiais de Arte', preco: 159.90, de: 219.90, badge: 'off', rating: 4.7, reviews: 56 },
    { emoji: '🎒', nome: 'Mochila Ergonômica com Compartimento Notebook', cat: 'Mochilas & Estojos', preco: 199.90, de: 279.90, badge: 'pop', rating: 4.8, reviews: 150 },
    { emoji: '🖊️', nome: 'Caneta Gel Apagável Kit 10 Cores', cat: 'Canetas & Lápis', preco: 34.90, de: 49.90, badge: 'new', rating: 4.9, reviews: 98 },
    { emoji: '✂️', nome: 'Kit Tesouras e Estiletes de Precisão', cat: 'Escritório & Organização', preco: 79.90, de: 109.90, badge: 'off', rating: 4.6, reviews: 72 },
    { emoji: '🎁', nome: 'Planner Semanal Não Datado', cat: 'Presentes Criativos', preco: 59.90, de: 79.90, badge: 'pop', rating: 4.7, reviews: 110 },
    { emoji: '📐', nome: 'Kit Geométrico Completo 8 Peças', cat: 'Escritório & Organização', preco: 29.90, de: 39.90, badge: 'new', rating: 4.5, reviews: 65 },
]

/* ---- COUNTDOWN ---- */
function iniciarCountdown() {
    const agora = new Date()
    const fim = new Date(agora)
    fim.setHours(23, 59, 59, 0) // Define o fim para o final do dia atual
    let diff = Math.floor((fim - agora) / 1000)

    function tick() {
        if (diff <= 0) diff = 86399 // Reinicia o countdown para o próximo dia
        const h = Math.floor(diff / 3600)
        const m = Math.floor((diff % 3600) / 60)
        const s = diff % 60
        document.getElementById('cdH').textContent = String(h).padStart(2, '0')
        document.getElementById('cdM').textContent = String(m).padStart(2, '0')
        document.getElementById('cdS').textContent = String(s).padStart(2, '0')
        diff--
    }

    tick();
    setInterval(tick, 1000)
}

/* ---- CARRINHO ---- */
let carrinho = []
const fmt = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function adicionarCarrinho(emoji, nome, preco, cat) {
    const idx = carrinho.findIndex(i => i.nome === nome)
    if (idx > -1) carrinho[idx].qty++
    else carrinho.push({ emoji, nome, preco, cat, qty: 1 })
    atualizarCarrinho()
    toast(`✓ ${nome} adicionado à sacola!`)
}

function removerCarrinho(nome) {
    carrinho = carrinho.filter(i => i.nome !== nome)
    atualizarCarrinho()
}

function alterarQtd(nome, delta) {
    const idx = carrinho.findIndex(i => i.nome === nome)
    if (idx > -1) {
        carrinho[idx].qty += delta
        if (carrinho[idx].qty <= 0) carrinho.splice(idx, 1)
    }
    atualizarCarrinho()
}

function atualizarCarrinho() {
    const total = carrinho.reduce((s, i) => s + i.preco * i.qty, 0)
    const count = carrinho.reduce((s, i) => s + i.qty, 0)
    const badge = document.getElementById('cartBadge')
    badge.style.display = count > 0 ? 'flex' : 'none'
    badge.textContent = count
    document.getElementById('cartEmpty').style.display = carrinho.length === 0 ? 'block' : 'none'
    document.getElementById('cartFoot').style.display = carrinho.length === 0 ? 'none' : 'block'
    document.getElementById('cartItems').innerHTML = carrinho.map(item => `
        <div class="cart-item">
          <div class="cart-item-img">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-cat">${item.cat}</div>
            <div class="cart-item-nome">${item.nome}</div>
            <div class="cart-item-preco">${fmt(item.preco * item.qty)}</div>
          </div>
          <div class="cart-item-ctrl">
            <button class="c-qty-b" onclick="alterarQtd('${item.nome}',-1)">−</button>
            <span class="c-qty-n">${item.qty}</span>
            <button class="c-qty-b" onclick="alterarQtd('${item.nome}',1)">+</button>
          </div>
          <button class="cart-rem" onclick="removerCarrinho('${item.nome}')">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>`).join('')
    document.getElementById('cartSub').textContent = fmt(total)
    document.getElementById('cartTot').textContent = fmt(total)
}

function abrirCarrinho() {
    document.getElementById('cartSidebar').classList.add('open')
    document.getElementById('cartOverlay').classList.add('open')
    document.body.style.overflow = 'hidden'
}

function fecharCarrinho() {
    document.getElementById('cartSidebar').classList.remove('open')
    document.getElementById('cartOverlay').classList.remove('open')
    document.body.style.overflow = ''
}

function pedirWpp() {
    if (!carrinho.length) return
    const lista = carrinho.map(i => `• ${i.qty}x ${i.nome} (${i.cat}) — ${fmt(i.preco * i.qty)}`).join('\n')
    const total = carrinho.reduce((s, i) => s + i.preco * i.qty, 0)
    const msg = encodeURIComponent(`🎨 *Pedido Papel & Cor*\n\n${lista}\n\n*Total: ${fmt(total)}*\n\nPor favor, confirme disponibilidade e forma de pagamento. Obrigado!`)
    window.open(`https://wa.me/5511999990000?text=${msg}`, '_blank')
}

/* ---- RENDERIZAR PRODUTOS ---- */
function renderProds(lista, containerId) {
    const grid = document.getElementById(containerId)
    const badgeLabel = { new: 'NOVO', off: 'OFERTA', pop: 'POPULAR' }

    grid.innerHTML = lista.map(p => {
        const key = p.nome.replace(/[^a-zA-Z0-9]/g, '_')
        const stars = Array.from({ length: 5 }, (_, i) =>
            `<i class="fa${i < Math.floor(p.rating) ? 's' : (i < p.rating ? 's fa-star-half-alt' : 'r')} fa-star"></i>`
        ).join('')

        return `
          <div class="prod-card">
            <span class="prod-badge badge-${p.badge}">${badgeLabel[p.badge]}</span>
            <button class="prod-fav" onclick="toggleFav(this)"><i class="fas fa-heart"></i></button>
            <div class="prod-img">${p.emoji}</div>
            <div class="prod-info">
              <div class="prod-cat">${p.cat}</div>
              <div class="prod-nome">${p.nome}</div>
              <div class="prod-rating">
                ${stars}
                <span>${p.rating} (${p.reviews})</span>
              </div>
              <div class="prod-preco-row">
                <div class="prod-preco">
                  <span class="p-de">R$ ${p.de.toFixed(2).replace('.', ',')}</span>
                  <span class="p-por"><small>R$</small> ${p.preco.toFixed(2).replace('.', ',')}</span>
                </div>
                <button class="add-btn" onclick="adicionarCarrinho('${p.emoji}','${p.nome}',${p.preco},'${p.cat}')">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          </div>`
    }).join('')
}

function toggleFav(btn) {
    btn.classList.toggle('ativo')
    toast(btn.classList.contains('ativo') ? '❤️ Adicionado aos favoritos!' : 'Removido dos favoritos.')
}

/* ---- BUSCA ---- */
function buscar() {
    const termo = document.getElementById('searchInput').value.toLowerCase()
    const resultados = produtos.filter(p =>
        p.nome.toLowerCase().includes(termo) || p.cat.toLowerCase().includes(termo)
    )
    if (resultados.length > 0) {
        renderProds(resultados, 'destaquesGrid');
        document.getElementById('destaques').scrollIntoView({ behavior: 'smooth' })
        toast(`🔎 Encontrados ${resultados.length} resultados para "${termo}"`)
    } else {
        toast(`😔 Nenhum resultado encontrado para "${termo}"`)
    }
}

document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') buscar()
})

/* ---- MENU MOBILE ---- */
function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open')
}

document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('mobileMenu').classList.remove('open')
    })
})

/* ---- NAVBAR SCROLL ---- */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar')
    nav.style.boxShadow = window.scrollY > 50
        ? '0 4px 24px rgba(142,36,170,0.12)'
        : '0 2px 20px rgba(142,36,170,0.08)'

    const sections = ['home', 'destaques', 'categorias', 'ofertas', 'publico', 'sobre', 'contato']
    let atual = ''
    sections.forEach(id => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) atual = id
    })
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active')
        if (a.getAttribute('href') === '#' + atual) a.classList.add('active')
    })
})

/* ---- FORMULÁRIOS ---- */
function handleContato(e) {
    e.preventDefault()
    toast('✅ Mensagem enviada! Em breve entraremos em contato.')
    e.target.reset()
}

function handleNewsletter(e) {
    e.preventDefault()
    toast('📧 E-mail cadastrado! Fique de olho nas novidades e ofertas exclusivas.')
    e.target.reset()
}

/* ---- TOAST ---- */
function toast(msg) {
    const el = document.getElementById('toast')
    document.getElementById('toastMsg').textContent = msg
    el.classList.add('show')
    setTimeout(() => el.classList.remove('show'), 3000)
}

/* ---- ANIMAÇÕES ---- */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1'
                entry.target.style.transform = 'translateY(0)'
            }, i * 70)
            observer.unobserve(entry.target)
        }
    })
}, { threshold: 0.1 })

document.querySelectorAll(
    '.dif-item, .cat-card, .depo-card, .publico-card, .sn-item, .contato-item'
).forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(22px)'
    el.style.transition = 'all 0.5s ease'
    observer.observe(el)
})

/* ---- INICIALIZAR ---- */
renderProds(produtos, 'destaquesGrid')
iniciarCountdown()
atualizarCarrinho()

// Animar cards de produto após renderizar
setTimeout(() => {
    document.querySelectorAll('.prod-card').forEach((el, i) => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(22px)'
        el.style.transition = 'all 0.45s ease'
        setTimeout(() => {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
        }, i * 70)
    })
}, 100)
