'use client'

import { useEffect, useState } from 'react'
import { SITE_SIGNATURE } from './site'

// Christmas 2026 ice-cream logs, from the shop's own flyer.
// Change SEASON_END (or the content below) for next year: the home banner, the snow
// and the menu link disappear on their own once that date has passed.
export const SEASON_END = new Date('2026-12-25T00:00:00+01:00')

/** Every log is sold: reservations closed. Set back to false to reopen sales next year. */
export const SOLD_OUT = true

export const BUCHES_PATH = '/buches-de-noel'

export const BUCHE_PRICES = [
    { serves: 4, price: 20 },
    { serves: 6, price: 30 },
]

export const BUCHE_ORDER = {
    email: 'mice.embrun@gmail.com',
    sms: '06 60 46 84 59',
    pickup: [
        { place: 'Embrun', from: '14 décembre' },
        { place: 'Saint-Jean-Saint-Nicolas', from: '19 décembre' },
    ],
}

export interface Buche {
    id: string
    name: string
    image: string
    layers: string[]
    note?: string
}

export const BUCHES: Buche[] = [
    {
        id: 'caramel-poire',
        name: 'Caramel beurre salé / Poire',
        image: '/images/buches/caramel-poire.jpg',
        layers: ['Glace caramel beurre salé', 'Sorbet poire', 'Confit poire vanille', 'Biscuit cuillère', 'Chantilly', 'Coulis de poire vanille'],
    },
    {
        id: 'mangue-passion',
        name: 'Mangue / Passion',
        image: '/images/buches/mangue-passion.jpg',
        layers: ['Sorbet mangue', 'Sorbet passion', 'Biscuit rocher coco', 'Mousse coco', 'Coulis passion'],
        note: 'Sans gluten et sans lactose',
    },
    {
        id: 'vanille-framboise',
        name: 'Vanille / Framboise',
        image: '/images/buches/vanille-framboise.jpg',
        layers: ['Glace vanille d’Indonésie', 'Sorbet framboise', 'Biscuit cuillère framboise', 'Meringue', 'Ganache vanille', 'Coulis framboise'],
    },
    {
        id: 'chocolat-noisette',
        name: 'Chocolat / Noisette',
        image: '/images/buches/chocolat-noisette.jpg',
        layers: ['Glace chocolat du Vietnam', 'Glace noisette', 'Croustillant praliné', 'Génoise cacao', 'Ganache praliné'],
    },
]

const smsNumber = BUCHE_ORDER.sms.replace(/\s+/g, '')
const orderBody = 'Bonjour, je souhaite réserver une bûche glacée.\n\nParfum :\nTaille (4 ou 6 personnes) :\nDate de retrait :\nLieu de retrait (Embrun ou Saint-Jean-Saint-Nicolas) :\nNom :\n\n— ' + SITE_SIGNATURE

export const ORDER_SMS_HREF = `sms:${smsNumber}?&body=${encodeURIComponent(orderBody)}`
export const ORDER_MAIL_HREF = `mailto:${BUCHE_ORDER.email}?subject=${encodeURIComponent("[Site M'Ice] Réservation bûche glacée")}&body=${encodeURIComponent(orderBody)}`

/**
 * True while the Christmas season is on. Always false on the server and on the first
 * render, so the static HTML never goes stale after the season: the seasonal pieces
 * appear right after the page loads, which is also when they animate in.
 */
export function useChristmasSeason() {
    const [on, setOn] = useState(false)
    useEffect(() => { setOn(Date.now() < SEASON_END.getTime()) }, [])
    return on
}
