
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private BASE_URL = 'http://localhost:2025/api';

  constructor(private http: HttpClient) {}

  post(url: string, payload: any) {
    const token = localStorage.getItem("user_token")
    console.log(token)
    return this.http.post(
      `${this.BASE_URL}/${url}`, 
       payload,
       {
        headers: {
             Authorization: `Bearer ${token}`
        }
       }
    );
  }
}
