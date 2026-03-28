import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../shared/services/auth';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ListingService } from '../../shared/services/listing';
import { EnquiryService } from '../../shared/services/enquiry';

@Component({
  selector: 'app-listing-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, RouterLink],
  templateUrl: './listing-detail.html',
  styleUrls: ['./listing-detail.css']
})
export class ListingDetailComponent implements OnInit {
  listing: any = null;
  loading = true;
  isOwner = false;
  isLoggedIn = false;

  connectionType = 'VISIT';
  enquirySuccess = false;
  enquiryError = '';
  enquiryLoading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private listingService: ListingService,
    private enquiryService: EnquiryService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isOwner = this.authService.isOwner();
    this.isLoggedIn = !!this.authService.getToken();

    const id = this.route.snapshot.paramMap.get('id');
   this.listingService['getListingById'](+id!).subscribe({
      next: (data: any) => {
        this.listing = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  sendEnquiry(): void {
    this.enquiryLoading = true;
    this.enquiryError = '';

    this.enquiryService.createEnquiry({
      listingId: this.listing.id,
      connectionType: this.connectionType
    }).subscribe({
      next: () => {
        this.enquiryLoading = false;
        this.enquirySuccess = true;
      },
      error: () => {
        this.enquiryLoading = false;
        this.enquiryError = 'Failed to send enquiry. Please try again.';
      }
    });
  }

  deleteListing(): void {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    this.listingService['delete'](this.listing.id).subscribe({
      next: () => this.router.navigate(['/listings']),
      error: () => alert('Failed to delete listing.')
    });
  }
}