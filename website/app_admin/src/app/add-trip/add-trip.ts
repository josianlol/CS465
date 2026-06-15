import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  @Output() tripAdded = new EventEmitter<void>();
  @Output() cancelAdd = new EventEmitter<void>();

  public addForm: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripData
  ) {
    this.addForm = this.formBuilder.group({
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

  public onSubmit(): void {
    this.submitted = true;

    if (this.addForm.valid) {
      this.tripDataService.addTrip(this.addForm.value)
        .subscribe({
          next: () => {
            this.tripAdded.emit();
          },
          error: (error: unknown) => console.log('Error: ' + error)
        });
    }
  }

  public onCancel(): void {
    this.cancelAdd.emit();
  }

  get f() {
    return this.addForm.controls;
  }
}