import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {
  public editForm!: FormGroup;
  submitted = false;
  saving = false;
  errorMessage = '';
  private originalCode = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) { }

  ngOnInit(): void {
    // The trip card stashes the code of the trip being edited
    const tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      this.router.navigate(['']);
      return;
    }
    this.originalCode = tripCode;

    this.editForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (trips) => {
        const trip = trips[0];
        if (!trip) {
          this.errorMessage = `Trip ${tripCode} was not found.`;
          return;
        }
        // <input type="date"> needs yyyy-MM-dd, the API sends a full ISO timestamp
        this.editForm.patchValue({
          ...trip,
          start: trip.start ? new Date(trip.start).toISOString().slice(0, 10) : ''
        });
      },
      error: () => {
        this.errorMessage = `Could not load trip ${tripCode}.`;
      }
    });
  }

  // Short name for the form controls, used in the template
  get f() {
    return this.editForm.controls;
  }

  public onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';
    if (this.editForm.invalid) { return; }

    this.saving = true;
    this.tripDataService.updateTrip(this.editForm.value, this.originalCode).subscribe({
      next: () => {
        localStorage.removeItem('tripCode');
        this.router.navigate(['']);
      },
      error: (err) => {
        this.saving = false;
        this.errorMessage = err.error?.message || 'Could not save the trip.';
      }
    });
  }

  public cancel(): void {
    this.router.navigate(['']);
  }
}
