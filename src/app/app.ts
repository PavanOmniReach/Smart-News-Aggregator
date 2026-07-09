import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { NewsCards } from './components/news-cards/news-cards';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, NewsCards],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
