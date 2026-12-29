import { Injectable, signal } from '@angular/core';

export interface Property {
  id: string;
  name: string;
  city: string;
  type: string;
  rating: number;
  totalRooms: number;
  image: string;
}

export interface Room {
  id: string;
  propertyId: string;
  number: string;
  type: string;
  pricePerNight: number;
  capacity: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'CLEANING' | 'MAINTENANCE';
  floor: number;
}

export interface Reservation {
  id: string;
  reference: string;
  propertyId: string;
  guestName: string;
  guestEmail: string;
  roomNumber: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
  status: 'CONFIRMED' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED';
}

export interface Guest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  nationality: string;
  passportOrCin: string;
  preferences: string;
  staysCount: number;
  totalSpent: number;
}

export interface Task {
  id: string;
  title: string;
  roomNumber?: string;
  assignedTo: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  dueDate: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  guestName: string;
  subtotalHt: number;
  vatAmount: number;
  touristTax: number;
  totalTtc: number;
  status: 'ISSUED' | 'PAID' | 'CANCELLED';
  date: string;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  sourceDoc?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HospitalityService {
  readonly properties = signal<Property[]>([
    {
      id: 'prop-1',
      name: 'Riad Al Jazira & Spa',
      city: 'Marrakech (Médina)',
      type: 'Riad de Luxe',
      rating: 5,
      totalRooms: 12,
      image: 'https://images.unsplash.com/photo-1542314831-c6a4d275727a?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'prop-2',
      name: 'Palais Zahia & Heritage',
      city: 'Tanger (Kasbah)',
      type: 'Hôtel Boutique',
      rating: 4.8,
      totalRooms: 18,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'prop-3',
      name: 'Kasbah Bab Ourika',
      city: 'Vallée de l\'Ourika',
      type: 'Eco-Resort Atlas',
      rating: 4.9,
      totalRooms: 15,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  readonly activePropertyId = signal<string>('prop-1');

  readonly rooms = signal<Room[]>([
    { id: 'r-101', propertyId: 'prop-1', number: '101', type: 'Suite Majorelle', pricePerNight: 2400, capacity: 2, status: 'OCCUPIED', floor: 1 },
    { id: 'r-102', propertyId: 'prop-1', number: '102', type: 'Chambre Deluxe Zellige', pricePerNight: 1600, capacity: 2, status: 'AVAILABLE', floor: 1 },
    { id: 'r-103', propertyId: 'prop-1', number: '103', type: 'Suite Royale Koutoubia', pricePerNight: 3500, capacity: 4, status: 'OCCUPIED', floor: 2 },
    { id: 'r-104', propertyId: 'prop-1', number: '104', type: 'Chambre Patio Jasmin', pricePerNight: 1400, capacity: 2, status: 'CLEANING', floor: 1 },
    { id: 'r-105', propertyId: 'prop-1', number: '105', type: 'Chambre Atlas View', pricePerNight: 1800, capacity: 2, status: 'AVAILABLE', floor: 2 },
    { id: 'r-106', propertyId: 'prop-1', number: '106', type: 'Suite Junior Menara', pricePerNight: 2800, capacity: 3, status: 'AVAILABLE', floor: 2 },
  ]);

  readonly reservations = signal<Reservation[]>([
    {
      id: 'res-1',
      reference: 'MSH-849201',
      propertyId: 'prop-1',
      guestName: 'Amine Benjelloun',
      guestEmail: 'amine.benjelloun@gmail.com',
      roomNumber: '101',
      roomType: 'Suite Majorelle',
      checkIn: '2026-10-15',
      checkOut: '2026-10-18',
      totalAmount: 7200,
      status: 'CHECKED_IN'
    },
    {
      id: 'res-2',
      reference: 'MSH-849202',
      propertyId: 'prop-1',
      guestName: 'Sarah Jenkins',
      guestEmail: 'sarah.j@outlook.co.uk',
      roomNumber: '103',
      roomType: 'Suite Royale Koutoubia',
      checkIn: '2026-10-14',
      checkOut: '2026-10-19',
      totalAmount: 17500,
      status: 'CHECKED_IN'
    },
    {
      id: 'res-3',
      reference: 'MSH-849203',
      propertyId: 'prop-1',
      guestName: 'Karim Tazi',
      guestEmail: 'k.tazi@menara.ma',
      roomNumber: '105',
      roomType: 'Chambre Atlas View',
      checkIn: '2026-10-20',
      checkOut: '2026-10-24',
      totalAmount: 7200,
      status: 'CONFIRMED'
    }
  ]);

  readonly guests = signal<Guest[]>([
    {
      id: 'g-1',
      fullName: 'Amine Benjelloun',
      email: 'amine.benjelloun@gmail.com',
      phone: '+212 661 234 567',
      nationality: 'Marocaine',
      passportOrCin: 'BE124892',
      preferences: 'Chambre calme côté patio intérieur, thé à la menthe sans sucre',
      staysCount: 3,
      totalSpent: 18400
    },
    {
      id: 'g-2',
      fullName: 'Sarah Jenkins',
      email: 'sarah.j@outlook.co.uk',
      phone: '+44 7911 123456',
      nationality: 'Britannique',
      passportOrCin: 'UK99881122',
      preferences: 'Lit King-size, petit-déjeuner végétarien sur le toit-terrasse',
      staysCount: 2,
      totalSpent: 26800
    },
    {
      id: 'g-3',
      fullName: 'Karim Tazi',
      email: 'k.tazi@menara.ma',
      phone: '+212 662 987 654',
      nationality: 'Marocaine',
      passportOrCin: 'AB765432',
      preferences: 'Check-in tardif, navette aéroport Marrakech Menara',
      staysCount: 1,
      totalSpent: 7200
    }
  ]);

  readonly tasks = signal<Task[]>([
    { id: 't-1', title: 'Nettoyage complet et réassort savon noir', roomNumber: '104', assignedTo: 'Fatima Zahra', priority: 'HIGH', status: 'IN_PROGRESS', dueDate: '14:00' },
    { id: 't-2', title: 'Contrôle climatisation réversible', roomNumber: '102', assignedTo: 'Youssef El Alami', priority: 'MEDIUM', status: 'COMPLETED', dueDate: '11:30' },
    { id: 't-3', title: 'Préparation accueil VIP Suite Royale', roomNumber: '103', assignedTo: 'Khadija Bennani', priority: 'URGENT', status: 'COMPLETED', dueDate: '15:00' },
    { id: 't-4', title: 'Remplacement ampoule applique zellige patio', roomNumber: 'Patio', assignedTo: 'Youssef El Alami', priority: 'LOW', status: 'PENDING', dueDate: '18:00' },
  ]);

  readonly invoices = signal<Invoice[]>([
    { id: 'inv-1', invoiceNumber: 'FAC-2026-081', guestName: 'Sarah Jenkins', subtotalHt: 15750, vatAmount: 1575, touristTax: 175, totalTtc: 17500, status: 'PAID', date: '2026-10-14' },
    { id: 'inv-2', invoiceNumber: 'FAC-2026-082', guestName: 'Amine Benjelloun', subtotalHt: 6480, vatAmount: 648, touristTax: 72, totalTtc: 7200, status: 'PAID', date: '2026-10-15' },
    { id: 'inv-3', invoiceNumber: 'FAC-2026-083', guestName: 'Karim Tazi', subtotalHt: 6480, vatAmount: 648, touristTax: 72, totalTtc: 7200, status: 'ISSUED', date: '2026-10-16' },
  ]);

  readonly chatMessages = signal<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'Marhaban bikum ! Je suis votre Concierge IA RAG. Comment puis-je vous assister aujourd\'hui dans votre séjour au Riad ?',
      timestamp: '10:00',
      sourceDoc: 'Guide d\'accueil Riad Al Jazira v2'
    }
  ]);

  // Anti-double booking checker
  checkDoubleBooking(roomNumber: string, checkIn: string, checkOut: string): boolean {
    const newStart = new Date(checkIn).getTime();
    const newEnd = new Date(checkOut).getTime();

    return this.reservations().some(res => {
      if (res.roomNumber !== roomNumber || res.status === 'CANCELLED') return false;
      const resStart = new Date(res.checkIn).getTime();
      const resEnd = new Date(res.checkOut).getTime();

      return (newStart < resEnd && newEnd > resStart);
    });
  }

  addReservation(resData: { guestName: string; guestEmail: string; roomNumber: string; checkIn: string; checkOut: string }): { success: boolean; message: string } {
    if (this.checkDoubleBooking(resData.roomNumber, resData.checkIn, resData.checkOut)) {
      return {
        success: false,
        message: 'Conflit de disponibilité ! La chambre ' + resData.roomNumber + ' est déjà réservée sur cette période (Contrainte PostgreSQL btree_gist respectée).'
      };
    }

    const room = this.rooms().find(r => r.number === resData.roomNumber);
    const nights = Math.max(1, Math.round((new Date(resData.checkOut).getTime() - new Date(resData.checkIn).getTime()) / (1000 * 60 * 60 * 24)));
    const total = (room?.pricePerNight || 1500) * nights;

    const newRes: Reservation = {
      id: 'res-' + Date.now(),
      reference: 'MSH-' + Math.floor(100000 + Math.random() * 900000),
      propertyId: this.activePropertyId(),
      guestName: resData.guestName,
      guestEmail: resData.guestEmail,
      roomNumber: resData.roomNumber,
      roomType: room?.type || 'Chambre Deluxe',
      checkIn: resData.checkIn,
      checkOut: resData.checkOut,
      totalAmount: total,
      status: 'CONFIRMED'
    };

    this.reservations.update(list => [newRes, ...list]);
    return { success: true, message: 'Réservation ' + newRes.reference + ' confirmée avec succès !' };
  }

  addGuest(guestData: { fullName: string; email: string; phone: string; nationality: string; passportOrCin: string; preferences: string }): { success: boolean; message: string } {
    // Détection de doublons
    const exists = this.guests().find(g =>
      (g.email.toLowerCase() === guestData.email.toLowerCase()) ||
      (g.passportOrCin.toUpperCase() === guestData.passportOrCin.toUpperCase())
    );

    if (exists) {
      return {
        success: false,
        message: 'Doublon détecté ! Un dossier existe déjà pour ' + exists.fullName + ' (' + exists.passportOrCin + ').'
      };
    }

    const newG: Guest = {
      id: 'g-' + Date.now(),
      fullName: guestData.fullName,
      email: guestData.email,
      phone: guestData.phone,
      nationality: guestData.nationality,
      passportOrCin: guestData.passportOrCin,
      preferences: guestData.preferences,
      staysCount: 1,
      totalSpent: 0
    };

    this.guests.update(list => [newG, ...list]);
    return { success: true, message: 'Fiche client créée avec succès !' };
  }

  toggleTaskStatus(taskId: string) {
    this.tasks.update(list => list.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  }

  payInvoice(invoiceId: string) {
    this.invoices.update(list => list.map(inv => inv.id === invoiceId ? { ...inv, status: 'PAID' } : inv));
  }

  askConcierge(question: string) {
    const qLower = question.toLowerCase();
    this.chatMessages.update(m => [...m, { sender: 'user', text: question, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);

    let aiResponse = 'Je suis à votre disposition. Pour toute demande spécifique, notre réceptionniste est également joignable 24h/24.';
    let source = 'FAQ Générale Riad';

    if (qLower.includes('petit-déjeuner') || qLower.includes('breakfast') || qLower.includes('فطور') || qLower.includes('petit dejeuner')) {
      aiResponse = 'Le petit-déjeuner marocain traditionnel (msemen, baghrir, jus d\'orange pressé, amlou et thé à la menthe) est servi sur le rooftop de 7h30 à 11h00. Il est inclus dans toutes nos réservations de suites.';
      source = 'Fiche Services & Gastronomie (Doc RAG #41)';
    } else if (qLower.includes('hammam') || qLower.includes('spa') || qLower.includes('مساج') || qLower.includes('حمام')) {
      aiResponse = 'Notre Hammam traditionnel marocain aux senteurs d\'eucalyptus et savon noir de l\'Atlas est ouvert de 10h00 à 20h00 sur réservation préalable.';
      source = 'Menu Spa & Soins Riad (Doc RAG #12)';
    } else if (qLower.includes('2030') || qLower.includes('monde') || qLower.includes('match') || qLower.includes('كأس العالم')) {
      aiResponse = 'Pour la Coupe du Monde 2030, des navettes privées entre le Riad et le Grand Stade de Marrakech seront assurées quotidiennement pour nos résidents.';
      source = 'Planification Spéciale Événements 2030 (Doc RAG #03)';
    } else if (qLower.includes('wifi') || qLower.includes('code') || qLower.includes('واي فاي')) {
      aiResponse = 'Le réseau WiFi Fibre haut débit gratuit est disponible dans tout le riad : « RiadAlJazira_Guest » (mot de passe disponible sur votre fiche de bienvenue).';
      source = 'Règlement Intérieur (Doc RAG #01)';
    }

    setTimeout(() => {
      this.chatMessages.update(m => [...m, {
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sourceDoc: source
      }]);
    }, 600);
  }
}
