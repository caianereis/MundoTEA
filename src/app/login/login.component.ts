import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService 
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      nomeUsuario: ['caianereis@gmail.com', Validators.required],
      senha: ['123456', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const nome = this.loginForm.get('nomeUsuario')?.value;
      
      this.authService.login(nome);

      console.log(`Usuário ${nome} logado com sucesso!`);
      
      this.router.navigate(['/principal']); 
    } else {
      console.error('Dados de login inválidos.');
    }
  }
}
