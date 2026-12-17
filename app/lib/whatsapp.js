// Opening the shop's WhatsApp, from every phone and computer.

// Country code first, no "+", no spaces: the way WhatsApp wants it in a link.
const NUMBER = '96176334886';

/** Address for a button the customer taps: opens the WhatsApp app, or WhatsApp's page when there is no app. */
export const whatsAppUrl = (text = '') => `https://wa.me/${NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// An iPad calls itself a Mac, but it has a touch screen.
const isIPhone = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export const isPhone = () => isIPhone() || /Android/i.test(navigator.userAgent);

/**
 * Opens WhatsApp by itself, after the website had to wait for its server.
 *
 * iPhones open the app from a wa.me link only when it is really tapped; after a
 * wait the link often stays in the browser. WhatsApp's direct address is still
 * allowed then (the iPhone asks "Open in WhatsApp?").
 *
 * Some browsers refuse this too (the one inside Instagram, a phone without
 * WhatsApp…), so always show a <WhatsAppLink> on the page as well.
 */
export function openWhatsApp(text) {
  const url = whatsAppUrl(text);
  if (isIPhone()) {
    window.location.href = `whatsapp://send/?phone=${NUMBER}&text=${encodeURIComponent(text)}`;
  } else if (isPhone()) {
    window.location.href = url; // the app opens on top of the shop
  } else {
    const tab = window.open(url, '_blank'); // computer: the shop stays open
    if (!tab) window.location.href = url; // the browser blocked the tab
    else try { tab.opener = null; } catch (e) {}
  }
}
