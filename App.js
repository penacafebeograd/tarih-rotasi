import React, {useEffect, useMemo, useState} from 'react';
import {
  Alert, BackHandler, Image, Linking, Modal, Platform, Pressable, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, View,
} from 'react-native';
import {SafeAreaProvider, SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import Animated, {Keyframe, ReduceMotion, useReducedMotion, useSharedValue} from 'react-native-reanimated';
import {migrations, periods} from './content';
import {ancestorsOf, childrenOf, historySource, orhanSource, rulerById, sultans, treeSource} from './dynasty';
import {FamilyTree} from './FamilyTree';
import {worldDynasties} from './world-dynasties';
import {rulerBiographies} from './ruler-biographies';
import {familyGenealogySource, memberBiographies, muradBiographySource, researchedMemberBiographies, verifiedMemberMothers} from './dynasty-members';
import {additionalChildren, memberDates} from './dynasty-genealogy';
import {DynastyChat} from './DynastyChat';
import {successionGuide, successionSources} from './dynasty-succession';
import {MigrationGlobe} from './MigrationGlobe';
import migrationFrames from './map-history.json';
import {councilFor} from './ruler-context';
import {SourceGroup} from './SourceGroup';
import {HistoryMap} from './HistoryMap';
import {republicArticles} from './republic-articles';
import {historyArticles} from './history-articles';
import {worldArticles, worldPeriods, worldMapRoutes, worldTimeline, worldTopicYears} from './world-history';
import {localizeArticle, localizeTopicTitle} from './article-localization';
import {PreferenceProvider, usePreferences} from './preferences';
import {languages} from './localization';
import {rulerHighlight} from './palace-localization';
import {contextFor, familyIndex, familySource} from './ruler-context';

const tabs = [
  {id: 'discover', label: 'Keşfet', icon: 'compass'},
  {id: 'timeline', label: 'Zaman çizelgesi', icon: 'timeline'},
  {id: 'dynasties', label: 'Hanedanlar', icon: 'tree'},
  {id: 'map', label: 'Harita', icon: 'map'},
];
const eraColors = ['#9A5337', '#356452', '#87612F', '#6C5149', '#45616C'];
const periodCovers = {
  steppe: require('./assets/discover-presteppe.webp'),
  early: require('./assets/discover-early.webp'),
  anatolia: require('./assets/discover-anatolia.webp'),
  ottoman: require('./assets/discover-ottoman.webp'),
  republic: require('./assets/discover-republic.webp'),
  'world-origins': require('./assets/discover-world-origins.webp'),
  'world-classical': require('./assets/discover-world-classical.webp'),
  'world-networks': require('./assets/discover-world-networks.webp'),
  'world-modern': require('./assets/discover-world-modern.webp'),
};
const normalize = value => value.toLocaleLowerCase('tr').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

function useUI() {
  const preferences = usePreferences();
  const styles = useMemo(() => makeStyles(preferences.colors), [preferences.colors]);
  return {...preferences, styles};
}

function Settings() {
  const {styles, t, language, appearance, setLanguage, setAppearance} = useUI();
  const options = (values, selected, select) => <View accessibilityRole="radiogroup" style={styles.list}>
    {values.map(([id, label]) => <Pressable key={id} accessibilityRole="radio"
      accessibilityState={{checked: selected === id}} onPress={() => select(id)}
      style={[styles.option, selected === id && styles.optionActive]}>
      <Text style={styles.rowTitle}>{label}</Text>
      {selected === id && <Text accessible={false} style={styles.linkText}>✓</Text>}
    </Pressable>)}
  </View>;
  return <>
    <Heading title="Ayarlar"/>
    <Text accessibilityRole="header" style={styles.section}>{t('Görünüm')}</Text>
    {options([['system', t('Sistem')], ['light', t('Açık')], ['dark', t('Koyu')]], appearance, setAppearance)}
    <Text accessibilityRole="header" style={styles.section}>{t('Dil')}</Text>
    {options(languages, language, setLanguage)}
    {language !== 'tr' && <Text style={styles.meta}>{t('Bazı tarih metinleri ve kaynaklar Türkçe gösterilir.')}</Text>}
    <View style={styles.list}>
      <Source url="https://penastudio.cc/mapped-ages/support/" label="Destek"/>
      <Source url="https://penastudio.cc/mapped-ages/privacy/" label="Gizlilik Politikası"/>
    </View>
  </>;
}

function Icon({name, color}) {
  const {styles, colors} = useUI();
  color ??= colors.green;
  const stroke = {borderColor: color};
  const fill = {backgroundColor: color};
  return <View style={styles.icon} accessible={false} importantForAccessibility="no-hide-descendants">
    {name === 'compass' && <View style={[styles.compass, stroke]}><View style={[styles.needle, fill]}/></View>}
    {name === 'timeline' && <View style={styles.timelineIcon}>
      <View style={[styles.iconTrack, fill]}/>
      {[0, 1, 2].map(index => <View key={index} style={[styles.iconDot, fill]}/>)}
    </View>}
    {name === 'route' && <View style={styles.routeIcon}>
      <View style={[styles.routeIconLine, fill]}/>
      <View style={[styles.routeIconDot, stroke]}/>
      <View style={[styles.routeIconDot, stroke, styles.routeIconEnd]}/>
    </View>}
    {name === 'tree' && <Text style={{color, fontSize: 20, lineHeight: 22}}>⑂</Text>}
    {name === 'map' && <View style={[styles.mapIcon, stroke]}><View style={[styles.mapFold, fill]}/></View>}
    {name === 'search' && <View style={[styles.lens, stroke]}><View style={[styles.handle, fill]}/></View>}
  </View>;
}

function Action({children, style, onPress, label, rawLabel, role = 'button'}) {
  const {styles, t} = useUI();
  return <Pressable accessibilityRole={role} accessibilityLabel={rawLabel ?? (label ? t(label) : undefined)} onPress={onPress}
    style={({pressed}) => [style, pressed && styles.pressed]}>
    {children}
  </Pressable>;
}

function Heading({title, subtitle}) {
  const {styles, t} = useUI();
  return <View style={styles.headingBlock}>
    <Text accessibilityRole="header" style={styles.heading}>{t(title)}</Text>
    {subtitle && <Text style={styles.subtitle}>{t(subtitle)}</Text>}
  </View>;
}

function Row({title, detail, marker, onPress}) {
  const {styles, t} = useUI();
  return <Action style={styles.row} onPress={onPress}>
    {marker && <View style={[styles.eraMark, {backgroundColor: marker}]}/>}
    <View style={styles.copy}>
      <Text style={styles.rowTitle}>{t(title)}</Text>
      {detail && <Text style={styles.meta}>{t(detail)}</Text>}
    </View>
    <Text accessible={false} style={styles.chevron}>›</Text>
  </Action>;
}

async function openSource(url, t = text => text) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(t('Kaynak açılamadı'), t('Bağlantıyı daha sonra tekrar deneyin.'));
  }
}

function Source({url, label = 'Kaynağı aç', shortLabel}) {
  const {styles, t} = useUI();
  return <Action role="link" rawLabel={shortLabel ? label : t(label)}
    style={styles.source} onPress={() => openSource(url, t)}>
    <Text style={styles.sourceText}>{shortLabel || t(label)}</Text>
    <Text accessible={false} style={styles.sourceText}>↗</Text>
  </Action>;
}

