import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemLista} from "./itemLista";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [
    FormsModule,
    CommonModule
   ],
  templateUrl: './lista-compras.component.html',
  styleUrl: './lista-compras.component.scss'
})
export class ListaComprasComponent {

  item: string = '';
  lista: ItemLista[] = [];
  quantidade: number = 1;

  adicionarItem(){
    if(this.item.trim() === '') //evita adicionar o campo vazio
      return;
    let  itemLista = new ItemLista();
    itemLista.nome = this.item;
    itemLista.id = this.lista.length + 1;
    itemLista.comprado = false; //garante um valor inicial
    itemLista.quantidade = this.quantidade;
    itemLista.valor = 0;

    this.lista.push(itemLista);

    this.item = ''; //limpa o formulário
    this.quantidade = 1;
  }

  riscarItem(elemento: ItemLista){
    elemento.comprado = !elemento.comprado;
  }

  limparLista(){
    this.lista = [];
  }

  get totalGeral(): number{
    return this.lista.reduce(
      (total, item) => total + (item.valor * item.quantidade),
      0
    );
  }

 }
