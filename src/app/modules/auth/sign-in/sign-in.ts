import { Component, inject } from '@angular/core';
import { ImportedModules } from '../../../shared/shared-modules';
import { AuthService } from '../../../core/services/auth.service';
import { SignInDto } from '../../../core/models/auth.dto';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  imports: [ImportedModules],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css'
})
export class SignIn {
  service = inject(AuthService);
  router = inject(Router);

  signinForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]), // validation rules
    password: new FormControl('', [Validators.required, Validators.minLength(4)])
  });

  UserSignIn() {
    if (this.signinForm.invalid)
      return this.signinForm.markAllAsTouched(); // highlight errors

    const dto: SignInDto = this.signinForm.value as SignInDto;
    this.service.SignIn(dto).subscribe({
      next: (res: any) => {
        this.router.navigate(['/dashboard']);
        localStorage.setItem('tokenKey', res.token);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
