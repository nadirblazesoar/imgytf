// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
'use client';
import dynamic from 'next/dynamic';
import { useT } from '../lib/i18n';

// The builder reads browser storage on start, so it renders in the browser only.
export const BuilderLoader = dynamic(() => import('./builder').then((m) => m.Builder), {
  ssr: false,
  loading: () => <Loading />
});

function Loading() {
  return <p className="pf-loading">{useT().loading}</p>;
}
