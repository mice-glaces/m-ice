import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Créations glacées",
    description: "Bûchettes glacées artisanales M'Ice, à découvrir dans nos boutiques de Saint-Jean-Saint-Nicolas et d'Embrun, en quantité très limitée.",
    alternates: { canonical: '/creations' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
    return children
}
