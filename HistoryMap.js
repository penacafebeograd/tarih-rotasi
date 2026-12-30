import {SourceGroup} from './SourceGroup';
import React, {useEffect, useMemo, useState} from 'react';
import {Image, Platform, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import Slider from '@react-native-community/slider';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {useAnimatedStyle, useSharedValue} from 'react-native-reanimated';
import history from './map-history.json';
import {mapFrames} from './map-frames';
import {contextSections, mapContext} from './map-context';
import {mapTranslation} from './map-translation';
import {usePreferences} from './preferences';
import {rasterYears, WorldGlobe} from './WorldGlobe';
import {mapLanguage, mapTerm} from './map-labels';
import {mapEnglish} from './map-context-en';

const basemapSource = 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/';
const last = history.length - 1;
function nearestRasterIndex(year) {
  return rasterYears.reduce((best, value, index) =>
    Math.abs(value - year) < Math.abs(rasterYears[best] - year) ? index : best, 0);
}

const symbols = {
  context: ['Siyasî bağlam', '#AA9980'],
  control: ['Denetim alanı', '#699983'],
  gain: ['Kazanım', '#378063'],
  loss: ['Kayıp veya statü değişimi', '#AD5D4C'],
  route: ['Göç yönü', '#94698E'],
};

const initialCamera = {scale: 1, x: 0, y: 0};
const maxZoom = 3;

function constrainCamera(scale, x, y, size) {
  'worklet';
  const maxX = size.width * (scale - 1) / 2;
  const maxY = size.height * (scale - 1) / 2;
  return {scale, x: Math.max(-maxX, Math.min(maxX, x)), y: Math.max(-maxY, Math.min(maxY, y))};
}

function MapViewport({source, label, styles, camera, size}) {
  const start = useSharedValue(initialCamera);
  const focal = useSharedValue({x: 0, y: 0});
  const pan = Gesture.Pan().maxPointers(1)
    .onTouchesDown((_, manager) => {
      if (camera.value.scale === 1) manager.fail();
    })
    .onStart(() => { start.value = camera.value; })
    .onUpdate(event => {
      const {scale, x, y} = start.value;
      camera.value = constrainCamera(scale, x + event.translationX, y + event.translationY, size.value);
    });
  const pinch = Gesture.Pinch()
    .onStart(event => {
      start.value = camera.value;
      focal.value = {x: event.focalX, y: event.focalY};
    })
    .onUpdate(event => {
      const bounds = size.value;
      const scale = Math.min(maxZoom, Math.max(1, start.value.scale * event.scale));
      const ratio = scale / start.value.scale;
      const x = event.focalX - bounds.width / 2 - (focal.value.x - bounds.width / 2 - start.value.x) * ratio;
      const y = event.focalY - bounds.height / 2 - (focal.value.y - bounds.height / 2 - start.value.y) * ratio;
      camera.value = constrainCamera(scale, x, y, bounds);
    });
  const transform = useAnimatedStyle(() => ({
    transform: [{translateX: camera.value.x}, {translateY: camera.value.y}, {scale: camera.value.scale}],
  }));
  return <View style={styles.map} onLayout={({nativeEvent: {layout}}) => {
    size.value = {width: layout.width, height: layout.height};
    camera.value = initialCamera;
  }}>
    <GestureDetector gesture={Gesture.Race(pan, pinch)}>
      <View style={StyleSheet.absoluteFill} collapsable={false}>
        <Animated.View style={[StyleSheet.absoluteFill, transform]}>
          <Image style={styles.mapImage} source={source} resizeMode="contain" fadeDuration={0}
            accessibilityLabel={label} testID="historical-map-image"/>
        </Animated.View>
      </View>
    </GestureDetector>
  </View>;
}

function MapButton({label, symbol, onPress, disabled = false, accent = false, styles}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}}
    disabled={disabled} onPress={onPress} style={({pressed}) => [
      styles.button, accent && styles.accent, disabled && styles.disabled, pressed && styles.pressed,
    ]}>
    <Text accessible={false} style={[styles.buttonText, accent && styles.accentText]}>{symbol}</Text>
  </Pressable>;
}

