import {SourceGroup} from './SourceGroup';
import {dynastyForPolity} from './world-dynasties';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import Slider from '@react-native-community/slider';
import {WebView} from 'react-native-webview';
import {globeDocument} from './globe-renderer';
import {globeContext} from './globe-context';
import {contextSections, mapContext} from './map-context';
import {mapTranslation} from './map-translation';
import {usePreferences} from './preferences';
import history from './map-history.json';
import data from './globe-polities.json';
import {mapLanguage, mapTerm, placeName, polityName} from './map-labels';
import {worldMapPlaces, worldMapRoutes} from './world-history';
import {preStateSites, preStateFocus} from './early-human-history';
import {mapEnglish} from './map-context-en';

const sourceUrl = 'https://doi.org/10.1038/s41597-025-04516-9';
const licenceUrl = 'https://creativecommons.org/licenses/by/4.0/';
const naturalEarth = 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/';
export const rasterYears = [550, 570, 630, 682, 744, 840, 1040, 1071, 1453, 1517, 1683, 1699, 1878, 1913, 1923];
const years = [...new Set([...Object.keys(data.timeline), ...Object.keys(preStateSites)].map(Number))].sort((a, b) => a - b);
const frames = new Map(history.map((frame, index) => [rasterYears[index], {frame, index}]));
const globeSource = {html: globeDocument};
const englishChapters = {1000:'1000 · Karakhanids and their neighbours', 1850:'1850 · The Balkans in the Tanzimat era'};
const englishPlaces = {
  'Buhara':'The Samanid capital fell to the Karakhanids in 999. It remained a major center of settled life and Islamic learning in Transoxiana.',
  'Kaşgar':'At the western end of the Tarim Basin, Kashgar connected Central Asian cities to eastern routes. It became an eastern center of Karakhanid power and culture.',
  'Gazne':'Under Mahmud, Ghazni was a center of power linked to Khorasan and campaigns farther south. Relations with the Karakhanids involved the Samanid inheritance and competition for Khorasan.',
  'Saraybosna':'Bosnia saw strong local opposition to reform from the 1830s. In 1850–1851 Ömer Lütfi Pasha challenged provincial notables. Sarajevo was important, although governors resided at Travnik until 1851.',
  'Vidin':'Land tenure and taxes shaped the 1849–1850 uprising. Disputes between landholders and Christian cultivators concerned property, administration and communal power.',
  'Selânik':'The port connected the Ottoman Balkan interior to maritime trade. Its diverse communities and commercial networks were central to city life.',
  'İstanbul':'The government expanded its archives and yearbooks. The medical school began publishing Vekāyi-i Tıbbiyye in 1850, the year Şirket-i Hayriyye was established to operate Bosporus steam services.',
  'Mohenjo-daro':'Brick buildings, streets and drains show how water shaped the Indus city. Layout, context and associated objects help explain building use.',
  'Caral':'Monuments and ceremonial areas point to organized settlement in the Supe Valley. Exchange linked inland agriculture with seafood and other coastal resources.',
  'Roma':'Silk, spices and other goods reached Roman markets through several trade networks and many intermediaries. Producers and final buyers often never met.',
  'Tikal':'Monuments, homes and inscriptions record different parts of Classic Maya life. Tikal was one of several political centers.',
  'Timbuktu':'The city linked Saharan routes to the Niger basin. Salt, gold, grain and manuscripts moved through its markets and scholarly institutions.',
  'Kilwa Kisiwani':'Kilwa linked the East African interior with ports in Arabia, South Asia and China. Imported ceramics and local stone buildings document the exchange.',
};
const greeceSource = ['National Historical Museum · Foundation of the Modern Greek State',
  'https://nhmuseum.gr/en/permanent-exhibition/item/17187-foundation-of-the-modern-greek-state-room-10'];
const normalize = value => value.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

function Control({label, symbol, compact, onPress, styles, selected, disabled}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{selected, disabled}}
    disabled={disabled} onPress={onPress} style={({pressed}) => [
      compact || symbol ? styles.compactTarget : styles.control,
      symbol && styles.iconTarget,
      !compact && !symbol && selected && styles.active, (pressed || disabled) && styles.dimmed,
    ]}>
    <Text accessible={false} style={[styles.controlText, compact && styles.chip, symbol && styles.icon,
      compact && selected && styles.active, selected && styles.activeText]}>{symbol || label}</Text>
  </Pressable>;
}

const formatYear = (year, language) => year >= 0 ? String(year) :
  mapLanguage(language) === 'tr' ? 'MÖ ' + -year : -year + ' BCE';

