'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Phone, MapPin, Mail } from 'lucide-react'
import { useLocation } from '@/context/LocationContext'
import { useTranslation } from '@/context/LanguageContext'
import styles from './Footer.module.css'
import { siteMailto } from '@/data/site'

export default function Footer() {
    const currentYear = new Date().getFullYear()
    const { currentLocation } = useLocation()
    const { t } = useTranslation()

    const quickLinks = [
        { href: '/', labelKey: 'nav.home' },
        { href: '/nos-glaces', labelKey: 'nav.flavors' },
        { href: '/creations', labelKey: 'nav.creations' },
        { href: '/nous-trouver', labelKey: 'findus.title' },
        { href: '/faq', labelKey: 'nav.faq' },
    ]

    const legalLinks = [
        { href: '/mentions-legales', labelKey: 'footer.legalMentions' },
        { href: '/politique-confidentialite', labelKey: 'footer.privacy' },
    ]

    return (
        <footer className={styles.footer}>
            <div className={styles.waveDivider} aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" focusable="false">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.waveFill} />
                </svg>
            </div>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.column}>
                        <Link href="/" className={styles.logo} aria-label="M'Ice - Accueil">
                            <Image
                                src="/images/branding/logo-transparent.png"
                                alt="M'Ice"
                                width={480}
                                height={310}
                                sizes="160px"
                                className={styles.logoImg}
                            />
                        </Link>
                        <p className={styles.description}>
                            {t('footer.description')}
                        </p>
                        <div className={styles.social}>
                            <a href="https://instagram.com/mice_glacier" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram M'Ice">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className={styles.column}>
                        <h2 className={styles.columnTitle}>{t('footer.nav')}</h2>
                        <ul className={styles.linkList}>
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.link}>
                                        {t(link.labelKey).toUpperCase()}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact — dynamic based on location */}
                    <div className={styles.column}>
                        <h2 className={styles.columnTitle}>{currentLocation.shortName.toUpperCase()}</h2>
                        <div className={styles.contactList}>
                            <div className={styles.contactItem}>
                                <MapPin size={16} className={styles.contactIcon} />
                                <span>{currentLocation.address}, {currentLocation.city}</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Phone size={16} className={styles.contactIcon} />
                                <a href={`tel:+33${currentLocation.phone.replace(/\s/g, '').slice(1)}`} className={styles.link}>{currentLocation.phone}</a>
                            </div>
                            <div className={styles.contactItem}>
                                <Mail size={16} className={styles.contactIcon} />
                                <a href={siteMailto(currentLocation.email)} className={styles.link}>{currentLocation.email}</a>
                            </div>
                        </div>
                    </div>

                    {/* Legal */}
                    <div className={styles.column}>
                        <h2 className={styles.columnTitle}>{t('footer.legal')}</h2>
                        <ul className={styles.linkList}>
                            {legalLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.link}>
                                        {t(link.labelKey).toUpperCase()}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} {t('footer.rights')}
                    </p>
                </div>
            </div>
        </footer>
    )
}