function PeriodContext({context, year, language, onOpenSource, styles, t}) {
  const [open, setOpen] = useState(null);
  const english = language === 'en' && mapEnglish[year];
  const sections = english || context.sections;
  return <View style={styles.context}>
    <Text accessibilityRole="header" style={styles.title}>{t('Dönemi daha yakından keşfet')}</Text>
    {language !== 'tr' && !english && <Text style={styles.caption}>{t('Bu bölümün metinleri Türkçe.')}</Text>}
    {contextSections.map((heading, index) => {
      const expanded = open === index;
      return <View key={heading} style={styles.contextRow}>
        <Pressable accessibilityRole="button" accessibilityState={{expanded}} style={styles.contextToggle}
          onPress={() => setOpen(expanded ? null : index)}>
          <Text style={styles.contextHeading}>{t(heading)}</Text>
          <Text accessible={false} style={styles.contextSymbol}>{expanded ? '−' : '+'}</Text>
        </Pressable>
        {expanded && <Text selectable style={styles.contextBody}>{sections[index]}</Text>}
      </View>;
    })}
    <SourceGroup sources={context.sources} onOpenSource={onOpenSource} alwaysSeparate/>
  </View>;
}

export function HistoryMap({position, setPosition, view, setView, globeYear, globeDynasty, onGlobeYearChange, onOpenSource, onOpenRepublic, onOpenDynasty}) {
  const {colors, language, dark, t} = usePreferences();
  const styles = useMemo(() => makeStyles(colors, dark), [colors, dark]);
  const [playing, setPlaying] = useState(false);
  const camera = useSharedValue(initialCamera);
  const size = useSharedValue({width: 0, height: 0});
  const frame = history[position];
  const context = mapContext[frame.year];
  const translated = mapTranslation(language, position, frame);
  const {summary} = translated;
  const {title, year} = mapTranslation(mapLanguage(language), position, frame);
  const legend = [...Object.keys(frame.areas)];
  if (frame.gains?.length && !legend.includes('gain')) legend.push('gain');
  if (frame.routes?.length) legend.push('route');
  useEffect(() => {
    if (!playing || view === 'globe') return;
    if (position === last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setPosition(position + 1), 1600);
    return () => clearTimeout(timer);
  }, [playing, position, setPosition, view]);

  const move = step => {
    setPlaying(false);
    setPosition(previous => Math.max(0, Math.min(last, previous + step)));
  };
  const zoom = factor => {
    const current = camera.value;
    const scale = Math.min(maxZoom, Math.max(1, current.scale * factor));
    const ratio = scale / current.scale;
    camera.value = constrainCamera(scale, current.x * ratio, current.y * ratio, size.value);
  };

  const mapModes = <View style={styles.switcher} accessibilityRole="tablist">
    {[['region', 'Bölge'], ['world', 'Dünya'], ['globe', 'Küre']].map(([id, label]) => (
      <Pressable key={id} accessibilityRole="tab" accessibilityState={{selected: view === id}}
        onPress={() => {
          setPlaying(false);
          if (view === 'globe' && id !== 'globe' && globeYear != null) {
            setPosition(nearestRasterIndex(globeYear));
          } else if (view !== 'globe' && id === 'globe' && globeYear != null &&
                     position !== nearestRasterIndex(globeYear)) {
            onGlobeYearChange(rasterYears[position]);
          }
          setView(id);
        }} style={styles.switchButton}>
        <Text style={[styles.switchText, view === id && styles.active]}>{t(label)}</Text>
      </Pressable>
    ))}
  </View>;

  return <View style={styles.shell}>
    <Text accessibilityRole="header" style={styles.heading}>{t('Tarih haritası')}</Text>
    {view === 'globe' ? <WorldGlobe initialPosition={position} initialYear={globeYear} initialDynasty={globeDynasty}
      mapModes={mapModes} onYearChange={onGlobeYearChange}
      onOpenSource={onOpenSource} onOpenRepublic={onOpenRepublic} onOpenDynasty={onOpenDynasty}/> : <>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>{mapModes}</ScrollView>
    <View style={styles.card}>
      <View style={styles.event}>
        <Text style={styles.year} testID="history-map-year">{year}</Text>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      </View>
      <MapViewport key={view} styles={styles} camera={camera} size={size}
        source={mapFrames[position][mapLanguage(language)][dark ? 'dark' : 'light'][view]}
        label={title + ' · ' + t(view === 'world' ? 'Dünya' : 'Bölge')}/>
      <View style={styles.control}>
        <View style={styles.track}>
          <Slider testID="history-year-slider" accessibilityLabel={t('Yıl çubuğu')}
            accessibilityValue={{text: year, min: 0, max: last, now: position}}
            value={position} minimumValue={0} maximumValue={last} step={1}
            onSlidingStart={() => setPlaying(false)}
            onValueChange={value => setPosition(Math.round(value))}
            minimumTrackTintColor={colors.green} maximumTrackTintColor={colors.line} thumbTintColor={colors.green}
            style={styles.slider}/>
          <View style={styles.endpoints}>
            <Text style={styles.muted}>{mapTranslation(language, 0, history[0]).year}</Text>
            <Text style={styles.muted}>{history[last].year}</Text>
          </View>
        </View>
        <View style={styles.toolbar}>
          <View style={styles.transport}>
            <MapButton label={t('Önceki tarih')} symbol="‹" disabled={position === 0} onPress={() => move(-1)} styles={styles}/>
            <MapButton label={t(playing ? 'Oynatmayı duraklat' : 'Zaman çizelgesini oynat')}
              symbol={playing ? 'Ⅱ' : '▶'} styles={styles} accent onPress={() => {
                if (!playing && position === last) setPosition(0);
                setPlaying(!playing);
              }}/>
            <MapButton label={t('Sonraki tarih')} symbol="›" disabled={position === last} onPress={() => move(1)} styles={styles}/>
          </View>
          <View style={styles.zoomTools}>
            <MapButton label={t('Uzaklaştır')} symbol="−" onPress={() => zoom(1 / 1.5)} styles={styles}/>
            <MapButton label={t('Yakınlaştır')} symbol="+" onPress={() => zoom(1.5)} styles={styles}/>
            <MapButton label={t('Haritayı sıfırla')} symbol="⌖" onPress={() => { camera.value = initialCamera; }} styles={styles}/>
          </View>
        </View>
      </View>
    </View>
    <View style={styles.legend}>
      {legend.map(kind => {
        const [label, fill] = symbols[kind];
        return <View key={kind} style={styles.legendItem}>
          <View style={[styles.swatch, kind === 'route' && styles.routeSwatch, {backgroundColor: fill}]}/>
          <Text style={styles.muted}>{mapTerm(language, label)}</Text>
        </View>;
      })}
    </View>
    <Text style={styles.caption}>{t('Yaklaşık alanlar ve seçili tarihler. Çubuk kesintisiz yılları göstermez.')}</Text>
    <Text style={styles.caption}>{t('Kıyılar ve akarsular günümüz coğrafyasını temel alır.')}</Text>
    <Text style={styles.summary}>{summary}</Text>
    {context && <PeriodContext key={frame.year} context={context} year={frame.year} language={language}
      onOpenSource={onOpenSource} styles={styles} t={t}/>}
    {frame.year === '1923' && <Pressable accessibilityRole="button" style={styles.source} onPress={onOpenRepublic}>
      <Text style={styles.sourceText}>{t('Millî Mücadele ve Cumhuriyet')} →</Text>
    </Pressable>}
    {(language === 'tr' ? frame.notes : []).map(([heading, text]) =>
      <View key={heading} style={styles.note}>
        <Text style={styles.noteTitle}>{heading}</Text><Text style={styles.body}>{text}</Text>
      </View>)}
    <SourceGroup sources={[
      [t('Tarih kaynağını aç'), frame.source],
      [t('Harita tabanı') + ' · Natural Earth', basemapSource],
    ]} onOpenSource={onOpenSource} alwaysSeparate/>
    </>}
  </View>;
}

