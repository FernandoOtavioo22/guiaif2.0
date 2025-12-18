import { Component, OnInit, ViewEncapsulation, signal} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TemaService } from '../../tema.service';
import { HistoricoService } from '../../services/historico.service';
import { FavoritosService } from '../../services/favoritos.services';

@Component({
  selector: 'app-anexo',
  standalone: false,
  templateUrl: './anexo.html',
  styleUrls: ['./anexo.css'],
  encapsulation: ViewEncapsulation.None
})

export class Anexo implements OnInit {
  title = signal('TCC');
  public mostrarAjuda = false;

  isDark = false;
  form!: FormGroup;
  imagemSelecionada: string | null = null;

  passoAtual: number = 0;
  instrucoes: string[] = [];

  usuarioId = 1;
  origem = 'Anexo';

  historico: any[] = [];
  favoritos: any[] = [];

  mapaDestinoParaId: Record<string, number> = {
    'Coord. de Lab.': 33,
    'CVT Espacial': 34,
    'Lab. Desenho Técnico': 35,
    'Lab. de Ensino Híbrido': 36,
    'Lab. Instalações Elétricas': 37,
    'Lab. de Línguas': 38,
    'Lab. para Pesquisadores': 39,
    'Lab. de Projetos': 40,
    'Lab. de Química': 41,
    'NOCS Lab.': 42,
    'Sala de Atendimento ao Aluno 1': 43,
    'Sala de Atendimento ao Aluno 2': 44,
    'Sala B-12': 45,
    'Sala B-13': 46,
    'Sala B-14': 47,
    'Sala B-15': 48,
    'Sala B-16': 49,
    'Sala de Reuniões': 50,
    'WC PCD Feminino': 51,
    'WC PCD Masculino': 52
  };

  mapaIdParaDestino: Record<number, string> = {
    33: 'Coord. de Lab.',
    34: 'CVT Espacial',
    35: 'Lab. Desenho Técnico',
    36: 'Lab. de Ensino Híbrido',
    37: 'Lab. Instalações Elétricas',
    38: 'Lab. de Línguas',
    39: 'Lab. para Pesquisadores',
    40: 'Lab. de Projetos',
    41: 'Lab. de Química',
    42: 'NOCS Lab.',
    43: 'Sala de Atendimento ao Aluno 1',
    44: 'Sala de Atendimento ao Aluno 2',
    45: 'Sala B-12',
    46: 'Sala B-13',
    47: 'Sala B-14',
    48: 'Sala B-15',
    49: 'Sala B-16',
    50: 'Sala de Reuniões',
    51: 'WC PCD Feminino',
    52: 'WC PCD Masculino'
  };

  mostrarNotificacaoFavorito = false;

  constructor(private fb: FormBuilder, 
    private temaService: TemaService,
    private historicoService: HistoricoService,
    private favoritosService: FavoritosService
  ) {}

