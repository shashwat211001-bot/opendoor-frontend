import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';
import { AuthService } from './auth';

export interface EnquiryRequest {
  listingId: number;
  connectionType: string;
}

export interface EnquiryResponse {
  id: number;
  listingId: number;
  listingTitle: string;
  area: string;
  price: number;
  connectionType: string;
  status: string;
  ownerName: string;
  ownerPhone: string;
  tenantName: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  send(arg0: { listingId: any; message: string; }) {
    throw new Error('Method not implemented.');
  }

  private apiUrl = `${environment.apiUrl}/enquiries`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  createEnquiry(data: EnquiryRequest): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(this.apiUrl, data, {
      headers: this.getHeaders()
    });
  }

  getMyEnquiries(): Observable<EnquiryResponse[]> {
    return this.http.get<EnquiryResponse[]>(`${this.apiUrl}/my`, {
      headers: this.getHeaders()
    });
  }
}