import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  constructor() { }

  private listaVecinos = [
    {id: 1, nombre: "Victor", piso: "2ºA", deuda: 60000000},
    {id: 2, nombre: "Kiko", piso: "1ºB", deuda: 0},
    {id: 3, nombre: "Samu", piso: "bajo", deuda: 0.003}
  ]

  obtenerVecinos(){
    return this.listaVecinos;
  }

  anadirVecino(nombre: string, piso: string, deuda: number){
    const nuevoVecino = {id: this.listaVecinos.length+1, nombre, piso, deuda};
    this.listaVecinos.push(nuevoVecino);
  }

  eliminarVecino(id: number){
    let index = this.listaVecinos.findIndex(vecino => vecino.id == id);
    this.listaVecinos.splice(index, 1);
  }

  actualizarVecino(id: number, piso: string){
    let index = this.listaVecinos.findIndex(vecino => vecino.id == id);
    this.listaVecinos[index].piso = piso;
  }
}
