import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormGroup } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

login() {
  console.log('LOGIN FUNCTION CALLED'); // 👈 PHẢI HIỆN

  if (this.form.invalid) {
    console.log('FORM INVALID');
    return;
  }

  const { email, password } = this.form.value;

  console.log('CALL API WITH', email, password);

  this.authService.login(email!, password!).subscribe({
    next: user => {
      console.log('LOGIN OK USER =', user);

      this.authService.saveUser(user);

      if (user.role === 'Admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/users']);
      }
    },
    error: err => {
      console.error('LOGIN ERROR', err);
      alert('Login failed');
    }
  });
}



}
