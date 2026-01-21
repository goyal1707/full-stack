import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { LoaderService } from 'src/app/service/loader-service';
import { ApiService } from 'src/app/service/network-service';

@Component({
  selector: 'app-forgot-password',
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {

  username = '';
  newPassword = '';
  showPassword = false;

  isUserFound = false; 

  constructor(
     private api: ApiService,
     private router: Router,
     private loaderService: LoaderService
  ) { }

  ngOnInit() {
  }

  async searchUsername() {
    console.log('Searching username:', this.username);
    const payload = {
      username: this.username
    }
     await this.loaderService.show(); 
      this.api.post('searchUser', payload)
    .subscribe({
      next: async (res) => {
        await this.loaderService.hide(); 
        console.log("username match found")
        this.isUserFound = true;
      },
      error: async (err) => {
        await this.loaderService.hide(); 
        console.log("username match not found", err.error)
        alert("Enter correct username " )
      }
    });
  }

  async saveNewPassword() {
    console.log('Saving new password for:', this.username);
    const payload = {
      username: this.username,
      newPassword:  this.newPassword
    }
     await this.loaderService.show();
      this.api.post('updatedPassword', payload)
    .subscribe({
      next: async (res) => {
        await this.loaderService.hide();
        console.log("Pasword Updated successfully")
        alert("Pasword Updated")
        this.router.navigate(['/login'])
      },
      error: async (err) => {
        await this.loaderService.hide();
        console.log("Failed to update pasword", err.error)
        alert("Failed to update pasword" )
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  goBack() {
       this.router.navigate(['/login'])
  }
}
