import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListSuggestionComponent } from './suggestions/list-suggestion/list-suggestion.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';

const routes: Routes = [
  {path : "home" , component : HomeComponent},
  {path : "form" , component : ReactiveFormComponent},
  {path : "" , redirectTo : "home" , pathMatch : "full"},
  {path : "suggestion" , loadChildren : () => import("./suggestions/suggestions.module").then
    (m => m.SuggestionsModule)},
  {path : "**" , component: NotFoundComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