function Scene({image, caption}) {
  const {styles, t} = useUI();
  const [failedImage, setFailedImage] = useState(null);
  return <View style={styles.scene}>
    {failedImage === image ? <Text style={styles.meta}>{t('Görsel yüklenemedi')}</Text> :
      <Image source={image} style={styles.sceneImage} accessible={false} onError={() => setFailedImage(image)}/>}
    <Text style={styles.sceneCaption}>{t(caption)} · {t('Yapay zekâ ile canlandırma')}</Text>
  </View>;
}

function RulerCard({ruler, onOpen, relation}) {
  const {styles, t} = useUI();
  const {portrait} = ruler;
  return <Action style={styles.rulerCard} onPress={() => onOpen(ruler)}>
    {portrait ? <Image source={portrait.thumb} style={styles.rulerThumb} resizeMode="contain" accessible={false}/>
      : <View style={styles.rulerThumb}/>}
    <View style={styles.copy}>
      {relation && <Text style={styles.date}>{t(relation)}</Text>}
      <Text style={styles.rowTitle}>{ruler.name}</Text>
      <Text style={styles.meta}>{t(ruler.reign)}</Text>
    </View>
    <Text accessible={false} style={styles.chevron}>›</Text>
  </Action>;
}

const sheetSafeEdges = {top: 'maximum', bottom: 'maximum', left: 'maximum', right: 'maximum'};

function RulerSheetSafeArea({children, style}) {
  const insets = useSafeAreaInsets();
  // A transparent modal can report zero insets while it is presenting.
  return <SafeAreaView edges={sheetSafeEdges} style={[style, {
    paddingTop: insets.top + 14,
    paddingBottom: insets.bottom + 14,
    paddingLeft: insets.left + 14,
    paddingRight: insets.right + 14,
  }]}>{children}</SafeAreaView>;
}

function Dynasty({camera, openMap, openChat}) {
  const {styles, colors, language, t} = useUI();
  const [ruler, openRuler] = useState(null);
  const [member, openMember] = useState(null);
  const closeRuler = () => {
    openMember(null);
    openRuler(null);
  };
  const backFromSheet = member ? () => openMember(member.parentMember ?? null) : closeRuler;
  const [name, setName] = useState('');
  const [mode, setMode] = useState('tree');
  const term = normalize(name.trim());
  const inTree = mode === 'tree';
  const guideLanguage = language === 'tr' ? 'tr' : 'en';
  const entries = sultans.filter(ruler => normalize(ruler.name).includes(term));
  return <View style={styles.scroller}>
    <View style={styles.dynastyHeader}>
      <Text accessibilityRole="header" style={styles.dynastyTitle}>{t('Osmanlı hanedanı')}</Text>
      <View style={styles.dynastySwitch} accessibilityRole="tablist">
        {[['tree', t('Soy ağacı')], ['reign', t('Padişah bul')],
          ['succession', guideLanguage === 'tr' ? 'Veraset' : 'Succession']].map(([id, label]) =>
          <Pressable key={id} accessibilityRole="tab" accessibilityState={{selected: mode === id}}
            onPress={() => setMode(id)} style={[styles.dynastyMode, mode === id && styles.dynastyModeActive]}>
            <Text style={[styles.rowTitle, {textAlign: 'center'}]}>{label}</Text>
          </Pressable>)}
      </View>
      <SourceGroup sources={[
        ['Türk Tarih Kurumu · Padişahlar', historySource],
        ['Belleten · Orhan Gazi', orhanSource],
        ['Louvre · Tarihî hanedan ağacı', treeSource],
        ['Çağatay Uluçay · Aile kayıtları', familySource],
      ]} onOpenSource={url => openSource(url, t)}/>
    </View>
    <Action onPress={openMap} style={styles.settingsButton}>
      <Text style={styles.linkText}>{guideLanguage === 'tr' ? 'Haritada göster' : 'View on map'}</Text>
    </Action>
    {inTree && <FamilyTree camera={camera} onOpenRuler={openRuler}/>}
    {mode === 'succession' &&
      <ScrollView contentContainerStyle={styles.content} style={styles.scroller}>
        <Row title={guideLanguage === 'tr' ? 'Hanedana Sor' : 'Ask the Dynasty'} onPress={openChat}/>
        {successionGuide.map(section => {
          const [title, body] = section[guideLanguage];
          return <View key={section.en[0]}>
            <Text accessibilityRole="header" style={styles.rowTitle}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
          </View>;
        })}
        <SourceGroup sources={successionSources} preserveLabels onOpenSource={url => openSource(url, t)}/>
      </ScrollView>}
    {mode === 'reign' &&
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content} style={styles.scroller}>
    <View style={styles.search}>
      <Icon name="search"/>
      <TextInput accessibilityLabel={t('Padişah ara')} style={styles.input} value={name}
        onChangeText={setName} placeholder={t('Padişah ara')} placeholderTextColor={colors.muted} autoCorrect={false}/>
      {!!name && <Action label="Aramayı temizle" style={styles.clear} onPress={() => setName('')}>
        <Text style={styles.chevron}>×</Text>
      </Action>}
    </View>
    {!term && <Text style={styles.meta}>{t('Tahta çıkış sırasına göre')}</Text>}
    <View style={styles.dynastyList}>
      {entries.map(ruler => <RulerCard key={ruler.id} ruler={ruler} onOpen={openRuler}/>)}
    </View>
    {!entries.length && <Text style={styles.body}>{t('Eşleşen padişah bulunamadı.')}</Text>}
    </ScrollView>}
    <Modal visible={!!ruler} transparent animationType="fade" onRequestClose={backFromSheet}>
      <RulerSheetSafeArea style={styles.rulerOverlay}>
        {ruler && <View style={styles.rulerSheet} accessibilityViewIsModal>
          <View style={styles.rulerSheetHeader}>
            <Text style={[styles.rowTitle, {flexShrink: 1}]}>{member?.name ?? ruler.name}</Text>
            <Pressable style={styles.rulerClose} accessibilityRole="button"
              accessibilityLabel={t('Kapat')} onPress={closeRuler}>
              <Text style={styles.chevron}>×</Text>
            </Pressable>
          </View>
          <ScrollView key={ruler.id} style={member ? {display: 'none'} : undefined}
            contentContainerStyle={styles.content}>
            <RulerDetail ruler={ruler} openRuler={openRuler} openMember={openMember}/>
          </ScrollView>
          {member && <ScrollView key={member.recordKey} contentContainerStyle={styles.content}>
            <DynastyMemberDetail ruler={ruler} member={member} onBack={backFromSheet} openMember={openMember}/>
          </ScrollView>}
        </View>}
      </RulerSheetSafeArea>
    </Modal>
  </View>;
}

function FamilyNames({title, names, relation, relationship, namesakes, source, onSelect}) {
  const {styles, t, language} = useUI();
  const [expanded, setExpanded] = useState(false);
  return <View style={styles.dynastyIntro}>
    <Pressable accessibilityRole="button" accessibilityState={{expanded}} style={styles.familyToggle}
      onPress={() => setExpanded(previous => !previous)}>
      <Text style={[styles.rowTitle, {flexShrink: 1}]}>{title}{names.length ? ` (${names.length})` : ''}</Text>
      <Text accessible={false} style={styles.chevron}>{expanded ? '−' : '+'}</Text>
    </Pressable>
    {expanded && (names.length ? <View style={styles.list}>
      {names.map(name => <Row key={name} title={name}
        onPress={() => onSelect({name, relation, relationship, source,
          recordKey: namesakes.has(name) ? relationship + ":" + name : name})}/>)}
    </View> : <Text style={styles.body}>{language === 'tr' ? 'Derlenen kaynaklarda isim bulunamadı.' :
      'No names were found in the sources consulted.'}</Text>)}
  </View>;
}

