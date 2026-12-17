import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/motion.css';
import './styles/scenes.css';
import { assetUrl } from './utils/assetUrl';

document.documentElement.style.setProperty(
  '--bg-parchment-dark-url',
  `url("${assetUrl('assets/images/bg-parchment-dark.jpg')}")`,
);
document.documentElement.style.setProperty(
  '--bg-parchment-light-url',
  `url("${assetUrl('assets/images/bg-parchment-light.png')}")`,
);
document.documentElement.style.setProperty(
  '--bg-ch3-parchment-url',
  `url("${assetUrl('assets/images/ch3-parchment-bg.jpg?v=1')}")`,
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