const makeStyles = (colors, dark) => StyleSheet.create({
  shell: {gap: 8},
  heading: {fontSize: 28, color: colors.ink, fontWeight: '700', fontFamily: Platform.select({ios: 'Georgia', android: 'serif'})},
  switcher: {flexDirection: 'row', gap: 2, alignSelf: 'center', borderRadius: 18},
  switchButton: {minHeight: 44, justifyContent: 'center'},
  active: {backgroundColor: colors.surface, borderColor: colors.line},
  switchText: {fontSize: 12, fontWeight: '700', color: colors.green, paddingHorizontal: 8, paddingVertical: 5,
    borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: 'transparent', backgroundColor: colors.light},
  card: {backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: 18, overflow: 'hidden'},
  event: {paddingHorizontal: 16, paddingVertical: 13, gap: 3},
  year: {fontSize: 17, fontWeight: '700', color: colors.copper, fontVariant: ['tabular-nums']},
  title: {fontSize: 22, fontWeight: '700', color: colors.ink, fontFamily: Platform.select({ios: 'Georgia', android: 'serif'})},
  map: {width: '100%', aspectRatio: 16/9, overflow: 'hidden', backgroundColor: dark ? '#1E3038' : '#CBDCE1'},
  mapImage: {...StyleSheet.absoluteFillObject, width: '100%', height: '100%'},
  toolbar: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 4},
  zoomTools: {flexDirection: 'row', borderWidth: 1, borderColor: colors.line, borderRadius: 12, overflow: 'hidden'},
  control: {paddingHorizontal: 12, paddingBottom: 9, paddingTop: 3, alignItems: 'stretch'},
  transport: {flexDirection: 'row', justifyContent: 'center', gap: 6},
  button: {width: 44, height: 44, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center'},
  buttonText: {color: colors.green, fontSize: 24, fontWeight: '600', lineHeight: 28},
  accent: {borderRadius: 22, backgroundColor: colors.green},
  accentText: {color: colors.canvas, fontSize: 16},
  pressed: {opacity: 0.65},
  disabled: {opacity: 0.35},
  track: {minWidth: 0},
  slider: {width: '100%', height: 42, marginVertical: 0},
  endpoints: {flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4, paddingBottom: 3},
  legend: {flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 8, paddingHorizontal: 3},
  legendItem: {flexDirection: 'row', alignItems: 'center', gap: 5},
  swatch: {width: 10, height: 10, borderRadius: 2},
  routeSwatch: {width: 15, height: 3},
  muted: {color: colors.muted, fontSize: 13},
  caption: {fontSize: 13, color: colors.muted, lineHeight: 18},
  body: {fontSize: 16, lineHeight: 24, color: colors.ink},
  summary: {fontSize: 16, lineHeight: 25, color: colors.ink, borderTopWidth: 1, borderColor: colors.line, paddingTop: 14},
  context: {gap: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 14, padding: 14},
  contextRow: {borderBottomWidth: 1, borderColor: colors.line},
  contextToggle: {minHeight: 48, paddingVertical: 8, gap: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  contextHeading: {flexShrink: 1, fontSize: 15, fontWeight: '700', color: colors.ink},
  contextSymbol: {fontSize: 21, color: colors.green},
  contextBody: {fontSize: 15, lineHeight: 23, color: colors.ink, paddingBottom: 13},
  note: {padding: 11, gap: 4, backgroundColor: colors.light, borderRadius: 10},
  noteTitle: {fontWeight: '800', color: colors.green},
  source: {minHeight: 44, paddingHorizontal: 10, justifyContent: 'center', borderRadius: 8, backgroundColor: colors.light},
  sourceText: {color: colors.green, fontWeight: '700', fontSize: 14},
});
