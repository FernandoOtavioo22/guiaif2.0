import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ViewEncapsulation } from '@angular/core';
import { HistoricoService } from '../../services/historico.service';
import { FavoritosService } from '../../services/favoritos.services';


@Component({
  selector: 'app-recepcao',
  standalone: false,
  templateUrl: './recepcao.html',
  styleUrls: ['./recepcao.css'],
  encapsulation: ViewEncapsulation.None
})

export class Recepcao implements OnInit {
  title = signal('TCC');
  public mostrarAjuda = false;

  isDark = false;
  form!: FormGroup;
  imagemSelecionada: string | null = null;

  passoAtual: number = 0;
  instrucoes: string[] = [];

  usuarioId = 1;

  historico: any[] = [];
  favoritos: any[] = [];

  origem = 'Recepção';

mapaDestinoParaId: Record<string, number> = {
  'Recepção': 1,
  'Secretaria Acadêmica': 9,
  'Diretoria Geral': 10,
  'Auditório': 11,
  'Sala dos Professores': 12,
  'WC Masculino': 13,
  'WC Feminino': 14,
  'WC PCD Masculino': 15,
  'WC PCD Feminino': 16,
  'Mapa Tátil': 17
};

mapaIdParaDestino: Record<number, string> = {
  1: 'Recepção',
  9: 'Secretaria Acadêmica',
  10: 'Diretoria Geral',
  11: 'Auditório',
  12: 'Sala dos Professores',
  13: 'WC Masculino',
  14: 'WC Feminino',
  15: 'WC PCD Masculino',
  16: 'WC PCD Feminino',
  17: 'Mapa Tátil da Biblioteca'
};

mostrarNotificacaoFavorito = false;

  rotas: { [key: string]: string[] } = {
    'Auditório': [
      'Você está no mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda e você chegará ao auditório.',
    ],
    'WC Masculino': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 39 passos para a direita, clique para continuar',
      'Dê 4 passos para a esquerda e você chegará ao banheiro masculino.'

    ],
    'WC Feminino': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 39 passos para a direita, clique para continuar',
      'Dê 6 passos para a esquerda e você chegará ao banheiro feminino.'
    ],
    'WC PCD Masculino': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 26 passos para a direita e você chegará ao banheiro PCD masculino.'

    ],
    'WC PCD Feminino': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 39 passos para a direita, clique para continuar',
      'Dê 9 passos para a esquerda, clique para continuar',
      'Dê 13 passos para a esquerda e você chegará ao banheiro PCD feminino.'
      
    ],
    'Sala dos Professores': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 10 passos para a direita e você chegará à sala dos professores.'
    ],
    'Mapa Tátil': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 12 passos para esquerda, clique para continuar',
      'Dê 39 passos para a direita, clique para continuar',
      'Dê 3 passos para a direita e você chegará ao Mapa Tátil da Biblioteca.'
    ],
    'Secretaria Acadêmica': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 5 passos para a direita e você chegará à Secretaria Acadêmica.'
    ],
    'Direção Geral': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda, clique para continuar',
      'Dê 6 passos para a direita e você chegará à Direção Geral.'
    ],
    'Recepção': [
      'Você está no Mapa Tátil da recepção, clique para continuar',
      'Dê 4 passos para esquerda e você estará na Recepção.'
    ]
  };

  constructor(private fb: FormBuilder, private historicoService: HistoricoService,
  private favoritosService: FavoritosService) {}

  ngOnInit() {
    this.form = this.fb.group({
      destino: ['']
    });

    this.imagemSelecionada = '/mapas-recepcao/Principal.jpg';

    //  FALA AUTOMÁTICA AO ABRIR A TELA
    this.falar('Você escolheu a Recepção. na parte superior da tela você seleciona um destino.');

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
        this.imagemSelecionada = '/mapas-recepcao/Principal.jpg';
        this.instrucoes = [];
        this.passoAtual = 0;
      }
    });
  }

  private pegarNomeDestino(valor: string): string {
  const v = valor.toLowerCase();

  if (v.includes('auditorio.jpg')) return 'Auditório';
  if (v.includes('banheiro-f.jpg')) return 'WC Feminino';
  if (v.includes('banheiro-m.jpg')) return 'WC Masculino';
  if (v.includes('banheiro-pcd-f.jpg')) return 'WC PCD Feminino';
  if (v.includes('banheiro-pcd-m.jpg')) return 'WC PCD Masculino';
  if (v.includes('direção.jpg') || v.includes('direcao.jpg')) return 'Direção Geral';
  if (v.includes('mapa-tátil.jpg') || v.includes('mapa-til.jpg') || v.includes('mapa-tatil.jpg')) return 'Mapa Tátil';
  if (v.includes('principal.jpg')) return 'Recepção';
  if (v.includes('sala-professores.jpg')) return 'Sala dos Professores';
  if (v.includes('secretaria.jpg')) return 'Secretaria Acadêmica';
  if (v.includes('recepção.jpg') || v.includes('recepcao.jpg')) return 'Recepção';

  return '';
}


  private falar(texto: string): void {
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
    'Auditório': '/mapas-recepcao/Auditorio.jpg',
    'WC Feminino': '/mapas-recepcao/Banheiro-f.jpg',
    'WC Masculino': '/mapas-recepcao/Banheiro-m.jpg',
    'WC PCD Masculino': '/mapas-recepcao/Banheiro-pcd-m.jpg',
    'WC PCD Feminino': '/mapas-recepcao/Banheiro-pcd-f.jpg',
    'Direção Geral': '/mapas-recepcao/Direção.jpg',
    'Mapa Tátil': '/mapas-recepcao/Mapa-Tátil.jpg',
    'Sala dos Professores': '/mapas-recepcao/Sala-professores.jpg',
    'Secretaria Acadêmica': '/mapas-recepcao/Secretaria.jpg',
    'Recepção': '/mapas-recepcao/Recepção.jpg'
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
