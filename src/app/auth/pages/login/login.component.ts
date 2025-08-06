import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  formularioLogin!: FormGroup; 
  mensajeError = ''; 
  enviado = false;                     

  usuarioPorDefecto = {
    nombreUsuario: 'admin',
    contrasena: '12345'
  };

  constructor(private constructorFormulario: FormBuilder,private router: Router ) {}

  ngOnInit(): void {
    this.formularioLogin = this.constructorFormulario.group({
      nombreUsuario: [this.usuarioPorDefecto.nombreUsuario, Validators.required],
      contrasena: [this.usuarioPorDefecto.contrasena, Validators.required]
    });
  }

  enviarFormulario(): void {
    this.enviado = true;

    if (this.formularioLogin.invalid) {
      return;
    }
    const nombreUsuario = this.formularioLogin.get('nombreUsuario')?.value;
    const contrasena = this.formularioLogin.get('contrasena')?.value;


    if (nombreUsuario === this.usuarioPorDefecto.nombreUsuario && contrasena === this.usuarioPorDefecto.contrasena) {
      this.mensajeError = '';
      this.router.navigate(['/dashboard']);
    } else {
      this.mensajeError = 'Usuario o contraseña incorrectos';
    }
  }
}
