import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoData {
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  canonical: string;
}

@Injectable({
  providedIn: 'root',
})
export class SeoHandlerService {
  
  constructor(
    private title: Title,
    private meta: Meta
  ) {}
 
   applySeo(data: SeoData) {
    this.title.setTitle(data.meta_title);
    this.meta.updateTag({ name: 'description', content: data.meta_description });
    this.meta.updateTag({ name: 'keywords', content: data.meta_keywords });
    this.setCanonical(data.canonical);
  }
   private setCanonical(url: string) {
    let link = document.querySelector("link[rel='canonical']");
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
