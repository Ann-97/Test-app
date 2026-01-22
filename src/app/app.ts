import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { SeoRoutingService } from './seo-routing-service';

@Component({
  selector: 'app-root',
  standalone: true,   
  imports: [Header,RouterOutlet],
  templateUrl: './app.html',
 styleUrls: ['./app.css']  
})
export class App {
  constructor(private seoManager: SeoRoutingService) {
  }
}
