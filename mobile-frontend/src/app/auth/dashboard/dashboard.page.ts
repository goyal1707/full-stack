import { Component, OnInit } from '@angular/core';
import { Data, Router } from '@angular/router';
import { LoaderService } from 'src/app/service/loader-service';
import { ApiService } from 'src/app/service/network-service';
import { SharedService } from 'src/app/service/shared-service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit {

    user = {
    userName: 'Unknown',
    dob: 'Unknown',
    mobileNo: 'Unknown',
    photo: ''
  };

  constructor(
      private router: Router,
      private sharedService: SharedService,
      private api: ApiService,
      private loaderService: LoaderService
  ) { }

  ngOnInit() {
    this.user.userName = this.sharedService.username
    this.searchData(this.user.userName)
  }

  logout() {
    localStorage.removeItem("user_token")
    this.router.navigate(['/login']);
  }

  async searchData(currentUser: string) {
      const payload = {
        username: currentUser
      }
      await this.loaderService.show(); 
      this.api.post('userDetails', payload)
      .subscribe({
        next: async (res) => {
        await this.loaderService.hide(); 
          this.setData(res)
          console.log(res)
      },
      error: async (err) => {
       await this.loaderService.hide(); 
        console.log("userDetails  API Failure", err.error)
        alert("Could Not Fetch Data as ")
      }
    })
  }

  setData(res: any) {
    if (!res || !res.data) {
      console.warn('No user data found');
      return;
    }


    this.user.userName = this.toCamelCase(res.data.username);
    this.user.dob = res.data.dob || 'Unknown';
    this.user.mobileNo = res.data.mobileNo || 'Unknown';
    this.user.photo = res.data.photo || '';
}

  toCamelCase(name?: string): string {
    if (!name) {
      return 'Unknown';
    }

  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

}
