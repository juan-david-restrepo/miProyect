import { Routes } from '@angular/router';
import { Home } from './Home/home';
import { Login } from './login/login';
import { Ayuda } from './ayuda/ayuda';
export const routes: Routes = [
    {path: '', component: Home},
    {path: 'Login', component: Login},
    {path: 'Ayuda', component: Ayuda}
];
