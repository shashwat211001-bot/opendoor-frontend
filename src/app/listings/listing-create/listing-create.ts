import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ListingService } from '../../shared/services/listing';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-create-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, RouterLink],
  templateUrl: './listing-create.html',
  styleUrls: ['./listing-create.css']
})
export class CreateListingComponent {
  form = {
    title: '',
    description: '',
    area: '',
    city: 'Pune',
    price: null as number | null,
    bhk: 1,
    furnished: false,
    ownerRules: ''
  };

  error = '';
  loading = false;

  constructor(private listingService: ListingService, private router: Router) {}

  submit(): void {
    if (!this.form.title || !this.form.area || !this.form.price) {
      this.error = 'Please fill in all required fields.';
      return;
    }

    this.loading = true;
    this.error = '';

    this.listingService.createListing({
      title: this.form.title,
      description: this.form.description,
      area: this.form.area,
      city: this.form.city,
      price: this.form.price!,
      bhk: this.form.bhk,
      furnished: this.form.furnished,
      ownerRules: this.form.ownerRules
    }).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.router.navigate(['/listings', res.id]);
      },
      error: () => {
        this.loading = false;
        this.error = 'Failed to create listing. Please try again.';
      }
    });
  }
}