'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './thank-you.css';

interface ThankYouMessageProps {
  name: string;
  onClose: () => void;
}

export function ThankYouMessage({ name, onClose }: ThankYouMessageProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} className="thank-you" aria-labelledby="thank-you-title" onCancel={onClose}>
      <Image src="/images/logo.png" alt="Child Arise Tennessee" width={80} height={80} />
      <h2 id="thank-you-title">Thank you, {name}</h2>
      <p className="prose-reading">
        Your message has been received. Our team will respond to your email within one business day.
      </p>
      <p>For urgent matters, call (615) 490-1844.</p>
      <div className="actions">
        <button type="button" className="btn-primary" onClick={onClose}>
          Continue
        </button>
        <Link href="/about" className="btn-ghost">
          About us
        </Link>
      </div>
    </dialog>
  );
}
