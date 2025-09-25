import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  constructor(private router:Router){}
 onsubmit(data:any)
 {
   console.log(data.value);
   localStorage.setItem('formData', JSON.stringify(data.value)); 
    this.router.navigate(['/login']);
}

}