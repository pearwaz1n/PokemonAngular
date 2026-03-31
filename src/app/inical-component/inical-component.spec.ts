import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InicalComponent } from './inical-component';

describe('InicalComponent', () => {
  let component: InicalComponent;
  let fixture: ComponentFixture<InicalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InicalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InicalComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
