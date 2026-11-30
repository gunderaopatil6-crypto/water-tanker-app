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
  readonly ownerPhone = '919353822931';
  readonly ownerPhones: string[] = ['9611725001', '9535756087', '9353822931'];

  readonly plans: TankerPlan[] = [
    {
      capacity: '4,000 Liters',
      suitableFor: 'Small homes and urgent top-ups',
      price: 'INR 900',
      eta: 'Delivered in 60-90 min'
    }
  ];

  whatsappLink(message: string): string {
    return `https://wa.me/${this.ownerPhone}?text=${encodeURIComponent(message)}`;
  }
}
