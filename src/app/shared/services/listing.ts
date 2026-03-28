import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';
import { AuthService } from './auth';

export interface ListingRequest {
  title: string;
  description: string;
  area: string;
  city: string;
  price: number;
  bhk: number;
  furnished: boolean;
  ownerRules: string;
}

export interface ListingResponse {
  id: number;
  title: string;
  description: string;
  area: string;
  city: string;
  price: number;
  bhk: number;
  furnished: boolean;
  available: boolean;
  ownerRules: string;
  ownerName: string;
  ownerPhone: string;
}

@Injectable({
  providedIn: 'root'
})
export class ListingService {
  [x: string]: any;

  private apiUrl = `${environment.apiUrl}/listings`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  createListing(data: ListingRequest): Observable<ListingResponse> {
    return this.http.post<ListingResponse>(this.apiUrl, data, {
      headers: this.getHeaders()
    });
  }

  getAllListings(): Observable<ListingResponse[]> {
    return this.http.get<ListingResponse[]>(this.apiUrl, {
      headers: this.getHeaders()
    });
  }
  getListingById(id: number): Observable<ListingResponse> {
  return this.http.get<ListingResponse>(`${this.apiUrl}/${id}`, {
    headers: this.getHeaders()
  });
}

  searchListings(area?: string, minPrice?: number, maxPrice?: number,
                  bhk?: number, furnished?: boolean): Observable<ListingResponse[]> {
    let params = new HttpParams();
    if (area) params = params.set('area', area);
    if (minPrice) params = params.set('minPrice', minPrice.toString());
    if (maxPrice) params = params.set('maxPrice', maxPrice.toString());
    if (bhk) params = params.set('bhk', bhk.toString());
    if (furnished !== undefined) params = params.set('furnished', furnished.toString());

    return this.http.get<ListingResponse[]>(`${this.apiUrl}/search`, {
      headers: this.getHeaders(),
      params
    });
  }
}