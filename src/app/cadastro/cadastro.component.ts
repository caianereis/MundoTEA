import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; 

export function matchValidator(
  controlName: string, 
  checkControlName: string
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const control = group.get(controlName);
    const checkControl = group.get(checkControlName);

    if (!control || !checkControl || !control.value || !checkControl.value) {
      return null;
    }

    if (control.value !== checkControl.value) {
      checkControl.setErrors({ mismatch: true });
      return { [`${controlName}Mismatch`]: true };
    } else {
      if (checkControl.errors && checkControl.errors['mismatch']) {
        checkControl.setErrors(null);
      }
      return null;
    }
  };
}


@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule, 
    ReactiveFormsModule
  ],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent implements OnInit {

  registrationForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      confirmEmail: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]],
      termsAccepted: [false, Validators.requiredTrue] 
    }, {
      validators: [
        matchValidator('email', 'confirmEmail'),
        matchValidator('password', 'confirmPassword')
      ]
    });
  }

  onSubmit(): void {
    if (this.registrationForm.valid) {
      console.log('Cadastro realizado com sucesso!', this.registrationForm.value);

      this.router.navigate(['/login']);
    } else {
      console.log('Formulário inválido. Verifique os campos.');
      this.registrationForm.markAllAsTouched();
    }
  }
}
