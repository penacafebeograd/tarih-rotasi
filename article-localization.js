import {worldEnglish} from './world-articles-en';
import {turkicEnglish} from './turkic-articles-en';
import {republicEnglish} from './republic-articles-en';

const english = {...turkicEnglish, ...republicEnglish, ...worldEnglish};
const sourcePublishers = {
  'atam.gov.tr':'Atatürk Research Center', 'ataturkansiklopedisi.gov.tr':'Atatürk Encyclopedia',
  'tbmm.gov.tr':'Grand National Assembly of Türkiye', 'ysk.gov.tr':'Supreme Election Council of Türkiye',
  'islamansiklopedisi.org.tr':'TDV Encyclopedia of Islam', 'mfa.gov.tr':'Ministry of Foreign Affairs of Türkiye',
  'ktb.gov.tr':'Ministry of Culture and Tourism of Türkiye', 'ata.msb.gov.tr':'Ministry of National Defense of Türkiye',
  'dergipark.org.tr':'DergiPark', 'whc.unesco.org':'UNESCO World Heritage Center', 'metmuseum.org':'Metropolitan Museum of Art',
  'tepapa.govt.nz':'Museum of New Zealand Te Papa Tongarewa', 'archives.gov':'U.S. National Archives',
  'history.state.gov':'U.S. Office of the Historian', 'nationalarchives.gov.uk':'The National Archives',
  'nature.com':'Nature', 'doi.org':'Research article', 'cambridge.org':'Cambridge University Press',
  'un.org':'United Nations', 'nih.gov':'U.S. National Library of Medicine', 'army.mil':'U.S. Army',
  'usgs.gov':'U.S. Geological Survey', 'ttk.gov.tr':'Turkish Historical Society',
  'uaf.edu':'Alaska Native Language Center', 'sciencemuseum.org.uk':'Science Museum',
  'iwm.org.uk':'Imperial War Museums', 'ushmm.org':'U.S. Holocaust Memorial Museum',
  'slavevoyages.org':'SlaveVoyages', 'princeton.edu':'Princeton University Art Museum',
};

export function localizeSource([label, url], language) {
  if (!url || language !== 'en') return [label, url];
  const hostname = (url.match(/^https?:\/\/([^/:?#]+)/i)?.[1] || '').replace(/^www\./, '');
  const domain = Object.keys(sourcePublishers).find(key => hostname === key || hostname.endsWith('.' + key));
  const publisher = domain ? sourcePublishers[domain] : hostname;
  return [publisher + ' · Read source', url];
}

export function localizeTopicTitle(title, language) {
  return language === 'en' ? (english[title]?.[0] || title) : title;
}

export function localizeArticle(title, original, language) {
  if (language !== 'en' || !english[title] || !original) return original;
  const [, years, introduction, ...sections] = english[title];
  return {
    years, introduction, localized: true,
    sections: sections.map(([heading, body], index) => {
      const source = original.sections?.[index]?.[2];
      return [heading, body, source && localizeSource(source, language)];
    }),
    sources: (original.sources || []).filter(source => source?.[1]).map(source => localizeSource(source, language)),
  };
}
