import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from 'src/app/service/network-service';
import { SharedService } from 'src/app/service/shared-service';
import { LoaderService } from 'src/app/service/loader-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  loginForm: FormGroup;
  isSubmitted = false;
  USER_TOKEN = "user_token"
  isLoading: boolean = false; 
  showPassword = false;
  loader: HTMLIonLoadingElement | null = null;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private api: ApiService,
    private sharedService: SharedService,
    private loaderService: LoaderService
  ) {
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  async submit() {
    this.isSubmitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    // TODO -  - Raj / Temp@123
    const payload = {
      username: this.loginForm.value.email,
      password: this.loginForm.value.password
    }
    await this.loaderService.show(); 
    this.api.post('authenticate', payload)
    .subscribe({
        next: async (res: any) => {
        await this.loaderService.hide(); 
        console.log("Login success")
        this.sharedService.username = payload.username;
        localStorage.setItem(this.USER_TOKEN, res.token)
        this.router.navigate(['/dashboard'])
      },
      error: async (err) => {
        await this.loaderService.hide(); 
        this.isLoading = false; 
        console.log("API Failure",)
        alert("Signup failed as " + err.error)
      }
    })

    console.log('LOGIN DATA', this.loginForm.value);
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }

  goToForgot() {
    this.router.navigate(['/forgot-password']);
  }

  togglePassword() {
  this.showPassword = !this.showPassword;
}
}
