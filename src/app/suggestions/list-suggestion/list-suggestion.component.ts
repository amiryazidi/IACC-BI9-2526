import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {

  rechercheSugg : string = ''

  list_favorites: Suggestion[]=[]
suggestions: Suggestion[] = []

constructor(private suggService : SuggestionService) {}

  ngOnInit(){
   // this.suggestions = this.suggService.suggestions
    this.suggService.getAllSUggestion().subscribe( data => this.suggestions = data)

  }


  incremente(s:Suggestion){
    s.nbLikes++;
  }

  fav(s:Suggestion){

      this.list_favorites.push(s)
      console.log(this.list_favorites)
  }

  supp(id:number){
    this.suggService.deleteSuggestion(id).subscribe(
      () => this.ngOnInit()
    );
  }
}
