import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type TankerPlan = {
  capacity: string;
  suitableFor: string;
  price: string;
  eta: string;
  popular?: boolean;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly ownerPhone = '919611725001';

  readonly plans: TankerPlan[] = [
    {
      capacity: '3,000 Liters',
      suitableFor: 'Small homes and urgent top-ups',
      price: 'INR 900',
      eta: 'Delivered in 60-90 min'
    },
    {
      capacity: '6,000 Liters',
      suitableFor: 'Apartments and medium properties',
      price: 'INR 1,600',
      eta: 'Delivered in 90-120 min',
      popular: true
    },
    {
      capacity: '12,000 Liters',
      suitableFor: 'Large sites and commercial usage',
      price: 'INR 2,950',
      eta: 'Delivered in 2-3 hours'
    }
  ];

  whatsappLink(message: string): string {
    return `https://wa.me/${this.ownerPhone}?text=${encodeURIComponent(message)}`;
  }
}
