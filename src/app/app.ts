import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nService, Language } from './core/i18n.service';
import { HospitalityService } from './core/hospitality.service';

type ActiveTab = 'dashboard' | 'properties' | 'rooms' | 'reservations' | 'guests' | 'workforce' | 'billing' | 'concierge';

@Component({
  selector: 'msh-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly i18n = inject(I18nService);
  readonly hospitality = inject(HospitalityService);

  readonly activeTab = signal<ActiveTab>('dashboard');
  readonly showReservationModal = signal<boolean>(false);
  readonly showGuestModal = signal<boolean>(false);
  readonly alertMessage = signal<{ type: 'success' | 'danger'; text: string } | null>(null);

  // Formulaire nouvelle réservation
  guestName = '';
  guestEmail = '';
  selectedRoomNumber = '102';
  checkInDate = '2026-10-21';
  checkOutDate = '2026-10-25';

  // Formulaire nouveau client
  newGuestFullName = '';
  newGuestEmail = '';
  newGuestPhone = '';
  newGuestNationality = 'Marocaine';
  newGuestCin = '';
  newGuestPreferences = '';

  // Chat Concierge
  chatInput = '';

  setTab(tab: ActiveTab) {
    this.activeTab.set(tab);
    this.alertMessage.set(null);
  }

  getActiveTabTitle(): string {
    const t = this.i18n.t();
    switch (this.activeTab()) {
      case 'dashboard': return t.dashboard;
      case 'properties': return t.properties;
      case 'rooms': return t.rooms;
      case 'reservations': return t.reservations;
      case 'guests': return t.guests;
      case 'workforce': return t.tasks;
      case 'billing': return t.billing;
      case 'concierge': return t.concierge;
      default: return t.dashboard;
    }
  }

  changeLanguage(lang: Language) {
    this.i18n.setLanguage(lang);
  }

  openReservationModal() {
    this.showReservationModal.set(true);
    this.alertMessage.set(null);
  }

  closeReservationModal() {
    this.showReservationModal.set(false);
  }

  openGuestModal() {
    this.showGuestModal.set(true);
    this.alertMessage.set(null);
  }

  closeGuestModal() {
    this.showGuestModal.set(false);
  }

  submitReservation() {
    if (!this.guestName || !this.guestEmail || !this.checkInDate || !this.checkOutDate) {
      this.alertMessage.set({ type: 'danger', text: 'Veuillez remplir tous les champs obligatoires.' });
      return;
    }

    const res = this.hospitality.addReservation({
      guestName: this.guestName,
      guestEmail: this.guestEmail,
      roomNumber: this.selectedRoomNumber,
      checkIn: this.checkInDate,
      checkOut: this.checkOutDate
    });

    if (res.success) {
      this.alertMessage.set({ type: 'success', text: res.message });
      this.showReservationModal.set(false);
      this.guestName = '';
      this.guestEmail = '';
    } else {
      this.alertMessage.set({ type: 'danger', text: res.message });
    }
  }

  submitGuest() {
    if (!this.newGuestFullName || !this.newGuestEmail || !this.newGuestCin) {
      this.alertMessage.set({ type: 'danger', text: 'Nom complet, email et CIN/Passeport sont obligatoires.' });
      return;
    }

    const res = this.hospitality.addGuest({
      fullName: this.newGuestFullName,
      email: this.newGuestEmail,
      phone: this.newGuestPhone,
      nationality: this.newGuestNationality,
      passportOrCin: this.newGuestCin,
      preferences: this.newGuestPreferences
    });

    if (res.success) {
      this.alertMessage.set({ type: 'success', text: res.message });
      this.showGuestModal.set(false);
      this.newGuestFullName = '';
      this.newGuestEmail = '';
      this.newGuestCin = '';
      this.newGuestPreferences = '';
    } else {
      this.alertMessage.set({ type: 'danger', text: res.message });
    }
  }

  sendChatMessage() {
    if (!this.chatInput.trim()) return;
    this.hospitality.askConcierge(this.chatInput);
    this.chatInput = '';
  }

  askQuickPrompt(prompt: string) {
    this.hospitality.askConcierge(prompt);
  }
}
