import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SeoSevice {
     private api = 'https://faaida.xynosoft.com/api/test-data';

  constructor(private http:HttpClient){}

  getData(){
  return this.http.get<any>(this.api).pipe(
      map(res => res.data)
    );
    }
}
