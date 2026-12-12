export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como funciona o plano IPTV 1 Tela com conexão individual?",
    a: "O IPTV 1 Tela entrega 1 acesso simultâneo com 100% da rota dedicada para a sua tela. Você recebe mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K, Full HD, HD e SD pagando apenas pelo que realmente usa — a partir de R$35 por mês.",
  },
  {
    q: "Posso instalar o IPTV 1 Tela na TV da sala e no celular?",
    a: "Sim. Você pode deixar o aplicativo configurado na Smart TV, no celular, no TV Box ou no notebook e alternar entre eles sempre que quiser. A única regra do plano de 1 tela é manter apenas 1 dispositivo reproduzindo ao mesmo tempo.",
  },
  {
    q: "Por que o IPTV 1 Tela trava menos do que planos compartilhados?",
    a: "Como sua assinatura possui 1 acesso individual em servidores H265 com CDN dedicada no Brasil, não existe divisão de banda entre múltiplos aparelhos simultâneos na mesma conta. O fluxo de dados vai inteiro para a tela que você está assistindo.",
  },
  {
    q: "Em quais aparelhos o IPTV 1 Tela funciona?",
    a: "Funciona em Smart TVs (Samsung, LG, Roku, Android TV e Google TV), TV Box, Fire TV Stick, Apple TV, celulares Android e iPhone, computadores e receptores MAG. Suportamos listas M3U e protocolos HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso fazer um teste grátis do IPTV 1 Tela antes de assinar?",
    a: "Sim. Basta tocar no botão de Teste Grátis para falar no WhatsApp e receber seu acesso experimental em poucos minutos, sem precisar cadastrar cartão de crédito.",
  },
  {
    q: "Qual a velocidade de internet ideal para assistir em 4K em 1 tela?",
    a: "Com 15 Mbps você já roda canais em Full HD com tranquilidade. Para transmissões em 4K com codec H265 e zero engasgos, recomendamos a partir de 25 a 30 Mbps — preferencialmente via cabo de rede ou Wi-Fi 5 GHz.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O catálogo do plano IPTV 1 Tela é completo ou tem cortes?",
    a: "O catálogo é 100% completo em todos os planos: são mais de 35.000 canais ao vivo, filmes em lançamento, séries atualizadas, futebol e esportes pay-per-view, desenhos infantis, opção Adulto (+18) com senha e títulos dublados e legendados.",
  },
  {
    q: "Qual a diferença entre os planos Mensal, Trimestral, Semestral e Anual?",
    a: "Todos oferecem exatamente a mesma qualidade 4K, o mesmo catálogo de 35.000+ canais e o mesmo suporte humano. A única diferença é a economia no valor mensal: Mensal R$35, Trimestral R$90 (R$30/mês), Semestral R$170 (R$28,33/mês) e Anual R$280 (R$23,33/mês).",
  },
  {
    q: "Se eu precisar de uma segunda tela no futuro, consigo fazer upgrade?",
    a: "Consegue sim. A qualquer momento você pode chamar nossa equipe no WhatsApp para migrar ou adicionar um ponto extra sem perder sua lista de favoritos nem precisar reinstalar o aplicativo.",
  },
  {
    q: "Como funciona o pagamento e a renovação do IPTV 1 Tela?",
    a: "O pagamento é feito de forma segura via Pix, cartão ou boleto pelo link oficial. A ativação ocorre em minutos e não existe cobrança automática surpresa: ao final do período, você decide se deseja renovar pelo WhatsApp.",
  },
  {
    q: "O conteúdo adulto (+18) vem protegido?",
    a: "Sim. A categoria Adulto (+18) é opcional e pode ser bloqueada com senha PIN ou totalmente ocultada na sua lista mediante solicitação rápida ao suporte.",
  },
  {
    q: "Como falar com o suporte se eu precisar de ajuda para configurar?",
    a: "Nosso atendimento é 100% humano pelo WhatsApp (+55 62 98265-8713), todos os dias da semana, incluindo finais de semana e feriados, para orientar desde a escolha do player até ajustes finos na sua TV.",
  },
];
