import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, CharacterResponse } from '../models/character.model';

@Injectable({ providedIn: 'root' })
export class RickandmortyService {
  private readonly apiUrl = 'https://rickandmortyapi.com/api';

  constructor(private http: HttpClient) {}

  getCharacters(page: number = 1, name: string = ''): Observable<CharacterResponse> {
    let params = new HttpParams().set('page', page);
    if (name) {
      params = params.set('name', name);
    }
    return this.http.get<CharacterResponse>(`${this.apiUrl}/character`, { params });
  }

  getCharacter(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/character/${id}`);
  }
}