  // Rotas partindo do ANEXO
  rotas: { [key: string]: string[] } = {
    'Coord. de Lab.': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 40 passos para a direita e você chegará à Coordenação de Laboratórios.'

    ],
    'CVT Espacial': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 39 passos à esquerda e você encontrará o CVT Espacial.'
    ],
    'Lab. Desenho Técnico': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 41 passos à esquerda, clique para continuar',
      'Dê 4 passos à esquerda e você chegará ao Laboratório de Desenho Técnico.'
    ],
    'Lab. de Ensino Híbrido': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda e você chegará ao Laboratório de Ensino Híbrido.'
    ],
    'Lab. Instalações Elétricas': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar.',
      'Dê 41 passos à esquerda, clique para continuar',
      'Dê 21 passos à esquerda e você chegará ao Laboratório de Instalações Elétricas.'
    ],
    'Lab. de Línguas': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 8 passos à esquerda e você chegará ao Laboratório de Línguas.'
    ],
    'Lab. para Pesquisadores': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 28 passos para a direita e você chegará ao Laboratório para Pesquisadores.'
    ],
    'Lab. de Projetos': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 40 passos para a direita, clique para continuar',
      'Dê 4 passos para a esquerda e você chegará ao Laboratório de Projetos.'
    ],
    'Lab. de Química': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 40 passos para a direita, clique para continuar',
      'Dê 21 passos para a direita, clique para continuar',
      'Dê 13 passos para a esquerda, clique para continuar',
      'Dê 4 passos para a direita, clique para continuar',
      'Dê 4 passos para a direita novamente e você chegará ao Laboratório de Química.'
    ],
    'NOCS Lab.': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 28 passos à esquerda e você chegará ao NOCS Lab.'
    ],
    'Sala de Atendimento ao Aluno 1': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 12 passos para à direita e você chegará á primeira Sala de Atendimento ao Aluno.'
    ],
    'Sala de Atendimento ao Aluno 2': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 16 passos para a esquerda e você chegará á segunda Sala de Atendimento ao Aluno.'
    ],
    'Sala B-12': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 9 passos para a direita e você chegará à sala B-12.'
    ],
    'Sala B-13': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 26 passos para a direita e você chegará à sala B-13.'
    ],
    'Sala B-14': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 26 passos à esquerda e você chegará à sala B-14.'
    ],
    'Sala B-15': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita, clique para continuar',
      'Dê 9 passos à esquerda e você chegará à sala B-15.'
    ],
    'Sala B-16': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 14 passos à direita e você chegará à sala B-16.'
    ],
    'Sala de Reuniões': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 8 passos para a direita e você chegará à Sala de Reuniões.'
    ],
    'WC PCD Feminino': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 40 passos para a direita, clique para continuar',
      'Dê 21 passos para a direita, clique para continuar',
      'Dê 13 passos para a esquerd, clique para continuar',
      'Dê 14 passos para a esquerda, clique para continuar',
      'Dê 2 passos para a direita e você chegará ao banheiro PCD Feminino.'
    ],
    'WC PCD Masculino': [
      'Dê 2 passos para esquerda, clique para continuar',
      'Dê 21 passos para a esquerda, clique para continuar',
      'Dê 40 passos para a direita, clique para continuar',
      'Dê 21 passos para a direita, clique para continuar',
      'Dê 13 passos para a esquerda, clique para continuar',
      'Dê 4 passos para a direita, clique para continuar',
      'Dê 7 passos para a esquerda e você chegará ao banheiro PCD Masculino.'
    ],
  };

  ngOnInit() {
    this.form = this.fb.group({
      destino: [''] // começa vazio → mostra "Selecione o destino"
    });

    // imagem inicial (padrão)
    this.imagemSelecionada = '/mapas-anexo/Anexo.jpg';

    //  FALA AUTOMÁTICA AO ABRIR A TELA
    this.falar('Você escolheu o Anexo. na parte superior da tela você seleciona um destino.');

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
        this.imagemSelecionada = '/mapas-anexo/Anexo.jpg';
        this.instrucoes = [];
        this.passoAtual = 0;
      }
    });
  }

  // Agora, o método pegarNomeDestino analisa a imagem e devolve o nome correto
  private pegarNomeDestino(valor: string): string {
    // Aqui extraímos o nome da imagem para comparar com as rotas
    const nomeArquivo = valor.split('/').pop()?.replace('.jpg', '') || '';

    // Matchando a imagem com as chaves das rotas
    switch (nomeArquivo) {
      case 'Coord. De Lab': return 'Coord. de Lab.';
      case 'CVT Espacial': return 'CVT Espacial';
      case 'Lab. Desenho Técnico': return 'Lab. Desenho Técnico';
      case 'Laboratório de ensino híbrido': return 'Lab. de Ensino Híbrido';
      case 'Lab. Instalações Elétricas': return 'Lab. Instalações Elétricas';
      case 'Lab. De Línguas': return 'Lab. de Línguas';
      case 'Lab. Para Pesquisadores': return 'Lab. para Pesquisadores';
      case 'Lab. Projetos': return 'Lab. de Projetos';
      case 'Lab. Química': return 'Lab. de Química';
      case 'Nocs Lab': return 'NOCS Lab.';
      case 'Salas de atendimento a alunos': return 'Sala de Atendimento ao Aluno 1';
      case 'Salas de atendimento a alunos 2': return 'Sala de Atendimento ao Aluno 2';
      case 'Sala B-12': return 'Sala B-12';
      case 'Sala B-13': return 'Sala B-13';
      case 'Sala B-14': return 'Sala B-14';
      case 'Sala B-15': return 'Sala B-15';
      case 'Sala B-16': return 'Sala B-16';
      case 'Sala de Reuniões': return 'Sala de Reuniões';
      case 'Banheiro Feminino': return 'WC PCD Feminino';
      case 'Banheiro Masculino': return 'WC PCD Masculino';
      default: return '';
    }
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
    'Coord. de Lab.': '/mapas-anexo/Coord. De Lab.jpg',
    'CVT Espacial': '/mapas-anexo/CVT Espacial.jpg',
    'Lab. de Línguas': '/mapas-anexo/Lab. De Linguas.jpg',
    'Lab. Desenho Técnico': '/mapas-anexo/Lab. Desenho Tecnico.jpg',
    'Lab. Instalações Elétricas': '/mapas-anexo/Lab. Instalacoes Eletricas.jpg',
    'Lab. para Pesquisadores': '/mapas-anexo/Lab. Para Pesquisadores.jpg',
    'Lab. de Projetos': '/mapas-anexo/Lab. Projetos.jpg',
    'Lab. de Química': '/mapas-anexo/Lab. Quimica.jpg',
    'Lab. de Ensino Híbrido': '/mapas-anexo/Laboratorio de ensino hibrido.jpg',
    'NOCS Lab.': '/mapas-anexo/Nocs Lab.jpg',
    'Sala de Atendimento ao Aluno 1': '/mapas-anexo/Salas de atendimento a alunos.jpg',
    'Sala de Atendimento ao Aluno 2': '/mapas-anexo/Salas de atendimento a alunos 2.jpg',
    'Sala B-12': '/mapas-anexo/Sala B-12.jpg',
    'Sala B-13': '/mapas-anexo/Sala B-13.jpg',
    'Sala B-14': '/mapas-anexo/Sala B-14.jpg',
    'Sala B-15': '/mapas-anexo/Sala B-15.jpg',
    'Sala B-16': '/mapas-anexo/Sala B-16.jpg',
    'Sala de Reuniões': '/mapas-anexo/Sala de Reuniões.jpg',
    'WC PCD Feminino': '/mapas-anexo/Banheiro Feminino.jpg',
    'WC PCD Masculino': '/mapas-anexo/Banheiro Masculino.jpg'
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
