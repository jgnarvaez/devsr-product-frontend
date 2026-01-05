import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../service/producto.service';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent {
  productoForm: FormGroup;
  mensajeExito: string = '';
  mensajeError: string = '';

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', [Validators.required]],
      precio: ['', [Validators.required, Validators.min(0.01)]],
      imagenUrl: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      const nuevoProducto = {
        nombre: this.productoForm.value.nombre,
        precio: parseFloat(this.productoForm.value.precio),
        imageUrl: this.productoForm.value.imagenUrl
      };

      try {
        this.productoService.crearProducto(nuevoProducto);
        this.mensajeExito = 'Producto creado exitosamente';
        this.mensajeError = '';
        this.productoForm.reset();
        
        // Limpiar mensaje de éxito después de 3 segundos
        setTimeout(() => {
          this.mensajeExito = '';
        }, 3000);
      } catch (error) {
        this.mensajeError = 'Error al crear el producto';
        this.mensajeExito = '';
      }
    } else {
      this.productoForm.markAllAsTouched();
    }
  }

  get nombre() {
    return this.productoForm.get('nombre');
  }

  get precio() {
    return this.productoForm.get('precio');
  }

  get imagenUrl() {
    return this.productoForm.get('imagenUrl');
  }
}

