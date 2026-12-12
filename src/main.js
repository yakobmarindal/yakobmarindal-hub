import './styles/tokens.css';
import './styles/main.css';
import { createAppController } from './logic/appController.js';
import { mountApp } from './app.js';

const rootElement = document.getElementById('app');

if (rootElement) {
  const controller = createAppController({
    language: 'id',
    theme: 'dark'
  });

  mountApp({
    root: rootElement,
    documentObj: document,
    windowObj: window,
    navigatorObj: navigator,
    controller,
    enableMotion: true
  });
}
