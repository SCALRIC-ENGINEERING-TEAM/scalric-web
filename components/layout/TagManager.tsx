import Script from 'next/script';

/** A Google Tag Manager container id looks like GTM-ABC123. Anything else is ignored. */
const GTM_ID = /^GTM-[A-Z0-9]{4,}$/;

/**
 * Loads Google Tag Manager only when NEXT_PUBLIC_GTM_ID is set to a valid id.
 *
 * The consent defaults (all denied) are set in <head> before this script runs, so tags
 * stay silent until the visitor agrees, and the "consent_update" event tells them when to start or stop.
 */
export function TagManager() {
  const id = process.env.NEXT_PUBLIC_GTM_ID;
  if (!id || !GTM_ID.test(id)) return null;

  return (
    <Script id="google-tag-manager" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
    </Script>
  );
}
