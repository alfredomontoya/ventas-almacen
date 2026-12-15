import { Head } from '@inertiajs/react';
import PublicLayout from '@/Components/Layouts/PublicLayout';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { Hero } from './Hero';
import { ProductShowcase } from './ProductShowcase';
import { ServiceShowcase } from './ServiceShowcase';
import type { PublicHomeProps } from './types';

export default function PublicHome({ company, products, services }: PublicHomeProps) {
  return (
    <PublicLayout companyName={company.name} logoUrl={company.logo_url}>
      <Head title={`${company.name} — Llantas y servicios`} />
      <Hero company={company} />
      <ProductShowcase products={products} />
      <ServiceShowcase services={services} />
      <AboutSection company={company} />
      <ContactSection company={company} />
    </PublicLayout>
  );
}
