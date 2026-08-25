import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Protofolio | Home' },
  { path: 'projects', component: ProjectsComponent, title: 'Protofolio | Projects' },
  { path: 'projects/:id', component: ProjectDetailsComponent, title: 'Protofolio | Project Details' },
  { path: 'contact', component: ContactComponent, title: 'Protofolio | Contact' },
  { path: 'login', component: LoginComponent, title: 'Protofolio | Login' },
  { path: 'register', component: RegisterComponent, title: 'Protofolio | Register' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], title: 'Protofolio | Dashboard' },
  { path: '**', redirectTo: '' }
];
