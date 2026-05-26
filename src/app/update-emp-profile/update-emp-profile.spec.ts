import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateEmpProfile } from './update-emp-profile';

describe('UpdateEmpProfile', () => {
  let component: UpdateEmpProfile;
  let fixture: ComponentFixture<UpdateEmpProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateEmpProfile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateEmpProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
