import React from 'react';
import { FadeUp } from './MotionPrimitives';
import { LANDING_ASSETS } from '../landingAssets';
import './voiceOfRise.css';

type EventPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const photos = LANDING_ASSETS.voiceOfRise;

/** Har bir qator ichida rasmlar kesilmaydi: kengligi o‘z nisbatiga qarab taqsimlanadi. */
const PHOTO_ROWS: EventPhoto[][] = [
  [
    {
      src: photos.keysUstida,
      width: 1100,
      height: 990,
      alt: "Qizil qog'oz toj kiygan ikki ishtirokchi noutbukda ishlamoqda",
      caption: 'Keys ustida ish',
    },
    {
      src: photos.jamoaviyIsh,
      width: 1000,
      height: 1088,
      alt: 'Uch ishtirokchi noutbuk oldida kulib, birga ishlamoqda',
      caption: 'Jamoaviy ish',
    },
    {
      src: photos.hamtashkilotchilar,
      width: 1100,
      height: 838,
      alt: 'Ikki hamtashkilotchi Voice of Rise yozuvli foto ramkani ushlab turibdi',
      caption: 'Tanlov hamtashkilotchilari',
    },
  ],
  [
    {
      src: photos.taqdirlash,
      width: 1400,
      height: 788,
      alt: "Sertifikat va sovg'a sumkalarini ushlagan ishtirokchilar bir qatorda turibdi",
      caption: 'Taqdirlash marosimi',
    },
    {
      src: photos.sovgalar,
      width: 1100,
      height: 1010,
      alt: 'Stol ustiga terilgan "Qizlaaaaar" yozuvli pushti sumkalar',
      caption: "Qizlar Akademiyasi sovg'alari",
    },
    {
      src: photos.tanaffus,
      width: 1000,
      height: 932,
      alt: 'Pushti dasturxon ustidagi sendvichlar',
      caption: 'Tanaffus',
    },
  ],
];

export const VoiceOfRiseSection: React.FC = () => (
  <section className="vor-section" id="voice-of-rise" aria-labelledby="vor-title">
    <div className="landing-container">
      <FadeUp className="vor-intro">
        <div className="vor-intro-copy">
          <h2 className="vor-title" id="vor-title">
            VOICE OF RISE biznes keyslar tanlovida hamkor bo'ldik
          </h2>
          <p className="vor-lead">
            Ishtirokchilar Qizlar Akademiyasi platformasi oldida turgan real vazifani yechib, o'z
            biznes strategiyalarini taqdim etishdi.
          </p>
          <dl className="vor-facts">
            <div>
              <dt>Sana</dt>
              <dd>6-dekabr</dd>
            </div>
            <div>
              <dt>Joy</dt>
              <dd>Toshkent</dd>
            </div>
            <div>
              <dt>Bizning rolimiz</dt>
              <dd>Hamkor</dd>
            </div>
          </dl>
        </div>
        <img
          className="vor-lead-photo"
          src={photos.ramka}
          width={1500}
          height={1125}
          loading="lazy"
          decoding="async"
          alt="Uch ishtirokchi qizil toj kiyib, Voice of Rise foto ramkasi ichida jilmayib turibdi"
        />
      </FadeUp>

      <div className="vor-case">
        <div>
          <h3 className="vor-case-label">Ishtirokchilar yechgan keys</h3>
          <p className="vor-case-question">
            Platformada foydalanuvchilar faolligini qanday oshirish va ularni qanday saqlab qolish
            mumkin?
          </p>
        </div>
        <div className="vor-case-notes">
          <p>
            G'olib jamoalarga Qizlar Akademiyasi nomidan maxsus sovg'alar topshirdik.
          </p>
          <p>
            Tanlov yosh qizlarning liderlik, tanqidiy fikrlash va strategik qarorlar qabul qilish
            ko'nikmalarini rivojlantirishga xizmat qildi.
          </p>
        </div>
      </div>

      <div className="vor-gallery">
        {PHOTO_ROWS.map((row) => (
          <div className="vor-row" key={row[0].src}>
            {row.map((photo) => (
              <figure
                className="vor-photo"
                key={photo.src}
                style={{ '--ratio': photo.width / photo.height } as React.CSSProperties}
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>

      <p className="vor-thanks">
        Barcha tashkilotchilar, ishtirokchilar va hamkorlarga minnatdorchilik bildiramiz.
      </p>
    </div>
  </section>
);
