import React, {useEffect, useRef, useState} from 'react';
import {Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {SourceGroup} from './SourceGroup';

const endpoint = process.env.EXPO_PUBLIC_DYNASTY_CHAT_URL ||
  'https://mapped-ages-dynasty-chat.spectrum-penacafe-beograd.workers.dev/ask';

export function DynastyChat({language, colors, onBack, onOpenSource}) {
  const tr = language === 'tr';
  const [question, setQuestion] = useState('');
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState(null);
  const active = useRef(null);
  const field = useRef(null);
  useEffect(() => () => {
    active.current?.abort();
    active.current = null;
  }, []);

  function confirmSend() {
    Alert.alert(tr ? 'Soruyu Cloudflare’a gönder?' : 'Send question to Cloudflare?',
      tr ? 'Cloudflare Workers AI yanıt üretmek için soru metnini işler.' : 'Cloudflare Workers AI processes your question to generate an answer.',
      [{text: tr ? 'Vazgeç' : 'Cancel', style: 'cancel'}, {text: tr ? 'Gönder' : 'Send', onPress: ask}]);
  }

  async function ask() {
    const value = question.trim();
    if (!value || active.current || !endpoint) return;
    const controller = new AbortController();
    active.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    setPending(true);
    setResult(null);
    field.current?.blur();
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question: value, language}), signal: controller.signal,
      });
      if (!response.ok) throw new Error('Chat unavailable');
      const body = await response.json();
      if (active.current === controller) setResult(body);
    } catch {
      if (active.current === controller) setResult({error: true});
    } finally {
      clearTimeout(timeout);
      if (active.current === controller) {
        active.current = null;
        setPending(false);
      }
    }
  }

  const text = {color: colors.ink};
  const action = {color: colors.green};
  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Pressable onPress={onBack} accessibilityRole="button" style={styles.control}>
        <Text style={action}>{tr ? '← Veraset' : '← Succession'}</Text>
      </Pressable>
      <Text accessibilityRole="header" style={[styles.title, text]}>{tr ? 'Hanedana Sor' : 'Ask the Dynasty'}</Text>
      <Text style={text}>{tr ? 'Osmanlı veraseti hakkında yapay zekâya soru sor. Sorun cevap üretmek üzere Cloudflare’a gönderilir. Kişisel bilgi yazma.' : 'Ask AI about Ottoman succession. Your question is sent to Cloudflare to generate an answer. Leave out personal information.'}</Text>
      <TextInput ref={field} value={question} onChangeText={setQuestion} multiline maxLength={350}
        editable={!!endpoint && !pending} accessibilityLabel={tr ? 'Sorun' : 'Your question'}
        placeholder={tr ? 'Örn. I. Mustafa neden tahta çıktı?' : 'E.g. Why did Mustafa I inherit the throne?'}
        placeholderTextColor={colors.muted} style={[styles.input, text, {borderColor: colors.line}]}/>
      <Pressable onPress={confirmSend} accessibilityRole="button" disabled={!endpoint || pending || !question.trim()}
        style={styles.control}>
        <Text style={action}>{pending ? (tr ? 'Yanıt hazırlanıyor…' : 'Preparing an answer…') : (tr ? 'Sor' : 'Ask')}</Text>
      </Pressable>
      {!endpoint && <Text style={text}>{tr ? 'Sohbet henüz kullanıma açık değil.' : 'Chat is not available yet.'}</Text>}
      {result && <View accessibilityLiveRegion="polite">
        <Text selectable style={text}>{result.error ? (tr ? 'Sohbet şu anda kullanılamıyor. Tekrar dene.' : 'Chat is temporarily unavailable. Try again.') :
          result.answer || (tr ? 'Bu soruyu yanıtlamak için kaynaklarda yeterli bilgi yok.' : 'The available sources do not answer this question.')}</Text>
        {!!result.sources?.length && <SourceGroup sources={result.sources} preserveLabels onOpenSource={onOpenSource}/>}
      </View>}
    </ScrollView>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  content: {width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 24, gap: 12},
  title: {fontSize: 26, fontWeight: '700'},
  control: {minHeight: 44, alignSelf: 'stretch', justifyContent: 'center'},
  input: {minHeight: 72, maxHeight: 140, borderWidth: 1, borderRadius: 12, padding: 12, textAlignVertical: 'top'},
});
