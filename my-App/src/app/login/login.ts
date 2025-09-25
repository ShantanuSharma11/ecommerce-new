import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

 constructor(private router: Router) {}
onsubmit(data:any)
{
  console.log(data.value);
  const formData=localStorage.getItem("formData");
  if(formData)
  {
  const user=JSON.parse(formData);
  console.log(user);
  if(data.value.username==user.username&&data.value.password==user.password)
  {
    console.log("login successful");
    localStorage.setItem('isLoggedIn', 'true');
     this.router.navigate(['']);
  }
  else
  {
    console.log("invalid credetials");
  }

  }
  else {
    alert("No user found. Please register first.");
  }
}
}
