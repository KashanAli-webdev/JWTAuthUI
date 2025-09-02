import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { SignUpDto } from '../../../core/models/auth.dto';
import { ImportedModules } from '../../../shared/shared-modules';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  imports: [ImportedModules],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
  service = inject(AuthService);
  router = inject(Router);

  signupForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3),
      Validators.maxLength(50), Validators.pattern('^[A-Za-z0-9\s\-]+$')]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)])
  });

  UserSignUp() {
    if (this.signupForm.invalid)
      return this.signupForm.markAllAsTouched(); // highlight errors

    const dto: SignUpDto = this.signupForm.value as SignUpDto;
    this.service.SignUp(dto).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.log(err);
        return
      }
    });
  }
}
