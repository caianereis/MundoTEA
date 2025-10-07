import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

class MockAuthService {
  login = jasmine.createSpy('login');
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let router: MockRouter;
  let authService: MockAuthService;

  beforeEach(async () => {
    router = new MockRouter();
    authService = new MockAuthService();

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule], 
      providers: [
        FormBuilder, 
        
        { provide: Router, useValue: router }, 
        
        { provide: AuthService, useValue: authService },
        
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); 
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /principal on successful login', () => {
    component.loginForm.controls['nomeUsuario'].setValue('teste@email.com');
    component.loginForm.controls['senha'].setValue('123456');

    component.onSubmit();

    expect(authService.login).toHaveBeenCalledWith('teste@email.com');
    expect(router.navigate).toHaveBeenCalledWith(['/principal']);
  });
});