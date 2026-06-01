import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './sections/navbar/navbar';
import { Hero } from './sections/hero/hero';
import { Features } from './sections/features/features';
import { ProductsComponent } from './sections/products/products';
import { About } from './sections/about/about';
import { Location } from './sections/location/location';
import { Contact } from './sections/contact/contact';
import { Footer } from './sections/footer/footer';
import { CartComponent } from './sections/cart/cart';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Hero,
    Features,
    ProductsComponent,
    About,
    Location,
    Contact,
    Footer,
    CartComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vakilact-frontend');
}
