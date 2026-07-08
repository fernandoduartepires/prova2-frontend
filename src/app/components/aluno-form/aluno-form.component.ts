import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { AlunoService } from '../../services/aluno.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-aluno-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatSelectModule,HttpClientModule],
  templateUrl: './aluno-form.component.html'
})
export class AlunoFormComponent implements OnInit {

  formulario: FormGroup;
  idParaEditar: any = null;

  constructor(
    private fb: FormBuilder,
    private service: AlunoService,
    private rota: ActivatedRoute,
    private navegador: Router
  ) {
    this.formulario = this.fb.group({
      nome: [''],
      sexo: [''],
      dt_nasc: ['']
    });
  }

  ngOnInit(): void {
    this.idParaEditar = this.rota.snapshot.paramMap.get('id');
    
    if (this.idParaEditar != null) {
      this.service.getById(this.idParaEditar).subscribe(dado => {
        this.formulario.patchValue(dado);
      });
    }
  }

  salvar(): void {
    if (this.idParaEditar != null) {
      this.service.update(this.idParaEditar, this.formulario.value).subscribe(() => {
        this.navegador.navigate(['/alunos']);
      });
    } else {
      this.service.create(this.formulario.value).subscribe(() => {
        this.navegador.navigate(['/alunos']);
      });
    }
  }
}