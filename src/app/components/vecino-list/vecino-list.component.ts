import { Component, OnInit } from '@angular/core';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent implements OnInit{

  listaVecinos: any = [];
  id: number =0;
  nombre: string = "";
  piso: string = "";
  deuda: number = 0;

  constructor(private servicio: VecinoService){}

  ngOnInit(){
    this.listaVecinos=this.servicio.obtenerVecinos();
  }

  anadirVecino(){
    this.servicio.anadirVecino(this.nombre, this.piso, this.deuda);

  }

  actualizarVecino(){
    this.servicio.actualizarVecino(this.id, this.piso);

  }

  eliminarVecino(id: number){
    this.servicio.eliminarVecino(id);
  }

}
