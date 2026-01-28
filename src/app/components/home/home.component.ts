import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { EnviaFormularioService } from '../../services/envia-formulario.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  enviaFormularioService = inject(EnviaFormularioService);
  name = "Hebert";
  idButton = "idBotao";
  deveMostrarTitulo = false;
  listItems = ["um", "dois", "tres"];

  @Input("name") minhaProsDeFora!: string;
  @Output() emitindoValorName = new EventEmitter<String>();
  //meuBooleano = false;

  // atualizaBoleano(valor: boolean) {
  //   this.meuBooleano = valor;
  // }

  submit() {
    this.emitindoValorName.emit(this.name);
    this.enviaFormularioService.enviaInformacaoParaBackend("Enviando informações para o backend");
  }

}
