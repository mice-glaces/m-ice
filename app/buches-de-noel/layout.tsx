import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Bûches glacées de Noël',
    description: "Bûches glacées artisanales M'Ice pour Noël 2026 : caramel beurre salé poire, mangue passion, vanille framboise, chocolat noisette. 4 personnes 20 €, 6 personnes 30 €. Retrait à Embrun et Saint-Jean-Saint-Nicolas.",
    alternates: { canonical: '/buches-de-noel' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return children
}
