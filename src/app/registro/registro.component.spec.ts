import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RegistroComponent } from './registro.component';

describe('RegistroComponent', () => {
  let component: RegistroComponent;
  let fixture: ComponentFixture<RegistroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegistroComponent],
      imports: [ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe tener el formulario inválido cuando los campos obligatorios están vacíos', () => {
    component.registroForm.reset({
      aceptaNovedades: false
    });
    expect(component.registroForm.invalid).toBeTrue();
  });

  it('debe ser válido cuando todos los datos son correctos', () => {
    component.registroForm.setValue({
      nombreCompleto: 'Juan Pérez',
      correo: 'juan@example.com',
      telefono: '987654321',
      comuna: 'Santiago',
      region: 'Metropolitana de Santiago',
      juegoFavorito: 'Catan',
      fechaNac: '2000-01-01',
      password: 'Clave123',
      confirmarPassword: 'Clave123',
      direccionDespacho: 'Av. Siempre Viva 123',
      aceptaNovedades: true
    });

    expect(component.registroForm.valid).toBeTrue();
  });

  it('debe marcar error cuando las contraseñas no coinciden', () => {
    component.registroForm.patchValue({
      password: 'Clave123',
      confirmarPassword: 'OtraClave1'
    });

    expect(component.registroForm.errors?.['passwordsMismatch']).toBeTrue();
  });
});