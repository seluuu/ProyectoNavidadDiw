import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render semantic layout landmarks and skip link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('a.skip-link')?.getAttribute('href')).toBe('#contenido');
    expect(compiled.querySelectorAll('header').length).toBe(1);
    expect(compiled.querySelectorAll('nav').length).toBe(1);
    expect(compiled.querySelector('nav')?.getAttribute('aria-label')).toBeTruthy();
    expect(compiled.querySelectorAll('main').length).toBe(1);
    expect(compiled.querySelector('main#contenido')).toBeTruthy();
    expect(compiled.querySelectorAll('footer').length).toBe(1);
  });

  it('should focus main#contenido without navigating when activating skip link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const skipLink = compiled.querySelector<HTMLAnchorElement>('a.skip-link');
    const main = compiled.querySelector<HTMLElement>('main#contenido');

    expect(skipLink).toBeTruthy();
    expect(main).toBeTruthy();

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true });
    skipLink?.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(main);
  });
});
