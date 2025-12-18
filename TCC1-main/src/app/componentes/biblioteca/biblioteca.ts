import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ViewEncapsulation } from '@angular/core';
import { HistoricoService } from '../../services/historico.service';
import { FavoritosService } from '../../services/favoritos.services';

@Component({
  selector: 'app-biblioteca',
  standalone: false,
  templateUrl: './biblioteca.html',
  styleUrls: ['./biblioteca.css'],
  encapsulation: ViewEncapsulation.None
})

export class Biblioteca implements OnInit {
  title = signal('TCC');
  public mostrarAjuda = false;
  
  isDark = false;
  form!: FormGroup;
  imagemSelecionada: string | null = null;

  passoAtual: number = 0;
  instrucoes: string[] = [];

  usuarioId = 1;
  localIdBiblioteca = 2; // ID fixo da Biblioteca (ajuste se quiser)
  historico: any[] = [];
  favoritos: any[] = [];
  origem = 'Biblioteca';


  mapaDestinoParaId: Record<string, number> = {
  'Biblioteca': 2,
  'Laboratório informática 3': 5,
  'Laboratório informática 4': 6,
  'Mapa Tátil': 7,
  'Serviço Social': 8
};

  mapaIdParaDestino: Record<number, string> = {

  2: 'Biblioteca',
  5: 'Laboratório informática 3',
  6: 'Laboratório informática 4',
  7: 'Mapa Tátil',
  8: 'Serviço Social'
};

  mostrarNotificacaoFavorito = false;

  // Rotas partindo da BIBLIOTECA
  rotas: { [key: string]: string[] } = {
    'Laboratório informática 3': [
      'Você está no Mapa Tátil da biblioteca, clique para continuar',
      'Dê 12 passos para a direita, clique para continuar',
      'Dê 33 passos para a esquerda e você chegará ao Laboratório de Informática 3.'
    ],
    'Laboratório informática 4': [
      'Você está no Mapa Tátil da biblioteca, clique para continuar',
      'Dê 12 passos para a direita, clique para continuar',
      'Dê 27 passos para a esquerda e você chegará ao Laboratório de Informática 4.'
    ],
    'Mapa Tátil': [
      'Você está no Mapa Tátil da biblioteca, clique para continuar',
      'Dê 12 passos para a direita, clique para continuar',
      'Dê 30 passos para a esquerda, clique para continuar',
      'Dê 22 passos para a esquerda e você chegará ao Mapa Tátil do Apoio.'
    ],
    'Serviço Social': [
      'Você está no Mapa Tátil da biblioteca, clique para continuar',
      'Dê 12 passos para a direita, clique para continuar',
      'Dê 3 passos para a esquerda e você chegará ao Serviço Social.'
    ],
    'Biblioteca': [
      'Você está no Mapa Tátil da biblioteca, clique para continuar',
      'Dê 7 passos para a direita e você chegará na Biblioteca.'
    ]
  };

  constructor(private fb: FormBuilder, 
    private historicoService: HistoricoService,
    private favoritosService: FavoritosService) {}

  ngOnInit() {
    this.form = this.fb.group({
      destino: [''] // começa vazio → placeholder aparece
    });

    // imagem inicial (padrão)
    this.imagemSelecionada = '/mapas-biblioteca/Biblioteca.jpg';

    //  FALA AUTOMÁTICA AO ABRIR A TELA
    this.falar('Você escolheu a Biblioteca. na parte superior da tela você seleciona um destino.');

    
    this.carregarHistorico();

    this.carregarFavoritos();


    console.log('Biblioteca component init ->', this.imagemSelecionada);

    this.form.get('destino')?.valueChanges.subscribe(valor => {
      console.log('select mudou para:', valor);

      if (valor && valor !== '') {
        this.imagemSelecionada = valor;
        const nomeDestino = this.pegarNomeDestino(valor);
        this.instrucoes = this.rotas[nomeDestino] || [];
        this.passoAtual = 0;
        this.registrarHistorico(nomeDestino);
        console.log('Destino reconhecido:', nomeDestino, 'Instruções:', this.instrucoes);

    this.falar(`Você selecionou o destino ${nomeDestino}. Clique no botão na parte inferior para iniciar a rota.`);
      } else {
        // volta ao padrão
        this.imagemSelecionada = '/mapas-biblioteca/Biblioteca.jpg';
        this.instrucoes = [];
        this.passoAtual = 0;
      }
    });
  }

