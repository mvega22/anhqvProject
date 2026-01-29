import { Component, OnInit } from '@angular/core';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent implements OnInit{

  listaVecinos: any = [];
  id: number | any;
  nombre: string = "";
  piso: string = "";
  deuda: number = 0;

  constructor(private servicio: VecinoService){}

  ngOnInit(){
    this.listaVecinos=this.servicio.obtenerVecinos();
  }

  anadirVecino(){
    this.listaVecinos=this.servicio.anadirVecino(this.nombre, this.piso, this.deuda);
    this.nombre="";
    this.piso="";
    this.deuda=0;
  }

  actualizarVecino(){
    this.listaVecinos=this.servicio.actualizarVecino(this.id, this.piso);
    this.nombre="";
    this.piso="";
    this.deuda=0;
  }

  eliminarVecino(id: number){
    this.listaVecinos = this.servicio.eliminarVecino(id);
  }

}
