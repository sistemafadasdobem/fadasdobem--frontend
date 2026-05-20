import Image from 'next/image';
import Link from 'next/link';
import styles from './SiteFooter.module.css';

const SOCIAL = ['whatsapp', 'instagram', 'youtube', 'tiktok', 'pinterest'];

const FOOTER_LINKS = [
  { label: 'Como se consultar', href: '#' },
  { label: 'Preços', href: '#' },
  { label: 'FAQ', href: '#' },
  { label: 'Termos', href: '#' },
  { label: 'Privacidade', href: '#' },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.desktop}>
        <div className={styles.inner}>
          <div className={styles.col}>
            <div className={styles.colTitle}>
              Fale com as Fadas<span className={styles.underline} />
            </div>
            <p className={styles.line}>💬 Suporte via Chat</p>
            <p className={styles.line}>📱 WhatsApp: (11) 91308-9469</p>
            <p className={styles.line}>📞 (11) 2626-7145</p>
            <p className={styles.line}>✉️ contato@fadasdobem.com.br</p>
          </div>
          <div className={styles.col}>
            <div className={styles.colTitle}>
              Caminhos<span className={styles.underline} />
            </div>
            <Link href="#" className={styles.link}>
              Tarólogas
            </Link>
            <Link href="#" className={styles.link}>
              Oráculos
            </Link>
            <Link href="#" className={styles.link}>
              Tiragens
            </Link>
            <Link href="#" className={styles.link}>
              Blog
            </Link>
            <Link href="#" className={styles.link}>
              Avaliações
            </Link>
          </div>
          <div className={styles.col}>
            <div className={styles.colTitle}>
              Mapa do Fadas<span className={styles.underline} />
            </div>
            <Link href="#" className={styles.link}>
              Como se consultar
            </Link>
            <Link href="#" className={styles.link}>
              Preços
            </Link>
            <Link href="#" className={styles.link}>
              FAQ
            </Link>
            <Link href="#" className={styles.link}>
              Privacidade
            </Link>
            <Link href="#" className={styles.link}>
              Termos
            </Link>
          </div>
          <div className={styles.col}>
            <div className={styles.colTitle}>
              Nossas tarólogas<span className={styles.underline} />
            </div>
            <div className={styles.avatarGrid}>
              {['F', 'M', 'L', 'A', 'C', 'R'].map((c) => (
                <span key={c} className={styles.footerAvatar}>
                  {c}
                  <span className={styles.footerLive} />
                </span>
              ))}
            </div>
            <div className={styles.social}>
              {SOCIAL.map((b) => (
                <Link key={b} href="#" className={styles.socialBtn} aria-label={b}>
                  <Image
                    src={`/assets/brand/${b}.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className={styles.socialIcon}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <span className={styles.star}>✦</span>
          <span>© 2026 Fadas do Bem · Feito com cuidado em São Paulo</span>
        </div>
      </div>

      <div className={styles.mobile}>
        <div className={styles.mobileBrand}>
          Fadas<span>.</span>
        </div>

        <div className={styles.mobileCta}>
          <span className={styles.mobileCtaStatus}>
            <span className={styles.mobileDot} aria-hidden="true" />
            8 tarólogas online
          </span>
          <div className={styles.mobileAvatars}>
            {['F', 'M', 'L', 'A'].map((c) => (
              <span key={c} className={styles.avMini}>
                {c}
              </span>
            ))}
          </div>
          <button type="button" className={styles.mobileCtaBtn}>
            Consultar agora →
          </button>
        </div>

        <div className={styles.mobileDivider}>
          <span>✦</span>
        </div>

        <div className={styles.mobileLinks}>
          {FOOTER_LINKS.map((link, i) => (
            <span key={link.label}>
              {i > 0 ? <span className={styles.mobileSep}>·</span> : null}
              <Link href={link.href}>{link.label}</Link>
            </span>
          ))}
        </div>

        <div className={styles.mobileContact}>
          <Link href="#" className={styles.mobileContactBtn}>
            Chat
          </Link>
          <Link href="#" className={styles.mobileContactBtn}>
            WhatsApp
          </Link>
          <Link href="#" className={styles.mobileContactBtn}>
            E-mail
          </Link>
        </div>

        <div className={styles.mobileSocial}>
          {SOCIAL.slice(0, 4).map((b) => (
            <Link key={b} href="#" className={styles.mobileSocialBtn} aria-label={b}>
              <Image src={`/assets/brand/${b}.svg`} alt="" width={14} height={14} />
            </Link>
          ))}
        </div>

        <div className={styles.mobileBottom}>
          <p>
            © 2026 Fadas do Bem
            <br />
            CNPJ 05.525.956/0001-20
          </p>
        </div>
      </div>
    </footer>
  );
}
