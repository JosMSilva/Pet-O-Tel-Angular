import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceSelector } from '../service-selector/service-selector';

interface Service {
  id: number;
  icon: string;
  label: string;
  description: string;
}

type developer = {
  name: string; 
}

@Component({
  selector: 'app-mainpage',
  imports: [CommonModule, FormsModule, ServiceSelector],
  templateUrl: './mainpage.html',
  styleUrl: './mainpage.css'
})
export class Mainpage implements OnInit{
  selected: number[] = [];
  activeIndex = 0;
  isModalOpen = false;
  isRegisterModalOpen = false;
  isSideNavOpen = false;
  user: any = null;
  services: Service[] = [
    { id: 1, icon: 'PetHotel.png', label: 'Pet Hotel', description: 'Safe and cozy places for pets to stay overnight or longer.' },
    { id: 2, icon: 'PetWalking.png', label: 'Pet Walking', description: 'Professional pet walkers to keep your dog active and happy.' },
    { id: 3, icon: 'PetSitting.png', label: 'Pet Sitting', description: 'Experienced sitters who care for your pets at your home.' },
    { id: 4, icon: 'PetDaycare.png', label: 'Pet Daycare', description: 'Daytime care with play, feeding, and cuddles while you’re away.' },
    { id: 5, icon: 'PetCare.png', label: 'Pet Health', description: 'Basic wellness services like grooming, medication, and vet checks.' }
  ];
  location = '';
  startDate = this.getToday();
  endDate = this.getToday();
  searchTerm = '';
  showDropdown = false;
  locationError = '';
  districts = [
    "All", "Aveiro", "Beja", "Braga", "Bragança", "Castelo Branco", "Coimbra",
    "Évora", "Faro", "Guarda", "Leiria", "Lisboa", "Portalegre", "Porto",
    "Santarém", "Setúbal", "Viana do Castelo", "Vila Real", "Viseu", "Açores", "Madeira"
  ];

  developers: developer[] = [
    { name: 'José Silva' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Normally fetch user & services here — but now using mock data
  }

  getToday(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  handleSetSelected(newSelected: number[]) {
    this.selected = newSelected;
    if (newSelected.length === 0) {
      this.activeIndex = 0;
      return;
    }
    const lastId = newSelected[newSelected.length - 1];
    this.activeIndex = newSelected.findIndex(id => id === lastId);
  }

  handleSearch() {
    if (!this.location.trim()) {
      this.locationError = 'Please select a location';
      setTimeout(() => this.locationError = '', 5000);
      return;
    }

    let params: any = {
      location: this.location === 'All' ? '' : this.location,
      start: this.startDate,
      end: this.endDate,
      services: this.selected.join(',')
    };

    this.router.navigate(['/search'], { queryParams: params });
  }

  handleLogout() {
    this.user = null;
    this.isSideNavOpen = false;
  }

  get filteredDistricts() {
    return this.districts.filter(d =>
      d.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get activeService() {
  return this.services.find(s => s.id === this.selected[this.activeIndex]);
  }

  handleBlur() {
  setTimeout(() => this.showDropdown = false, 100);
}
}
