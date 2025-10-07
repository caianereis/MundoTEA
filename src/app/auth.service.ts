import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

interface Conquista {
  nome: string;
  descricao: string;
  imagem: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _usuarioLogado: { nome: string; conquistas: Conquista[] } | null = null;

  constructor(private router: Router) { }

  login(nomeUsuario: string) {
    this._usuarioLogado = {
      nome: nomeUsuario,
      conquistas: [
        { nome: 'Primeiro Jogo', descricao: 'Completou o primeiro jogo.', imagem: 'https://via.placeholder.com/50x50/ff9900?text=C1' },
        { nome: 'Explorador', descricao: 'Jogou 5 jogos diferentes.', imagem: 'https://via.placeholder.com/50x50/66cc33?text=C2' },
        { nome: 'Mestre da Memória', descricao: 'Conquistou o jogo da memória.', imagem: 'https://via.placeholder.com/50x50/3399ff?text=C3' }
      ]
    };
  }

  logout() {
    this._usuarioLogado = null;
    this.router.navigate(['/login']);
  }

  get usuarioLogado() {
    return this._usuarioLogado;
  }
}