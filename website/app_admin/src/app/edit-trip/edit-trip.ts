import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnChanges {
  @Input() trip!: Trip;
  @Output() tripUpdated = new EventEmitter<void>();
  @Output() cancelEdit = new EventEmitter<void>();

  public editForm: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripData
  ) {
    this.editForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['trip'] && this.trip) {
      this.editForm.patchValue({
        ...this.trip,
        start: this.formatDateForInput(this.trip.start)
      });
    }
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.valid) {
      this.tripDataService.updateTrip(this.editForm.value)
        .subscribe({
          next: () => {
            this.tripUpdated.emit();
          },
          error: (error: unknown) => console.log('Error: ' + error)
        });
    }
  }

  public onCancel(): void {
    this.cancelEdit.emit();
  }

  get f() {
    return this.editForm.controls;
  }

  private formatDateForInput(value: string): string {
    return value ? value.substring(0, 10) : '';
  }
}