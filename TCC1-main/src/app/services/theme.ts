import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private dark = false;

  constructor() {
    // 🔹 restaura o tema ao recarregar a página
    const salvo = localStorage.getItem('theme');
    if (salvo === 'dark') {
      this.dark = true;
      document.body.classList.add('dark');
    }
  }

  toggleTheme() {
    this.dark = !this.dark;

    if (this.dark) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  isDark(): boolean {
    return this.dark;
  }
}