function DynastyMemberDetail({ruler, member, onBack, openMember}) {
  const {styles, language} = useUI();
  const tr = language === 'tr';
  const person = researchedMemberBiographies[ruler.id]?.[member.recordKey] || memberBiographies[ruler.id]?.[member.recordKey];
  const mother = verifiedMemberMothers[ruler.id]?.[member.recordKey];
  const dates = memberDates[ruler.id]?.[member.recordKey] ||
    additionalChildren[ruler.id]?.[member.relationship === 'son' ? 'sons' : 'daughters']?.[member.recordKey];
  const source = person?.[2] || (ruler.id === 17 && person ? muradBiographySource : member.source);
  const sources = Array.isArray(source) ? source : [source];
  return <>
    <Row title={member.parentMember ? (tr ? 'Ebeveyn kartına dön' : 'Back to parent’s card') :
      (tr ? 'Padişah kartına dön' : 'Back to ruler card')} onPress={onBack}/>
    <Heading title={member.name} subtitle={member.relation}/>
    <Text style={styles.rowTitle}>{member.relationship === 'consort' ? (member.recordKey === 'Dilpezir Kadın' ? (tr ? 'Kaynaklarda ilişkilendirilen padişah' : 'Ruler named in some sources') : (tr ? 'Padişah' : 'Ruler')) :
      ruler.id === 18 && member.recordKey === 'Şehzade Osman' ? (tr ? 'İddia edilen babası' : 'Reported father') :
      (tr ? 'Babası' : 'Father')} · {member.father ?? ruler.name}</Text>
    {mother && <>
      <Text selectable style={styles.rowTitle}>{tr ? 'Annesi' : 'Mother'} · {mother[0]}</Text>
      <Source url={mother[1]} label={tr ? 'Ebeveyn kaynağını aç' : 'Open parentage source'}/>
    </>}
    {dates && <Text selectable style={styles.meta}>{tr ? 'Soy çizelgesindeki tarihler' : 'Dates in the genealogy'} · {dates}</Text>}
    {dates && !person && <Text selectable style={styles.body}>{tr ?
      'Soy çizelgesi bu kişiyi aile kaydında gösteriyor. Ölüm nedeni veya hayatındaki olaylar hakkında doğrulanmış ayrıntılar henüz bu karta eklenmedi.' :
      'The genealogy records this person in the family. Further events or the cause of death have yet to be verified.'}</Text>}
    {(person || !dates) && <Text selectable style={styles.body}>{person ? person[tr ? 0 : 1] :
      tr ? 'Derlenen aile kayıtlarında adı geçiyor. Hayatının ayrıntıları henüz bu karta eklenmedi.' :
        'The compiled family records name this person. Further biographical details have yet to be added to this card.'}</Text>}
    {ruler.id === 26 && member.recordKey === "Beyhan Sultan" && <Row title="Hatice Hanımsultan"
      detail={tr ? "Kızı" : "Daughter"} onPress={() => openMember({
        name: "Hatice Hanımsultan", recordKey: "Hatice Hanımsultan",
        relation: tr ? "III. Mustafa’nın torunu" : "Granddaughter of Mustafa III",
        father: "Silahdar Mustafa Paşa", parentMember: member,
      })}/>}
    {ruler.id === 33 && member.recordKey === "Mehmed Selahaddin" && <Row title="Ahmed Nihad"
      detail={tr ? "Oğlu" : "Son"} onPress={() => openMember({
        name: "Ahmed Nihad", recordKey: "Ahmed Nihad",
        relation: tr ? "V. Murad’ın torunu" : "Grandson of Murad V",
        father: "Mehmed Selahaddin", parentMember: member,
      })}/>}
    {(person || !dates) && sources.map((url, index) => <Source key={url} url={url}
      label={sources.length === 1 ? (tr ? 'Kaynağı aç' : 'Open source') :
        (tr ? `Kaynak ${index + 1}` : `Source ${index + 1}`)}/>)}
    {(dates || source !== familyGenealogySource) && !(person && source === familyGenealogySource) && <Source url={familyGenealogySource}
      label={tr ? 'Osmanlı sultanlarının soy çizelgesi' : 'Genealogy of the Ottoman sultans'}/>}
  </>;
}

function RulerDetail({ruler, openRuler, openMember}) {
  const {styles, t, language} = useUI();
  const {portrait} = ruler;
  const parent = rulerById.get(ruler.parentId);
  const children = childrenOf(ruler.id);
  const siblings = parent ? childrenOf(parent.id).filter(item => item.id !== ruler.id) : [];
  const ancestors = ancestorsOf(ruler.id);
  const facts = contextFor(ruler.id);
  const tr = language === 'tr';
  const recordedDaughters = facts.otherChildren.filter(name => / (Sultan|Hatun|Hanım)(?: \([^()]+\))?$/.test(name) && name !== 'Cem Sultan');
  const additions = additionalChildren[ruler.id];
  const daughters = [...recordedDaughters, ...Object.keys(additions?.daughters || {})];
  const princes = [...facts.otherChildren.filter(name => !recordedDaughters.includes(name)),
    ...Object.keys(additions?.sons || {})];
  const familyNames = [...facts.partners, ...princes, ...daughters];
  const namesakes = new Set(familyNames.filter((name, index) => familyNames.indexOf(name) !== index));
  const [council, councilSource] = councilFor(ruler.id);
  return <>
    <Heading title={ruler.name} subtitle={t(ruler.reign)}/>
    <Text accessibilityRole="header" style={styles.section}>{tr ? 'Hayatı ve tahta çıkışı' : 'Life and accession'}</Text>
    <Text selectable style={styles.body}>{rulerBiographies[ruler.id - 1][tr ? 0 : 1]}</Text>
    <Source url={ruler.id === 17 ? muradBiographySource : historySource}
      label={tr ? 'Biyografi kaynağı' : 'Biography source'}/>
    <View style={styles.portrait}>
      <Text accessibilityRole="header" style={styles.section}>{t('Saray ve yönetim merkezi')}</Text>
      <Text style={styles.rowTitle}>{t(facts.seat)}</Text>
      <Text style={styles.meta}>{t(facts.seatNote)}</Text>
      <Source url={facts.seatSource} label="Saray kaynağını aç"/>
    </View>
    <Text accessibilityRole="header" style={styles.section}>{t('Saltanatın dönüm noktaları')}</Text>
    <Text style={styles.body}>{rulerHighlight(language, ruler.id, facts.summary)}</Text>
    <Text accessibilityRole="header" style={styles.section}>{t('Divan ve hükümet')}</Text>
    <Text style={styles.body}>{t(council)}</Text>
    <Source url={councilSource} label="Yönetim kaynağını aç"/>
    <Text accessibilityRole="header" style={styles.section}>{t('Aile kayıtları')}</Text>
    <Text style={styles.meta}>{t('Derlenen adlar kaynaklarda geçen bir seçkidir. Aynı adı taşıyan kişiler ve farklı yazımlar bulunabilir.')}</Text>
    <FamilyNames title={t('Eşler ve hanımlar')} names={facts.partners}
      relationship="consort" namesakes={namesakes} relation={tr ? 'Eşi veya hanımı' : 'Consort'} source={familySource} onSelect={openMember}/>
    <FamilyNames title={tr ? 'Padişah olmayan oğulları' : 'Sons who did not reign'} names={princes}
      relationship="son" namesakes={namesakes} relation={tr ? 'Oğlu' : 'Son'} source={familyGenealogySource} onSelect={openMember}/>
    <FamilyNames title={tr ? 'Kızları' : 'Daughters'} names={daughters}
      relationship="daughter" namesakes={namesakes} relation={tr ? 'Kızı' : 'Daughter'} source={familySource} onSelect={openMember}/>
    <Source url={familyIndex} label="Uluçay · Kadınlar ve kızlar"/>
    {facts.additionalSource && <Source url={facts.additionalSource} label="Aileye ilişkin ek kaynak"/>}
    <View style={styles.dynastyIntro}>
      <Text accessibilityRole="header" style={styles.section}>{t('Soy ağacındaki yeri')}</Text>
      {parent && <RulerCard ruler={parent} relation="Babası" onOpen={openRuler}/>}
      <View style={styles.rulerBranch}>
        <View style={styles.rulerLine}/>
        <View style={styles.currentRuler}>
          {portrait && <Image source={portrait.thumb} style={styles.rulerThumb} resizeMode="contain" accessible={false}/>}
          <Text style={styles.currentRulerText}>{ruler.name}</Text>
        </View>
        {!!children.length && <Text style={styles.date}>{t('Padişah olan oğulları')}</Text>}
        {children.map(child => <RulerCard key={child.id} ruler={child} onOpen={openRuler}/>)}
      </View>
      {!!siblings.length && <>
        <Text style={styles.date}>{t('Padişah olan kardeşleri')}</Text>
        {siblings.map(sibling => <RulerCard key={sibling.id} ruler={sibling} onOpen={openRuler}/>)}
      </>}
    </View>
    {portrait && <>
      <Text accessibilityRole="header" style={styles.section}>{t('Tarihî tasvir')}</Text>
      <View style={styles.portrait}>
        <Action role="link" label={ruler.name + ' portre kaynağı'} onPress={() => openSource(portrait.url, t)}>
          <Image source={portrait.image} style={styles.fullPortrait} resizeMode="contain" accessible={false}/>
        </Action>
        <Text style={styles.meta}>{t(portrait.detail)}</Text>
        <Text style={styles.meta}>{portrait.credit}</Text>
        <Source url={portrait.url} label="Görsel kaynağını aç"/>
      </View>
    </>}
    {ancestors.length > 1 && <>
      <Text accessibilityRole="header" style={styles.section}>{t('Ataları')}</Text>
      <View style={styles.list}>
        {ancestors.map(ancestor => <Row key={ancestor.id} title={ancestor.name} onPress={() => openRuler(ancestor)}/>)}
      </View>
    </>}
    <Source url={ruler.id < 3 ? orhanSource : historySource} label="Tarih kaynağını aç"/>
  </>;
}

