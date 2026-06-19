import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip!: Trip;
  @Output() editRequested = new EventEmitter<Trip>();
  @Output() deleteRequested = new EventEmitter<Trip>();

  constructor(
    private authenticationService: AuthenticationService
  ) {}

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  public onEdit(): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.editRequested.emit(this.trip);
  }

  public onDelete(): void {
    if (!this.isLoggedIn()) {
      return;
    }

    this.deleteRequested.emit(this.trip);
  }
}