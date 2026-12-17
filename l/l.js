/* Modelo genérico Kanzen Studio — dados vêm de leads.json (?c=código) */
const NICHOS={
 nutri:{prof:["Nutricionista","Nutricionista"],tag:"Nutrição com acompanhamento de verdade",h1:"Comer bem sem dieta impossível.",lead:"Um plano alimentar feito para a sua rotina, com acompanhamento próximo e metas reais. Agende sua consulta pelo WhatsApp.",cta:"Agendar consulta",modo:"Presencial e online",step3:"Na consulta, avaliamos sua rotina, objetivos e histórico para montar o seu plano.",servIntro:"Cada plano é individual e construído junto com você.",
  serv:[["🥗","Emagrecimento","Perda de peso com saúde, sem cortar tudo o que você gosta."],["💪","Nutrição esportiva","Mais desempenho, energia e recuperação nos treinos."],["🩺","Nutrição clínica","Diabetes, colesterol, intestino e outras condições."],["👶","Nutrição materno-infantil","Gestação, amamentação e introdução alimentar."]],
  faq:[["Preciso levar exames?","Se tiver exames recentes, leve ou envie antes. Se não tiver, avaliamos na consulta se é preciso pedir algum."],["Tem consulta online?","Sim, por videochamada, com o mesmo cuidado da presencial. O plano chega pelo WhatsApp."],["Como funciona o retorno?","Os retornos acompanham a sua evolução e ajustam o plano sempre que precisar."]]},
 fisio:{prof:["Fisioterapeuta","Fisioterapeuta"],tag:"Fisioterapia com atenção a cada detalhe",h1:"Voltar a se mover sem dor.",lead:"Tratamento individual, da avaliação à alta, com exercícios e técnicas escolhidos para o seu caso. Agende sua sessão pelo WhatsApp.",cta:"Agendar sessão",modo:"Consultório",step3:"Na avaliação, entendemos a dor, o histórico e o que você quer voltar a fazer.",servIntro:"O tratamento começa por uma avaliação e é ajustado a cada sessão.",
  serv:[["🦴","Ortopédica","Coluna, joelho, ombro, tendinites e recuperação de lesões."],["🧠","Neurológica","Reabilitação pós-AVC, equilíbrio, marcha e independência."],["👵","Idosos","Prevenção de quedas, mobilidade e fortalecimento."],["🩹","Pós-operatório","Recuperação segura depois de cirurgias ortopédicas."]],
  faq:[["Preciso de pedido médico?","Não é obrigatório para começar. Se tiver pedido, exames ou laudos, leve na avaliação."],["Quanto dura cada sessão?","Em média 50 minutos. A primeira é uma avaliação mais completa."],["Posso remarcar?","Pode, com até 24 horas de antecedência, pelo WhatsApp."]]},
 psico:{prof:["Psicóloga","Psicólogo"],tag:"Um espaço seguro para você",h1:"Cuidar da mente também é prioridade.",lead:"Psicoterapia com acolhimento, sigilo e escuta sem julgamentos. Agende sua sessão pelo WhatsApp, no seu tempo.",cta:"Agendar sessão",modo:"Presencial e online",step3:"Na primeira sessão, conversamos sobre o que te trouxe e como posso ajudar.",servIntro:"Atendimento individual, presencial ou online.",
  serv:[["🧠","Ansiedade","Entender e lidar com a ansiedade no dia a dia."],["🌧️","Depressão e luto","Acolhimento em momentos difíceis."],["💬","Autoconhecimento","Relacionamentos, autoestima e escolhas."],["💻","Terapia online","Sessões por vídeo, de onde você estiver."]],
  faq:[["Quanto tempo dura a sessão?","Em média 50 minutos, normalmente uma vez por semana."],["A terapia online funciona?","Sim. Tem a mesma eficácia da presencial e mais praticidade."],["O que eu falo é sigiloso?","Sempre. O sigilo é garantido pelo Código de Ética da profissão."]]},
 odonto:{prof:["Dentista","Dentista"],tag:"Odontologia completa e humanizada",h1:"Seu sorriso em boas mãos.",lead:"Do check-up à estética, com atendimento cuidadoso e sem dor. Agende sua avaliação pelo WhatsApp.",cta:"Agendar avaliação",modo:"Consultório",step3:"Na avaliação, examinamos e explicamos cada opção de tratamento, sem pressa.",servIntro:"Tratamentos para toda a família.",
  serv:[["🦷","Clínico geral","Limpeza, restaurações e check-up."],["✨","Estética","Clareamento, facetas e lentes."],["😁","Ortodontia","Aparelhos fixos e alinhadores."],["🔩","Implantes","Reabilitação com segurança e conforto."]],
  faq:[["A avaliação é paga?","Informação a combinar com a clínica."],["Atende convênio?","Informação a combinar com a clínica."],["Atende urgência?","Entre em contato pelo WhatsApp para verificar o horário mais próximo."]]},
 estetica:{prof:["Estética","Estética"],tag:"Estética avançada com cuidado",h1:"Sua melhor versão, com naturalidade.",lead:"Tratamentos faciais e corporais personalizados, com avaliação individual. Agende sua avaliação pelo WhatsApp.",cta:"Agendar avaliação",modo:"Espaço próprio",step3:"Na avaliação, entendemos seus objetivos e indicamos o melhor protocolo.",servIntro:"Protocolos pensados para cada pele e cada corpo.",
  serv:[["✨","Limpeza de pele","Pele renovada, limpa e hidratada."],["💆","Drenagem linfática","Menos inchaço e mais bem-estar."],["🌿","Tratamentos faciais","Manchas, acne e rejuvenescimento."],["💪","Corporal","Gordura localizada, flacidez e celulite."]],
  faq:[["Preciso de avaliação antes?","Sim, para indicar o protocolo certo para você."],["Quantas sessões preciso?","Depende do tratamento; isso é definido na avaliação."],["Posso remarcar?","Pode, com até 24 horas de antecedência."]]}
};

