'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, MessageSquare } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Snowfall from '@/components/Snowfall'
import {
    BUCHES, BUCHE_PRICES, BUCHE_ORDER, ORDER_MAIL_HREF, ORDER_SMS_HREF, SEASON_END, SOLD_OUT,
} from '@/data/noel'
import styles from './page.module.css'

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
}

export default function BuchesDeNoel() {
    const [seasonOver, setSeasonOver] = useState(false)
    useEffect(() => { setSeasonOver(Date.now() >= SEASON_END.getTime()) }, [])
    const closed = SOLD_OUT || seasonOver

    return (
        <>
            <div className={styles.heroWrap}>
                <PageHero
                    title="Nos bûches glacées"
                    subtitle={SOLD_OUT ? 'Noël 2026, toutes vendues' : 'Noël 2026, précommandes ouvertes'}
                    backgroundImage="/images/hero-glaces.jpg"
                    compact
                />
                {!seasonOver && <Snowfall density={0.8} />}
            </div>

            {closed && (
                <p className={styles.closed} role="status">
                    {SOLD_OUT
                        ? <>Toutes nos bûches de Noël 2026 sont vendues : merci pour votre confiance ! Nos <Link href="/creations">bûchettes</Link> restent à découvrir en boutique, en stock très limité.</>
                        : 'Les précommandes de bûches pour Noël 2026 sont terminées. Merci à tous, et rendez-vous l’hiver prochain !'}
                </p>
            )}

            {/* Intro and prices */}
            <section className={`section ${styles.intro}`}>
                <div className={`container ${styles.introGrid}`}>
                    <motion.div {...reveal}>
                        <h2 className={styles.introTitle}>Quatre bûches, faites main pour vos fêtes</h2>
                        <p className={styles.introText}>
                            Confectionnées par nos petites mains, avec beaucoup d’amour, dans notre laboratoire au cœur du Champsaur.
                        </p>
                        {!closed && <p className={styles.limited}>Quantités limitées : pensez à réserver tôt.</p>}
                    </motion.div>

                    <motion.dl className={styles.prices} {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
                        {BUCHE_PRICES.map((p) => (
                            <div key={p.serves} className={styles.price}>
                                <dt>{p.serves} personnes</dt>
                                <dd>{p.price}&nbsp;€</dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>
            </section>

            {/* The four logs */}
            <section className={`section ${styles.collection}`} aria-labelledby="collection-title">
                <div className="container">
                    <h2 id="collection-title" className={styles.srOnly}>Les parfums</h2>
                    <div className={styles.grid}>
                        {BUCHES.map((b, i) => (
                            <motion.article
                                key={b.id}
                                className={styles.buche}
                                {...reveal}
                                transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }}
                            >
                                <div className={styles.photo}>
                                    <Image
                                        src={b.image}
                                        alt={`Bûche glacée ${b.name}`}
                                        fill
                                        sizes="(max-width: 600px) 80vw, 260px"
                                    />
                                </div>
                                <div className={styles.bucheBody}>
                                    <h3 className={styles.bucheName}>{b.name}</h3>
                                    {b.note && <p className={styles.note}>{b.note}</p>}
                                    <ul className={styles.layers}>
                                        {b.layers.map((l) => <li key={l}>{l}</li>)}
                                    </ul>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sales closed: pickup reminder for those who reserved */}
            {closed ? (
                <section className={`section ${styles.order}`} aria-labelledby="order-title">
                    <div className="container">
                        <motion.div className={styles.orderInner} {...reveal}>
                            <h2 id="order-title" className={styles.orderTitle}>Les réservations sont closes</h2>
                            <p className={styles.closedText}>
                                Vous avez réservé ? Votre bûche vous attend :
                            </p>
                            <p className={styles.closedPickup}>
                                {BUCHE_ORDER.pickup.map((p) => (
                                    <span key={p.place} className={styles.pickup}>
                                        <strong>{p.place}</strong> : à partir du {p.from}
                                    </span>
                                ))}
                            </p>
                            <div className={styles.actions}>
                                <Link href="/creations" className="btn btn--accent btn--lg">Voir nos bûchettes</Link>
                            </div>
                            <p className={styles.questions}>
                                Une question ? <Link href="/contact">Contactez-nous</Link>, nous vous répondons avec plaisir.
                            </p>
                        </motion.div>
                    </div>
                </section>
            ) : (
                <section className={`section ${styles.order}`} aria-labelledby="order-title">
                    <div className="container">
                        <motion.div className={styles.orderInner} {...reveal}>
                            <h2 id="order-title" className={styles.orderTitle}>Réserver votre bûche</h2>

                            <ol className={styles.steps}>
                                <li>
                                    <h3>Choisissez</h3>
                                    <p>Le parfum et la taille : 4&nbsp;personnes ({BUCHE_PRICES[0].price}&nbsp;€) ou 6&nbsp;personnes ({BUCHE_PRICES[1].price}&nbsp;€).</p>
                                </li>
                                <li>
                                    <h3>Écrivez-nous</h3>
                                    <p>Par SMS au {BUCHE_ORDER.sms} ou par email à {BUCHE_ORDER.email}, en indiquant la date et le lieu de retrait.</p>
                                </li>
                                <li>
                                    <h3>Venez la chercher</h3>
                                    <p>
                                        {BUCHE_ORDER.pickup.map((p) => (
                                            <span key={p.place} className={styles.pickup}>
                                                <strong>{p.place}</strong> : à partir du {p.from}
                                            </span>
                                        ))}
                                    </p>
                                </li>
                            </ol>

                            <div className={styles.actions}>
                                <a href={ORDER_SMS_HREF} className="btn btn--accent btn--lg">
                                    <MessageSquare size={18} aria-hidden="true" />
                                    Réserver par SMS
                                </a>
                                <a href={ORDER_MAIL_HREF} className="btn btn--outline-light btn--lg">
                                    <Mail size={18} aria-hidden="true" />
                                    Réserver par email
                                </a>
                            </div>

                            <p className={styles.questions}>
                                Une question ? <Link href="/contact">Contactez-nous</Link>, nous vous répondons avec plaisir.
                            </p>
                        </motion.div>
                    </div>
                </section>
            )}
        </>
    )
}
