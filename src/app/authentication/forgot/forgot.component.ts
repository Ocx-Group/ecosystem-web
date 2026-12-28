import { ChangeDetectorRef, Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import Swal from 'sweetalert2';
declare var particlesJS: any;

import { AffiliateService } from '@app/core/service/affiliate-service/affiliate.service';

@Component({
    selector: 'app-forgot',
    templateUrl: './forgot.component.html',
    styleUrls: ['./forgot.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class ForgotComponent implements OnInit {
  forgotPassword!: FormGroup;
  submitted = false;
  constructor(private readonly affiliateService: AffiliateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForgotPassword();
    particlesJS.load(
      'particles-js',
      'assets/particles/particles.json',
      function () {},
    );
  }

  get create_forgot_controls(): { [key: string]: AbstractControl } {
    return this.forgotPassword.controls;
  }

  initForgotPassword() {
    this.forgotPassword = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }

  sendPasswordRecovery() {
    this.submitted = true;

    if (this.forgotPassword.invalid) return;

    const email = this.forgotPassword.value.email.trim().toLowerCase();

    this.affiliateService.sendPasswordRecovery(email).subscribe({
      next: (value) => {
        if (value?.success) {
          this.emailConfirmation();
          return;
        }

        this.emailNotFound(value?.message);
      },
      error: () => {
        this.emailRecoveryError();
      },
    });
  }

  validateEmail() {
    const emailControl = this.forgotPassword.get('email');
    if (!emailControl || emailControl.errors) {
      return;
    }

    if (emailControl.dirty) {
      emailControl.updateValueAndValidity();
    }
  }

  emailConfirmation() {
    Swal.fire({
      title: 'Restablecimiento de contraseña',
      text: 'Si el correo está registrado, le llegará un enlace para restablecer su contraseña. Por favor, revise la bandeja de entrada o la carpeta de spam. Si no lo recibe, vuelva a solicitarlo en cinco minutos.',
      icon: 'success',
      confirmButtonText: 'Entendido',
    });
  }

  emailNotFound(message?: string) {
    Swal.fire({
      title: 'No se pudo enviar el correo',
      text:
        message || 'El correo no se encuentra registrado para esta plataforma.',
      icon: 'error',
      confirmButtonText: 'Entendido',
    });
  }

  emailRecoveryError() {
    Swal.fire({
      title: 'No se pudo enviar el correo',
      text: 'Ocurrió un error al solicitar el restablecimiento de contraseña. Inténtalo nuevamente.',
      icon: 'error',
      confirmButtonText: 'Entendido',
    });
  }
}
