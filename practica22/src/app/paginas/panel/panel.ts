import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sesion } from '../../sesion/sesion';

@Component({
  selector: 'app-panel',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="barra">
      <div class="barra__interior">
        <a class="barra__marca" routerLink="/clases">
          <img src="/logo.svg" alt="" /> Gimnasio Titanes
          <span class="barra__etiqueta">Admin</span>
        </a>
        <nav class="barra__enlaces">
          <a class="barra__enlace" routerLink="/clases"
             routerLinkActive="barra__enlace--activo">Clases</a>
          <a class="barra__enlace" routerLink="/horarios"
             routerLinkActive="barra__enlace--activo">Horarios</a>
          <a class="barra__enlace" routerLink="/miembros"
             routerLinkActive="barra__enlace--activo">Miembros</a>
          <span class="barra__quien">{{ sesion.usuario()?.nombre }}</span>
          <button class="boton boton--chico boton--secundario" (click)="salir()">Salir</button>
        </nav>
      </div>
    </header>

    <main class="pagina">
      <router-outlet />
    </main>
  `,
})
export class Panel {
  protected readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  protected salir(): void {
    this.sesion.salir();
    this.router.navigate(['/login']);
  }
}