function PeriodCover({period, onPress}) {
  const {styles, t} = useUI();
  return <Action label={period.title} style={[styles.hero, styles.periodCover]} onPress={onPress}>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Image source={periodCovers[period.id]} style={styles.heroImage} resizeMode="cover" accessible={false}/>
    </View>
    <View style={styles.coverShade}/>
    <View style={styles.coverLine}>
      <View style={styles.coverCopy}>
        <Text style={styles.heroLink}>{t(period.date)}</Text>
        <Text style={styles.coverTitle}>{t(period.title)}</Text>
      </View>
      <Text accessible={false} style={styles.coverArrow}>→</Text>
    </View>
  </Action>;
}

function HistoryCategories({category, setCategory}) {
  const {styles, t} = useUI();
  return <View accessibilityRole="tablist" style={styles.discoveryCategories}>
    {[['turkic','Türk Tarihi'],['world','Dünya Tarihi']].map(([id,label]) => (
      <Pressable key={id} accessibilityRole="tab" accessibilityLabel={t(label)} accessibilityState={{selected:category === id}}
        style={[styles.discoveryCategory, category === id && styles.discoveryCategoryActive]} onPress={() => setCategory(id)}>
        <Text style={[styles.discoveryCategoryText, category === id && styles.discoveryCategoryTextActive]}>{t(label)}</Text>
      </Pressable>
    ))}
  </View>;
}

function Discover({query, setQuery, openPeriod, openTopic, category, setCategory}) {
  const {styles, colors, language, t} = useUI();
  const term = normalize(query.trim());
  const visiblePeriods = category === 'world' ? worldPeriods : periods;
  const results = term ? [...periods, ...worldPeriods].flatMap(period => [
    {id: period.id, title: period.title, detail: period.date, open: () => openPeriod(period)},
    ...period.topics.map(topic => ({
      id: period.id + topic[0], title: localizeTopicTitle(topic[0], language), original: topic[0],
      detail: period.title, open: () => openTopic(topic, period),
    })),
  ]).filter(item => [item.title, t(item.title), item.original].some(label => label && normalize(label).includes(term))) : [];

  return <>
    <Heading title="Mapped Ages" subtitle="Türk tarihinden dünya tarihine"/>
    <HistoryCategories category={category} setCategory={id => {setCategory(id); setQuery('');}}/>
    <View style={styles.search}>
      <Icon name="search"/>
      <TextInput accessibilityLabel={t('Tarih konularında ara')} style={styles.input}
        value={query} onChangeText={setQuery} placeholder={t('Kişi, olay veya dönem ara')}
        placeholderTextColor={colors.muted} returnKeyType="search" autoCorrect={false}/>
      {!!query && <Action label="Aramayı temizle" style={styles.clear} onPress={() => setQuery('')}>
        <Text style={styles.chevron}>×</Text>
      </Action>}
    </View>
    {term ? <>
      <Text accessibilityRole="header" style={styles.section}>{t('Arama sonuçları')}</Text>
      {results.length ? <View style={styles.list}>
        {results.map(item => <Row key={item.id} title={item.title} detail={item.detail} onPress={item.open}/>)}
      </View> : <Text accessibilityLiveRegion="polite" style={styles.body}>{t('Eşleşen konu bulunamadı.')}</Text>}
    </> : <>
      {category === 'turkic' && <Action style={styles.hero} onPress={() => openPeriod(periods[0])}>
        {/* The illustration is atmospheric, with no historical claims. */}
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Image source={require('./assets/steppe.jpg')} style={styles.heroImage} resizeMode="cover" accessible={false}/>
        </View>
        <View style={styles.heroShade}/>
        <Text style={styles.heroTitle}>{t('Göktürklerden önce kimler vardı?')}</Text>
        <Text style={styles.heroLink}>{t('İç Asya’yı keşfet')}  →</Text>
      </Action>}
      <Text accessibilityRole="header" style={styles.section}>{t('Dönemler')}</Text>
      <View style={styles.list}>
        {visiblePeriods.map(period => <PeriodCover key={period.id} period={period} onPress={() => openPeriod(period)}/>)}
      </View>
    </>}
  </>;
}

