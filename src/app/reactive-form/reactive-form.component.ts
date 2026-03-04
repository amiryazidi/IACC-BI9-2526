import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {

   username = new FormControl('', Validators.required)
   pass = new FormControl('', Validators.required)


   FormUser = new FormGroup({
     username : new FormControl('', [Validators.required, Validators.minLength(5)]),
     pass: new FormControl('', [Validators.required, Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})")]),
     email: new FormControl('',[ Validators.required , Validators.email]),
     telephone: new FormControl('', [Validators.required, Validators.pattern("^[0-9]{8}$")]),
     address: new FormControl('', Validators.required)
   })

   save(){
    console.log (this.username)
   }
}
