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
    whatsappNumber: "5511940362012",
    whatsappDisplay: "(11) 94036-2012",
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
