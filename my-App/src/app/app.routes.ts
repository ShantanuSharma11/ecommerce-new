import { Routes } from '@angular/router';      
import { App } from './app';
import { Product } from './product/product';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { Home } from './home/home';
import { authGuard } from './auth-guard';
import { Detail } from './detail/detail';
export const routes: Routes = [
   {path:'',component:Home,canActivate:[authGuard]},
   {path:'product',component:Product,canActivate:[authGuard]},
   {path:'product/:id',component:Detail},  
   {path:'login',component:Login },
   {path:'register',component:Signup},
   {path:'**',component:Pagenotfound,canActivate:[authGuard]}
];

