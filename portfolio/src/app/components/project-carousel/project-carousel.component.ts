import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';

type ProjectCard = {
  id: string;
  title: string;
  description: string;
  details: string;
  images: string[];
};

type ProjectsManifest = {
  generatedAt: string;
  projects: ProjectCard[];
};

@Component({
  selector: 'app-project-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-carousel.component.html',
  styleUrl: './project-carousel.component.css'
})
export class ProjectCarouselComponent implements OnInit, OnDestroy {
  projects: ProjectCard[] = [];

  startIndex = 0;
  selectedProject: ProjectCard | null = null;
  selectedImageIndex = 0;

  constructor(private readonly http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<ProjectsManifest>('assets/projects/projects.manifest.json').subscribe({
      next: ({ projects }) => {
        this.projects = projects ?? [];
        this.startIndex = 0;
      },
      error: () => {
        this.projects = [];
      }
    });
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeModal();
  }

  prev(): void {
    if (!this.projects.length) {
      return;
    }

    this.startIndex = (this.startIndex - 1 + this.projects.length) % this.projects.length;
  }

  next(): void {
    if (!this.projects.length) {
      return;
    }

    this.startIndex = (this.startIndex + 1) % this.projects.length;
  }

  get visibleProjects() {
    const total = this.projects.length;
    if (!total) {
      return [];
    }

    const slots = Math.min(5, total);
    const leftCount = Math.floor(slots / 2);
    const rightCount = slots - leftCount - 1;
    const items: ProjectCard[] = [];

    for (let offset = -leftCount; offset <= rightCount; offset += 1) {
      const index = (this.startIndex + offset + total) % total;
      items.push(this.projects[index]);
    }

    return items;
  }

  focusIndex(total: number): number {
    return Math.floor(total / 2);
  }

  positionClass(index: number, total: number): string {
    const distanceFromCenter = index - this.focusIndex(total);

    switch (distanceFromCenter) {
      case -2:
        return 'far-left';
      case -1:
        return 'side-left';
      case 0:
        return 'center';
      case 1:
        return 'side-right';
      case 2:
        return 'far-right';
      default:
        return '';
    }
  }

  get selectedImage(): string {
    if (!this.selectedProject || !this.selectedProject.images.length) {
      return '';
    }

    return this.selectedProject.images[this.selectedImageIndex] ?? this.selectedProject.images[0];
  }

  openModal(project: ProjectCard): void {
    this.selectedProject = project;
    this.selectedImageIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.selectedProject = null;
    this.selectedImageIndex = 0;
    document.body.style.overflow = '';
  }

  prevModalImage(): void {
    if (!this.selectedProject?.images.length) {
      return;
    }

    const total = this.selectedProject.images.length;
    this.selectedImageIndex = (this.selectedImageIndex - 1 + total) % total;
  }

  nextModalImage(): void {
    if (!this.selectedProject?.images.length) {
      return;
    }

    const total = this.selectedProject.images.length;
    this.selectedImageIndex = (this.selectedImageIndex + 1) % total;
  }

  selectModalImage(index: number): void {
    this.selectedImageIndex = index;
  }
}
