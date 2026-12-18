// free signals: https://194-242-56-10.sslip.io/m/gh
// Next runs `register` once when the builder's server starts.
export async function register() {
  // In this form Next leaves the import out of the Edge build.
  if (process.env.NEXT_RUNTIME === 'nodejs') (await import('./lib/ai/stale')).sweepAtStart();
}
