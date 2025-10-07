import { CommonModule } from '@angular/common';
import { Component, OnInit, OnChanges, SimpleChanges, OnDestroy, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Jogo {
  id: number;
  nome: string;
  descricao: string;
  imagem: string;
  categoria: string;
  link: string;
}

export interface CarrosselFileira {
  titulo: string;
  slides: Jogo[][];
  slideIndex: number;
  intervalId: any;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnChanges, OnDestroy {
  jogosOriginais = input<Jogo[]>([]);

  carrosselData: CarrosselFileira[] = [];
  termoPesquisa: string = '';
  jogosPesquisados: Jogo[] = [];

  ngOnInit(): void {
    this.organizarFileiras(this.jogosOriginais());
    this.carrosselData.forEach((_, index) => this.startAutoSlide(index));
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnDestroy(): void {
    this.carrosselData.forEach(fileira => {
      if (fileira.intervalId) {
        clearInterval(fileira.intervalId);
      }
    });
  }

  organizarFileiras(jogos: Jogo[]) {
    if (!jogos || jogos.length === 0) {
      this.carrosselData.forEach(fileira => {
        if (fileira.intervalId) {
          clearInterval(fileira.intervalId);
        }
      });
      this.carrosselData = [];
      return;
    }

    const categorias = jogos.reduce((acc, jogo) => {
      if (!acc[jogo.categoria]) {
        acc[jogo.categoria] = [];
      }
      acc[jogo.categoria].push(jogo);
      return acc;
    }, {} as { [key: string]: Jogo[] });

    this.carrosselData.forEach(fileira => {
      if (fileira.intervalId) {
        clearInterval(fileira.intervalId);
      }
    });

    this.carrosselData = Object.keys(categorias).map(categoria => ({
      titulo: `Jogos de ${categoria}`,
      slides: this.criarSlides(categorias[categoria]),
      slideIndex: 0,
      intervalId: null 
    }));
  }

  private criarSlides(jogos: Jogo[]): Jogo[][] {
    const slides: Jogo[][] = [];
    const jogosPorSlide = 6;
    for (let i = 0; i < jogos.length; i += jogosPorSlide) {
      slides.push(jogos.slice(i, i + jogosPorSlide));
    }
    return slides;
  }

  startAutoSlide(fileiraIndex: number): void {
    const fileira = this.carrosselData[fileiraIndex];
    if (fileira && fileira.slides.length > 1) {
      if (fileira.intervalId) {
        clearInterval(fileira.intervalId as number);
      }
      fileira.intervalId = setInterval(() => {
        this.nextSlide(fileiraIndex);
      }, 5000);
    }
  }

  stopAutoSlide(fileiraIndex: number): void {
    const fileira = this.carrosselData[fileiraIndex];
    if (fileira && fileira.intervalId) {
      clearInterval(fileira.intervalId as number);
      fileira.intervalId = null; 
    }
  }

  nextSlide(fileiraIndex: number): void {
    const fileira = this.carrosselData[fileiraIndex];
    if (fileira && fileira.slides.length > 0) {
      fileira.slideIndex = (fileira.slideIndex + 1) % fileira.slides.length;
    }
  }

  prevSlide(fileiraIndex: number): void {
    const fileira = this.carrosselData[fileiraIndex];
    if (fileira && fileira.slides.length > 0) {
      fileira.slideIndex = (fileira.slideIndex - 1 + fileira.slides.length) % fileira.slides.length;
    }
  }

  onMouseEnter(fileiraIndex: number): void {
    this.stopAutoSlide(fileiraIndex);
  }

  onMouseLeave(fileiraIndex: number): void {
    this.startAutoSlide(fileiraIndex);
  }

  pesquisarJogos(): void {
    const termo = this.termoPesquisa.trim().toLowerCase();
    this.jogosPesquisados = termo
      ? this.jogosOriginais().filter(j =>
          j.nome.toLowerCase().includes(termo) ||
          j.categoria.toLowerCase().includes(termo)
        )
      : [];
  }

  limparPesquisa(): void {
    this.termoPesquisa = '';
    this.jogosPesquisados = [];
  }

  jogar(jogo: Jogo) {
    window.open(jogo.link, '_blank');
  }
  detalhes(jogo: Jogo) {
    window.open(jogo.link, '_blank');
  }
}