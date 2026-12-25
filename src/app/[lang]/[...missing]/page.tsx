import { notFound } from 'next/navigation';

// Any unknown URL inside a language renders the styled, translated 404 page.


export default function Missing() {
  notFound();
}
