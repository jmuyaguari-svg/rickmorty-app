import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonSpinner,
} from '@ionic/angular';
import { RickandmortyService } from '../../services/rickandmorty.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.page.html',
  styleUrls: ['./character-detail.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonSpinner,
  ],
})
export class CharacterDetailPage implements OnInit {
  character = signal<Character | undefined>(undefined);

  constructor(
    private route: ActivatedRoute,
    private rmService: RickandmortyService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.rmService.getCharacter(id).subscribe({
      next: (c) => this.character.set(c),
      error: (err) => console.error('Error al cargar detalle:', err),
    });
  }
}