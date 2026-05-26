import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MgrHome } from './mgr-home';

describe('MgrHome', () => {
  let component: MgrHome;
  let fixture: ComponentFixture<MgrHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MgrHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MgrHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
