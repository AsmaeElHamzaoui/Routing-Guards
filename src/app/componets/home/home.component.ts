import { Component } from '@angular/core';
import { RouterModule,Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private router:Router){
   localStorage.removeItem('levelPassed');

  }

  startGame(){
   // localStorage.removeItem('levelPassed');
    this.router.navigate(['level1']);

    // router ; methode navigate 
    //routerLink 
  }

}
