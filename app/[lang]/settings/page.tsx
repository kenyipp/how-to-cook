import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { SettingsForm } from '@/components/SettingsForm';
import { isLang, UI } from '@/lib/i18n';

interface SettingsPageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: SettingsPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }
  return { title: UI[lang].settings, robots: { index: false } };
}

export default async function SettingsPage({ params }: SettingsPageProps) {
  const { lang } = await params;
  if (!isLang(lang)) {
    notFound();
  }

  return (
    <Suspense>
      <SettingsForm lang={lang} />
    </Suspense>
  );
}
