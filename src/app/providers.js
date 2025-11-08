'use client';

import { Content, Theme } from '@carbon/react';

import MainHeader from './components/MainHeader/MainHeader';

export function Providers({ children }) {
  return (
    <div>
    <Theme>
      <MainHeader />
      <Content>{children}</Content>
    </Theme>
    </div>
  );
}

