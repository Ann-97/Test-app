import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { SeoSevice } from './seo-sevice';
import { SeoData, SeoHandlerService } from './seo-handler-service';
import { filter, Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SeoRoutingService {
  private subscription: Subscription;
  constructor(
    private router: Router,
    private seoService: SeoSevice,
    private seoHandler: SeoHandlerService
  ) {
    // Listen to route changes
    this.subscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateSeo();
    });
  }


  private updateSeo() {
    const currentRoute = this.router.url.split('?')[0].replace('/', '');
    this.seoService.getData().subscribe(data => {
      const seoItem = data.find((d: any) => d.page_url === currentRoute);
      if (seoItem) {
        const seoData: SeoData = {
          meta_title: seoItem.meta_title,
          meta_description: seoItem.meta_description,
          meta_keywords: seoItem.meta_keywords,
          canonical: seoItem.canonical
        };
        this.seoHandler.applySeo(seoData);
      }
    }, error => {
      console.error('Failed to fetch SEO data', error);
    });
  }
}
