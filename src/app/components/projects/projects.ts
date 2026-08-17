import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce App',
      description: 'A full-featured online shopping application with cart functionality, payment integration, and user authentication.',
      image: '/shopping.png',
      techStack: ['Angular', 'TypeScript', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    },
    {
      id: 2,
      title: 'Social Media Platform',
      description: 'A modern social networking platform with real-time messaging, post sharing, and user profiles.',
      image: '/social2.png',
      techStack: ['React', 'JavaScript', 'Firebase', 'CSS'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    },
    {
      id: 3,
      title: 'Music Streaming App',
      description: 'A cross-platform music streaming application with playlist management and audio playback features.',
      image: '/music logo.png',
      techStack: ['Cordova', 'JavaScript', 'HTML/CSS', 'API'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A responsive personal portfolio showcasing projects, skills, and professional experience.',
      image: '/images/profile/innoIT.png',
      techStack: ['Angular', 'TypeScript', 'CSS', 'HTML'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    },
    {
      id: 5,
      title: 'CGPA Calculator App',
      description: 'A productivity application for calculating GPA and keeping Track of CGPA.',
      image: '/Mastermind-01-1.jpg',
      techStack: ['Vue', 'JavaScript', 'Node.js', 'React'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    },
    {
      id: 6,
      title: 'Weather Dashboard',
      description: 'A weather forecasting application with location-based predictions and interactive maps.',
      image: '/images/profile/innoIT.png',
      techStack: ['React', 'JavaScript', 'Weather API', 'CSS'],
      githubUrl: 'https://github.com/innocentluc/',
      liveDemoUrl: 'https://github.com/innocentluc/'
    }
  ];
}