function Timeline({openPeriod, openWorldMap, openDynasty, openWorldDynasty, category, setCategory}) {
  const {styles, colors, language, t} = useUI();
  const world = category === 'world';
  const locale = language === 'tr' ? 'tr' : 'en';
  const dynasties = world ? worldDynasties : worldDynasties.filter(entry =>
    ['seljuk', 'timurid', 'safavid', 'mughal'].includes(entry.id));
  return <>
    <Heading title="Zaman çizelgesi"/>
    <HistoryCategories category={category} setCategory={setCategory}/>
    <View style={styles.chronology}>
      <View style={styles.chronologyLine}/>
      {(world ? worldPeriods : periods).map((period, index) => <Action key={period.id} style={styles.timelineRow}
        onPress={() => openPeriod(period)}>
        <View style={[styles.timelineDot, {borderColor: world ? colors.green : eraColors[index]}]}/>
        <View style={styles.copy}>
          <Text style={styles.date}>{t(period.date)}</Text>
          <Text style={styles.timelineTitle}>{t(period.title)}</Text>
        </View>
        <Text accessible={false} style={styles.chevron}>›</Text>
      </Action>)}
    </View>
    <Text accessibilityRole="header" style={styles.section}>{t('Hanedanlar')}</Text>
    <View style={styles.list}>
      <Row title="Osmanlı hanedanı" detail="1299–1922" onPress={openDynasty}/>
      {dynasties.map(entry => <Row key={entry.id} title={entry.name[locale]} detail={entry.span}
        onPress={() => openWorldDynasty(entry)}/>)}
    </View>
    {world && <>
      <Text accessibilityRole="header" style={styles.section}>{t('Haritada dünya tarihinin dönüm noktaları')}</Text>
      <View style={styles.list}>
        {worldTimeline.map(([year, tr, en]) => <Row key={year} title={language === 'tr' ? tr : en}
          detail={year < 0 ? (language === 'tr' ? 'MÖ ' + -year : -year + ' BCE') : String(year)}
          onPress={() => openWorldMap(year)}/>)}
      </View>
    </>}
  </>;
}

const migrationLines = year => migrationFrames.find(frame => frame.year === year).routes;
const turkicMigrationMaps = [
  {lines: migrationLines('840 sonrası'), focus: [96, 44, 1.5], sharedOrigin: true,
    names: [['Orhun bölgesi', 'Orkhon region'], ['Turfan', 'Turfan'], ['Gansu', 'Gansu']]},
  {lines: [...migrationLines('1040'), ...migrationLines('1071')], focus: [49, 40, 1.55], names: [['Orta Asya', 'Central Asia'], ['Horasan', 'Khorasan'], ['İran', 'Iran'], ['Anadolu', 'Anatolia']]},
  {lines: [[[42, 48], [35, 47], [29, 45], [25, 43]]], focus: [34, 46, 1.65], names: [['Karadeniz’in kuzeyindeki bozkırlar', 'Pontic steppe'], ['Balkanlar', 'Balkans']]},
];
const worldMigrationMaps = [
  {...worldMapRoutes[1400], year: '1400', focus: [32, 14, 1.12], article: 'Sahra ve Hint Okyanusu ticaret ağları',
    names: [['Timbuktu', 'Timbuktu'], ['Kuzey Afrika', 'North Africa'], ['Kilwa Kisiwani', 'Kilwa Kisiwani'], ['Batı Hindistan', 'Western India']]},
  {...worldMapRoutes[1750], year: '1750', focus: [-25, 1, 1.18], article: 'Atlantik’te imparatorluklar ve zorunlu göç',
    names: [['Batı Afrika', 'West Africa'], ['Karayipler', 'Caribbean'], ['Orta Afrika', 'Central Africa'], ['Brezilya', 'Brazil']]},
];

function MigrationList({category, setCategory}) {
  const {styles, language, t} = useUI();
  const [selection, setSelection] = useState({turkic: 0, world: 0});
  const index = selection[category];
  const isWorld = category === 'world';
  const maps = isWorld ? worldMigrationMaps : turkicMigrationMaps;
  const map = maps[index];
  const article = isWorld && localizeArticle(map.article, worldArticles[map.article], language);
  const names = isWorld ? maps.map(item => language === 'tr' ? item.title : item.titleEn) : migrations.map(route => t(route.name));
  const stops = useMemo(() => map.lines
    .flatMap((line, lineIndex) => lineIndex && map.sharedOrigin ? [line.at(-1)] : [line[0], line.at(-1)])
    .map((coordinates, stopIndex) => ({
      coordinates, name: map.names[stopIndex][language === 'tr' ? 0 : 1],
    })), [map, language]);
  return <>
    <Heading title="Göç rotaları" subtitle="Çıkış ve varış bölgelerini ve tarihsel sonuçlarını incele."/>
    <HistoryCategories category={category} setCategory={setCategory}/>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist"
      contentContainerStyle={styles.migrationChoices}>
      {names.map((name, position) => <Pressable key={name} accessibilityRole="tab"
        accessibilityState={{selected: position === index}}
        onPress={() => setSelection(previous => ({...previous, [category]: position}))}
        style={[styles.migrationChoice, position === index && styles.dynastyModeActive]}>
        <Text style={styles.rowTitle}>{name}</Text>
      </Pressable>)}
    </ScrollView>
    <MigrationGlobe key={category + index} route={names[index]} lines={map.lines} focus={map.focus} stops={stops}/>
    {isWorld ? <>
      <Heading title={names[index]} subtitle={map.year}/>
      {article && <HistoryArticle article={article}/>}
      <SourceGroup sources={map.sources} onOpenSource={url => openSource(url, t)}/>
    </> : <RouteDetail route={migrations[index]}/>}
  </>;
}

function RouteDetail({route}) {
  const {styles, t, language} = useUI();
  const articleKey = route.name === 'Oğuzlar' ? 'Oğuz göçleri' : route.name;
  const article = historyArticles[articleKey];
  return <>
    <Heading title={t(route.name)} subtitle={t(route.date)}/>
    {route.name === 'Uygurlar' && <Scene image={require('./assets/turfan.jpg')} caption="Turfan vahası"/>}
    <View style={styles.routePanel}>
      <Text accessibilityRole="header" style={styles.routeHeading}>{t('Nereden nereye?')}</Text>
      <View style={styles.stopList}>
        <View style={styles.stopLine}/>
        <RouteStop label="Çıkış" place={route.from}/>
        <RouteStop label="Varış" place={route.to}/>
      </View>
    </View>
    <View style={styles.details}>
      <Text accessibilityRole="header" style={styles.section}>{t('Neden?')}</Text>
      <Text style={styles.body}>{t(route.why)}</Text>
      <View style={styles.divider}/>
      <Text accessibilityRole="header" style={styles.section}>{t('Sonrasında ne oldu?')}</Text>
      <Text style={styles.body}>{t(route.result)}</Text>
    </View>
    {article && <HistoryArticle article={localizeArticle(articleKey, article, language)}/>}
  </>;
}

function RouteStop({label, place}) {
  const {styles, t} = useUI();
  return <View style={styles.stop}>
    <View style={styles.stopDot}/>
    <View style={styles.copy}>
      <Text style={styles.stopLabel}>{t(label)}</Text>
      <Text style={styles.stopPlace}>{t(place)}</Text>
    </View>
  </View>;
}

function PeriodDetail({period, openTopic, openDynasty, openWorldMap}) {
  const {styles, colors, t, language} = useUI();
  return <>
    <View style={[styles.periodBanner, {borderLeftColor: eraColors[periods.indexOf(period)] ?? colors.green}]}>
      <Heading title={t(period.title)} subtitle={t(period.date)}/>
    </View>
    {period.year != null && <Row title="Dönemi kürede aç" onPress={() => openWorldMap(period.year)}/>}
    {period.id === 'ottoman' && <Scene image={require('./assets/istanbul.jpg')} caption="Osmanlı dönemi İstanbul’u"/>}
    {period.id === 'ottoman' && <View style={styles.list}>
      <Row title="Osmanlı hanedanı" detail="36 padişahın soy ağacı ve tarihî tasvirleri" onPress={openDynasty}/>
    </View>}
    <Text accessibilityRole="header" style={styles.section}>{t('Konular')}</Text>
    <View style={styles.list}>
      {period.topics.map(topic => <Row key={topic[0]} title={localizeTopicTitle(topic[0], language)}
        onPress={() => openTopic(topic, period)}/>)}
    </View>
  </>;
}

