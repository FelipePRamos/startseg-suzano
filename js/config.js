/**
 * Dados editáveis da StartSeg.
 *
 * whatsappNumber: DDI + DDD + número, apenas dígitos.
 * Exemplo: 5511999998888
 *
 * quoteEndpoint e contactEndpoint ficam vazios até existir backend
 * ou serviço de formulário. Sem URL, o site valida os campos e não
 * simula um envio bem-sucedido.
 * Exemplo: "https://api.seudominio.com.br/cotacao"
 *
 * companyName deve permanecer alinhado ao texto das páginas.
 */
window.StartSeg = {
  config: {
    companyName: "StartSeg",
    whatsappNumber: "5511970000000",
    whatsappDisplay: "(11) 97000-0000",
    phoneDisplay: "(11) 4000-0000",
    phoneTel: "+551140000000",
    email: "contato@startseg.com.br",
    addressLines: ["Rua Exemplo, 100 — Centro", "Suzano/SP — CEP 08600-000"],
    quoteEndpoint: "",
    contactEndpoint: "",
    social: [
      { id: "instagram", href: "https://www.instagram.com/" },
      { id: "facebook", href: "https://www.facebook.com/" },
      { id: "linkedin", href: "https://www.linkedin.com/" }
    ]
  }
};