const SOBRE={
 psico:["Psicoterapia individual, com escuta atenta e respeito ao seu tempo. Cada processo é único e construído junto com você.",["Atendimento presencial e online","Sigilo e ética profissional","Horários com hora marcada"]],
 nutri:["Acompanhamento nutricional individual, com plano alimentar feito para a sua rotina e objetivos reais.",["Consultas presenciais e online","Plano alimentar personalizado","Acompanhamento e retornos"]],
 fisio:["Fisioterapia com avaliação individual e tratamento ajustado a cada sessão, para você voltar às suas atividades com segurança.",["Avaliação completa","Exercícios e técnicas para o seu caso","Acompanhamento até a alta"]],
 odonto:["Odontologia com cuidado e atenção, do check-up aos tratamentos estéticos.",["Avaliação cuidadosa","Explicação clara de cada tratamento","Atendimento para toda a família"]],
 estetica:["Tratamentos estéticos personalizados, com avaliação individual e protocolos pensados para você.",["Avaliação individual","Protocolos personalizados","Ambiente acolhedor"]]
};
const $=id=>document.getElementById(id);
const code=new URLSearchParams(location.search).get('c')||'';
let D=null;
try{const x=new XMLHttpRequest();x.open('GET','../m/leads.json?v='+Date.now(),false);x.send();D=JSON.parse(x.responseText)[code]||null;}catch(e){}
if(!D){document.body.classList.add('notfound');}
else{
const N=NICHOS[D.n]||NICHOS.nutri;const S=SOBRE[D.n]||SOBRE.nutri;
const prof=D.prof||N.prof[D.g==='m'?1:0];
const ini=D.nome.replace(/^(Dra?\.?|Dr\.?)\s+/i,'').split(/\s+/).filter(w=>w.length>2||/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const telFmt=D.w.replace(/^55(\d{2})(\d{5})(\d{4})$/,'($1) $2-$3');
const F={nome:D.nome,prof,ini,tag:N.tag,h1:N.h1,lead:N.lead,modo:D.modo||N.modo,bairro:D.b,end:D.e?(' '+D.e):' São Paulo/SP',tel:telFmt,step3:N.step3,servIntro:N.servIntro,sobre:S[0]};
document.querySelectorAll('[data-f]').forEach(el=>{const k=el.dataset.f;if(F[k]!=null)el.textContent=F[k];});
$('sobreL').innerHTML=S[1].map(x=>`<li>${x}</li>`).join('');
document.title=D.nome+' · '+prof+' em '+D.b;
$('ano').textContent=new Date().getFullYear();
const wa=`https://wa.me/${D.w}?text=${encodeURIComponent('Olá! Vim pelo site e gostaria de agendar um horário.')}`;
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa);
const q=encodeURIComponent((D.e?D.e+', ':'')+D.b+', São Paulo - SP');
$('mapa').src=`https://maps.google.com/maps?q=${q}&z=15&output=embed`;
$('rota').href=`https://www.google.com/maps/dir/?api=1&destination=${q}`;
$('servGrid').innerHTML=N.serv.map(s=>`<div class="card"><div class="ico">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><a href="${wa}" target="_blank" rel="noopener">Agendar pelo WhatsApp →</a></div>`).join('');
$('faq').innerHTML=N.faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
const nav=$('nav');$('burger').onclick=()=>{const o=nav.classList.toggle('open');$('burger').setAttribute('aria-expanded',o);};
$('mmenu').addEventListener('click',e=>{if(e.target.tagName==='A')nav.classList.remove('open');});
}
