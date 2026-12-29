import type { ArchivePlate } from '../data/reformasiArchive';
import type { Locale } from './translations';

export interface PlateLocaleOverride {
  titleEn: string;
  titleId: string;
  sloganId?: string;
  sloganEn?: string;
  descriptionId: string;
}

const CITY_ID_MAP: Record<string, string> = {
  Suliki: 'Suliki',
  'Pandan Gadang, Suliki': 'Pandan Gadang, Suliki',
  'Bukittinggi (Fort de Kock)': 'Bukittinggi (Fort de Kock)',
  'Bukittinggi (West Sumatra)': 'Bukittinggi (Sumatra Barat)',
  Haarlem: 'Haarlem',
  'Haarlem / Netherlands': 'Haarlem / Belanda',
  'Deli (East Sumatra)': 'Deli (Sumatra Timur)',
  'Medan / Deli': 'Medan / Deli',
  Semarang: 'Semarang',
  'Semarang (Central Java)': 'Semarang (Jawa Tengah)',
  'Berlin / Weimar Germany': 'Berlin / Jerman Weimar',
  Berlin: 'Berlin',
  Moscow: 'Moskow',
  'Moscow / USSR': 'Moskow / Uni Soviet',
  'Canton (Guangzhou)': 'Kanton (Guangzhou)',
  Guangzhou: 'Guangzhou (Kanton)',
  Manila: 'Manila',
  Singapore: 'Singapura',
  Bangkok: 'Bangkok',
  'Amoy (Xiamen)': 'Amoy (Xiamen)',
  Shanghai: 'Shanghai',
  'Hong Kong': 'Hong Kong',
  Penang: 'Penang',
  'Jakarta (Rawajati)': 'Jakarta (Rawajati)',
  'Bayah (Banten)': 'Bayah (Banten)',
  'Jakarta (Pegangsaan Timur 56)': 'Jakarta (Pegangsaan Timur 56)',
  Jakarta: 'Jakarta',
  'Jakarta (Batavia)': 'Jakarta (Batavia)',
  'Batavia / Java': 'Batavia / Jawa',
  Yogyakarta: 'Yogyakarta',
  'Yogyakarta / Java': 'Yogyakarta / Jawa',
  'Solo (Surakarta)': 'Solo (Surakarta)',
  'Solo (Central Java)': 'Solo (Jawa Tengah)',
  Purwokerto: 'Purwokerto',
  Madiun: 'Madiun',
  Magelang: 'Magelang',
  'Kediri (East Java)': 'Kediri (Jawa Timur)',
  'Selopanggung (Kediri)': 'Selopanggung (Kediri)',
  Surabaya: 'Surabaya',
  'Malang (East Java)': 'Malang (Jawa Timur)',
  'East Java': 'Jawa Timur',
  'Central Java': 'Jawa Tengah',
  Java: 'Jawa',
  Sumatra: 'Sumatra',
  'The Hague': 'Den Haag',
  Amsterdam: 'Amsterdam',
  Netherlands: 'Belanda',
};

const MEDIUM_ID_MAP: Record<string, string> = {
  'Archival photograph': 'Foto arsip',
  'Silver gelatin archival photograph (Public Domain)':
    'Foto arsip gelatin perak (Domain Publik)',
  'Gelatin silver archival photograph (Public Domain)':
    'Foto arsip gelatin perak (Domain Publik)',
  'Archival black-and-white negative (CC0)': 'Negatif arsip hitam-putih (CC0)',
  'Digitized pamphlet / book cover (Public Domain)':
    'Pindaian pamflet / sampul buku (Domain Publik)',
  'Printed pamphlet / book cover (Public Domain)':
    'Pamflet / sampul buku cetak (Domain Publik)',
  'Color lithograph / screenprint poster (Public Domain)':
    'Poster litografi warna / sablon (Domain Publik)',
  'Documentary photograph': 'Foto dokumenter',
  'Portrait photograph': 'Foto potret',
  'Book cover scan': 'Pindaian sampul buku',
  'Historical photograph': 'Foto sejarah',
  'Mixed media archival work': 'Karya arsip media campuran',
  'Mixed media': 'Media campuran',
};

