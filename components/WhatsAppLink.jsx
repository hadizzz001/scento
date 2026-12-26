"use client";
import { trackWhatsApp } from '../app/lib/analytics';
import { isPhone, whatsAppUrl } from '../app/lib/whatsapp';

/**
 * A link to the shop's WhatsApp, with an optional message already written.
 * Computers open a new tab, so the shop stays open. Phones use the same tab: the
 * app opens on top of the shop, and the browsers inside Instagram, Facebook or
 * TikTok may ignore a link that asks for a new tab.
 * `button`: the name of this button in Google Analytics.
 */
const WhatsAppLink = ({ text = '', button, children, ...props }) => (
  <a
    href={whatsAppUrl(text)}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      trackWhatsApp(button);
      if (isPhone()) e.currentTarget.target = '_self';
    }}
    {...props}
  >
    {children}
  </a>
);

export default WhatsAppLink;
