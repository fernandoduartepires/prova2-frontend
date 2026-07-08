import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Aluno } from '../../models/aluno';
import { AlunoService } from '../../services/aluno.service';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-aluno-list',
  standalone: true,
  imports: [CommonModule,HttpClientModule],
  templateUrl: './aluno-list.component.html'
})
export class AlunoListComponent implements OnInit {

  alunos: Aluno[] = [];

  constructor(private service: AlunoService, private router: Router) { }

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.service.getAll().subscribe(dados => {
      this.alunos = dados;
    });
  }

  irParaNovo(): void {
    this.router.navigate(['/alunos/novo']);
  }

  irParaEditar(id: any): void {
    this.router.navigate(['/alunos/editar', id]);
  }

  deletar(id: any): void {
    this.service.delete(id).subscribe(() => {
      this.carregar();
    });
  }
}