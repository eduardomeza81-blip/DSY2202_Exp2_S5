import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {

  registroForm: FormGroup;
  enviado = false;

  regiones: string[] = [
    'Arica y Parinacota',
    'Tarapacá',
    'Antofagasta',
    'Atacama',
    'Coquimbo',
    'Valparaíso',
    'Metropolitana de Santiago',
    'O’Higgins',
    'Maule',
    'Ñuble',
    'Biobío',
    'La Araucanía',
    'Los Ríos',
    'Los Lagos',
    'Aysén',
    'Magallanes'
  ];

  juegosFavoritos: string[] = [
    'Catan',
    'Carcassonne',
    'Dixit',
    'Código Secreto',
    'Ticket to Ride',
    'Aventureros al Tren',
    'Azul'
  ];

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group(
      {
        nombreCompleto: ['', Validators.required],
        correo: ['', [Validators.required, Validators.email]],
        telefono: ['', Validators.required],
        comuna: ['', Validators.required],
        region: ['', Validators.required],
        juegoFavorito: ['', Validators.required],
        fechaNac: ['', [Validators.required, this.minAgeValidator(13)]],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{6,18}$/)
          ]
        ],
        confirmarPassword: ['', Validators.required],
        direccionDespacho: [''],
        aceptaNovedades: [false]
      },
      {
        validators: this.passwordsMatchValidator
      }
    );
  }

  get f() {
    return this.registroForm.controls;
  }

  // Validador de edad mínima (>= minAge)
  minAgeValidator(minAge: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const fechaNac = new Date(value);
      const hoy = new Date();

      let edad = hoy.getFullYear() - fechaNac.getFullYear();
      const m = hoy.getMonth() - fechaNac.getMonth();
      if (m < 0 || (m === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
      }

      return edad < minAge ? { minAge: { requiredAge: minAge, actualAge: edad } } : null;
    };
  }

  // Validador: las dos contraseñas deben ser iguales
  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmarPassword = group.get('confirmarPassword')?.value;

    if (!password || !confirmarPassword) {
      return null;
    }

    return password === confirmarPassword ? null : { passwordsMismatch: true };
  }

  onSubmit(): void {
    this.enviado = true;
    if (this.registroForm.invalid) {
      return;
    }
    console.log('Formulario válido, datos enviados:', this.registroForm.value);
    alert('Registro exitoso. (Simulado)');
  }

  onReset(): void {
    this.enviado = false;
    this.registroForm.reset({
      aceptaNovedades: false
    });
  }
}