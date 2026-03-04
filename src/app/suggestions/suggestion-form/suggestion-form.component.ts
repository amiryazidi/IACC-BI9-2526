import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Suggestion } from '../../models/suggestion';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {

suggestions : Suggestion[] = [];
suggestionForm!: FormGroup;
id!: number;
suggestion !: Suggestion;
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder,
    private suggService : SuggestionService,
    private rt: Router,
    private act : ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern(/^[A-Z][a-zA-Z]*$/)
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],
      date: [{ value: new Date(), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });

    //1- recuperer l'id de l'url
    this.id = this.act.snapshot.params['id'];
    //2- recuperer l'objet suggestion à partir de l'id
    this.suggService.getSuggestionById(this.id).subscribe(data => {
      this.suggestion = data;
      console.log(this.suggestion)
      //3- remplir le formulaire avec les données de la suggestion
      this.suggestionForm.patchValue(this.suggestion);
    });

  }

  get f() {
    return this.suggestionForm.controls;
  }

  onSubmit(): void {
    if (this.suggestionForm.invalid) return;

    const newSuggestion: Suggestion = {
      id: Date.now(), // simulation auto-increment
      ...this.suggestionForm.getRawValue(),
      nbLikes: 0
    };

    if(this.id){
      this.suggService.UpdateSuggestion(this.id, newSuggestion).subscribe({
         next: () => {
        this.rt.navigate(['/suggestion']);
      },
      error: (err) => {
        console.error('Erreur lors de la modification de la suggestion :', err);
        alert('Une erreur est survenue. Veuillez réessayer.');
      },
      complete: () => {
        console.log('Requête de modification de suggestion terminée.');
      }
    });
    }else {
 this.suggService.AddSuggestion(newSuggestion).subscribe({
      next: () => {
        this.rt.navigate(['/suggestion']);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout de la suggestion :', err);
        alert('Une erreur est survenue. Veuillez réessayer.');
      },
      complete: () => {
        console.log('Requête d\'ajout de suggestion terminée.');
      }
    });
    }


}
}
