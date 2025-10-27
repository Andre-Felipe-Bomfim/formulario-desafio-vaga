import { Component, OnInit } from '@angular/core';

import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

export class AppComponent implements OnInit {
  title = 'formulario-desafio';
  mainForm: FormGroup;
  currentStep = 1;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.mainForm = this.fb.group({
      dadosBasicos: this.fb.group({
        nome: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        telefone: ['', Validators.required],
      }),
      infoProfissionais: this.fb.group({
        cargo: ['', Validators.required],
        pretensao: ['', [Validators.required, Validators.min(1)]],
        experiencia: ['', [Validators.required]]
      }),
      endereco: this.fb.group({
        cep: ['', Validators.required],
        logradouro: ['', Validators.required],
        cidade: ['', Validators.required],
        uf: ['', [Validators.required, Validators.pattern(/^[a-zA-Z]{2}$/)]],
      }),
    });
  }

  ngOnInit() {}

  // Getters para facilitar o acesso aos FormGroups de cada etapa
  get dadosBasicos(): FormGroup {
    return this.mainForm.get('dadosBasicos') as FormGroup;
  }

  get infoProfissionais(): FormGroup {
    return this.mainForm.get('infoProfissionais') as FormGroup;
  }

  get endereco(): FormGroup {
    return this.mainForm.get('endereco') as FormGroup;
  }

  // Avança para a próxima etapa
  nextStep() {
    if (this.currentStep === 1) {
      this.dadosBasicos.markAllAsTouched();
      if (this.dadosBasicos.valid) {
        this.currentStep = 2;
        this.dadosBasicos.disable();
      }
    } else if (this.currentStep === 2) {
      // Valida apenas os campos da Etapa 2
      this.infoProfissionais.markAllAsTouched();
      if (this.infoProfissionais.valid) {
        this.currentStep = 3;
        this.infoProfissionais.disable();
      }
    }
  }

  prevStep() {
    if (this.currentStep === 2) {
      this.currentStep = 1;
      this.dadosBasicos.enable();
    } else if (this.currentStep === 3) {
      this.currentStep = 2;
      this.infoProfissionais.enable();
    }
  }

  // Envia o formulário
  onSubmit() {
    // Valida a última etapa
    this.endereco.markAllAsTouched();
    if (this.endereco.valid) {
      this.submitted = true;
    }
  }

  restart() {
    this.mainForm.reset();
    // Reabilita todos os grupos
    this.dadosBasicos.enable();
    this.infoProfissionais.enable();
    this.endereco.enable();
    // Volta ao estado inicial
    this.currentStep = 1;
    this.submitted = false;
  }

  get finalSummary() {
    return JSON.stringify(this.mainForm.getRawValue(), null, 2);
  }

  isInvalid(controlName: string, group: FormGroup): boolean {
    const control = group.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(controlName: string, group: FormGroup): string {
    const control = group.get(controlName);
    if (!control || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Este campo é obrigatório.';
    }
    if (control.hasError('email')) {
      return 'Formato de e-mail inválido.';
    }
    if (control.hasError('min')) {
      return 'O valor deve ser positivo.';
    }
    if (control.hasError('pattern')) {
      return 'Formato inválido (ex: UF deve ter 2 letras).';
    }
    return 'Campo inválido.';
  }
}
