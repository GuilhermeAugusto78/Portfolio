// @guilherme.augusto78
(function(){
  "use strict";
  var screens = Array.prototype.slice.call(document.querySelectorAll("[data-screen]"));
  var layout = document.getElementById("layout");
  var backBtn = document.getElementById("backBtn");
  var progressLabel = document.getElementById("progressLabel");
  var progressFill = document.getElementById("progressFill");
  var progressBar = document.getElementById("progressBar");
  var progressZone = document.getElementById("progressZone");
  var current = 0;
  var answers = {};
  var loadTimer = null;
  var QUIZ_TOTAL = 14; /* telas até o resultado, fora abertura/oferta */

  var labels = {
    stage:{zero:"ainda não começou",montando:"está montando a loja","sem-vendas":"tem loja no ar sem vendas",pouco:"já vende, mas pouco"},
    bottleneck:{produto:"Escolha do produto / fornecedor",pagina:"Página da loja que não passa confiança",checkout:"Checkout, pagamentos e frete",trafego:"Trazer tráfego para a loja",confianca:"Falta de prova social",comeco:"Não saber por onde começar"},
    goal:{validar:"Validar um produto",montar:"Loja montada e pronta","primeira-venda":"A primeira venda",consistencia:"Vender toda semana"},
    time:{"pouco-tempo":"Até 3h por semana (à noite)",medio:"4 a 8h por semana",muito:"Mais de 8h por semana"},
    frustration:{"visitas-sem-venda":"gente entra na loja e não compra","sem-visitas":"ninguém visita sua loja",gastando:"você gasta com anúncio e não volta nada",travado:"você está travado sem saber por onde começar",comparacao:"você vê todo mundo vendendo, menos você"}
  };

  function track(){
    return (answers.stage === "sem-vendas" || answers.stage === "pouco")
      ? {id:"parada", name:"Trilha B · Loja parada", start:"Auditoria da página e do checkout"}
      : {id:"zero", name:"Trilha A · Do zero à primeira venda", start:"Escolha e validação do produto"};
  }

  function scores(){
    var base = {zero:[25,10,15,10],montando:[45,35,30,20],"sem-vendas":[55,60,35,30],pouco:[65,70,50,45]}[answers.stage] || [40,35,30,25];
    var s = {produto:base[0], loja:base[1], conversao:base[2], trafego:base[3]};
    if(answers.product === "definido") s.produto += 25;
    if(answers.product === "ideias") s.produto += 8;
    if(answers.product === "trocando") s.produto -= 12;
    if(answers.product === "nao-sei") s.produto -= 10;
    (answers.bottlenecks || []).forEach(function(b){
      if(b === "produto") s.produto -= 22;
      if(b === "pagina") { s.loja -= 20; s.conversao -= 18; }
      if(b === "checkout") s.conversao -= 24;
      if(b === "trafego") s.trafego -= 22;
      if(b === "confianca") s.conversao -= 14;
      if(b === "comeco") { s.produto -= 10; s.loja -= 10; s.trafego -= 8; }
    });
    if(answers.budget === "zero-orc") s.trafego -= 6;
    if(answers.budget === "acima") s.trafego += 8;
    Object.keys(s).forEach(function(k){ s[k] = Math.max(8, Math.min(92, Math.round(s[k]))); });
    return s;
  }

  function renderAudit(){
    var s = scores();
    var rows = [["Produto",s.produto],["Loja",s.loja],["Conversão",s.conversao],["Tráfego",s.trafego]];
    document.getElementById("bars").innerHTML = rows.map(function(r){
      var cls = r[1] < 35 ? "low" : (r[1] < 55 ? "mid" : "");
      return '<div class="bar-row"><div class="bar-top"><span>'+r[0]+'</span><output>'+r[1]+'%</output></div>'+
             '<div class="bar-track"><div class="bar-fill '+cls+'" data-w="'+r[1]+'"></div></div></div>';
    }).join("");
    requestAnimationFrame(function(){
      setTimeout(function(){
        document.querySelectorAll(".bar-fill").forEach(function(el){ el.style.width = el.getAttribute("data-w") + "%"; });
      }, 60);
    });
    var worst = rows.slice().sort(function(a,b){ return a[1]-b[1]; })[0];
    document.getElementById("auditLead").textContent =
      "Você respondeu que " + (labels.stage[answers.stage] || "está no caminho") +
      (answers.frustration ? " e que o que mais frustra é: " + labels.frustration[answers.frustration] + "." : ".") +
      " Olha onde está o vazamento:";
    document.getElementById("auditVerdict").innerHTML =
      "<b>Diagnóstico:</b> seu pilar mais fraco hoje é <b>" + worst[0] + " (" + worst[1] + "%)</b>. " +
      "Não é falta de esforço — é falta de ordem. Quem tenta vender com um pilar nesse nível gasta dinheiro à toa. " +
      "O plano corrige isso na sequência certa, começando pelo que mais trava você.";
  }

  function renderWeeks(){
    var t = track();
    var focusByBottleneck = {produto:"seu gargalo",pagina:"seu gargalo",checkout:"seu gargalo",trafego:"seu gargalo",confianca:"seu gargalo",comeco:"seu gargalo"};
    var mainB = (answers.bottlenecks || [])[0];
    var weeks = [
      {n:"Semana 1", t:"Validar o produto", d:"Escolher (ou confirmar) um produto com demanda e margem, antes de gastar com anúncio.", tag: mainB === "produto" || mainB === "comeco" ? focusByBottleneck[mainB] : null},
      {n:"Semana 2", t: t.id === "parada" ? "Auditar e corrigir a loja" : "Montar a loja", d: t.id === "parada" ? "Revisar tema, páginas de confiança e os pontos que fazem o visitante ir embora." : "Configurar a Shopify do zero: tema, domínio, páginas essenciais e confiança.", tag: mainB === "pagina" ? focusByBottleneck[mainB] : null},
      {n:"Semana 3", t:"Página e checkout que convertem", d:"Página de produto que vende, Pix e cartão prontos, frete sem susto e carrinho recuperado.", tag: (mainB === "checkout" || mainB === "confianca") ? focusByBottleneck[mainB] : null},
      {n:"Semana 4", t:"Tráfego e primeira venda", d:"Conteúdo orgânico + primeiro teste de anúncio pequeno e medido, mirando a sua meta.", tag: mainB === "trafego" ? focusByBottleneck[mainB] : null}
    ];
    document.getElementById("methodLead").textContent =
      "Para a sua " + t.name.split("·")[1].trim().toLowerCase() + ", uma etapa por semana, na ordem certa — com ênfase extra onde você está travando.";
    document.getElementById("weeks").innerHTML = weeks.map(function(w, i){
      return '<div class="week"><span class="week-num">S'+(i+1)+'</span><div><h3>'+w.n+' · '+w.t+'</h3><p>'+w.d+'</p>'+
             (w.tag ? '<span class="focus">★ ênfase no seu diagnóstico</span>' : '') + '</div></div>';
    }).join("");
  }

  function renderResult(){
    var t = track();
    var mainB = (answers.bottlenecks || [])[0];
    document.getElementById("resultTrack").textContent = "✓ " + t.name;
    document.getElementById("resultTitle").textContent =
      t.id === "parada" ? "Sua loja não precisa de mais visitas. Precisa converter as que já tem."
                        : "Você não precisa de sorte. Precisa começar na ordem certa.";
    document.getElementById("resultLead").textContent =
      "Você " + (labels.stage[answers.stage] || "está começando") +
      (answers.frustration ? ", e o que mais pesa hoje é que " + labels.frustration[answers.frustration] : "") +
      ". O plano abaixo foi montado para a sua realidade — tempo, orçamento e meta incluídos.";
    document.getElementById("resultBottleneck").textContent = labels.bottleneck[mainB] || "Ordem de execução";
    document.getElementById("resultGoal").textContent = labels.goal[answers.goal] || "Primeira venda";
    document.getElementById("resultPace").textContent = labels.time[answers.time] || "No seu ritmo";
    document.getElementById("resultStart").textContent = t.start;
    document.getElementById("resultVerdict").innerHTML =
      "<b>A boa notícia:</b> o seu gargalo é corrigível em semanas, não em meses — desde que você pare de tentar tudo ao mesmo tempo. " +
      "É exatamente isso que o curso organiza para você, módulo a módulo.";
    /* oferta personalizada */
    document.getElementById("offerTrack").textContent = t.name + " · turma aberta";
    document.getElementById("offerTitle").textContent =
      t.id === "parada" ? "O plano para sua loja parar de perder vendas"
                        : "O plano para sair do zero e buscar a primeira venda";
    document.getElementById("offerLead").innerHTML =
      "Seu diagnóstico apontou <strong>" + (labels.bottleneck[mainB] || "a ordem de execução").toLowerCase() +
      "</strong> como maior gargalo e <strong>" + (labels.goal[answers.goal] || "a primeira venda").toLowerCase() +
      "</strong> como meta dos próximos 30 dias. O curso <strong>Primeira Venda na Shopify</strong> foi desenhado para isso: 4 semanas, uma etapa de cada vez, sem gastar antes da hora.";
    /* painel lateral vira "loja vendendo" */
    document.getElementById("sideOrders").textContent = "3";
    document.getElementById("sideOrders").classList.remove("zero");
    document.getElementById("sideOrdersNote").textContent = "▲ é assim que começa";
    document.getElementById("sideOrdersNote").className = "up";
    document.getElementById("sideSales").textContent = "R$ 284,70";
    document.getElementById("sideSalesNote").textContent = "▲ primeiros pedidos do dia";
    document.getElementById("sideSalesNote").className = "up";
    document.getElementById("sideNotifTitle").textContent = "Novo pedido recebido 🎉";
// @guilherme.augusto78
    document.getElementById("sideNotifText").textContent = "Pedido #1048 · R$ 89,90 · pago no Pix. É esse “plim” que o plano busca.";
    document.getElementById("sideOrderList").hidden = false;
  }

  function runLoading(){
    var pct = 0;
    var pctEl = document.getElementById("loadPct");
    var fill = document.getElementById("loadFill");
    var steps = document.querySelectorAll("#loadSteps li");
    steps.forEach(function(li){ li.classList.remove("done"); });
    clearInterval(loadTimer);
    loadTimer = setInterval(function(){
      pct = Math.min(100, pct + Math.ceil(Math.random() * 7));
      pctEl.textContent = pct + "%";
      fill.style.width = pct + "%";
      steps.forEach(function(li, i){ if(pct >= (i + 1) * 20) li.classList.add("done"); });
      if(pct >= 100){
        clearInterval(loadTimer);
        setTimeout(function(){ if(screens[current].id === "loadingScreen") go(current + 1); }, 450);
      }
    }, 130);
  }

  function go(index){
    if(index < 0 || index >= screens.length) return;
    clearInterval(loadTimer);
    screens[current].classList.remove("active");
    current = index;
    var screen = screens[current];
    screen.classList.add("active");
    var isOffer = screen.id === "offerScreen";
    layout.classList.toggle("offer-mode", isOffer);
    document.body.classList.toggle("in-offer", isOffer);
    progressZone.style.display = isOffer ? "none" : "";
    backBtn.hidden = current === 0;
    var step = Math.min(current, QUIZ_TOTAL);
    var pct = Math.round((step / QUIZ_TOTAL) * 100);
    progressFill.style.width = Math.max(4, pct) + "%";
    progressBar.setAttribute("aria-valuenow", pct);
    progressLabel.textContent = current === 0 ? "Diagnóstico gratuito"
      : (screen.id === "loadingScreen" ? "Quase lá…" : "Etapa " + step + " de " + QUIZ_TOTAL);
    if(screen.id === "auditScreen") renderAudit();
    if(screen.id === "methodScreen") renderWeeks();
    if(screen.id === "resultScreen") renderResult();
    if(screen.id === "loadingScreen") runLoading();
    window.scrollTo({top:0, left:0, behavior:"instant"});
  }

  /* escolha única: avança sozinha */
  screens.forEach(function(screen){
    var q = screen.getAttribute("data-q");
    if(!q) return;
    var multi = screen.hasAttribute("data-multi");
    screen.querySelectorAll(".opt").forEach(function(opt){
      opt.addEventListener("click", function(){
        if(multi){
          opt.classList.toggle("selected");
          var chosen = Array.prototype.map.call(screen.querySelectorAll(".opt.selected"), function(o){ return o.getAttribute("data-value"); });
          answers[q] = chosen;
          var btn = screen.querySelector("[data-multi-next]");
          if(btn) btn.disabled = chosen.length === 0;
        } else {
          screen.querySelectorAll(".opt").forEach(function(o){ o.classList.remove("selected"); });
          opt.classList.add("selected");
          answers[q] = opt.getAttribute("data-value");
          setTimeout(function(){ go(current + 1); }, 300);
        }
      });
    });
    var multiBtn = screen.querySelector("[data-multi-next]");
    if(multiBtn) multiBtn.addEventListener("click", function(){ go(current + 1); });
  });

  document.querySelectorAll("[data-next]").forEach(function(btn){
    btn.addEventListener("click", function(){ go(current + 1); });
  });
  backBtn.addEventListener("click", function(){ go(current - 1); });

  /* cronômetro da oferta */
  var seconds = 14 * 60 + 59;
  var timerEl = document.getElementById("timer");
  setInterval(function(){
    if(seconds > 0) seconds--;
    var m = String(Math.floor(seconds / 60)).padStart(2, "0");
    var s = String(seconds % 60).padStart(2, "0");
    timerEl.textContent = m + ":" + s;
  }, 1000);

  /* checkout demonstrativo */
  var back = document.getElementById("checkoutBack");
  var totalEl = document.getElementById("checkoutTotal");
  function fmt(v){ return v.toLocaleString("pt-BR", {style:"currency", currency:"BRL"}); }
  function updateTotal(){
    var total = 197;
    document.querySelectorAll(".bump-input:checked").forEach(function(i){ total += Number(i.value); });
    totalEl.textContent = fmt(total);
    return total;
  }
  document.querySelectorAll(".bump-input").forEach(function(i){ i.addEventListener("change", updateTotal); });
  function openCheckout(){
    document.getElementById("checkoutMain").hidden = false;
    document.getElementById("checkoutDone").hidden = true;
    updateTotal();
    back.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeCheckout(){
    back.classList.remove("open");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-checkout]").forEach(function(b){ b.addEventListener("click", openCheckout); });
  document.querySelectorAll("[data-close-checkout]").forEach(function(b){ b.addEventListener("click", closeCheckout); });
  back.addEventListener("click", function(e){ if(e.target === back) closeCheckout(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeCheckout(); });

  document.getElementById("finishBtn").addEventListener("click", function(){
    var total = updateTotal();
    var bumps = Array.prototype.map.call(document.querySelectorAll(".bump-input:checked"), function(i){ return i.getAttribute("data-name"); });
    var pay = document.querySelector('input[name="pay"]:checked').value === "pix" ? "Pix" : "cartão de crédito";
    document.getElementById("doneSummary").textContent =
      "Resumo do que seria a compra: curso Primeira Venda na Shopify" +
      (bumps.length ? " + " + bumps.join(" + ") : "") +
      ", total de " + fmt(total) + " no " + pay + ".";
    document.getElementById("checkoutMain").hidden = true;
    document.getElementById("checkoutDone").hidden = false;
  });
})();
// @guilherme.augusto78