function HistoryArticle({article}) {
  const {styles, language, t} = useUI();
  const sources = [...new Map([...article.sections.map(section => section[2]), ...(article.sources ?? [])]
    .filter(source => source?.[1])
    .map(source => [source[1], source])).values()];
  return <>
    <SourceGroup sources={sources} onOpenSource={url => openSource(url, t)} alwaysSeparate preserveLabels/>
    <View style={styles.article}>
      {language !== 'tr' && !article.localized && <Text style={styles.meta}>{t('Bu bölümün metinleri Türkçe.')}</Text>}
      <Text selectable style={styles.body}>{article.introduction}</Text>
    </View>
    {article.sections.map(([heading, text, source]) => <View key={heading} style={styles.article}>
      <Text accessibilityRole="header" style={styles.section}>{heading}</Text>
      <Text selectable style={styles.body}>{text}</Text>
      {!!source?.[1] && <Source url={source[1]} label={source[0]}
        shortLabel={'[' + (sources.findIndex(item => item[1] === source[1]) + 1) + ']'}/>}
    </View>)}
  </>;
}

function TopicDetail({topic, period, openTopic, openMigrations, openDynasty, openWorldMap}) {
  const {styles, t, language} = useUI();
  const title = topic[0];
  const original = republicArticles[title] || historyArticles[title] || worldArticles[title];
  const article = original && localizeArticle(title, original, language);
  return <>
    <Heading title={localizeTopicTitle(title, language)} subtitle={article ? article.years : t(period.title)}/>
    {worldTopicYears[title] != null && <Row title="Dönemi kürede aç" onPress={() => openWorldMap(worldTopicYears[title])}/>}
    {article ? <HistoryArticle article={article}/> : <>
      <View style={styles.article}><Text selectable style={styles.body}>{t(topic[1])}</Text></View>
      <Source url={topic[2]}/>
    </>}
    {period.id === 'ottoman' && topic[0] === 'Hanedan ve devlet yönetimi' && <View style={styles.list}>
      <Row title="Osmanlı hanedanı" detail="Soy ağacını ve tarihî tasvirleri aç" onPress={openDynasty}/>
    </View>}
    {topic[0] === 'Bozkırda bir göç günü' &&
      <View style={styles.list}><Row title="Göç rotalarını keşfet" onPress={openMigrations}/></View>}
    <Text accessibilityRole="header" style={styles.section}>{t('İlgili konular')}</Text>
    <View style={styles.list}>
      {period.topics.filter(item => item !== topic).map(item =>
        <Row key={item[0]} title={localizeTopicTitle(item[0], language)} onPress={() => openTopic(item, period)}/>)}
    </View>
  </>;
}

function WorldDynastyOverview({entry, openTree, openMap}) {
  const {styles, language, t} = useUI();
  const locale = language === 'tr' ? 'tr' : 'en';
  return <>
    <Heading title={entry.name[locale]} subtitle={entry.span}/>
    <Row title={locale === 'tr' ? 'Soy ağacını aç' : 'Open family tree'} onPress={openTree}/>
    <Row title={locale === 'tr' ? 'Haritada göster' : 'View on map'} onPress={() => openMap(entry.mapYear, entry.id)}/>
    <Text style={styles.body}>{entry.overview[locale]}</Text>
    <Text accessibilityRole="header" style={styles.section}>{locale === 'tr' ? 'Veraset' : 'Succession'}</Text>
    <Text style={styles.body}>{entry.succession[locale]}</Text>
    <SourceGroup sources={entry.sources.map(url => [new URL(url).hostname.replace(/^www\./, ''), url])} onOpenSource={url => openSource(url, t)}/>
  </>;
}

function WorldDynastyTree({entry, camera}) {
  const {styles, language, t} = useUI();
  const locale = language === 'tr' ? 'tr' : 'en';
  const [person, setPerson] = useState(null);
  const close = () => setPerson(null);
  return <>
    <FamilyTree camera={camera} rulers={entry.people} rootId={entry.rootId} onOpenRuler={setPerson}/>
    <Modal visible={!!person} transparent animationType="fade" onRequestClose={close}>
      <RulerSheetSafeArea style={styles.rulerOverlay}>
        {person && <View style={styles.rulerSheet} accessibilityViewIsModal>
          <View style={styles.rulerSheetHeader}>
            <Text style={[styles.rowTitle, {flexShrink: 1}]}>{person.name}</Text>
            <Pressable style={styles.rulerClose} accessibilityRole="button" accessibilityLabel={t('Kapat')} onPress={close}>
              <Text style={styles.chevron}>×</Text>
            </Pressable>
          </View>
          <ScrollView style={styles.scroller} contentContainerStyle={styles.content}>
            <Text style={styles.meta}>{person.reign}</Text>
            <Text style={styles.body}>{person.life[locale]}</Text>
            <SourceGroup sources={person.sources.map(url => [new URL(url).hostname.replace(/^www\./, ''), url])} onOpenSource={url => openSource(url, t)}/>
          </ScrollView>
        </View>}
      </RulerSheetSafeArea>
    </Modal>
  </>;
}

