import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appDGritar]'
})
export class DGritarDirective {

  constructor() { }

  @HostListener('mousenter')
  onMouseEnter(){
    
  }

  onMouseLeave(){

  }

}
