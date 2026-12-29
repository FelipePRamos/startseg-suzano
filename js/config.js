/**
 * Dados editáveis da StartSeg.
 *
 * whatsappNumber: DDI + DDD + número, apenas dígitos.
 * Exemplo: 5511999998888
 *
 * Os formulários abrem o WhatsApp com a mensagem pronta.
 * Não há envio para API nem para servidor.
 *
 * companyName deve permanecer alinhado ao texto das páginas.
 */
window.StartSeg = {
  config: {
    companyName: "StartSeg",
    whatsappNumber: "5511978245030",
    whatsappDisplay: "(11) 97824-5030",
    email: "marcos.santasofia@startsegcorretora.com.br",
    cnpj: "44.176.117/0001-04",
    quoteEndpoint: "",
    contactEndpoint: "",
    social: [
      { id: "instagram", href: "https://www.instagram.com/" },
      { id: "facebook", href: "https://www.facebook.com/" },
      { id: "linkedin", href: "https://www.linkedin.com/" }
    ]
  }
};
