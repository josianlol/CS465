import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Trip } from '../models/trip';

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

  public onEdit(): void {
    this.editRequested.emit(this.trip);
  }

  public onDelete(): void {
    this.deleteRequested.emit(this.trip);
  }
}