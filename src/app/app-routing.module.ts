import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JuntaComponent } from './components/junta/junta.component';
import { VecinoListComponent } from './components/vecino-list/vecino-list.component';

const routes: Routes = [
  {path: './app-junta', component: JuntaComponent },
  {path: './app-vecino-list', component: VecinoListComponent}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
