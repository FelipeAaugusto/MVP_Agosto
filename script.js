// 1. DADOS DO CARDÁPIO
// O cardápio é definido como um objeto JavaScript, onde cada categoria (entradas, principais, sobremesas, drinks) contém uma lista de itens. Cada item tem um nome, descrição e caminho para a imagem correspondente.
// As imagens estão localizadas na pasta "assets/images" e são referenciadas no objeto menuItems.
// A estrutura do objeto menuItems permite fácil manutenção e expansão do cardápio, bastando adicionar novos itens ou categorias conforme necessário.
const menuItems = {
  entradas: [
    { name: "Croquete de cupim", desc: "Crosta dourada, recheio macio de cupim e molho da casa.", img: "assets/images/croquete-cupim.jpg" },
    { name: "Mandioca crocante", desc: "Mandioca frita, aioli de ervas e limão para espremer na hora.", img: "assets/images/mandioca-crocante.jpg" },
    { name: "Bolinho de arroz e jambu", desc: "Porção generosa, crocante por fora e servida para compartilhar.", img: "assets/images/bolinho-arroz-jambu.jpg" }
  ],
  principais: [
    { name: "Cupim com mandioca", desc: "Cupim braseado, mandioca cremosa e farofa crocante.", img: "assets/images/cupim-mandioca.jpg" },
    { name: "Peixe de rio ao tucupi", desc: "Peixe grelhado, tucupi aromático e ervas frescas.", img: "assets/images/peixe-tucupi.jpg" },
    { name: "Arroz de jambu", desc: "Arroz cremoso, castanhas e ingredientes da estação.", img: "assets/images/arroz-jambu.jpg" }
  ],
  sobremesas: [
    { name: "Pudim da casa", desc: "Pudim cremoso com calda de caramelo e um toque de cumaru.", img: "assets/images/pudim.jpg" },
    { name: "Brigadeiro de castanha", desc: "Chocolate, castanha brasileira e memória de festa boa.", img: "assets/images/brigadeiro-castanha.jpg" },
    { name: "Bolo de rolo", desc: "Camadas fininhas de massa e goiabada, servido sem pressa.", img: "assets/images/bolo-de-rolo.jpg" }
  ],
  drinks: [
    { name: "Caipirinha de limão", desc: "Cachaça, limão fresco, açúcar e gelo. Um clássico bem feito.", img: "assets/images/caipirinha.jpg" },
    { name: "Caju & capim-santo", desc: "Cachaça, caju, limão e frescor de ervas brasileiras.", img: "assets/images/caju-capim-santo.jpg" },
    { name: "Cachaça de guarda", desc: "Uma dose para apreciar devagar, escolhida para fechar a noite.", img: "assets/images/cachaca-de-guarda.jpg" }
  ],
};

// Descrições das categorias do cardápio
// Cada categoria tem uma descrição que será exibida quando o usuário clicar na aba correspondente.
const categoryDescriptions = {
  entradas: "Cultura de boteco, ingredientes brasileiros e porções para dividir. A noite começa à mesa — e pede mais uma rodada.",
  principais: "Poucos pratos, feitos com ingredientes locais e técnicas que respeitam cada receita. Cozinha brasileira de raiz, com cuidado de casa.",
  sobremesas: "Pudim, brigadeiro e bolo de rolo ganham novas camadas com cupuaçu, castanha e cachaça envelhecida. Um doce final, sem pressa.",
  drinks: "Cachaças, frutas brasileiras e ervas frescas se encontram no balcão. Da caipirinha às criações da casa, um copo para cada conversa.",
};

// 2. LÓGICA DO MENU (TABS)
// Seleciona os elementos do DOM que serão manipulados para exibir o cardápio e a descrição da categoria.
const menuGrid = document.querySelector(".menu-grid");
// procura no HTML a <div> com a classe .menu-grid e a guarda para trabalharmos com ela depois.
const categoryIntro = document.querySelector("#category-description");

function renderMenu(category) {
  categoryIntro.textContent = categoryDescriptions[category];
// atualiza o texto da descrição do cardápio de acordo com a categoria selecionada
  menuGrid.innerHTML = menuItems[category].map(item => `
    <article class="menu-card">
      <div class="menu-card-img-wrapper">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
    </article>
  `).join("");
}

