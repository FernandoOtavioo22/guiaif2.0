import { Component, OnInit, signal} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ViewEncapsulation } from '@angular/core';
import { HistoricoService } from '../../services/historico.service';
import { FavoritosService } from '../../services/favoritos.services';

@Component({
  selector: 'app-apoio',
  standalone: false,
  templateUrl: './apoio.html',
  styleUrls: ['./apoio.css'],
  encapsulation: ViewEncapsulation.None
})

export class Apoio implements OnInit {
  title = signal('TCC');
  public mostrarAjuda = false;

  isDark = false;
  form!: FormGroup;
  imagemSelecionada: string | null = null;

  passoAtual: number = 0;
  instrucoes: string[] = [];

  usuarioId = 1;
  origem = 'Apoio';

  historico: any[] = [];
  favoritos: any[] = [];

  mapaDestinoParaId: Record<string, number> = {
    'A-1': 18,
    'A-2': 19,
    'A-3': 20,
    'A-4': 21,
    'A-5': 22,
    'A-6': 23,
    'A-7': 24,
    'A-8': 25,
    'A-9': 26,
    'A-10': 27,
    'Laboratórios': 28,
    'Lab de Física': 29,
    'Lab de Biologia': 30,
    'WC PCD Masculino': 31,
    'WC PCD Feminino': 32
  }
    
  mapaIdParaDestino: Record<number, string> = {
    18: 'A-1',
    19: 'A-2',
    20: 'A-3',
    21: 'A-4',
    22: 'A-5',
    23: 'A-6',
    24: 'A-7',
    25: 'A-8',
    26: 'A-9',
    27: 'A-10',
    28: 'Laboratórios',
    29: 'Lab de Física',
    30: 'Lab de Biologia',
    31: 'WC PCD Masculino',
    32: 'WC PCD Feminino'
  }

mostrarNotificacaoFavorito = false;

  // Rotas partindo do Apoio Acadêmico
  rotas: { [key: string]: string[] } = {
    'A-1': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda e você chegará à sala A-1.'
    ],
    'A-2': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 12 passos para a direita e você chegará à sala A-2.'
    ],
    'A-3': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 14 passos para a direita e você chegará à sala A-3.'
    ],
    'A-4': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 39 passos para a direita e você chegará à sala A-4.'
    ],
    'A-5': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 41 passos para a direita e você chegará à sala A-5.'
    ],
    'A-6': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita, clique para continuar',
      'Dê 41 passos para a esquerda e você chegará à sala A-6.'
    ],
    'A-7': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita, clique para continuar',
      'Dê 39 passos para a esquerda e você chegará à sala A-7.'
    ],
    'A-8': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita, clique para continuar',
      'Dê 14 passos para a esquerda e você chegará à sala A-8.'
    ],
     'A-9': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita, clique para continuar',
      'Dê 12 passos para a esquerda e você chegará à sala A-9.'
    ],
    'A-10': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita e você chegará à sala A-10.'
    ],
    'Laboratórios': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 39 passos para a direita, clique para continuar',
      'Dê 2 passos para a direita e você chegará ao Corredor dos Laboratórios.'

    ],
    'Lab de Física': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a direita e você chegará ao Laboratório de Física.',
      
    ],
    'Lab de Biologia': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 14 passos para a direita e você chegará ao Laboratório de Biologia.',
    ],
    'WC PCD Feminino': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 12 passos para a esquerda, clique para continuar',
      'Dê 12 passos para a direita e você chegará ao banheiro PCD Feminino.'
    ],
    'WC PCD Masculino': [
      'Você está no Mapa Tátil do Apoio Acadêmico, clique para continuar',
      'Dê 22 passos para a direita, clique para continuar',
      'Dê 12 passos para a esquerda e você chegará ao banheiro PCD Masculino.'
    ],
  };

  constructor(
    private fb: FormBuilder, 
    private historicoService: HistoricoService,
    private favoritosService: FavoritosService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      destino: [''] // começa vazio → mostra "Selecione o destino"
    });

    // imagem inicial (padrão)
    this.imagemSelecionada = '/mapas-apoio/apoio.jpg';

    //  FALA AUTOMÁTICA AO ABRIR A TELA
    this.falar('Você escolheu o Apoio Acadêmico. na parte superior da tela você seleciona um destino.');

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
        // volta para a imagem inicial
        this.imagemSelecionada = '/mapas-apoio/apoio.jpg';
        this.instrucoes = [];
        this.passoAtual = 0;
      }
    });
    
  }

  private pegarNomeDestino(valor: string): string {
    const v = valor.toLowerCase();
    if (v.includes('ida-sala01')) return 'A-1';
    if (v.includes('ida-sala02')) return 'A-2';
    if (v.includes('ida-sala03')) return 'A-3';
    if (v.includes('ida-sala04')) return 'A-4';
    if (v.includes('ida-sala05')) return 'A-5';
    if (v.includes('ida-sala06')) return 'A-6';
    if (v.includes('ida-sala07')) return 'A-7';
    if (v.includes('ida-sala08')) return 'A-8';
    if (v.includes('ida-sala09')) return 'A-9';
    if (v.includes('ida-sala10')) return 'A-10'
    if (v.includes('ida-labs')) return 'Laboratórios';
    if (v.includes('labfisica')) return 'Lab de Física';
    if (v.includes('labbiologia')) return 'Lab de Biologia';
    if (v.includes('ida-wcpdfem')) return 'WC PCD Feminino';
    if (v.includes('ida-wcpdmas')) return 'WC PCD Masculino';
    if (v.includes('apoio')) return 'Apoio Acadêmico';
    return '';
  }

  private falar(texto: string): void {
    if (!('speechSynthesis' in window)) return;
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
    if (this.isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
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
    'A-1': '/mapas-apoio/ida-sala01.jpg',
    'A-2': '/mapas-apoio/ida-sala02.jpg',
    'A-3': '/mapas-apoio/ida-sala03.jpg',
    'A-4': '/mapas-apoio/ida-sala04.jpg',
    'A-5': '/mapas-apoio/ida-sala05.jpg',
    'A-6': '/mapas-apoio/ida-sala06.jpg',
    'A-7': '/mapas-apoio/ida-sala07.jpg',
    'A-8': '/mapas-apoio/ida-sala08.jpg',
    'A-9': '/mapas-apoio/ida-sala09.jpg',
    'A-10': '/mapas-apoio/ida-sala10.jpg',
    'Laboratórios': '/mapas-apoio/ida-labs.jpg',
    'Lab de Física': '/mapas-apoio/ida-labfisica.jpg',
    'Lab de Biologia': '/mapas-apoio/ida-labbiologia.jpg',
    'WC PCD Masculino': '/mapas-apoio/ida-wcpdmas.jpg',
    'WC PCD Feminino': '/mapas-apoio/ida-wcpdfem.jpg'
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


