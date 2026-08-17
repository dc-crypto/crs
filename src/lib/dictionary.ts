import type { Locale } from "./types";

export const dictionary = {
  en: {
    brand: "Vallarta Concierge",
    brandTagline: "Guest Services",
    navServices: "Services",
    navGroceries: "Groceries",
    navTransportation: "Transportation",
    guestPrefix: "Guest",
    whatsapp: "WhatsApp",

    heroEyebrow: "Puerto Vallarta · Punta Mita",
    heroTitle: "Welcome to Your Luxury Vacation.",
    heroSubtitle: "Personalize Your Stay & Concierge Services.",
    heroBody:
      "Everything you need for a seamless stay — from groceries and private transportation to chef services, wellness, sailing and curated activities.",
    heroCta: "Personalize My Stay",
    heroPrevSlide: "Previous slide",
    heroNextSlide: "Next slide",

    registrationEyebrow: "Registration",
    registrationTitle: "To personalize your services, register below",
    registrationSubtitle: "Choose your property and enter your details.",
    yourProperty: "Your Property",
    fullName: "Full Name",
    email: "Email",
    phone: "Phone",
    flightInfo: "Flight Information",
    adults: "Adults",
    childrenUnder10: "Children under 10",
    saveAndContinue: "Save & Continue to Services",

    servicesEyebrow: "Concierge",
    servicesTitle: "How can we make your stay better?",
    servicesSubtitle: "Select a service and we will take care of every detail before you arrive.",

    groceriesEyebrow: "Grocery Concierge",
    groceriesTitle: "Grocery Shopping",
    groceriesSubtitle1: "Tell us what you'd like waiting for you when you arrive.",
    groceriesSubtitle2: "We'll coordinate the shopping and delivery directly with your concierge.",
    groceryListButton: "Grocery list",

    transportationEyebrow: "Transportation",
    transportationTitle: "Private Transportation",
    transportationSubtitle: "Comfortable private transportation arranged around your arrival and departure.",
    oneWay: "One Way",
    bookTransportationNow: "Book Transportation Now",

    footerTagline: "Private concierge for luxury stays in Puerto Vallarta & Punta Mita.",
    footerRights: "All rights reserved.",

    cartTitle: "Your Grocery List",
    cartItemsSuffix: "items",
    cartQtySuffix: "qty",
    subtotal: "Subtotal",
    grandTotal: "Grand Total",
    paymentNote: `Payment will be coordinated separately with Eduardo.`,
    submitGroceryOrder: "Submit Grocery Order",
    emptyCart: "Your grocery list is empty.",
  },
  es: {
    brand: "Vallarta Concierge",
    brandTagline: "Guest Services",
    navServices: "Servicios",
    navGroceries: "Despensa",
    navTransportation: "Transporte",
    guestPrefix: "Huésped",
    whatsapp: "WhatsApp",

    heroEyebrow: "Puerto Vallarta · Punta Mita",
    heroTitle: "Bienvenido a Tus Vacaciones de Lujo.",
    heroSubtitle: "Personaliza Tu Estancia y Servicios de Concierge.",
    heroBody:
      "Todo lo que necesitas para una estancia impecable — desde despensa y transporte privado hasta chef, bienestar, navegación y actividades seleccionadas.",
    heroCta: "Personalizar Mi Estancia",
    heroPrevSlide: "Diapositiva anterior",
    heroNextSlide: "Siguiente diapositiva",

    registrationEyebrow: "Registro",
    registrationTitle: "Para personalizar tus servicios, regístrate aquí",
    registrationSubtitle: "Elige tu propiedad e ingresa tus datos.",
    yourProperty: "Tu Propiedad",
    fullName: "Nombre Completo",
    email: "Correo Electrónico",
    phone: "Teléfono",
    flightInfo: "Información de Vuelo",
    adults: "Adultos",
    childrenUnder10: "Niños Menores de 10",
    saveAndContinue: "Guardar y Continuar a Servicios",

    servicesEyebrow: "Concierge",
    servicesTitle: "¿Cómo podemos mejorar tu estancia?",
    servicesSubtitle: "Elige un servicio y nos encargamos de cada detalle antes de tu llegada.",

    groceriesEyebrow: "Concierge de Despensa",
    groceriesTitle: "Despensa",
    groceriesSubtitle1: "Dinos qué te gustaría encontrar al llegar.",
    groceriesSubtitle2: "Coordinaremos la compra y la entrega directamente con tu concierge.",
    groceryListButton: "Lista de despensa",

    transportationEyebrow: "Transporte",
    transportationTitle: "Transporte Privado",
    transportationSubtitle: "Transporte privado y cómodo, coordinado según tu llegada y salida.",
    oneWay: "Un Viaje",
    bookTransportationNow: "Reservar Transporte Ahora",

    footerTagline: "Concierge privado para estancias de lujo en Puerto Vallarta y Punta Mita.",
    footerRights: "Todos los derechos reservados.",

    cartTitle: "Tu Lista de Despensa",
    cartItemsSuffix: "artículos",
    cartQtySuffix: "cant.",
    subtotal: "Subtotal",
    grandTotal: "Total General",
    paymentNote: `El pago se coordinará por separado con Eduardo.`,
    submitGroceryOrder: "Enviar Pedido de Despensa",
    emptyCart: "Tu lista de despensa está vacía.",
  },
} satisfies Record<Locale, Record<string, string>>;

export type DictionaryKey = keyof typeof dictionary.en;
