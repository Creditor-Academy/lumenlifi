/**
 * Where every "Pre order now" button and blog link leads.
 *
 * Set NEXT_PUBLIC_LAMP_PREORDER_URL to a payment link that does not expire
 * (not a "/pay/cs_…" address: that is one customer's own checkout session and
 * stops working once it is paid or a day old). Until it is set, visitors go to
 * the contact form, so a pre-order request is never lost.
 */
export const PREORDER_FORM_PATH = '/contact#contact-form';

export const LAMP_PREORDER_URL =
  (process.env.NEXT_PUBLIC_LAMP_PREORDER_URL || '').trim() || PREORDER_FORM_PATH;
