import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { HttpClient } from '@angular/common/http';
import { Route, Router } from '@angular/router';
import { ApiService } from 'src/app/service/network-service';
import { LoaderService } from 'src/app/service/loader-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage {
  signupForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder,
   private http: HttpClient, //TODO - remove me 
   private router: Router,
   private api: ApiService,
   private loaderService: LoaderService
  ) {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      phone: ['', Validators.required],
      dob: ['', Validators.required],
      address: ['', Validators.required],
      photo: [null]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    this.signupForm.patchValue({ photo: file });
  }

  async saveData() {
    if(this.signupForm.invalid) {
      console.log('FORM INVALID');
      return
    }

    const payload = this.signupForm.value
    console.log('Payload', payload)
    await this.loaderService.show(); 
    this.api.post('signUp', payload)
    .subscribe({
      next: async (res) => {
       await this.loaderService.hide(); 
        console.log("API Success")
        alert("Signup Successfully done")
        this.router.navigate(['/login'])
      },
      error: async (err) => {
         await this.loaderService.hide(); 
        console.log("API Failure",)
        alert("Signup failed as " + err.error)
      }
    });
  }

  goBack() {
     this.router.navigate(['/login'])
  }
 }