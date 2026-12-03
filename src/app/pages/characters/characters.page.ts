import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonAvatar, IonLabel, IonSearchbar, IonInfiniteScroll,
  IonInfiniteScrollContent, IonBadge, InfiniteScrollCustomEvent,
} from '@ionic/angular';
import { RickandmortyService } from '../../services/rickandmorty.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: true,
  imports: [
    RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonAvatar, IonLabel, IonSearchbar, IonInfiniteScroll,
    IonInfiniteScrollContent, IonBadge,
  ],
})
export class CharactersPage implements OnInit {
  characters: Character[] = [];
  page = 1;
  totalPages = 1;
  search = '';

  constructor(private rmService: RickandmortyService) {}

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters(event?: InfiniteScrollCustomEvent) {
    this.rmService.getCharacters(this.page, this.search).subscribe({
      next: (res) => {
        this.characters = [...this.characters, ...res.results];
        this.totalPages = res.info.pages;
        event?.target.complete();
      },
      error: () => {
        if (this.page === 1) this.characters = [];
        event?.target.complete();
      },
    });
  }

  onSearch(ev: any) {
    this.search = (ev.target.value || '').trim();
    this.page = 1;
    this.characters = [];
    this.loadCharacters();
  }

  onIonInfinite(ev: InfiniteScrollCustomEvent) {
    if (this.page < this.totalPages) {
      this.page++;
      this.loadCharacters(ev);
    } else {
      ev.target.complete();
    }
  }
}