// A função renderMenu recebe a categoria selecionada, atualiza a descrição e cria os cards do menu dinamicamente com base nos dados do objeto menuItems.
document.querySelectorAll(".menu-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelector(".menu-tab.is-active").classList.remove("is-active");
    tab.classList.add("is-active");
    renderMenu(tab.dataset.category);
  });
});
// Inicializa o menu com a categoria "entradas" ao carregar a página
renderMenu("entradas"); 

// 3. MENU MOBILE
document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("is-open");
});
// Fecha o menu mobile ao clicar em qualquer link

// 4. ANIMAÇÕES (LENIS + GSAP)
const lenis = new Lenis({ 
  duration: 1.2, 
  smoothWheel: true,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});
// O requestAnimationFrame é necessário para que o Lenis funcione corretamente com o GSAP
function raf(time) { 
  lenis.raf(time); 
  requestAnimationFrame(raf); 
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });

gsap.from(".hero-content > *", { y: 40, opacity: 0, duration: 1, stagger: 0.2 });

gsap.utils.toArray('.section-kicker, .intro-grid, .menu-tabs, .experience-grid, .visit-grid').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: "top 85%" },
    y: 50, opacity: 0, duration: 0.8, ease: "power2.out"
  });
});

gsap.to(".image-story img", {
  yPercent: 15, ease: "none",
  scrollTrigger: { trigger: ".image-story", start: "top bottom", end: "bottom top", scrub: true }
});

// --> CÓDIGO NOVO DA JORNADA (NITAN) <--
gsap.utils.toArray('.journey-step').forEach(step => {
  // O texto e a imagem sobem suavemente quando entram na tela
  gsap.from(step, {
    scrollTrigger: { trigger: step, start: "top 75%" },
    y: 80, opacity: 0, duration: 1.2, ease: "power3.out"
  });

  // Efeito Parallax sutil na imagem de cada etapa
  const img = step.querySelector('img');
  if (img) {
    gsap.to(img, {
      yPercent: 10, ease: "none",
      scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true }
    });
  }
});

ScrollTrigger.create({
  start: 'top -50', // Quando o usuário rolar 50px para baixo
  end: 99999,
  toggleClass: { className: 'scrolled', targets: '.site-header' }
});
// ------------------------------------------------

// 5. CONTROLE DOS MODAIS (TRAVANDO O SCROLL)
const aboutDialog = document.querySelector("#about-dialog");
const resDialog = document.querySelector("#reservation-dialog");

// Abrir os modais (Trava o Lenis)
document.querySelector(".about-open").addEventListener("click", () => {
  aboutDialog.showModal();
  lenis.stop(); 
});

document.querySelectorAll(".reservation-open").forEach(btn => {
  btn.addEventListener("click", () => {
    resDialog.showModal();
    lenis.stop(); 
  });
});

// Fechar os modais (Destrava o Lenis)
aboutDialog.addEventListener("close", () => lenis.start());
resDialog.addEventListener("close", () => lenis.start());

// Os botões apenas mandam o modal fechar. O "close" acima faz o resto.
document.querySelectorAll(".about-close, .about-close-link").forEach(btn => {
  btn.addEventListener("click", () => aboutDialog.close());
});

document.querySelector(".reservation-close").addEventListener("click", () => resDialog.close());

// 6. LÓGICA DO FORMULÁRIO DE RESERVA
const form = document.querySelector("#reservation-form");
const dateField = form.elements.date;

dateField.addEventListener("change", () => {
  const day = new Date(dateField.value).getUTCDay(); 
  if (day === 0 || day === 1) {
    dateField.setCustomValidity("Fechado aos domingos e segundas.");
  } else {
    dateField.setCustomValidity(""); 
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  if (!form.reportValidity()) return; 
  
  const data = new FormData(form);
  const confirmBox = document.querySelector(".reservation-confirmation");
  confirmBox.innerHTML = `<strong>Resumo pronto, ${data.get("name")}!</strong><br>Data: ${data.get("date")}.`;
  confirmBox.hidden = false;
});

document.querySelector("#year").textContent = new Date().getFullYear();

// CONTROLE DE LINKS INTERNOS (ÂNCORAS)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    
    // Se for o botão de voltar ao topo, força ir para o pixel 0
    if (targetId === "#topo") {
      e.preventDefault(); 
      lenis.scrollTo(0, { duration: 1.5 });
    }
    // Para os outros links, deixa o navegador e o Lenis fazerem o trabalho
  });
});