const formatYearRange = (from, to, language) => {
  const start = from == null ? '' : formatYear(from, language);
  const end = to == null ? '' : formatYear(to, language);
  if (!start || !end || start === end) return start || end;
  return start + '–' + end;
};

export function WorldGlobe({initialPosition, initialYear, initialDynasty, mapModes, onYearChange, onOpenSource, onOpenRepublic, onOpenDynasty}) {
  const {colors, dark, language, t} = usePreferences();
  const styles = useMemo(() => makeStyles(colors, dark), [colors, dark]);
  const web = useRef(null);
  const pendingDynasty = useRef(initialDynasty);
  const pendingFocus = useRef(preStateFocus[initialYear] || null);
  const [index, setIndex] = useState(() => {
    const requested = initialYear ?? rasterYears[initialPosition];
    return Math.max(0, years.indexOf(requested));
  });
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [borders, setBorders] = useState(true);
  const [markers, setMarkers] = useState(true);
  const [archaeology, setArchaeology] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const year = years[index];

  const failLoad = () => {
    setReady(false);
    setPlaying(false);
    setLoadError(true);
  };
  useEffect(() => {
    if (ready || loadError) return;
    const timeout = setTimeout(() => {
      setPlaying(false);
      setLoadError(true);
    }, 15000);
    return () => clearTimeout(timeout);
  }, [ready, loadError, attempt]);

  const retry = () => {
    setLoadError(false);
    setAttempt(value => value + 1);
  };

  const chapter = globeContext[year];
  const existing = frames.get(year);
  const context = chapter || (existing && mapContext[existing.frame.year]);
  const englishContext = language === 'en' && mapEnglish[chapter ? year : existing?.frame.year];
  const displayYear = formatYear(year, language);
  const title = chapter ? (mapLanguage(language) === 'tr' ? chapter.title : englishChapters[year]) :
    existing ? mapTranslation(mapLanguage(language), existing.index, existing.frame).title : displayYear;
  const areas = useMemo(() => (data.timeline[year] || []).map(id => {
    const record = data.polities[id];
    if (record.name === 'First Hellenic Republic' && year >= 1832 && year < 1924) {
      return {...record, name: mapLanguage(language) === 'tr' ? 'Yunanistan Krallığı' : 'Kingdom of Greece',
        sourceName: 'Kingdom of Greece', sources: [greeceSource]};
    }
    return {...record, name: polityName(language, record.name), sourceName: record.name};
  }).sort((a, b) => b.area - a.area), [year, language]);
  const places = useMemo(() => (preStateSites[year] || chapter?.places || worldMapPlaces[year] || (existing?.frame.cities || []).map(([name, longitude, latitude]) =>
    ({name, coordinates: [longitude, latitude], sources: [[t('Tarih kaynağını aç'), existing.frame.source]]})))
    .map(place => ({...place, name: language === 'tr' ? place.name : (place.nameEn || placeName(language, place.name)),
      text: language === 'en' ? (place.textEn || englishPlaces[place.name] || place.text) : place.text, sourceName: place.name})),
  [chapter, existing, language, t, year]);
  const route = worldMapRoutes[year];

  function send(code) {
    web.current?.injectJavaScript(code + ';true;');
  }

  useEffect(() => {
    if (!ready) return;
    const frame = {year, dark, borders, markers, areas,
      places: places.map(({name, coordinates, archaeological}) => ({name, coordinates, archaeological,
        visible: archaeological ? archaeology : markers})), routes: existing?.frame.routes || route?.lines || []};
    send('window.setGlobeFrame(' + JSON.stringify(frame) + ',' + JSON.stringify(selected) + ')');
    if (pendingDynasty.current) {
      const {id, sourceName} = pendingDynasty.current;
      const exactIndex = sourceName ? areas.findIndex(area => area.sourceName === sourceName) : -1;
      const areaIndex = exactIndex >= 0 ? exactIndex : areas.findIndex(area => dynastyForPolity(area.sourceName) === id);
      pendingDynasty.current = null;
      if (areaIndex >= 0) {
        setSelected({kind: 'area', index: areaIndex});
        send('window.focusGlobeArea(' + areaIndex + ')');
      }
    } else if (pendingFocus.current) {
      send('window.focusGlobe(' + pendingFocus.current.join(',') + ')');
      pendingFocus.current = null;
    }
  }, [ready, year, dark, borders, markers, archaeology, areas, places, existing, route]);

  useEffect(() => {
    if (ready) send('window.setGlobeSelection(' + JSON.stringify(selected) + ')');
  }, [ready, selected]);

  const changeDate = target => {
    setSelected(null);
    setQuery('');
    const next = Math.max(0, Math.min(years.length - 1, target));
    setIndex(next);
    onYearChange(years[next]);
  };

  useEffect(() => {
    if (!playing || !ready) return;
    if (index === years.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => changeDate(index + 1), 1900);
    return () => clearTimeout(timer);
  }, [index, playing, ready]);

  const choose = (kind, itemIndex, focus = false) => {
    setPlaying(false);
    if (kind === 'area') setBorders(true);
    if (kind === 'place' && places[itemIndex].archaeological) setArchaeology(true);
    if (kind === 'place' && !places[itemIndex].archaeological) setMarkers(true);
    const hit = {kind, index:itemIndex};
    setSelected(hit);
    if (focus && kind === 'place') send('window.focusGlobe(' + [...places[itemIndex].coordinates, 3.5].join(',') + ')');
    if (focus && kind === 'area') send('window.focusGlobeArea(' + itemIndex + ')');
  };

  const jump = target => {
    const nextIndex = years.indexOf(target);
    if (nextIndex < 0) return;
    setPlaying(false);
    const focus = preStateFocus[target] || globeContext[target]?.focus || [43, 29, 2.2];
    if (ready) send('window.focusGlobe(' + focus.join(',') + ')');
    else pendingFocus.current = focus;
    changeDate(nextIndex);
  };

  const needle = normalize(query.trim());
  const matches = needle ? [
    ...places.map((item, i) => ({name:item.name, kind:'place', i})),
    ...areas.map((item, i) => ({name:item.name, kind:'area', i})),
  ].filter(item => normalize(item.name).includes(needle) ||
    normalize((item.kind === 'place' ? places : areas)[item.i].sourceName).includes(needle)).slice(0, 6) : [];
  const topAreas = areas.filter(area => !area.name.startsWith('(')).slice(0, 10);
  const feature = selected?.kind === 'area' ? areas[selected.index] : selected && places[selected.index];
  const dynasty = selected?.kind === 'area' && dynastyForPolity(feature?.sourceName);
  const links = feature?.sources || (feature?.wiki ? [['Wikipedia · ' + feature.name,
    'https://en.wikipedia.org/wiki/' + encodeURIComponent(feature.wiki.replaceAll(' ', '_'))]] : []);

  const onMessage = event => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      if (message.type === 'ready') {
        setLoadError(false);
        setReady(true);
      }
      if (message.type === 'selection' && message.year === year) {
        setPlaying(false);
        setSelected(message.hit);
      }
    } catch {
      // Ignore messages outside the local map's protocol.
    }
  };

  return <View style={styles.shell}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
      {mapModes}
      <Control compact label={mapTerm(language, 'Sınırlar')} selected={borders} onPress={() => setBorders(!borders)} styles={styles}/>
      <Control compact label={mapTerm(language, 'Yerler ve rotalar')} selected={markers} onPress={() => setMarkers(!markers)} styles={styles}/>
      {!!preStateSites[year] && <Control compact label={mapTerm(language, 'Arkeolojik bulgular')} selected={archaeology}
        onPress={() => setArchaeology(!archaeology)} styles={styles}/>}
      <Text style={styles.caption}>{t('Hızlı geçiş')}</Text>
      <Control compact label={mapTerm(language, 'İnsanlık tarihinin başına git')} onPress={() => jump(years[0])} styles={styles}/>
      <Control compact label="1000" onPress={() => jump(1000)} styles={styles}/>
      <Control compact label="1850" onPress={() => jump(1850)} styles={styles}/>
    </ScrollView>
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.caption}>{title === displayYear ? '' : displayYear + ' · '}{mapTerm(language, 'Seçili tarih kesiti')}</Text>
      {year <= -3000 && <Text style={styles.caption}>{mapTerm(language,
        'Boş alanlar, insan yaşamadığını göstermez. Noktalar seçili arkeolojik kanıtlardır.')}</Text>}
      <View style={styles.viewport}>
        <WebView key={attempt} ref={web} onError={failLoad} onContentProcessDidTerminate={failLoad}
          onRenderProcessGone={failLoad} source={globeSource} originWhitelist={['about:blank']} onMessage={onMessage}
          onShouldStartLoadWithRequest={({url}) => url === 'about:blank'} style={styles.web}
          scrollEnabled={false} nestedScrollEnabled setSupportMultipleWindows={false} allowFileAccess={false}
          mixedContentMode="never" allowFileAccessFromFileURLs={false} allowUniversalAccessFromFileURLs={false}
          accessibilityLabel={t('Döndürülebilir dünya haritası')}/>
        {loadError ? <View style={styles.error}>
          <Text accessibilityRole="alert" style={styles.controlText}>{t('Küre verileri yüklenemedi')}</Text>
          <Control label={t('Tekrar dene')} onPress={retry} styles={styles}/>
        </View> : !ready && <Text style={styles.loading}>{t('Küre hazırlanıyor')}</Text>}
      </View>
      <Slider accessibilityLabel={t('Yıl çubuğu')} accessibilityValue={{text:displayYear, now:index, min:0, max:years.length - 1}}
        minimumValue={0} maximumValue={years.length - 1} step={1} value={index}
        onSlidingStart={() => setPlaying(false)} onValueChange={value => changeDate(Math.round(value))}
        minimumTrackTintColor={colors.green} maximumTrackTintColor={colors.line} thumbTintColor={colors.green}
        style={styles.slider}/>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.controls}>
        <Control symbol="‹" label={t('Önceki tarih')} disabled={index === 0} onPress={() => {setPlaying(false); changeDate(index - 1);}} styles={styles}/>
        <Control symbol={playing ? 'Ⅱ' : '▶'} label={t(playing ? 'Oynatmayı duraklat' : 'Zaman çizelgesini oynat')} onPress={() => {
          if (!playing && index === years.length - 1) changeDate(0);
          setPlaying(!playing);
        }} styles={styles}/>
        <Control symbol="›" label={t('Sonraki tarih')} disabled={index === years.length - 1} onPress={() => {setPlaying(false); changeDate(index + 1);}} styles={styles}/>
        <Control symbol="−" label={t('Uzaklaştır')} onPress={() => send('window.zoomGlobe(1/1.4)')} styles={styles}/>
        <Control symbol="+" label={t('Yakınlaştır')} onPress={() => send('window.zoomGlobe(1.4)')} styles={styles}/>
        <Control symbol="⌖" label={t('Haritayı sıfırla')} onPress={() => send('window.focusGlobe(22,42,1)')} styles={styles}/>
      </ScrollView>
      {!feature && ready && <Text style={styles.caption}>{t('Ayrıntı görmek için küre üzerindeki bir devlet sınırına veya yer işaretine dokunun.')}</Text>}
    </View>
    <View style={styles.search}>
      <TextInput value={query} onChangeText={setQuery} placeholder={t('Kürede yer veya bölge ara')}
        accessibilityLabel={t('Kürede yer veya bölge ara')} placeholderTextColor={colors.muted}
        autoCorrect={false} style={styles.searchInput}/>
      {!!query && <Pressable accessibilityRole="button" accessibilityLabel={t('Aramayı temizle')}
        onPress={() => setQuery('')} style={styles.clearButton}>
        <Text style={styles.clearText}>×</Text>
      </Pressable>}
    </View>
    {!!needle && <View style={styles.row}>
      {matches.length ? matches.map(item => <Control key={item.kind + item.i} label={item.name}
        onPress={() => {choose(item.kind, item.i, true); setQuery('');}} styles={styles}/>)
        : <Text style={styles.caption}>{t('Eşleşen konu bulunamadı.')}</Text>}
    </View>}
    {markers && route && <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>{mapLanguage(language) === 'tr' ? route.title : route.titleEn}</Text>
      <Text style={styles.caption}>{mapTerm(language, 'Çizgiler hareketin yaklaşık yönünü gösterir.')}</Text>
      <SourceGroup alwaysSeparate sources={route.sources} onOpenSource={onOpenSource}/>
    </View>}
    {!!topAreas.length && <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.section}>{t('Dönemin başlıca devletleri')}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.placeRow}>
        {topAreas.map(area => {
          const i = areas.indexOf(area);
          return <Control key={i} label={area.name} selected={feature === area}
            onPress={() => choose('area', i, true)} styles={styles}/>;
        })}
      </ScrollView>
    </View>}
    {!!places.length && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.placeRow}>
      {places.map((place, i) => <Control key={place.name} label={place.name} selected={feature === place}
        onPress={() => choose('place', i, true)} styles={styles}/>)}
    </ScrollView>}
    {feature && <View style={styles.card}>
      <View style={styles.featureHeading}>
        <Text accessibilityRole="header" style={[styles.title, {flex:1}]}>{feature.name}</Text>
        <Control symbol="×" label={t('Kapat')} onPress={() => setSelected(null)} styles={styles}/>
      </View>
      {(feature.from != null || feature.to != null) && <Text style={styles.caption}>
        {mapTerm(language, 'Geometrinin veri aralığı')} · {formatYearRange(feature.from, feature.to, language)}
      </Text>}
      {feature.text && <Text style={styles.body}>{feature.text}</Text>}
      {dynasty && <Control label={t('Hanedanı aç')} onPress={() => onOpenDynasty(dynasty, feature.sourceName)} styles={styles}/>}
      <SourceGroup alwaysSeparate sources={links} onOpenSource={onOpenSource}/>
    </View>}
    {context && <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>{t('Dönemi daha yakından keşfet')}</Text>
      {language !== 'tr' && !englishContext && <Text style={styles.caption}>{t('Bu bölümün metinleri Türkçe.')}</Text>}
      {contextSections.map((heading, i) => <View key={heading} style={styles.paragraph}>
        <Text accessibilityRole="header" style={styles.section}>{t(heading)}</Text>
        <Text style={styles.body} selectable>{(englishContext || context.sections)[i]}</Text>
      </View>)}
      <SourceGroup alwaysSeparate sources={context.sources} onOpenSource={onOpenSource}/>
      {year === 1923 && <Control label={t('Millî Mücadele ve Cumhuriyet')} onPress={onOpenRepublic} styles={styles}/>}
    </View>}
    <View style={styles.credit}>
      <Text style={styles.caption}>{t('Bu küre seçili tarihleri gösterir. Sınırlar yaklaşık, kıyılar günümüz coğrafyasına aittir.')}</Text>
      <SourceGroup sources={[
        ['Cliopatria v0.2.1 · Seshat', sourceUrl],
        ['CC BY 4.0', licenceUrl],
        ['Natural Earth · Shaded Relief', naturalEarth],
      ]} onOpenSource={onOpenSource} alwaysSeparate/>
    </View>
  </View>;
}



