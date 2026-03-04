import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  title : string = "welcome 4 BI9"
  color : string = ""

  products:any[]=[
    {id:1 , title: "product1" , price: 100 , quantity : 10},
    {id:2 , title: "product2" , price: 200 , quantity : 0},
    {id:3 , title: "product3" , price: 300 , quantity : 10}
  ]

  save(){
    alert("message")
  }
  buy(p:any){

   p.quantity--
  }
}
