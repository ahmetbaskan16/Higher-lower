/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Player } from './types';

export function getProxyImageUrl(url: string, width = 450, height = 450): string {
  if (!url) return '';
  if (url.includes('wikimedia.org') || url.includes('unsplash.com')) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=${width}&h=${height}&fit=cover&a=top`;
  }
  return url;
}

export const PLAYERS_DB: Player[] = [
  {
    id: 'erling-haaland',
    name: 'Erling Haaland',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Erling_Haaland_2023.jpg',
    marketValue: 180, // million euro
    rating: 91,
    goals: 282,
    age: 23,
    club: 'Manchester City',
    nationality: 'Norveç',
    position: 'Santrafor'
  },
  {
    id: 'kylian-mbappe',
    name: 'Kylian Mbappé',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Kylian_Mbapp%C3%A9_2022_%28cropped%29.jpg',
    marketValue: 180,
    rating: 91,
    goals: 334,
    age: 25,
    club: 'Real Madrid',
    nationality: 'Fransa',
    position: 'Sol Kanat'
  },
  {
    id: 'jude-bellingham',
    name: 'Jude Bellingham',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Jude_Bellingham_2024.jpg',
    marketValue: 180,
    rating: 88,
    goals: 62,
    age: 20,
    club: 'Real Madrid',
    nationality: 'İngiltere',
    position: 'Orta Saha'
  },
  {
    id: 'vinicius-junior',
    name: 'Vinícius Júnior',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Vinicius_Junior_2021.jpg',
    marketValue: 180,
    rating: 89,
    goals: 98,
    age: 23,
    club: 'Real Madrid',
    nationality: 'Brezilya',
    position: 'Sol Kanat'
  },
  {
    id: 'phil-foden',
    name: 'Phil Foden',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Phil_Foden_2024_%28cropped%29.jpg',
    marketValue: 150,
    rating: 88,
    goals: 87,
    age: 24,
    club: 'Manchester City',
    nationality: 'İngiltere',
    position: 'Sağ Kanat'
  },
  {
    id: 'bukayo-saka',
    name: 'Bukayo Saka',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Bukayo_Saka_2021_%28cropped%29.jpg',
    marketValue: 140,
    rating: 86,
    goals: 68,
    age: 22,
    club: 'Arsenal',
    nationality: 'İngiltere',
    position: 'Sağ Kanat'
  },
  {
    id: 'florian-wirtz',
    name: 'Florian Wirtz',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Florian_Wirtz_2023.jpg',
    marketValue: 130,
    rating: 87,
    goals: 47,
    age: 21,
    club: 'Bayer Leverkusen',
    nationality: 'Almanya',
    position: 'Asistçi'
  },
  {
    id: 'lamine-yamal',
    name: 'Lamine Yamal',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Spain_vs._Georgia_2024-06-30-221_%28cropped%29.jpg',
    marketValue: 120,
    rating: 81,
    goals: 14,
    age: 16,
    club: 'Barcelona',
    nationality: 'İspanya',
    position: 'Sağ Kanat'
  },
  {
    id: 'rodri',
    name: 'Rodri',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Rodri_2020_%28cropped%29.jpg',
    marketValue: 120,
    rating: 89,
    goals: 31,
    age: 27,
    club: 'Manchester City',
    nationality: 'İspanya',
    position: 'Ön Libero'
  },
  {
    id: 'declan-rice',
    name: 'Declan Rice',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/West_Ham_v_Arsenal%2C_11_Feb_2024_%281%29_%28cropped%29.jpg',
    marketValue: 120,
    rating: 85,
    goals: 28,
    age: 25,
    club: 'Arsenal',
    nationality: 'İngiltere',
    position: 'Orta Saha'
  },
  {
    id: 'harry-kane',
    name: 'Harry Kane',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Harry_Kane_2024.jpg',
    marketValue: 110,
    rating: 90,
    goals: 420,
    age: 30,
    club: 'Bayern Münih',
    nationality: 'İngiltere',
    position: 'Santrafor'
  },
  {
    id: 'jamal-musiala',
    name: 'Jamal Musiala',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Jamal_Musiala_2022_%28cropped%29.jpg',
    marketValue: 110,
    rating: 86,
    goals: 51,
    age: 21,
    club: 'Bayern Münih',
    nationality: 'Almanya',
    position: 'Orta Saha'
  },
  {
    id: 'martin-odegaard',
    name: 'Martin Ødegaard',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/West_Ham_v_Arsenal%2C_11_Feb_2024_%2814%29_%28cropped%29.jpg',
    marketValue: 110,
    rating: 87,
    goals: 58,
    age: 25,
    club: 'Arsenal',
    nationality: 'Norveç',
    position: 'Oyun Kurucu'
  },
  {
    id: 'victor-osimhen',
    name: 'Victor Osimhen',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Victor_Osimhen_2023_%28cropped%29.jpg',
    marketValue: 100,
    rating: 88,
    goals: 125,
    age: 25,
    club: 'Galatasaray',
    nationality: 'Nijerya',
    position: 'Santrafor'
  },
  {
    id: 'federico-valverde',
    name: 'Federico Valverde',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Fede_Valverde_2022_%28cropped%29.jpg',
    marketValue: 120,
    rating: 88,
    goals: 38,
    age: 25,
    club: 'Real Madrid',
    nationality: 'Uruguay',
    position: 'Orta Saha'
  },
  {
    id: 'eduardo-camavinga',
    name: 'Eduardo Camavinga',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Eduardo_Camavinga_2021_%28cropped%29.jpg',
    marketValue: 100,
    rating: 82,
    goals: 9,
    age: 21,
    club: 'Real Madrid',
    nationality: 'Fransa',
    position: 'Orta Saha'
  },
  {
    id: 'rafael-leao',
    name: 'Rafael Leão',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Rafael_Le%C3%A3o_2021_%28cropped%29.jpg',
    marketValue: 90,
    rating: 86,
    goals: 64,
    age: 24,
    club: 'Milan',
    nationality: 'Portekiz',
    position: 'Sol Kanat'
  },
  {
    id: 'gavi',
    name: 'Gavi',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Gavi_2021_%28cropped%29.jpg',
    marketValue: 90,
    rating: 83,
    goals: 9,
    age: 19,
    club: 'Barcelona',
    nationality: 'İspanya',
    position: 'Orta Saha'
  },
  {
    id: 'pedri',
    name: 'Pedri',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Pedri_2021_%28cropped%29.jpg',
    marketValue: 80,
    rating: 86,
    goals: 18,
    age: 21,
    club: 'Barcelona',
    nationality: 'İspanya',
    position: 'Orta Saha'
  },
  {
    id: 'khvicha-kvaratskhelia',
    name: 'Khvicha Kvaratskhelia',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Khvicha_Kvaratskhelia_2022.jpg',
    marketValue: 80,
    rating: 86,
    goals: 42,
    age: 23,
    club: 'Napoli',
    nationality: 'Gürcistan',
    position: 'Sol Kanat'
  },
  {
    id: 'ruben-dias',
    name: 'Rúben Dias',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/36/R%C3%BAben_Dias_2022.jpg',
    marketValue: 80,
    rating: 89,
    goals: 14,
    age: 27,
    club: 'Manchester City',
    nationality: 'Portekiz',
    position: 'Stoper'
  },
  {
    id: 'william-saliba',
    name: 'William Saliba',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Arsenal_against_Aston_Villa_2024_%284%29_%28cropped%29.jpg',
    marketValue: 80,
    rating: 83,
    goals: 5,
    age: 23,
    club: 'Arsenal',
    nationality: 'Fransa',
    position: 'Stoper'
  },
  {
    id: 'bruno-fernandes',
    name: 'Bruno Fernandes',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Bruno_Fernandes_2021_%28cropped%29.jpg',
    marketValue: 70,
    rating: 88,
    goals: 172,
    age: 29,
    club: 'Manchester United',
    nationality: 'Portekiz',
    position: 'Ofansif Orta Saha'
  },
  {
    id: 'bernardo-silva',
    name: 'Bernardo Silva',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Bernardo_Silva_2021_%28cropped%29.jpg',
    marketValue: 70,
    rating: 88,
    goals: 98,
    age: 29,
    club: 'Manchester City',
    nationality: 'Portekiz',
    position: 'Orta Saha'
  },
  {
    id: 'mohamed-salah',
    name: 'Mohamed Salah',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Mohamed_Salah_2018.jpg',
    marketValue: 65,
    rating: 89,
    goals: 312,
    age: 32,
    club: 'Liverpool',
    nationality: 'Mısır',
    position: 'Sağ Kanat'
  },
  {
    id: 'kevin-de-bruyne',
    name: 'Kevin De Bruyne',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Kevin_De_Bruyne_2018.jpg',
    marketValue: 60,
    rating: 91,
    goals: 148,
    age: 32,
    club: 'Manchester City',
    nationality: 'Belçika',
    position: 'Oyun Kurucu'
  },
  {
    id: 'marcus-rashford',
    name: 'Marcus Rashford',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Marcus_Rashford_at_Old_Trafford_%28cropped%29.jpg',
    marketValue: 60,
    rating: 85,
    goals: 135,
    age: 26,
    club: 'Manchester United',
    nationality: 'İngiltere',
    position: 'Sol Kanat'
  },
  {
    id: 'heung-min-son',
    name: 'Heung-min Son',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Son_Heung-min_2022.jpg',
    marketValue: 45,
    rating: 87,
    goals: 218,
    age: 31,
    club: 'Tottenham Hotspur',
    nationality: 'Güney Kore',
    position: 'Sol Kanat'
  },
  {
    id: 'neymar-jr',
    name: 'Neymar Jr',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Neymar_Jr_Al_Hilal_crop.jpg',
    marketValue: 45,
    rating: 89,
    goals: 436,
    age: 32,
    club: 'Al Hilal',
    nationality: 'Brezilya',
    position: 'Oyun Kurucu'
  },
  {
    id: 'lionel-messi',
    name: 'Lionel Messi',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg',
    marketValue: 30,
    rating: 90,
    goals: 838,
    age: 36,
    club: 'Inter Miami',
    nationality: 'Arjantin',
    position: 'Oyun Kurucu'
  },
  {
    id: 'antoine-griezmann',
    name: 'Antoine Griezmann',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/France_vs._Canada-224_%28cropped%29.jpg',
    marketValue: 25,
    rating: 88,
    goals: 268,
    age: 33,
    club: 'Atletico Madrid',
    nationality: 'Fransa',
    position: 'Gezici Forvet'
  },
  {
    id: 'cristiano-ronaldo',
    name: 'Cristiano Ronaldo',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Al_Fateh_FC_on_3_February_2023_%28cropped%29.jpg',
    marketValue: 15,
    rating: 86,
    goals: 895,
    age: 39,
    club: 'Al Nassr',
    nationality: 'Portekiz',
    position: 'Santrafor'
  },
  {
    id: 'robert-lewandowski',
    name: 'Robert Lewandowski',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Robert_Lewandowski_2022_%28cropped%29.jpg',
    marketValue: 15,
    rating: 90,
    goals: 654,
    age: 35,
    club: 'Barcelona',
    nationality: 'Polonya',
    position: 'Santrafor'
  },
  {
    id: 'mauro-icardi',
    name: 'Mauro Icardi',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Mauro_Icardi_2019_%28cropped%29.jpg',
    marketValue: 18,
    rating: 83,
    goals: 240,
    age: 31,
    club: 'Galatasaray',
    nationality: 'Arjantin',
    position: 'Santrafor'
  },
  {
    id: 'hakan-calhanoglu',
    name: 'Hakan Çalhanoğlu',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Hakan_%C3%87alhano%C4%9Flu_2024.jpg',
    marketValue: 45,
    rating: 85,
    goals: 122,
    age: 30,
    club: 'Inter Milan',
    nationality: 'Türkiye',
    position: 'Orta Saha'
  },
  {
    id: 'arda-guler',
    name: 'Arda Güler',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Arda_G%C3%BCler_2023_%28cropped%29.jpg',
    marketValue: 45,
    rating: 77,
    goals: 18,
    age: 19,
    club: 'Real Madrid',
    nationality: 'Türkiye',
    position: 'Ofansif Orta Saha'
  }
];

export function getRandomPair(currentCategory: string): { left: Player; right: Player } {
  const players = [...PLAYERS_DB];
  
  // Pick random left player
  const leftIndex = Math.floor(Math.random() * players.length);
  const left = players[leftIndex];
  
  // Remove left player to prevent duplicate
  players.splice(leftIndex, 1);
  
  // Filter out players with the exact same stat value (to make it interesting, though draw handles it, distinct values are funnier)
  // Let's filter players that are reasonably comparable or keep all of them
  const matches = players.filter(p => {
    const valA = getPlayerStat(left, currentCategory);
    const valB = getPlayerStat(p, currentCategory);
    return valA !== valB;
  });
  
  const pool = matches.length > 0 ? matches : players;
  const rightIndex = Math.floor(Math.random() * pool.length);
  const right = pool[rightIndex];
  
  return { left, right };
}

export function getPlayerStat(player: Player, category: string): number {
  switch (category) {
    case 'marketValue':
      return player.marketValue;
    case 'rating':
      return player.rating;
    case 'goals':
      return player.goals;
    case 'age':
      return player.age;
    default:
      return player.marketValue;
  }
}

export function formatStatValue(value: number, category: string, lang: 'tr' | 'en'): string {
  switch (category) {
    case 'marketValue':
      return `€${value}M`;
    case 'rating':
      return `${value}`;
    case 'goals':
      return lang === 'tr' ? `${value} Gol` : `${value} Goals`;
    case 'age':
      return lang === 'tr' ? `${value} Yaş` : `${value} Y/O`;
    default:
      return `${value}`;
  }
}

export function getStatLabel(category: string, lang: 'tr' | 'en'): string {
  const labels: Record<string, { tr: string; en: string }> = {
    marketValue: { tr: 'PİYASA DEĞERİ', en: 'MARKET VALUE' },
    rating: { tr: 'EA FC REYTİNGİ', en: 'EA FC RATING' },
    goals: { tr: 'TOPLAM GOL SAYISI', en: 'TOTAL GOALS' },
    age: { tr: 'YAŞ', en: 'AGE' }
  };
  return labels[category]?.[lang] || labels.marketValue[lang];
}
