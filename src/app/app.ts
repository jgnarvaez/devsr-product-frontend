import { Component } from '@angular/core';
import { ProductoListComponent } from "./component/producto-list/producto-list.component";
import { ProductoFormComponent } from "./component/producto-form/producto-form.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  mostrarLista: boolean = true;

  cambiarALista(): void {
    this.mostrarLista = true;
  }

  cambiarAFormulario(): void {
    this.mostrarLista = false;
  }
}