function Atlas() {
  const {styles, colors, dark, language, t} = useUI();
  const [tab, setTab] = useState('discover');
  const [stack, setStack] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('turkic');
  const camera = useSharedValue(null);
  const [mapPosition, setMapPosition] = useState(1);
  const [mapView, setMapView] = useState('globe');
  const [globeYear, setGlobeYear] = useState(null);
  const [globeDynasty, setGlobeDynasty] = useState(null);
  const screen = stack.at(-1);
  const back = () => setStack(previous => previous.slice(0, -1));
  const push = item => setStack(previous => [...previous, item]);
  const openPeriod = period => push({kind: 'period', period});
  const openTopic = (topic, period) => push({kind: 'topic', topic, period});
  const openDynasty = () => {
    camera.value = null;
    push({kind: 'dynasty'});
  };
  const openChat = () => push({kind: 'dynastyChat'});
  const openWorldDynasty = entry => push({kind: 'worldDynasty', entry});
  const selectTab = id => {
    setStack([]);
    setTab(id);
  };
  const openMigrations = () => {
    setTab('map');
    setStack([{kind: 'migration'}]);
  };
  const openWorldMap = (year, dynasty = null) => {
    setGlobeDynasty(dynasty ? {id: dynasty} : null);
    setGlobeYear(year);
    setMapView('globe');
    selectTab('map');
  };

  useEffect(() => {
    if (!stack.length) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      setStack(previous => previous.slice(0, -1));
      return true;
    });
    return () => listener.remove();
  }, [stack.length]);

  let page;
  if (screen?.kind === 'settings') page = <Settings/>;
  else if (screen?.kind === 'dynasty') page = <Dynasty camera={camera} openMap={() => openWorldMap(1600, 'ottoman')} openChat={openChat}/>;
  else if (screen?.kind === 'dynastyChat') page = <DynastyChat language={language === 'tr' ? 'tr' : 'en'}
    colors={colors} onOpenSource={url => openSource(url, t)}/>;
  else if (screen?.kind === 'worldDynasty') page = <WorldDynastyOverview entry={screen.entry} openMap={openWorldMap}
    openTree={() => {camera.value = null; push({kind: 'worldDynastyTree', entry: screen.entry});}}/>;
  else if (screen?.kind === 'worldDynastyTree') page = <WorldDynastyTree entry={screen.entry} camera={camera}/>;
  else if (screen?.kind === 'period') page = <PeriodDetail period={screen.period} openTopic={openTopic} openDynasty={openDynasty}
    openWorldMap={openWorldMap}/>;
  else if (screen?.kind === 'topic') page = <TopicDetail topic={screen.topic} period={screen.period}
    openTopic={openTopic} openMigrations={openMigrations} openDynasty={openDynasty} openWorldMap={openWorldMap}/>;
  else if (screen?.kind === 'migration') page = <MigrationList category={category} setCategory={setCategory}/>;
  else if (tab === 'dynasties') page = <>
    <Heading title={t('Hanedanlar')}/>
    <Row title={language === 'tr' ? 'Hanedana Sor' : 'Ask the Dynasty'}
      detail={language === 'tr' ? 'Osmanlı veraseti hakkında sohbet et' : 'Chat about Ottoman succession'} onPress={openChat}/>
    <Row title="Osmanlı hanedanı" detail="36 padişahın soy ağacı ve tarihî tasvirleri" onPress={openDynasty}/>
    {worldDynasties.map(entry => <Row key={entry.id} title={entry.name[language === 'tr' ? 'tr' : 'en']}
      detail={entry.span} onPress={() => openWorldDynasty(entry)}/>)}
  </>;
  else if (tab === 'map') page = <>
    <HistoryMap position={mapPosition} setPosition={setMapPosition}
    view={mapView} setView={setMapView} globeYear={globeYear} globeDynasty={globeDynasty}
    onGlobeYearChange={year => {setGlobeYear(year); setGlobeDynasty(null);}} onOpenSource={url => openSource(url, t)}
    onOpenDynasty={(id, sourceName) => {
      setGlobeDynasty({id, sourceName});
      if (id === 'ottoman') openDynasty();
      else openWorldDynasty(worldDynasties.find(entry => entry.id === id));
    }}
    onOpenRepublic={() => openPeriod(periods.find(period => period.id === 'republic'))}/>
    <Row title="Göç rotaları" onPress={openMigrations}/>
  </>;
  else if (tab === 'timeline') page = <Timeline openPeriod={openPeriod} openWorldMap={openWorldMap} openDynasty={openDynasty} openWorldDynasty={openWorldDynasty}
    category={category} setCategory={setCategory}/>;
  else page = <Discover query={query} setQuery={setQuery} openPeriod={openPeriod} openTopic={openTopic}
    category={category} setCategory={setCategory}/>;

  return <SafeAreaView testID="atlas-shell" style={styles.shell} edges={['top', 'left', 'right']}>
    <StatusBar barStyle={dark ? 'light-content' : 'dark-content'}/>
    {screen ? <View style={styles.backBar}>
      <Action label="Geri" style={styles.back} onPress={back}>
        <Text style={styles.backText}>{Platform.OS === 'ios' ? '‹' : '←'}  {t('Geri')}</Text>
      </Action>
    </View> : <View style={styles.utility}>
      <Action label="Ayarlar" style={styles.settingsButton} onPress={() => push({kind: 'settings'})}>
        <Text style={styles.linkText}>{t('Ayarlar')}</Text>
      </Action>
    </View>}
    {['dynasty', 'worldDynastyTree', 'dynastyChat'].includes(screen?.kind) ? page : <ScrollView key={tab + stack.length} keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag" contentContainerStyle={styles.content} style={styles.scroller}>
      {page}
    </ScrollView>}
    <SafeAreaView style={styles.tabSurface} edges={['bottom']}>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {tabs.map(item => {
          const active = tab === item.id;
          return <Pressable key={item.id} accessibilityRole="tab" accessibilityState={{selected: active}}
            accessibilityLabel={t(item.label)} onPress={() => selectTab(item.id)}
            style={({pressed}) => [styles.tab, active && styles.activeTab, pressed && styles.pressed]}>
            <View style={styles.tabIcon}><Icon name={item.icon}/></View>
            <Text style={[styles.tabText, active && styles.activeTabText]}>{t(item.label)}</Text>
          </Pressable>;
        })}
      </View>
    </SafeAreaView>
  </SafeAreaView>;
}

const launchMotion = new Keyframe({
  0: {opacity: 1, transform: [{scale: 0.96}]},
  55: {opacity: 1, transform: [{scale: 1}]},
  100: {opacity: 0, transform: [{scale: 1}]},
}).duration(650).reduceMotion(ReduceMotion.System);

