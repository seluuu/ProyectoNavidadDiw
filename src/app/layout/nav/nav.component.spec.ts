import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NavComponent } from './nav.component';

describe('NavComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render primary navigation with 5 routes including style guide', async () => {
    const fixture = TestBed.createComponent(NavComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const nav = host.querySelector('nav');
    const links = host.querySelectorAll('a.nav__link');

    expect(nav?.getAttribute('aria-label')).toBeTruthy();
    expect(links.length).toBe(5);
    expect([...links].some((link) => link.getAttribute('href') === '/guia-estilo')).toBe(true);
  });

  it('should toggle mobile menu and restore focus to trigger button on Escape', async () => {
    const fixture = TestBed.createComponent(NavComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const toggle = host.querySelector<HTMLButtonElement>('button.nav__toggle');
    const list = host.querySelector<HTMLUListElement>('#primary-navigation');

    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
    expect(list?.classList.contains('nav__list--open')).toBe(false);

    toggle?.click();
    await fixture.whenStable();

    expect(toggle?.getAttribute('aria-expanded')).toBe('true');
    expect(list?.classList.contains('nav__list--open')).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
    expect(list?.classList.contains('nav__list--open')).toBe(false);
    expect(document.activeElement).toBe(toggle);
  });
});
