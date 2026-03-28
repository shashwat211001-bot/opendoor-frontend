import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar';
import { ListingService } from '../../shared/services/listing';


@Component({
  selector: 'app-listing-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, NavbarComponent],
  templateUrl: './listing-list.html',
  styleUrls: ['./listing-list.css']
})
export class ListingListComponent implements OnInit {
  listings: any[] = [];
  filtered: any[] = [];
  loading = true;

  search = '';
  minRent = '';
  maxRent = '';
  bhk = '';

  constructor(private listingService: ListingService) {}

  ngOnInit(): void {
    this.listingService.getAllListings().subscribe({
      next: (data: any[]) => {
        this.listings = data;
        this.filtered = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilters(): void {
  this.filtered = this.listings.filter(l => {
    const matchSearch = !this.search ||
      l.title?.toLowerCase().includes(this.search.toLowerCase()) ||
      l.area?.toLowerCase().includes(this.search.toLowerCase());
    const matchMin = !this.minRent || l.price >= +this.minRent;
    const matchMax = !this.maxRent || l.price <= +this.maxRent;
    const matchBhk = !this.bhk || l.bhk === +this.bhk;
    return matchSearch && matchMin && matchMax && matchBhk;
  });
}

  clearFilters(): void {
    this.search = '';
    this.minRent = '';
    this.maxRent = '';
    this.bhk = '';
    this.filtered = this.listings;
  }
}