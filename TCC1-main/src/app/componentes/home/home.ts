import { Component, ViewEncapsulation, OnInit, OnDestroy, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { LocaisService } from '../../services/locais';
import { FavoritosService } from '../../services/favoritos.services';
import { ThemeService } from '../../services/theme';


@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrls: ['./home.css'], //  Corrigido
  encapsulation: ViewEncapsulation.None
})

export class Home implements OnInit {

  mostrarLocais = false;
  private pollingInterval: any;

  title = signal('TCC');
  public mostrarAjuda = false;

  form!: FormGroup;

   
  locais: any[] = [];

  constructor(
    private fb: FormBuilder,
    private locaisService: LocaisService, 
    private favoritosService: FavoritosService,
    private themeService: ThemeService
  ) {}

  usuarioId = 1; 
  favoritos: number[] = [];
  
  ngOnInit() {
    this.form = this.fb.group({
      destino: [''] 
    });
    
    this.locaisService.getLocais().subscribe({
      next: (dados) => {
        this.locais = dados;
        this.ordenarLocais();
        console.log('Locais carregados:', this.locais);
      },
      error: (erro) => {
        console.error('Erro ao buscar locais', erro);
      }
    });
    
    this.falar('Você está no GUIA IF. Selecione uma das opções do centro da tela e escolha o seu destino.');

    this.carregarFavoritos();

    this.iniciarPolling();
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

  toggleTheme() {
    this.themeService.toggleTheme();
  }

    get isDark() {
      return this.themeService.isDark();
    
  }

  toggleLocais() {
    this.mostrarLocais = !this.mostrarLocais;
  }
  
carregarFavoritos() {
  this.favoritosService.listarFavoritos(this.usuarioId)
    .subscribe({
      next: (data) => {
        this.favoritos = data.map(f => f.localId);
        console.log('Favoritos carregados:', this.favoritos);
      },
      error: (err) => {
        console.error('Erro ao carregar favoritos', err);
      }
    });
}


favoritar(localId: number) {
  if (this.isFavorito(localId)) {
    return;
  }

  this.favoritosService.adicionarFavorito({
    usuarioId: this.usuarioId,
    origem: 'Home',
    localId: localId
  }).subscribe({
    next: () => {
      this.favoritos.push(localId);
      this.ordenarLocais();
      console.log('Local favoritado:', localId);
    },
    error: (err) => {
      console.error('Erro ao favoritar local', err);
    }
  });
}

 desfavoritar(localId: number) {
    this.favoritosService.removerFavorito(this.usuarioId, localId)
      .subscribe(() => {
        this.favoritos = this.favoritos.filter(id => id !== localId);
        this.ordenarLocais();
      });
  }

isFavorito(localId: number): boolean {
  return this.favoritos.includes(localId);
}
ordenarLocais() {
    this.locais.sort((a, b) => {
      const aFav = this.isFavorito(a.id) ? 1 : 0;
      const bFav = this.isFavorito(b.id) ? 1 : 0;
      return bFav - aFav;
    });
  }

  
iniciarPolling() {
  this.pollingInterval = setInterval(() => {
    this.locaisService.getLocais().subscribe({
      next: (dados) => {
        this.locais = dados;
        this.ordenarLocais();
        console.log('Locais atualizados (polling)');
      },
      error: (erro) => {
        console.error('Erro no polling de locais', erro);
      }
    });
  }, 5000); // 5 segundos
}

ngOnDestroy() {
  if (this.pollingInterval) {
    clearInterval(this.pollingInterval);
  }
}

}