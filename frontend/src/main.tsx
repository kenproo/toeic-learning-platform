import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './fonts.css';
import {AppRouter} from './app/router/AppRouter';
import {AppProviders} from './app/providers/AppProviders';
import {ScrollToTop} from './shared/components/ScrollToTop';
import {GroupChat} from './shared/components/GroupChat';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <AppRouter/>
      <GroupChat/>
      <ScrollToTop/>
    </AppProviders>
  </StrictMode>,
);
