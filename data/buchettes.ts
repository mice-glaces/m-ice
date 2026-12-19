import { BUCHES } from './noel'

/** Individual frozen mini-logs: sold in the shops only, in very limited stock, no reservations. */
export interface Buchette {
    id: string
    name: string
}

// This season: the four flavours of the big logs, plus two of their own
export const BUCHETTES: Buchette[] = [
    ...BUCHES.map((b) => ({ id: b.id, name: b.name })),
    { id: 'pistache-fleur-oranger', name: 'Pistache / Fleur d’oranger' },
    { id: 'cafe-blanc-noisette', name: 'Café blanc / Noisette' },
]
