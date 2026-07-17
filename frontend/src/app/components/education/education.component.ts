import { Component } from '@angular/core';

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.component.html',
})
export class EducationComponent {
  education: Education[] = [
    {
      degree: 'HBO Bachelor of Software Engineering',
      institution: 'Hogeschool Leiden',
      period: '2022 — 2026',
      description:
        'Four-year applied sciences bachelor covering full-stack development, software architecture, testing, and Agile team-based engineering.',
    },
    {
      degree: 'Minor in Robotics',
      institution: 'Windesheim',
      period: '2025',
      description:
        'Specialization semester focused on autonomous robotics, ROS2, and real-time control of humanoid robots.',
    },
  ];
}
