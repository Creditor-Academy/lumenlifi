import Link from 'next/link';
import { LAMP_PREORDER_URL } from '../../lib/preorder';

/** "Pre order" link: our own page opens in the same tab, a payment page in a new one. */
export default function PreorderLink({ children, ...props }) {
  const isOwnPage = LAMP_PREORDER_URL.startsWith('/');

  return (
    <Link
      href={LAMP_PREORDER_URL}
      {...(isOwnPage ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
    </Link>
  );
}
