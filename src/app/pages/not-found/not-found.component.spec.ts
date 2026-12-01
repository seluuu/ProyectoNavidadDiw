import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { NotFoundComponent } from './not-found.component';

describe('NotFoundComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundComponent],
      providers: [provideRouter([{ path: '**', component: NotFoundComponent }])],
    }).compileComponents();
  });

  it('should render semantic 404 heading, requested path and recovery links', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/ruta-inexistente');

    const fixture = TestBed.createComponent(NotFoundComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelectorAll('h1').length).toBe(1);
    expect(host.querySelector('h1')?.textContent).toContain('Ruta no encontrada');
    expect(host.querySelector('.not-found__path-value')?.textContent?.trim()).toBe(
      '/ruta-inexistente',
    );

    const links = Array.from(host.querySelectorAll<HTMLAnchorElement>('a')).map((a) =>
      a.getAttribute('href'),
    );
    expect(links).toContain('/');
    expect(links).toContain('/catalogo');
    expect(links).toContain('/itinerario');
    expect(links).toContain('/inscripcion');
  });
});
