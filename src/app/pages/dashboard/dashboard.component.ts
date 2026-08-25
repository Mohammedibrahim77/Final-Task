import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a routerLink="/">Home</a></li><li class="breadcrumb-item active">Dashboard</li></ol></nav>
        <h1 class="display-5 fw-bold">Dashboard</h1>
        <p class="lead text-secondary">Welcome back, {{auth.getUserName()}}.</p>
      </div>
    </section>
    <section class="container section-padding">
      <div class="alert alert-success"><strong>Authenticated!</strong> Your demo token is currently stored in localStorage.</div>
      <div class="row g-4">
        <div class="col-md-4"><div class="stat-card p-4"><span class="badge text-bg-success mb-3">ACTIVE</span><h3 class="fw-bold">Account</h3><p class="text-secondary">Your authentication session is active.</p></div></div>
        <div class="col-md-4"><div class="stat-card p-4"><span class="badge text-bg-primary mb-3">API</span><h3 class="fw-bold">Connected</h3><p class="text-secondary">Projects are loaded through HttpClient.</p></div></div>
        <div class="col-md-4"><div class="stat-card p-4"><span class="badge text-bg-dark mb-3">SECURE</span><h3 class="fw-bold">Protected</h3><p class="text-secondary">This route is protected by an Angular guard.</p></div></div>
      </div>
    </section>
  `
})
export class DashboardComponent {
  readonly auth = inject(AuthService);
}
