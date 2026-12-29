/**
 * Landing rasmlari.
 * Hero slideshow: `/public/lending_images/teacher-*.jpg`
 * Trust avatarlar: `/public/assets/landing/trust-student-*.jpg`
 * Qolgan ikonalar/sotsial SVG — `/public/assets/landing/`.
 */

const HERO_SLIDE_COUNT = 22;

const teacherImagePath = (index1Based: number) =>
  `/lending_images/teacher-${index1Based}.jpg`;

const heroSlides = Array.from({ length: HERO_SLIDE_COUNT }, (_, i) =>
  teacherImagePath(i + 1),
);

export const LANDING_ASSETS = {
  heroMain: '/assets/landing/hero-main.jpg',
  heroSlides,
  trustStudents: [1, 2, 3, 4, 5].map((n) => `/assets/landing/trust-student-${n}.jpg`),
  statsDivider: '/assets/landing/stats-divider.png',
  iconArrowRight: '/assets/landing/icon-arrow-right.svg',
  iconArrowSmall: '/assets/landing/icon-arrow-small.svg',
  iconCourseIt: '/assets/landing/icon-course-it.svg',
  iconCourseBusiness: '/assets/landing/icon-course-business.svg',
  iconCourseCraft: '/assets/landing/icon-course-craft.svg',
  iconCourseHealth: '/assets/landing/icon-course-health.svg',
  teamHeadingIcon: '/assets/landing/team-heading-icon.svg',
  socialYoutube: '/assets/landing/social-youtube.png',
  socialInstagram: '/assets/landing/social-instagram.png',
  socialTelegram: '/assets/landing/social-telegram.png',
  socialLinkedin: '/assets/landing/social-linkedin.png',
  ctaArrow: '/assets/landing/cta-arrow.svg',
  voiceOfRise: {
    ramka: '/assets/landing/voice-of-rise/ramka.jpg',
    keysUstida: '/assets/landing/voice-of-rise/keys-ustida.jpg',
    jamoaviyIsh: '/assets/landing/voice-of-rise/jamoaviy-ish.jpg',
    hamtashkilotchilar: '/assets/landing/voice-of-rise/hamtashkilotchilar.jpg',
    taqdirlash: '/assets/landing/voice-of-rise/taqdirlash.jpg',
    sovgalar: '/assets/landing/voice-of-rise/sovgalar.jpg',
    tanaffus: '/assets/landing/voice-of-rise/tanaffus.jpg',
  },
} as const;
