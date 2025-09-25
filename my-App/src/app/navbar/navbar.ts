import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  constructor(private router:Router){}   
  isLoggedIn:boolean=true;
 onLogout(event: Event) {
    event.preventDefault(); // stops page refresh if <a> has href
    localStorage.removeItem('formData'); // clear stored login
    localStorage.removeItem('isLoggedIn'); // clear stored login
    
    this.router.navigate(['/login']); // redirect to login page
  }

  
}
