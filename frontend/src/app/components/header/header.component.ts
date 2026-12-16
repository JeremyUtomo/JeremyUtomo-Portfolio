import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly navItems = [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'personal-projects', label: 'Personal' },
    { id: 'stack', label: 'Stack' },
    { id: 'education', label: 'Education' },
    { id: 'about', label: 'About' },
  ];

  mobileMenuOpen = false;
  activeSection = '';
  scrollProgress = 0;

  private observer?: IntersectionObserver;
  private rafId = 0;

  private readonly onScroll = (): void => {
    if (this.rafId) return;
    this.rafId = window.requestAnimationFrame(() => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      this.scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      this.rafId = 0;
    });
  };

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection = entry.target.id;
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el) this.observer.observe(el);
    }

    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    window.removeEventListener('scroll', this.onScroll);
    if (this.rafId) window.cancelAnimationFrame(this.rafId);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  isActive(section: string): boolean {
    return this.activeSection === section;
  }
}
