import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiulComponent } from './liul.component';

describe('LiulComponent', () => {
  let component: LiulComponent;
  let fixture: ComponentFixture<LiulComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LiulComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LiulComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
