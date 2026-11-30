import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { VehicleCategory, VehicleSortOption } from '../../../../core/models/vehicle.model';
import { CatalogFiltersComponent } from './catalog-filters.component';

@Component({
  imports: [CatalogFiltersComponent],
  template: `
    <cm-catalog-filters
      [searchTerm]="searchTerm()"
      [selectedCategory]="selectedCategory()"
      [maxYear]="maxYear()"
      [minYearBound]="1924"
      [maxYearBound]="1984"
      [sortBy]="sortBy()"
      [resultsCount]="resultsCount()"
      [totalCount]="12"
      [hasActiveFilters]="hasActiveFilters()"
      (searchTermChange)="searchTerm.set($event)"
      (categoryChange)="selectedCategory.set($event)"
      (maxYearChange)="maxYear.set($event)"
      (sortByChange)="sortBy.set($event)"
      (resetFilters)="onReset()"
    />
  `,
})
class CatalogFiltersHostTestComponent {
  readonly searchTerm = signal('');
  readonly selectedCategory = signal<VehicleCategory | 'all'>('all');
  readonly maxYear = signal(1984);
  readonly sortBy = signal<VehicleSortOption>('year-asc');
  readonly resultsCount = signal(12);
  readonly hasActiveFilters = signal(false);
  readonly resetCalls = signal(0);

  onReset(): void {
    this.resetCalls.update((count) => count + 1);
  }
}

describe('CatalogFiltersComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogFiltersHostTestComponent],
    }).compileComponents();
  });

  it('should emit search, category, maxYear and sort changes in real time', async () => {
    const fixture = TestBed.createComponent(CatalogFiltersHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const searchInput = host.querySelector<HTMLInputElement>('#catalog-search');
    expect(searchInput).toBeTruthy();
    if (searchInput) {
      searchInput.value = 'Jaguar';
      searchInput.dispatchEvent(new Event('input'));
    }
    expect(fixture.componentInstance.searchTerm()).toBe('Jaguar');

    const categorySelect = host.querySelector<HTMLSelectElement>('#catalog-category');
    expect(categorySelect).toBeTruthy();
    if (categorySelect) {
      categorySelect.value = 'sports';
      categorySelect.dispatchEvent(new Event('change'));
    }
    expect(fixture.componentInstance.selectedCategory()).toBe('sports');

    const yearRange = host.querySelector<HTMLInputElement>('#catalog-max-year');
    expect(yearRange).toBeTruthy();
    if (yearRange) {
      yearRange.value = '1965';
      yearRange.dispatchEvent(new Event('input'));
    }
    expect(fixture.componentInstance.maxYear()).toBe(1965);

    const sortSelect = host.querySelector<HTMLSelectElement>('#catalog-sort');
    expect(sortSelect).toBeTruthy();
    if (sortSelect) {
      sortSelect.value = 'power-desc';
      sortSelect.dispatchEvent(new Event('change'));
    }
    expect(fixture.componentInstance.sortBy()).toBe('power-desc');
  });

  it('should render polite results count and emit resetFilters when active', async () => {
    const fixture = TestBed.createComponent(CatalogFiltersHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const countEl = host.querySelector('.catalog-filters__count');
    expect(countEl?.getAttribute('aria-live')).toBe('polite');
    expect(countEl?.textContent?.trim()).toBe('Mostrando 12 vehículos de 12');

    const resetButton = host.querySelector<HTMLButtonElement>('button');
    expect(resetButton?.disabled).toBe(true);

    fixture.componentInstance.resultsCount.set(1);
    fixture.componentInstance.hasActiveFilters.set(true);
    await fixture.whenStable();

    expect(countEl?.textContent?.trim()).toBe('Mostrando 1 vehículo de 12');
    expect(resetButton?.disabled).toBe(false);

    resetButton?.click();
    expect(fixture.componentInstance.resetCalls()).toBe(1);
  });
});
