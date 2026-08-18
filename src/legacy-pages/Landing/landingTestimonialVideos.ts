/**
 * Bitiruvchilar fikr va natijalari — YouTube pleylistlaridagi barcha videolar.
 * Playlistlar:
 * - https://www.youtube.com/playlist?list=PL50GpPWEeykMiTFRdidGSf_y-RjudkDX1
 * - https://www.youtube.com/playlist?list=PLBboPzr8y3VI
 *
 * Pleylistga yangi video qo‘shilsa: `yt-dlp --flat-playlist --print "%(id)s\t%(title)s" "<playlist-url>"`
 */
export const LANDING_TESTIMONIAL_VIDEOS = [
  {
    youtubeId: 'uetmqdpZoxE',
    title: 'Muvaffaqiyatli qizlarimizdan eng chiroyli fikrlar',
  },
  {
    youtubeId: 'l8ipYXyLKQ8',
    title: "Ilovamiz orqali oddiy uy bekalikdan tadbirkorlikkacha yetgan bitiruvchimiz",
  },
  {
    youtubeId: 't2rDozqZEzM',
    title: 'Kurslarimizni bitirib, shaxsiy brendiga asos solgan foydalanuvchimiz',
  },
  {
    youtubeId: 'e-Fyv4na8JA',
    title: 'Kurslarimiz orqali shaxsiy rivojlanishga erishgan bitiruvchimiz',
  },
  {
    youtubeId: 'djpiz9M8Awg',
    title: '15 tadan ortiq kurslar bitiruvchisi',
  },
  {
    youtubeId: 'zD_tIV7w_sk',
    title: 'Qizlarimizning natijalari!',
  },
  {
    youtubeId: '-4VaxrLyypg',
    title: 'Qizlar akademiyasi mobil ilovasini yuklab oling',
  },
  {
    youtubeId: 'R07-c14xbDU',
    title: 'Qandolatchilik kursining natijasi 😍',
  },
  {
    youtubeId: 's_azltOFGeU',
    title: 'Platformamiz orqali daromadga chiqqan qiz 😍',
  },
  {
    youtubeId: 'lEQyc92BZ3k',
    title: 'Fashion kursiga marhamat!',
  },
  {
    youtubeId: '8QxKUa-x3tA',
    title: 'Xalqaro grantlar kursida o‘qing va shunday natijalarga ega bo‘ling',
  },
  {
    youtubeId: 'tV4oakvLmR0',
    title: '30 mln pulingizni tejab qoling!',
  },
  {
    youtubeId: 'Bh1zjhHiHBs',
    title: 'Atelye ochish kursidan natija!',
  },
] as const;
