import React, { ReactNode } from 'react';
import { NuqsAdapter } from 'nuqs/adapters/react'
import { QueryClientProvider } from '@tanstack/react-query';
import RootLayout from './layout';
import { LenisProvider } from '../../provider/lenis-context';
import { queryClient } from '../../config/queryClient';
import { Toaster } from '../ui/sonner';
import { ErrorBoundary } from '../../error/error-boundary';

type TRootElement = {
   children: ReactNode;
   location?: string;
}

const RootElement = ({ children, location }: TRootElement) => {
   return <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
         <NuqsAdapter>
            <RootLayout location={location}>
               {children}
            </RootLayout>
         </NuqsAdapter>
         <Toaster richColors />
      </ErrorBoundary>
   </QueryClientProvider>;
};

export default RootElement;