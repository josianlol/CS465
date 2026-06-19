import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { AddTrip } from '../add-trip/add-trip';
import { EditTrip } from '../edit-trip/edit-trip';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard, AddTrip, EditTrip],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips: Trip[] = [];
  message = '';
  showAddForm = false;
  showEditForm = false;
  selectedTrip?: Trip;

  constructor(
    private tripDataService: TripData,
    private authenticationService: AuthenticationService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  public addTrip(): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.showAddForm = true;
    this.showEditForm = false;
  }

  public onTripAdded(): void {
    this.showAddForm = false;
    this.getTrips();
  }

  public onCancelAdd(): void {
    this.showAddForm = false;
  }

  public onEditRequested(trip: Trip): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.selectedTrip = trip;
    this.showEditForm = true;
    this.showAddForm = false;
  }

  public onTripUpdated(): void {
    this.showEditForm = false;
    this.selectedTrip = undefined;
    this.getTrips();
  }

  public onCancelEdit(): void {
    this.showEditForm = false;
    this.selectedTrip = undefined;
  }

  public onDeleteRequested(trip: Trip): void {
    if (!this.isLoggedIn()) {
      return;
    }

    if (!confirm(`Delete ${trip.name}?`)) {
      return;
    }

    this.tripDataService.deleteTrip(trip.code)
      .subscribe({
        next: () => {
          this.getTrips();
        },
        error: (error: unknown) => console.log('Error: ' + error)
      });
  }

  private getTrips(): void {
    this.tripDataService.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips = value;
          this.message = value.length > 0
            ? `There are ${value.length} trips available.`
            : 'There were no trips retrieved from the database.';
          console.log(this.message);
          this.changeDetectorRef.detectChanges();
        },
        error: (error: unknown) => {
          this.message = 'Error retrieving trips.';
          console.log('Error: ' + error);
          this.changeDetectorRef.detectChanges();
        }
      });
  }
}