// Copy for the lead-capture forms (guides + home worth). One language per view.
import { useLocale } from "next-intl";

export type FormLocale = "en" | "es";

export const formsCopy = {
  es: {
    name: "Tu nombre",
    email: "Tu correo electrónico",
    phone: "Tu teléfono",
    address: "Dirección de la propiedad",
    message: "Mensaje (opcional)",
    errName: "Por favor escribe tu nombre completo.",
    errEmail: "Por favor escribe un correo electrónico válido.",
    errPhone: "Por favor escribe un número de teléfono válido.",
    errAddress: "Por favor escribe la dirección de la propiedad.",
    errConsent: "Debes aceptar para continuar.",
    errGeneric: "Algo salió mal. Por favor inténtalo de nuevo.",
    sending: "Enviando…",
    guideConsent:
      "Acepto recibir esta guía y comunicaciones de Javier Maldonado por correo electrónico. Puedo darme de baja en cualquier momento.",
    guideSuccess: "Listo. Tu guía va en camino a tu correo. Revisa tu bandeja de entrada.",
    guideButton: "Enviar la guía a mi correo",
    homeConsent:
      "Acepto que Javier Maldonado me contacte por correo electrónico, teléfono o mensaje sobre mi solicitud. Puedo darme de baja en cualquier momento.",
    homeSuccess: "Listo. Recibí tu solicitud. Te contacto con tu estimación personalizada.",
    homeButton: "Solicitar mi estimación",
    homeTitle: "¿Cuánto vale tu casa?",
    homeText:
      "Déjame los datos de tu propiedad y te preparo una estimación personalizada, sin compromiso.",
    homeCta: "Quiero saber cuánto vale",
  },
  en: {
    name: "Your name",
    email: "Your email",
    phone: "Your phone number",
    address: "Property address",
    message: "Message (optional)",
    errName: "Please enter your full name.",
    errEmail: "Please enter a valid email address.",
    errPhone: "Please enter a valid phone number.",
    errAddress: "Please enter the property address.",
    errConsent: "You must agree to continue.",
    errGeneric: "Something went wrong. Please try again.",
    sending: "Sending…",
    guideConsent:
      "I agree to receive this guide and communications from Javier Maldonado by email. I can unsubscribe at any time.",
    guideSuccess: "Done. Your guide is on its way to your email. Please check your inbox.",
    guideButton: "Send the guide to my email",
    homeConsent:
      "I agree that Javier Maldonado may contact me by email, phone or message about my request. I can unsubscribe at any time.",
    homeSuccess: "Done. I received your request. I'll contact you with your personalized estimate.",
    homeButton: "Request my estimate",
    homeTitle: "What's your home worth?",
    homeText:
      "Leave me your property details and I'll prepare a personalized estimate, no obligation.",
    homeCta: "I want to know what it's worth",
  },
} as const;

export function useFormsCopy() {
  const locale = useLocale() === "en" ? "en" : "es";
  return { locale: locale as FormLocale, c: formsCopy[locale] };
}

/** Email sent to the visitor with the guide (brief 2026-12-15, exact copy). */
export function guideEmail(
  locale: FormLocale,
  name: string,
  guideTitle: string
) {
  if (locale === "es") {
    return {
      subject: "Tu guía está aquí — gracias por tu confianza",
      text: `Hola ${name}, gracias por tu confianza. Aquí va tu guía: ${guideTitle}. Si tienes preguntas o quieres que lo veamos juntos, escríbeme. — Javier Maldonado, 647-638-4303`,
      linkLabel: "Abrir mi guía",
    };
  }
  return {
    subject: "Your guide is here — thank you for your trust",
    text: `Hi ${name}, thank you for your trust. Here is your guide: ${guideTitle}. If you have questions or would like to go through it together, write to me. — Javier Maldonado, 647-638-4303`,
    linkLabel: "Open my guide",
  };
}
