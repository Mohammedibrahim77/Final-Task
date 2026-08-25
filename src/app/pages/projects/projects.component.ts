import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project.service';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [FormsModule, ProjectCardComponent],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent implements OnInit {
  private readonly service = inject(ProjectService);
  projects: Project[] = [];
  filtered: Project[] = [];
  search = '';
  category = 'All';
  loading = true;
  error = false;
  categories = ['All', 'Web App', 'UI/UX', 'Angular', 'Dashboard', 'API Project'];

  ngOnInit(): void {
    this.service.getProjects().subscribe({
      next: data => {
        this.projects = data;
        this.filtered = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = true;
      }
    });
  }

  filterProjects(): void {
    const term = this.search.toLowerCase().trim();
    this.filtered = this.projects.filter(p =>
      (this.category === 'All' || p.category === this.category) &&
      (p.title.toLowerCase().includes(term) || (p.description.toLowerCase().includes(term) || p.technologies.some(t => t.toLowerCase().includes(term))))
    );
  }

  onFavorite(project: Project): void {
    console.log('Favorite:', project.title);
  }
}
