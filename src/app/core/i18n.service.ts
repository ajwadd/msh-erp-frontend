import { Injectable, signal, computed } from '@angular/core';

export type Language = 'fr' | 'ar' | 'en';

export interface Translations {
  appName: string;
  tagline: string;
  dashboard: string;
  properties: string;
  rooms: string;
  reservations: string;
  guests: string;
  tasks: string;
  billing: string;
  concierge: string;
  settings: string;
  activeProperty: string;
  occupancyRate: string;
  monthlyRevenue: string;
  arrivalsToday: string;
  departuresToday: string;
  availableRooms: string;
  newReservation: string;
  newGuest: string;
  newTask: string;
  invoices: string;
  invoiceNumber: string;
  subtotalHt: string;
  vatAmount: string;
  touristTax: string;
  totalTtc: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  roomNumber: string;
  pricePerNight: string;
  totalPrice: string;
  status: string;
  actions: string;
  confirmed: string;
  available: string;
  occupied: string;
  cleaning: string;
  maintenance: string;
  currency: string;
  preventDoubleBooking: string;
  antiDoubleBookingBadge: string;
  askConcierge: string;
  conciergePlaceholder: string;
  aiSuggested: string;
  worldCup2030Banner: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    appName: 'Morocco Smart Hospitality',
    tagline: 'SaaS PMS & Conciergerie IA pour Riads et Hôtels d\'Excellence',
    dashboard: 'Tableau de bord',
    properties: 'Établissements',
    rooms: 'Chambres & Suites',
    reservations: 'Réservations & Planning',
    guests: 'Dossiers Clients (CRM)',
    tasks: 'Équipes & Entretien',
    billing: 'Factures & Règlements',
    concierge: 'Concierge IA RAG',
    settings: 'Configuration',
    activeProperty: 'Établissement actif',
    occupancyRate: 'Taux d\'Occupation',
    monthlyRevenue: 'Chiffre d\'Affaires',
    arrivalsToday: 'Arrivées aujourd\'hui',
    departuresToday: 'Départs aujourd\'hui',
    availableRooms: 'Chambres disponibles',
    newReservation: 'Nouvelle Réservation',
    newGuest: 'Nouveau Client',
    newTask: 'Nouvelle Tâche',
    invoices: 'Factures Émises',
    invoiceNumber: 'N° Facture',
    subtotalHt: 'Sous-total HT',
    vatAmount: 'TVA (10%)',
    touristTax: 'Taxe Séjour (TPT)',
    totalTtc: 'Total TTC',
    guestName: 'Nom du voyageur',
    checkIn: 'Arrivée',
    checkOut: 'Départ',
    roomType: 'Type de chambre',
    roomNumber: 'N° Chambre',
    pricePerNight: 'Prix / nuit',
    totalPrice: 'Montant total',
    status: 'Statut',
    actions: 'Actions',
    confirmed: 'Confirmée',
    available: 'Disponible',
    occupied: 'Occupée',
    cleaning: 'Ménage en cours',
    maintenance: 'Maintenance',
    currency: 'MAD',
    preventDoubleBooking: 'Protection Anti-Double Réservation',
    antiDoubleBookingBadge: 'Garantie PostgreSQL btree_gist',
    askConcierge: 'Échanger avec le Concierge IA',
    conciergePlaceholder: 'Posez une question sur le séjour, le riad, le petit-déjeuner...',
    aiSuggested: 'Réponse sourcée dans les documents validés du Riad',
    worldCup2030Banner: 'Préparation Coupe du Monde 2030 : Capacité & Tarification Dynamique Activées'
  },
  ar: {
    appName: 'موروكو سمارت هوسبيتاليتي',
    tagline: 'منصة إدارة الفنادق والرياضات المغربية مع المساعد الذكي',
    dashboard: 'لوحة التحكم',
    properties: 'المؤسسات الفندقية',
    rooms: 'الغرف والأجنحة',
    reservations: 'الحجوزات والجدول الزمني',
    guests: 'سجل النزلاء (CRM)',
    tasks: 'فريق العمل والصيانة',
    billing: 'الفواتير والمدفوعات',
    concierge: 'المساعد الذكي (IA)',
    settings: 'الإعدادات',
    activeProperty: 'المؤسسة الحالية',
    occupancyRate: 'نسبة الإشغال',
    monthlyRevenue: 'الإيرادات الشهرية',
    arrivalsToday: 'الوصول اليوم',
    departuresToday: 'المغادرة اليوم',
    availableRooms: 'الغرف المتاحة',
    newReservation: 'حجز جديد',
    newGuest: 'نزيل جديد',
    newTask: 'مهمة جديدة',
    invoices: 'الفواتير الصادرة',
    invoiceNumber: 'رقم الفاتورة',
    subtotalHt: 'المبلغ الصافي',
    vatAmount: 'الضريبة (10%)',
    touristTax: 'رسم الإقامة (TPT)',
    totalTtc: 'المجموع الشامل',
    guestName: 'اسم النزيل',
    checkIn: 'تاريخ الوصول',
    checkOut: 'تاريخ المغادرة',
    roomType: 'نوع الغرفة',
    roomNumber: 'رقم الغرفة',
    pricePerNight: 'السعر للّيلة',
    totalPrice: 'المجموع الإجمالي',
    status: 'الحالة',
    actions: 'الإجراءات',
    confirmed: 'مؤكد',
    available: 'متاح',
    occupied: 'مشغول',
    cleaning: 'قيد التنظيف',
    maintenance: 'صيانة',
    currency: 'درهم',
    preventDoubleBooking: 'حماية منع الحجز المزدوج',
    antiDoubleBookingBadge: 'ضمانة تقنية موثقة عبر PostgreSQL',
    askConcierge: 'تحدث مع المساعد الذكي',
    conciergePlaceholder: 'اطرح سؤالاً عن الإقامة، الفطور المغربي، الأنشطة...',
    aiSuggested: 'إجابة معتمدة ومطابقة لوثائق المؤسسة',
    worldCup2030Banner: 'الاستعداد لكأس العالم 2030: تفعيل الطاقة الاستيعابية والأسعار الديناميكية'
  },
  en: {
    appName: 'Morocco Smart Hospitality',
    tagline: 'SaaS PMS & AI Concierge for Moroccan Riads and Luxury Hotels',
    dashboard: 'Dashboard',
    properties: 'Properties',
    rooms: 'Rooms & Suites',
    reservations: 'Bookings & Schedule',
    guests: 'Guest Profiles (CRM)',
    tasks: 'Housekeeping & Tasks',
    billing: 'Invoices & Payments',
    concierge: 'AI Concierge RAG',
    settings: 'Settings',
    activeProperty: 'Active Property',
    occupancyRate: 'Occupancy Rate',
    monthlyRevenue: 'Monthly Revenue',
    arrivalsToday: 'Arrivals Today',
    departuresToday: 'Departures Today',
    availableRooms: 'Available Rooms',
    newReservation: 'New Reservation',
    newGuest: 'New Guest',
    newTask: 'New Task',
    invoices: 'Issued Invoices',
    invoiceNumber: 'Invoice #',
    subtotalHt: 'Subtotal Excl. Tax',
    vatAmount: 'VAT (10%)',
    touristTax: 'Tourist Tax (TPT)',
    totalTtc: 'Total Incl. Tax',
    guestName: 'Guest Name',
    checkIn: 'Check-In',
    checkOut: 'Check-Out',
    roomType: 'Room Type',
    roomNumber: 'Room #',
    pricePerNight: 'Price / Night',
    totalPrice: 'Total Price',
    status: 'Status',
    actions: 'Actions',
    confirmed: 'Confirmed',
    available: 'Available',
    occupied: 'Occupied',
    cleaning: 'Cleaning',
    maintenance: 'Maintenance',
    currency: 'MAD',
    preventDoubleBooking: 'Anti-Double Booking Protection',
    antiDoubleBookingBadge: 'PostgreSQL btree_gist Engine Guaranteed',
    askConcierge: 'Chat with AI Concierge',
    conciergePlaceholder: 'Ask anything about breakfast, riad services, excursions...',
    aiSuggested: 'Answer grounded in validated property documentation',
    worldCup2030Banner: 'FIFA World Cup 2030 Ready: Dynamic Capacity & Rates Enabled'
  }
};

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  readonly currentLang = signal<Language>('fr');

  readonly t = computed(() => TRANSLATIONS[this.currentLang()]);
  readonly isRtl = computed(() => this.currentLang() === 'ar');

  setLanguage(lang: Language) {
    this.currentLang.set(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
}
