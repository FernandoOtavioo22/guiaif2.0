import { Component, ViewEncapsulation, OnInit, OnDestroy, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { LocaisService } from '../../services/locais';
import { FavoritosService } from '../../services/favoritos.services';


@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrls: ['./home.css'], // ⚠️ Corrigido: era "styleUrl", deve ser "styleUrls"
  encapsulation: ViewEncapsulation.None
})

export class Home implements OnInit {
  isDark = false;
  mostrarLocais = false;
  private pollingInterval: any;

  title = signal('TCC');
  public mostrarAjuda = false;

  form!: FormGroup;

   // 🔹 DADOS VINDOS DO BACKEND
  locais: any[] = [];

  constructor(
    private fb: FormBuilder,
    private locaisService: LocaisService, // 🔹 INJETANDO O SERVICE
    private favoritosService: FavoritosService
  ) {}

  usuarioId = 1; // depois pode virar login
  favoritos: number[] = [];
  
  ngOnInit() {
    this.form = this.fb.group({
      destino: [''] // começa vazio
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
    //  FALA AUTOMÁTICA AO ABRIR A TELA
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
    this.isDark = !this.isDark;

    if (this.isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }
  toggleLocais() {
    this.mostrarLocais = !this.mostrarLocais;
  }
  // ⭐ CARREGAR FAVORITOS DO USUÁRIO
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

// ⭐ ADICIONAR FAVORITO
// ⭐ ADICIONAR FAVORITO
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
// ⭐ VERIFICAR SE É FAVORITO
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

  // 🔁 POLLING: ATUALIZA STATUS EM TEMPO REAL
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