const makeStyles = (colors, dark) => StyleSheet.create({
  shell: {gap:8},
  filterRow: {flexDirection:'row', alignItems:'center', gap:5},
  compactTarget: {minHeight:44, justifyContent:'center', alignItems:'center'},
  iconTarget: {minWidth:44},
  chip: {fontSize:12, backgroundColor:colors.light, borderRadius:12, overflow:'hidden',
    paddingHorizontal:8, paddingVertical:5},
  icon: {fontSize:18, minWidth:30, textAlign:'center', backgroundColor:colors.light, borderRadius:11,
    overflow:'hidden', paddingVertical:3},
  row: {flexDirection:'row', flexWrap:'wrap', gap:6, alignItems:'center'},
  control: {minHeight:44, justifyContent:'center', backgroundColor:colors.light, borderRadius:8, paddingHorizontal:10, paddingVertical:6},
  controlText: {fontSize:13, fontWeight:'700', color:colors.green},
  active:{backgroundColor:colors.green},
  activeText:{color:colors.canvas},
  dimmed:{opacity:.5},
  card:{backgroundColor:colors.surface, borderColor:colors.line, borderWidth:1, borderRadius:16, padding:12, gap:8, overflow:'hidden'},
  title:{fontSize:20, fontWeight:'800', color:colors.ink},
  section:{fontSize:15, fontWeight:'800', color:colors.ink},
  caption:{fontSize:13, color:colors.muted, lineHeight:19},
  viewport:{height:315, backgroundColor:dark ? '#152630' : '#e1e9e6', borderRadius:10, overflow:'hidden'},
  web:{backgroundColor:'transparent', flex:1},
  loading:{position:'absolute', top:16, left:12, color:colors.ink},
  slider:{width:'100%', height:42},
  controls:{flexGrow:1, flexDirection:'row', justifyContent:'space-around'},
  error:{...StyleSheet.absoluteFillObject, alignItems:'center', justifyContent:'center', gap:12, backgroundColor:colors.surface},
  search:{flexDirection:'row', alignItems:'center', borderColor:colors.line, borderWidth:1, borderRadius:9,
    backgroundColor:colors.surface, minHeight:46, paddingLeft:12, paddingRight:4},
  searchInput:{flex:1, color:colors.ink, minHeight:44, paddingVertical:10},
  clearButton:{width:44, height:44, alignItems:'center', justifyContent:'center'},
  clearText:{fontSize:22, color:colors.green},
  featureHeading:{flexDirection:'row', alignItems:'center', gap:8},
  placeRow:{gap:6},
  paragraph:{gap:5, paddingTop:9},
  body:{fontSize:15, lineHeight:23, color:colors.ink},
  credit:{paddingVertical:5},
});
