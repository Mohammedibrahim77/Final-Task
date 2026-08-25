import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project.service';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';

@Component({ selector: 'app-home', standalone: true, imports: [RouterLink, NgFor, ProjectCardComponent], templateUrl: './home.component.html' })
export class HomeComponent implements OnInit {
  private readonly projectService = inject(ProjectService);
  projects: Project[] = [];
  selectedCount = 0;
  ngOnInit(): void { this.projectService.getProjects().subscribe(data => this.projects = data); }
  onFavorite(project: Project): void { this.selectedCount++; }
}
