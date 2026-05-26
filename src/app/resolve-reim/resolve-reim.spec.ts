import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResolveReim } from './resolve-reim';

describe('ResolveReim', () => {
  let component: ResolveReim;
  let fixture: ComponentFixture<ResolveReim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResolveReim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResolveReim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
