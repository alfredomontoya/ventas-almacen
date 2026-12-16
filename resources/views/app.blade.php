<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="theme-color" content="#f3f0e8" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#222427" media="(prefers-color-scheme: dark)">
    <title inertia>{{ config('app.name', 'Tajibo') }} — Raíces firmes para hacer crecer tu negocio.</title>
    <meta name="description" content="Raíces firmes para hacer crecer tu negocio. Sistema ERP para ventas, inventario, compras y créditos en una sola plataforma.">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="{{ config('app.name', 'Tajibo') }}">
    <meta property="og:title" content="{{ config('app.name', 'Tajibo') }} — Raíces firmes para hacer crecer tu negocio.">
    <meta property="og:description" content="Sistema ERP inspirado en el tajibo cruceño. Integra ventas, inventario, compras y créditos en una sola plataforma para una gestión sólida y confiable.">
    <meta property="og:image" content="{{ asset('og-image.png') }}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:type" content="image/png">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:locale" content="es_BO">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ config('app.name', 'Tajibo') }} — Raíces firmes para hacer crecer tu negocio.">
    <meta name="twitter:description" content="Sistema ERP para ventas, inventario, compras y créditos en una sola plataforma.">
    <meta name="twitter:image" content="{{ asset('og-image.png') }}">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=3">
    <link rel="shortcut icon" href="/favicon.svg?v=3">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3">
    <script>
      try {
        const t = localStorage.getItem('theme') ?? 'system';
        document.querySelector('meta[name="color-scheme"]').content = t === 'system' ? 'light dark' : t;
        document.documentElement.dataset.theme = t;
      } catch {}
    </script>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
  </head>
  <body class="antialiased">
    @inertia
  </body>
</html>
