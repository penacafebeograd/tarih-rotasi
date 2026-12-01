import React, {useState} from 'react';
import {Modal, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import {localizeSource} from './article-localization';
import {usePreferences} from './preferences';

export function SourceGroup({sources, onOpenSource, alwaysSeparate = false, preserveLabels = false}) {
  const {colors, language, t} = usePreferences();
  const {top, bottom, left, right} = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const separate = alwaysSeparate || sources.length >= 4;
  const renderLinks = numbered => sources.map((source, index) => {
    const [label, url] = preserveLabels ? source : localizeSource(source, language);
    return <Pressable key={url} accessibilityRole="link" onPress={() => onOpenSource(url)}
      style={[styles.target, numbered && {borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.line}]}>
      <Text style={[styles.link, {color: colors.green}]}>{numbered ? (index + 1) + '. ' : ''}{label} ↗</Text>
    </Pressable>;
  });
  if (!sources.length) return null;
  if (!separate) return <View>{renderLinks(false)}</View>;
  return <View>
    <Pressable accessibilityRole="button" accessibilityLabel={t('Kaynakça')} style={styles.target} onPress={() => setOpen(true)}>
      <Text style={[styles.link, {color: colors.green}]}>{t('Kaynakça')} ({sources.length}) →</Text>
    </Pressable>
    <Modal visible={open} onRequestClose={close}>
      <SafeAreaView edges={{top: 'maximum', bottom: 'maximum', left: 'maximum', right: 'maximum'}}
        style={[styles.screen, {backgroundColor: colors.paper, paddingTop: top, paddingBottom: bottom, paddingLeft: left + 20, paddingRight: right + 20}]}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Geri')} style={styles.target} onPress={close}>
          <Text style={[styles.link, {color: colors.green}]}>← {t('Geri')}</Text>
        </Pressable>
        <Text accessibilityRole="header" style={[styles.title, {color: colors.ink}]}>{t('Kaynakça')}</Text>
        <ScrollView>{renderLinks(true)}</ScrollView>
      </SafeAreaView>
    </Modal>
  </View>;
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  title: {fontSize: 24, fontWeight: '700', marginBottom: 12},
  target: {minHeight: 44, justifyContent: 'center', paddingVertical: 5},
  link: {fontSize: 12, lineHeight: 18, fontWeight: '600'},
});