function LaunchMark() {
  const {colors} = useUI();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  useEffect(() => {
    if (!visible) return;
    const timeout = setTimeout(() => setVisible(false), 700);
    return () => clearTimeout(timeout);
  }, [visible]);
  if (!visible) return null;
  return <Animated.View entering={launchMotion} pointerEvents="none" accessible={false}
    accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={[StyleSheet.absoluteFill, {backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center'}]}>
    <Image source={require('./assets/app-icon.png')} style={{width: 88, height: 88, borderRadius: 19}}/>
    <Text style={{color: colors.ink, fontFamily: serif, fontSize: 28, fontWeight: '700', marginTop: 14}}>Mapped Ages</Text>
  </Animated.View>;
}

export default function App() {
  return <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaProvider><PreferenceProvider><Atlas/><LaunchMark/></PreferenceProvider></SafeAreaProvider>
  </GestureHandlerRootView>;
}

const serif = Platform.select({ios: 'Georgia', android: 'serif', default: 'Georgia'});
const makeStyles = colors => StyleSheet.create({
  shell: {flex: 1, backgroundColor: colors.paper},
  utility: {width: '100%', maxWidth: 720, alignSelf: 'center', alignItems: 'flex-end', paddingHorizontal: 20},
  settingsButton: {minHeight: 44, paddingHorizontal: 8, justifyContent: 'center'},
  linkText: {color: colors.green, fontSize: 14, fontWeight: '700'},
  option: {minHeight: 48, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  optionActive: {backgroundColor: colors.light},
  mapIcon: {width: 19, height: 15, borderWidth: 1.5, borderRadius: 3, alignItems: 'center'},
  mapFold: {width: 1.5, height: '100%', transform: [{rotate: '20deg'}]},
  scroller: {flex: 1},
  content: {width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 30, gap: 16},
  backBar: {width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line},
  back: {alignSelf: 'flex-start', minHeight: 48, justifyContent: 'center', paddingRight: 20},
  backText: {color: colors.green, fontSize: 16, fontWeight: '700'},
  headingBlock: {gap: 7},
  heading: {fontFamily: serif, fontSize: 37, fontWeight: '700', color: colors.ink},
  subtitle: {fontSize: 16, color: colors.muted},
  section: {fontSize: 19, fontWeight: '700', color: colors.ink},
  copy: {flex: 1, gap: 4},
  body: {fontSize: 17, lineHeight: 27, color: colors.ink},
  meta: {fontSize: 14, lineHeight: 20, color: colors.muted},
  date: {fontSize: 13, fontWeight: '700', color: colors.copper},
  pressed: {opacity: 0.68},
  search: {minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 7, paddingLeft: 12,
    paddingRight: 4, backgroundColor: colors.surface, borderRadius: 13, borderWidth: 1, borderColor: colors.line},
  input: {flex: 1, paddingVertical: 12, fontSize: 16, color: colors.ink},
  clear: {width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center'},
  hero: {minHeight: 174, padding: 20, justifyContent: 'flex-end', gap: 9,
    backgroundColor: colors.solid, borderRadius: 18, overflow: 'hidden'},
  heroImage: {width: '100%', height: '100%'},
  heroShade: {...StyleSheet.absoluteFillObject, backgroundColor: '#14251CA6'},
  heroTitle: {maxWidth: 350, fontFamily: serif, fontSize: 29, fontWeight: '700', color: colors.onSolid},
  heroLink: {fontSize: 14, fontWeight: '700', color: colors.onSolidMuted},
  periodCover: {minHeight: 162, padding: 16},
  coverShade: {...StyleSheet.absoluteFillObject, backgroundColor: '#12221AA3'},
  coverLine: {flexDirection: 'row', gap: 12, alignItems: 'flex-end', justifyContent: 'space-between'},
  coverCopy: {flex: 1, gap: 3},
  coverTitle: {fontFamily: serif, fontSize: 23, fontWeight: '700', color: colors.onSolid},
  coverArrow: {fontSize: 22, color: colors.onSolid},
  discoveryCategories: {flexDirection:'row', gap:6, padding:4, backgroundColor:colors.light, borderRadius:12},
  discoveryCategory: {flex:1, minHeight:46, alignItems:'center', justifyContent:'center', borderRadius:8, paddingHorizontal:6},
  discoveryCategoryActive: {backgroundColor:colors.green},
  discoveryCategoryText: {color:colors.green, fontWeight:'700', textAlign:'center'},
  discoveryCategoryTextActive: {color:colors.canvas},
  list: {backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.line,
    overflow: 'hidden', gap: StyleSheet.hairlineWidth},
  row: {minHeight: 53, flexDirection: 'row', gap: 11, alignItems: 'center', paddingHorizontal: 14,
    paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line},
  rowTitle: {fontSize: 16, fontWeight: '700', color: colors.ink},
  eraMark: {width: 4, height: 18, borderRadius: 3},
  chevron: {fontSize: 24, color: colors.green},
  chronology: {position: 'relative'},
  chronologyLine: {position: 'absolute', width: 2, backgroundColor: colors.line, left: 6, top: 22, bottom: 26},
  timelineRow: {minHeight: 79, flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 15, paddingRight: 5},
  timelineDot: {marginTop: 4, width: 14, height: 14, borderRadius: 7, borderWidth: 3, backgroundColor: colors.paper},
  timelineTitle: {fontFamily: serif, fontWeight: '700', fontSize: 21, color: colors.ink},
  migrationChoices: {gap: 8, alignItems: 'center'},
  migrationChoice: {minHeight: 44, maxWidth: 240, justifyContent: 'center', paddingHorizontal: 12,
    paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface},
  routePanel: {backgroundColor: colors.solid, padding: 19, borderRadius: 17, gap: 16},
  routeHeading: {color: colors.onSolid, fontSize: 17, fontWeight: '700'},
  stopList: {gap: 18, position: 'relative'},
  stopLine: {position: 'absolute', width: 1, left: 5, top: 8, bottom: 28, backgroundColor: '#BFCAB7'},
  stop: {flexDirection: 'row', gap: 13},
  stopDot: {width: 11, height: 11, borderRadius: 6, marginTop: 3, borderWidth: 2, borderColor: '#F1D1A3', backgroundColor: colors.solid},
  stopLabel: {fontSize: 13, color: '#F1D1A3', fontWeight: '700'},
  stopPlace: {fontSize: 18, color: colors.onSolid, fontWeight: '700'},
  details: {gap: 7, paddingVertical: 3},
  divider: {height: 1, backgroundColor: colors.line, marginVertical: 7},
  periodBanner: {backgroundColor: colors.light, borderLeftWidth: 5, borderRadius: 15, padding: 18},
  article: {backgroundColor: colors.surface, padding: 18, borderRadius: 14, borderWidth: 1, borderColor: colors.line},
  scene: {borderRadius: 14, overflow: 'hidden', backgroundColor: colors.solid},
  sceneImage: {width: '100%', height: 122},
  sceneCaption: {paddingHorizontal: 12, paddingVertical: 7, fontSize: 12, color: colors.onSolid},
  portrait: {gap: 10, padding: 12, borderRadius: 14,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line},
  fullPortrait: {width: '100%', height: 280, borderRadius: 8, backgroundColor: colors.paper},
  dynastyIntro: {padding: 13, gap: 10, borderRadius: 15, backgroundColor: colors.light},
  rulerOverlay: {flex: 1, justifyContent: 'center', backgroundColor: '#0009'},
  rulerSheet: {flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center',
    backgroundColor: colors.paper, borderRadius: 20, overflow: 'hidden'},
  rulerSheetHeader: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingLeft: 16, paddingRight: 8, borderBottomWidth: 1, borderBottomColor: colors.line},
  rulerClose: {minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center'},
  dynastyHeader: {paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10, gap: 9},
  dynastyTitle: {fontFamily: serif, fontSize: 23, fontWeight: '700', color: colors.ink},
  familyToggle: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44},
  dynastySwitch: {flexDirection: 'row', gap: 4, padding: 4, borderRadius: 12, backgroundColor: colors.light},
  dynastyMode: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 6, minHeight: 44, borderRadius: 8},
  dynastyModeActive: {backgroundColor: colors.surface},
  dynastyList: {gap: 9},
  rulerCard: {minHeight: 73, flexDirection: 'row', gap: 10, alignItems: 'center', padding: 8,
    borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line},
  rulerThumb: {width: 46, height: 58, borderRadius: 5, backgroundColor: colors.paper},
  rulerBranch: {position: 'relative', gap: 9, paddingLeft: 13},
  rulerLine: {position: 'absolute', width: 2, backgroundColor: colors.green, left: 3, top: 0, bottom: 15},
  currentRuler: {flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8,
    borderRadius: 12, backgroundColor: colors.green, minHeight: 52},
  currentRulerText: {flex: 1, color: colors.onSolid, fontSize: 17, fontWeight: '700'},
  source: {alignSelf: 'flex-start', minHeight: 44, maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 5},
  sourceText: {fontSize: 12, flexShrink: 1, fontWeight: '600', color: colors.green},
  tabSurface: {backgroundColor: colors.paper, paddingHorizontal: 12, paddingTop: 5, paddingBottom: 5},
  tabs: {flexDirection: 'row', alignSelf: 'center', width: '100%', maxWidth: 720, padding: 4, gap: 3,
    borderRadius: 26, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface},
  tab: {flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2, paddingVertical: 3, gap: 2, borderRadius: 22},
  tabIcon: {minHeight: 23, alignItems: 'center', justifyContent: 'center'},
  activeTab: {backgroundColor: colors.light},
  tabText: {textAlign: 'center', fontSize: 12, color: colors.muted},
  activeTabText: {color: colors.green, fontWeight: '700'},
  icon: {width: 22, height: 22, alignItems: 'center', justifyContent: 'center'},
  compass: {width: 17, height: 17, borderWidth: 1.5, borderRadius: 9, alignItems: 'center', justifyContent: 'center'},
  needle: {width: 3, height: 9, borderRadius: 2, transform: [{rotate: '38deg'}]},
  timelineIcon: {height: 17, width: 14, justifyContent: 'space-between', alignItems: 'center'},
  iconTrack: {position: 'absolute', width: 1.5, top: 1, bottom: 1, left: 6.25},
  iconDot: {width: 4, height: 4, borderRadius: 2},
  routeIcon: {width: 19, height: 17, justifyContent: 'space-between'},
  routeIconLine: {position: 'absolute', height: 1.5, width: 13, left: 3, top: 8, transform: [{rotate: '39deg'}]},
  routeIconDot: {width: 6, height: 6, borderWidth: 1.5, borderRadius: 3},
  routeIconEnd: {alignSelf: 'flex-end'},
  lens: {width: 12, height: 12, borderWidth: 1.5, borderRadius: 6, marginRight: 3, marginBottom: 3},
  handle: {position: 'absolute', height: 1.5, width: 6, right: -5, bottom: -2, transform: [{rotate: '45deg'}]},
});
