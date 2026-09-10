import Image from "next/image";
import { Crest, Icon } from "@/components/icons";
import { ThresholdLink } from "@/components/threshold-link";
import { DoorArt } from "@/components/door-art";
import { teachings } from "@/components/teachings";

export default function Home() {
  return (
    <main className="sanctuary" id="top">
      <a href="#teachings" className="skip-link">
        Перейти к учениям
      </a>
      <header className="site-header page-width">
        <a href="#top" className="brand" aria-label="Гето — начало">
          <Crest />
          <span className="brand-name">
            ГЕТО<span>ВНУТРЕННИЙ КРУГ</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href="#philosophy">Философия</a>
          <a href="#teachings">Учения</a>
          <ThresholdLink href="/chat">Личный диалог</ThresholdLink>
        </nav>
        <ThresholdLink href="/chat" className="header-entry">
          Войти в круг
          <Icon name="arrow" size={14} />
        </ThresholdLink>
      </header>

      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            ДЛЯ ТЕХ, КТО ВИДИТ БОЛЬШЕ
          </p>
          <h1 id="hero-title">
            Не каждому
            <br />
            <em>дано видеть.</em>
          </h1>
          <p className="hero-description">
            Мир принадлежит не всем.
            <br />
            Лишь тем, кто способен понять его природу.
          </p>
          <a href="#teachings" className="threshold-button">
            Переступить порог
            <Icon name="arrow-right" size={18} />
          </a>
          <div className="invitation-note">
            <span />
            Приглашение не бывает случайным.
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="art-number">特級呪詛師</span>
          <Image
            src="/art/geto.svg"
            alt=""
            width={760}
            height={900}
            priority
            unoptimized
            className="geto-portrait"
          />
          <div className="portrait-caption">
            <span>夏油 傑</span>
            <span>СУГУРУ ГЕТО</span>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#teachings" className="scroll-cue">
            <span className="scroll-line" />
            НИЖЕ — ТВОЙ ВЫБОР
          </a>
          <span className="silence">
            <Icon name="volume" size={13} />
            Здесь ценят тишину
          </span>
          <span className="hero-index">
            序章 <span>—</span> 00
          </span>
        </div>
      </section>

      <section
        className="teachings-section page-width"
        id="teachings"
        aria-labelledby="teachings-title"
      >
        <div className="section-kicker">
          <span>01 / ЗАКРЫТЫЕ УЧЕНИЯ</span>
          <span>ЗНАНИЕ ТРЕБУЕТ ВЫБОРА</span>
        </div>
        <div className="section-heading">
          <h2 id="teachings-title">
            Не уроки.
            <br />
            <em>Точки невозврата.</em>
          </h2>
          <p>
            Некоторые двери открываются лишь однажды.
            <br />
            Реши, к чему ты готов.
          </p>
        </div>
        <div className="doors">
          {teachings.map((teaching) => (
            <ThresholdLink
              key={teaching.id}
              href={`/chat?path=${teaching.id}`}
              className={`door door-${teaching.art}`}
              label={`${teaching.name.replace("\n", " ")} — открыть диалог с Гето`}
            >
              <div className="door-top">
                <span>ПОРОГ {teaching.number}</span>
                <span className="door-japanese" lang="ja">
                  {teaching.japanese}
                </span>
              </div>
              <div className="door-art">
                <DoorArt kind={teaching.art} />
              </div>
              <div className="door-copy">
                <span className="door-category">{teaching.category}</span>
                <h3>{teaching.name}</h3>
                <p>{teaching.note}</p>
              </div>
              <div className="door-bottom">
                <span>Войти в диалог</span>
                <Icon name="arrow" size={18} />
              </div>
            </ThresholdLink>
          ))}
        </div>
        <div className="doors-footnote">
          <Icon name="lock" size={12} />
          <span>Доступ начинается с разговора. Не с оплаты.</span>
        </div>
      </section>

      <section
        className="philosophy page-width"
        id="philosophy"
        aria-labelledby="philosophy-title"
      >
        <div className="philosophy-symbol">
          <Crest size={84} />
        </div>
        <div>
          <p className="eyebrow">02 / ФИЛОСОФИЯ КРУГА</p>
          <h2 id="philosophy-title">
            «Сила — не дар.
            <br />
            <em>Это способность сделать выбор.»</em>
          </h2>
          <p className="quote-attribution">
            <span />
            СУГУРУ ГЕТО
          </p>
        </div>
        <span className="philosophy-kanji" aria-hidden="true">
          信念
        </span>
      </section>

      <footer className="site-footer page-width">
        <a href="#top" className="footer-brand">
          <Crest size={24} />
          <span>
            ГЕТО<span className="footer-divider">/</span>ВНУТРЕННИЙ КРУГ
          </span>
        </a>
        <span className="footer-note">
          Неофициальный художественный проект.
        </span>
        <ThresholdLink href="/chat" className="footer-link">
          Он уже знает, что ты здесь.
          <Icon name="arrow" size={13} />
        </ThresholdLink>
      </footer>
    </main>
  );
}