  private pegarNomeDestino(valor: string): string {
    const v = valor.toLowerCase();
    if (v.includes('ida-biblioteca') || v.includes('Biblioteca'))return 'Biblioteca';
    if (v.includes('ida-lab3')) return 'Laboratório informática 3';
    if (v.includes('ida-lab4')) return 'Laboratório informática 4';
    if (v.includes('ida-mapatatil')) return 'Mapa Tátil';
    if (v.includes('ida-servicosocial') || v.includes('servico')) return 'Serviço Social';
    if (v.includes('ida-setorsaude') || v.includes('setor')) return 'Setor de Saúde';
    return '';
  }

  private falar(texto: string): void {
    if (!('speechSynthesis' in window)) {
      console.warn('SpeechSynthesis não suportado');
      return;
    }
    const msg = new SpeechSynthesisUtterance(texto);
    msg.lang = 'pt-BR';
    msg.rate = 1;
    msg.pitch = 1;
    window.speechSynthesis.speak(msg);
  }

  public narrarProximoPasso(): void {
    if (this.instrucoes.length > 0 && this.passoAtual < this.instrucoes.length) {
      this.falar(this.instrucoes[this.passoAtual]);
      this.passoAtual++;
    }
  }

  public reiniciarRota(): void {
    this.passoAtual = 0;
    window.speechSynthesis.cancel();
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (this.isDark) document.body.classList.add('dark');
    else document.body.classList.remove('dark');
  }


registrarHistorico(nomeDestino: string) {
  const localId = this.mapaDestinoParaId[nomeDestino];

  if (!localId) {
    console.warn('LocalId não encontrado para histórico:', nomeDestino);
    return;
  }

  this.historicoService.adicionarHistorico({
    usuarioId: this.usuarioId,
    origem: this.origem,
    localId: localId
  }).subscribe({
    next: () => {
      console.log(
        `Histórico registrado: ${this.origem} → ${nomeDestino}`
      );
    },
    error: (err) => {
      console.error('Erro ao registrar histórico', err);
    }
  });
}


carregarHistorico() {
  this.historicoService.listarHistorico(this.usuarioId)
    .subscribe({
      next: (data: any[]) => {

        // 🔹 filtra apenas o histórico do mapa atual
        const filtrado = data.filter(
          item => item.origem === this.origem
        );

        // 🔹 normaliza para exibição
        this.historico = filtrado.map(item => ({
          ...item,
          destinoTexto: this.mapaIdParaDestino[item.localId] ?? 'Destino desconhecido'
        }));

        console.log('Histórico carregado:', this.historico);
      },
      error: (err) => {
        console.error('Erro ao carregar histórico', err);
      }
    });
}


  limparHistorico() {
    this.historicoService.limparHistorico(this.usuarioId)
      .subscribe(() => {
        this.historico = [];
    });
  } 

carregarFavoritos() {
  this.favoritosService.listarFavoritos(this.usuarioId)
    .subscribe(data => {
      this.favoritos = data
        .filter((f: any) => f.origem === this.origem)
        .map((f: any) => ({
          ...f,
          destinoTexto: this.mapaIdParaDestino[f.localId]
        }));
    });
}



irParaRotaFavorita(fav: any) {
  const mapaPorDestino: any = {
    'Biblioteca': '/mapas-biblioteca/ida-biblioteca.jpg',
    'Laboratório informática 3': '/mapas-biblioteca/ida-lab3.jpg',
    'Laboratório informática 4': '/mapas-biblioteca/ida-lab4.jpg',
    'Mapa Tátil': '/mapas-biblioteca/ida-mapatatil.jpg',
    'Serviço Social': '/mapas-biblioteca/ida-servicosocial.jpg'
  };

  const imagem = mapaPorDestino[fav.destino];

  if (imagem) {
    this.form.get('destino')?.setValue(imagem);
  }
}

favoritarRota() {
  const imagem = this.form.get('destino')?.value;
  if (!imagem) return;

  const nomeDestino = this.pegarNomeDestino(imagem);
  const localId = this.mapaDestinoParaId[nomeDestino];
  if (!localId) return;

  this.favoritosService.adicionarFavorito({
    usuarioId: this.usuarioId,
    origem: this.origem,
    localId
  }).subscribe({
      next: () => {
        this.carregarFavoritos();

        this.mostrarNotificacaoFavorito = true;

        setTimeout(() => {
          this.mostrarNotificacaoFavorito = false;
        }, 2500);

      },
      error: (err) => {
        if (err.status !== 409) {
          console.error('Erro ao favoritar rota', err);
        }
      }
    });
}

removerFavorito(fav: any) {
  this.favoritosService
    .removerFavorito(this.usuarioId, fav.localId)
    .subscribe(() => {
      this.favoritos = this.favoritos.filter(
        f => f.localId !== fav.localId
      );
    });
}

}