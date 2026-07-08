import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Aluno } from '../models/aluno';

@Injectable({
  providedIn: 'root'
})
export class AlunoService {

  url = 'http://localhost:8080/sistema-academico/alunos';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.url);
  }

  getById(id: number): Observable<Aluno> {
    return this.http.get<Aluno>(this.url + '/' + id);
  }

  create(aluno: Aluno): Observable<Aluno> {
    return this.http.post<Aluno>(this.url, aluno);
  }

  update(id: number, aluno: Aluno): Observable<Aluno> {
    return this.http.put<Aluno>(this.url + '/' + id, aluno);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.url + '/' + id);
  }
}