import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer py-5 mt-5">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-6">
            <h4 class="fw-bold">Portfolio<span class="text-primary">.</span></h4>
            <p class="text-secondary mb-0">Building clean, useful and modern digital experiences.</p>
          </div>
          <div class="col-md-6 text-md-end">
            <a routerLink="/projects" class="footer-link me-3">Projects</a>
            <a routerLink="/contact" class="footer-link">Contact</a>
          </div>
        </div>
        <hr class="border-secondary my-4">
        <p class="small text-secondary mb-0">© 2026 Protofolio. Built with Angular + Bootstrap 5.</p>
      </div>
    </footer>
  `
})
export class FooterComponent {}
