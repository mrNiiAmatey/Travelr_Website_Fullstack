import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  message = '';
  loading = true;

  constructor(
    private tripDataService: TripDataService,
    private router: Router,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit(): void {
    this.loadTrips();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  private loadTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        this.loading = false;
        this.trips = trips;
        this.message = trips.length
          ? `There ${trips.length === 1 ? 'is 1 trip' : 'are ' + trips.length + ' trips'} available.`
          : 'There are no trips in the database yet.';
      },
      error: () => {
        this.loading = false;
        this.message = 'Could not load trips. Is the API server running?';
      }
    });
  }
}
