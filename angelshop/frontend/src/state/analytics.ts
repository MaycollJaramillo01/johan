export const initGA4 = (measurementId: string) => {
  if (!measurementId) return;
  if (!(window as any).dataLayer) (window as any).dataLayer = [];
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(args);
  }
  (window as any).gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId);
};

export const trackEvent = (event: string, params?: Record<string, unknown>) => {
  const gtag = (window as any).gtag;
  if (gtag) gtag('event', event, params);
};
