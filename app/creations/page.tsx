"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { BUCHES_PATH, SOLD_OUT, useChristmasSeason } from '@/data/noel'
import { BUCHETTES } from '@/data/buchettes'
import PageHero from '@/components/PageHero'
import styles from './page.module.css'
import { useTranslation } from '@/context/LanguageContext'

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
}

export default function NosCreations() {
    const { t } = useTranslation()
    const christmas = useChristmasSeason()

    return (
        <div className={styles.main}>
            <PageHero
                title={t('section.creations.title')}
                subtitle={t('creations.subtitle')}
                backgroundImage="/images/hero-glaces.jpg"
                compact
            />

            <section className={`section ${styles.whiteBg}`}>
                <div className="container">
                    <div className={styles.categoryHeader}>
                        <h2 className={styles.categoryTitle}>{t('creations.buchette')}</h2>
                        <p className={styles.categoryNote}>{t('creations.buchette.inStore')}</p>
                        <p className={styles.categorySub}>{t('creations.buchette.flavors')}</p>
                    </div>

                    <motion.div className={styles.flavors} {...reveal}>
                        <h3 className={styles.flavorsTitle}>{t('creations.buchette.flavorsTitle')}</h3>
                        <p className={styles.flavorsNote}>{t('creations.buchette.likeBigLog')}</p>
                        <ul className={styles.flavorList}>
                            {BUCHETTES.map((b) => (
                                <li key={b.id} className={styles.flavorName}>{b.name}</li>
                            ))}
                        </ul>
                    </motion.div>

                    {christmas && !SOLD_OUT && (
                        <p className={styles.noelNote}>
                            {t('creations.buchette.available')}.{' '}
                            <Link href={BUCHES_PATH}>{t('creations.buchette.link')}</Link>
                        </p>
                    )}
                </div>
            </section>
        </div>
    )
}
