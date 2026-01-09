import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, RouterStateSnapshot,Router } from '@angular/router';

@Injectable({
  providedIn:'root'
})
export class LevelGuard implements CanActivate{

  constructor(private router:Router){};
  canActivate():boolean {
    const canPass=localStorage.getItem('levelPassed')=='true';
   
    if(!canPass){
      this.router.navigate(['']);
      return false;
    }
     return true;
  }

}
/*
4type de guards: 
canActivate: 
canDeActivate:
canActivateChild:
canMatch:


*/ 