import { CommonModule } from '@angular/common'; 
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { MenuComponent } from '../menu/menu.component';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DashboardComponent,
    MenuComponent
  ],
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.css']
})
export class PrincipalComponent implements OnInit {

  jogos = [
  {
    id: 1,
    nome: 'Magic Forest: Block Puzzle',
    descricao: 'Jogo de encaixar blocos em um cenário mágico, desenvolvido para estimular o raciocínio lógico, a atenção e a coordenação visual de forma leve e divertida.',
    imagem: 'assets/imagens/magic-forest-block-puzzle.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/magic-forest-block-puzzle'
  },
  {
    id: 2,
    nome: 'Screw Out: Bolts and Nuts',
    descricao: 'Foco intenso, raciocínio estratégico e lógica de sequência. A ação de "girar" e "soltar" pode ser satisfatória e calmante (caráter repetitivo)..',
    imagem: 'assets/imagens/screw-out-bolts-and-nuts.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/screw-out-bolts-and-nuts'
  },
  {
    id: 3,
    nome: 'BlockBuster Puzzle',
    descricao: 'Desenvolve o raciocínio espacial e a percepção de formas. Geralmente, não têm limite de tempo, o que permite que a criança jogue no seu próprio ritmo.',
    imagem: 'assets/imagens/blockbuster-puzzle.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/blockbuster-puzzle'
  },
  {
    id: 4,
    nome: 'Mahjongg Solitaire',
    descricao: 'Desenvolve o raciocínio espacial e a percepção de formas em um ambiente sem pressão.',
    imagem: 'assets/imagens/mahjongg-solitaire.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/mahjongg-solitaire'
  },
  {
    id: 5,
    nome: 'Cut the Rope',
    descricao: 'Envolve lógica baseada em física e planejamento de ações. A progressão em caixas/temporadas (níveis) oferece uma estrutura clara.',
    imagem: 'assets/imagens/cut-the-rope.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/cut-the-rope-ebx'
  },
  {
    id: 6,
    nome: 'Words of Wonders',
    descricao: 'É o benefício principal. A criança é constantemente desafiada a formar novas palavras, o que expande o vocabulário e reforça a escrita correta (ortografia).',
    imagem: 'assets/imagens/words-of-wonders.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/words-of-wonders'
  },
  {
    id: 7,
    nome: 'Match Arena',
    descricao: 'Combinação de 3 cores ou formas, o que é um exercício de reconhecimento de padrões e concentração. Por ser um quebra-cabeça, a previsibilidade da mecânica é reconfortante.',
    imagem: 'assets/imagens/match-arena.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/match-arena'
  },
  {
    id: 8,
    nome: 'Color Roll 3D',
    descricao: 'Oferece uma experiência relaxante e sensorial. Trabalha a lógica e a atenção aos detalhes para aplicar as cores na ordem correta.',
    imagem: 'assets/imagens/color-roll-3D.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/color-roll-3d'
  },
  {
    id: 9,
    nome: 'Nuts Puzzle: Sort By Color',
    descricao: 'Reforça o reconhecimento e classificação de cores e a coordenação motora fina ao mover as porcas.',
    imagem: 'assets/imagens/nuts-puzzle-sort-by-color.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/nuts-puzzle-sort-by-color'
  },
  {
    id: 10,
    nome: 'Tap 3D Wood Block Away',
    descricao: 'É um jogo simples de "desbloquear" peças. O desafio é isolado e claro, oferecendo um senso de conclusão satisfatória ao remover os blocos.',
    imagem: 'assets/imagens/tap-3D-wood-block-away.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/tap-3d-wood-block-away'
  },
  {
    id: 11,
    nome: 'Color Water Sort 3D',
    descricao: 'Exige classificar líquidos coloridos em tubos, trabalhando a lógica de sequência e a tolerância à frustração de forma visualmente estimulante.',
    imagem: 'assets/imagens/color-water-sort-3D.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/color-water-sort-3d'
  },
  {
    id: 12,
    nome: 'Hexa Sort',
    descricao: 'Requer que a criança gire e encaixe blocos de hexágonos, aprimorando a percepção de formas e o planejamento de movimentos futuros.',
    imagem: 'assets/imagens/hexa-sort.png',
    categoria: 'Raciocínio',
    link: 'https://www.crazygames.com.br/jogos/hexa-sort'
  },
  {
    id: 13,
    nome: 'Creative Coloring for Kids',
    descricao: 'Jogo de cores e criatividade com uma estrutura clara (colorir por número ou dentro das linhas). É um jogo de ritmo lento e relaxante.',
    imagem: 'assets/imagens/creative-coloring-for-kids.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/creative-coloring'
  },
  {
    id: 14,
    nome: 'Color Tap: Coloring by Numbers',
    descricao: 'Seguir um padrão numérico para colorir reforça a lógica de sequência e a estrutura, o que é reconfortante. A recompensa é uma imagem completa e harmoniosa.',
    imagem: 'assets/imagens/color-tap-coloring-by-numbers.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/color-tap-coloring-by-numbers'
  },
  {
    id: 15,
    nome: 'Pottery Master',
    descricao: 'A manipulação virtual da argila e o foco na simetria ajudam a melhorar a coordenação motora de forma calma e sem pressão.',
    imagem: 'assets/imagens/pottery-master.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/pottery-master'
  },
  {
    id: 16,
    nome: 'Virtual Online Piano',
    descricao: 'Permite tocar livremente, sem regras, transformando o teclado em um instrumento. Estimula a criatividade e o entendimento auditivo da nota tocada.',
    imagem: 'assets/imagens/virtual-online-piano.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/virtual-piano'
  },
  {
    id: 17,
    nome: 'Block Champ',
    descricao: 'O objetivo de encaixar blocos para limpar linhas satisfaz a necessidade de ordem visual. É menos frenético que o Tetris original, permitindo mais tempo para o planejamento.',
    imagem: 'assets/imagens/block-champ.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/block-champ'
  },
  {
    id: 18,
    nome: 'Kaleidoscope',
    descricao: 'Oferece experiências visuais coloridas e simétricas. Ideal para crianças que buscam estimulação visual de uma forma previsível e não agressiva.',
    imagem: 'assets/imagens/kaleidoscope.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/kaleidoscope'
  },
  {
    id: 19,
    nome: 'Blob Opera',
    descricao: 'Um jogo experimental onde a criança "compõe" ópera manipulando quatro blobs. É não-estruturado e oferece um feedback sonoro divertido e inesperado, ótimo para explorar sons.',
    imagem: 'assets/imagens/blob-opera.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/blob-opera'
  },
  {
    id: 20,
    nome: 'Color Music Hop Ball Games',
    descricao: 'Combina seguir o ritmo com o reconhecimento e a combinação de cores. Isso reforça a sincronia entre estímulos visuais e auditivos de forma vibrante.',
    imagem: 'assets/imagens/color-music-hop-ball-games.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/color-music-hop-ball-games'
  },
  {
    id: 21,
    nome: 'Color Pixel Art Classic',
    descricao: ' Seguir um número para colorir um pixel específico oferece uma tarefa clara, sequencial e previsível, o que é muito calmante. O resultado final é sempre satisfatório.',
    imagem: 'assets/imagens/color-pixel-art-classic.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/color-pixel-art-classic'
  },
  {
    id: 22,
    nome: 'Color Page ASMR',
    descricao: 'Combina o ato de desenhar e colorir seguindo contornos com sons suaves (ASMR). Promove relaxamento através de estímulos suaves, focando na expressão artística sem o estresse de regras complexas.',
    imagem: 'assets/imagens/color-page-asmr.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/color-page-asmr'
  },
  {
    id: 23,
    nome: 'Cross Stitch',
    descricao: 'Semelhante ao Pixel Art, exige preencher espaços com a cor correta. É uma atividade lenta e metódica, ideal para quem se acalma com padrões repetitivos e foco em pequenos detalhes.',
    imagem: 'assets/imagens/cross-stitch.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/cross-stitch'
  },
  {
    id: 24,
    nome: 'Stone Grass',
    descricao: 'Satisfaz a necessidade de ordem visual e conclusão, proporcionando uma experiência de jogo metódica e sem estresse. O foco no movimento do cortador também pode ser terapêutico.',
    imagem: 'assets/imagens/stone-grass.png',
    categoria: 'Relaxamento',
    link: 'https://www.crazygames.com.br/jogos/stone-grass-mowing-simulator'
  }
  ];

  constructor() {}

  ngOnInit(): void {}
}
