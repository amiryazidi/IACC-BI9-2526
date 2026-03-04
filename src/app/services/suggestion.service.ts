import { Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

    suggestions: Suggestion[] = [
    {
    id: 1,
    title: 'Organiser une journée team building',
    description: 'Suggestion pour organiser une journée de team building pour renforcer lesliens entre les membres de l équipe.',
    category: 'Événements',
    date: new Date('2025-01-20'),
    status: 'acceptee',
    nbLikes:10
    },
    {
    id: 2,
    title: 'Améliorer le système de réservation',
    description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
    category: 'Technologie',
    date: new Date('2025-01-15'),
    status: 'refusee',
    nbLikes:0
    },
    {
    id: 3,
    title: 'Créer un système de récompenses',
    description: 'Mise en place d un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
    category: 'Ressources Humaines',
    date: new Date('2025-01-25'),
    status: 'refusee',
    nbLikes:0
    },
    {
    id: 4,
    title: 'Moderniser l interface utilisateur',
    description: 'Refonte complète de l interface utilisateur pour une meilleure expérience utilisateur.',
    category: 'Technologie',
    date: new Date('2025-01-30'),
    status: 'en_attente',
    nbLikes:0
    },
    ];

    url = "http://localhost:3000/suggestions"
    //injeter les service httpClient pour faire les requetes http
  constructor(private http :HttpClient) { }

  getAllSUggestion(){
    return this.http.get<Suggestion[]>(this.url)
  }
  getSuggestionById(id:number){
    return this.http.get<Suggestion>(this.url + "/" + id)
  }
  AddSuggestion(sugg:Suggestion){
    return this.http.post(this.url, sugg)
  }
  deleteSuggestion(id:number){
    return this.http.delete(this.url + "/" + id)
  }

  UpdateSuggestion(id:number ,sugg:Suggestion){
    return this.http.put(this.url + "/" + id, sugg)
  }

  }
