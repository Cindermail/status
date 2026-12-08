import Link from 'next/link'
import { pageConfig } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

export default function Header({ style }: { style?: React.CSSProperties }) {
  const { t } = useTranslation('common')
  const links = [{ label: t('Incidents'), link: '/incidents' }, ...(pageConfig.links || [])]

  return (
    <header className="cm-wrap cm-header" style={style}>
      <Link className="cm-brand" href="/">
        <img src={pageConfig.logo} alt="" />
        {pageConfig.title}
      </Link>
      <nav className="cm-links">
        {links.map((link) => (
          <a key={link.link} href={link.link} target={link.link.startsWith('/') ? undefined : '_blank'} rel="noopener">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