export const PLATE_LOCALE_OVERRIDES: Record<string, PlateLocaleOverride> = {
  'tm-suliki-rumah-kelahiran': {
    titleEn: 'Birthplace of Tan Malaka — Pandan Gadang, Suliki',
    titleId: 'Rumah Kelahiran Tan Malaka — Pandan Gadang, Suliki',
    descriptionId:
      'Rumah gadang tradisional Minangkabau di Pandan Gadang, Kabupaten Lima Puluh Kota, Sumatra Barat—tempat Sutan Ibrahim (kelak Datuk Tan Malaka) lahir pada tahun 1897.',
  },
  'tm-naar-de-republiek-1925': {
    titleEn: 'Naar de Republiek Indonesia (Canton, April 1925)',
    titleId: 'Naar de Republiek Indonesia (Kanton, April 1925)',
    descriptionId:
      'Sampul pamflet bersejarah karya Tan Malaka yang diterbitkan di Kanton pada April 1925—cetak biru tertulis paling awal mengenai pembentukan Republik Indonesia yang merdeka penuh.',
  },
  'tm-madilog-cover': {
    titleEn: 'Madilog — Materialisme, Dialektika, Logika (1943)',
    titleId: 'Madilog — Materialisme, Dialektika, Logika (1943)',
    descriptionId:
      'Karya filsafat utama Tan Malaka, ditulis selama 720 jam di Rawajati, Jakarta (1942–1943) dengan nama samaran Iljas Hussein. Buku ini mengkritik cara pikir mistis dan memperkenalkan penalaran materialis serta dialektis.',
  },
  'tm-gerpolek-cover': {
    titleEn: 'Gerpolek — Gerilya, Politik, Ekonomi (1948)',
    titleId: 'Gerpolek — Gerilya, Politik, Ekonomi (1948)',
    descriptionId:
      'Risalah perang gerilya rakyat semesta karya Tan Malaka tahun 1948 yang memadukan strategi militer, kedaulatan politik, dan kemandirian ekonomi menghadapi agresi kolonial.',
  },
  'tm-philippine-courtroom-1927': {
    titleEn: 'Tan Malaka (Elias Fuentes) at Manila Court Hearing (1927)',
    titleId: 'Tan Malaka (Elias Fuentes) dalam Persidangan di Manila (1927)',
    descriptionId:
      'Foto pers bersejarah saat penangkapan dan persidangan Tan Malaka di Manila pada Agustus 1927 dengan nama samaran Elias Fuentes sebelum dideportasi ke Tiongkok.',
  },
};

export function getLocalizedCity(city: string, locale: Locale): string {
  if (locale === 'en') return city;
  return CITY_ID_MAP[city] ?? city;
}

export function getLocalizedMedium(medium: string, locale: Locale): string {
  if (locale === 'en') return medium;
  return MEDIUM_ID_MAP[medium] ?? medium;
}

export function getLocalizedRepository(repository: string, locale: Locale): string {
  if (locale === 'en') return repository;
  return repository
    .replace(/Public Domain/g, 'Domain Publik')
    .replace(/Leiden University Libraries/g, 'Perpustakaan Universitas Leiden');
}

export function getLocalizedPlate(
  plate: ArchivePlate,
  defaultPlate: ArchivePlate | undefined,
  locale: Locale
): {
  title: string;
  sloganPrimary: string;
  sloganSecondary: string | null;
  city: string;
  medium: string;
  repository: string;
  dimensions: string;
  description: string;
} {
  const override = PLATE_LOCALE_OVERRIDES[plate.id];
  const titleUnedited = !defaultPlate || plate.title === defaultPlate.title;
  const descUnedited = !defaultPlate || plate.description === defaultPlate.description;
  const city = getLocalizedCity(plate.city, locale);
  const medium = getLocalizedMedium(plate.medium, locale);
  const repository = getLocalizedRepository(plate.repository, locale);

  if (locale === 'id') {
    return {
      title: titleUnedited && override?.titleId ? override.titleId : plate.title,
      sloganPrimary: override?.sloganId ?? plate.sloganId,
      sloganSecondary: override?.sloganEn ?? plate.sloganEn,
      city,
      medium,
      repository,
      dimensions: plate.dimensions,
      description:
        descUnedited && override?.descriptionId ? override.descriptionId : plate.description,
    };
  }

  return {
    title: titleUnedited && override?.titleEn ? override.titleEn : plate.title,
    sloganPrimary: override?.sloganEn ?? plate.sloganEn,
    sloganSecondary: override?.sloganId ?? plate.sloganId,
    city,
    medium,
    repository,
    dimensions: plate.dimensions,
    description: plate.description,
  };
}
