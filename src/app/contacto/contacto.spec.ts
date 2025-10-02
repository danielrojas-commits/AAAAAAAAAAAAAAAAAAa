import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CONTACTO } from './contacto';

describe('CONTACTO', () => {
  let component: CONTACTO;
  let fixture: ComponentFixture<CONTACTO>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CONTACTO]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CONTACTO);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
