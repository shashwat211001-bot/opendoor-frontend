import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EnquiryService } from '../../shared/services/enquiry';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-enquiry-list',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './enquiry-list.html',
  styleUrls: ['./enquiry-list.css']
})
export class EnquiryListComponent implements OnInit {
  enquiries: any[] = [];
  loading = true;

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit(): void {
    this.enquiryService.getMyEnquiries().subscribe({
      next: (data) => {
        this.enquiries = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'PENDING': return 'status-pending';
      case 'ACCEPTED': return 'status-accepted';
      case 'REJECTED': return 'status-rejected';
      default: return '';
    }
  }
}