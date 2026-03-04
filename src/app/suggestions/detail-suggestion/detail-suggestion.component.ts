import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-detail-suggestion',
  templateUrl: './detail-suggestion.component.html',
  styleUrl: './detail-suggestion.component.css'
})
export class DetailSuggestionComponent {

  id!: number
  sugg !: Suggestion


  //injection du servcie activaterroute : qui nous permet d'ecceder à lurl
  constructor(private act : ActivatedRoute, private suggService : SuggestionService){}

    // la methode  qui va etre lancé directemnt
    ngOnInit(){
      //la recuperation de lid depuis lurl
      this.id= this.act.snapshot.params['id']
      //l'afffichage de l'id
      console.log(this.id)
      //this.sugg = this.suggService.suggestions.find(s => s.id == this.id)!;
      this.suggService.getSuggestionById(this.id).subscribe(data => this.sugg = data)

    }

}
