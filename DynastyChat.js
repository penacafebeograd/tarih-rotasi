import React, {useEffect, useRef, useState} from 'react';
import {Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {SourceGroup} from './SourceGroup';

const endpoint = process.env.EXPO_PUBLIC_DYNASTY_CHAT_URL ||
  'https://mapped-ages-dynasty-chat.spectrum-penacafe-beograd.workers.dev/ask';

export function DynastyChat({language, colors, onOpenSource}) {
  const tr = language === 'tr';
  const [question, setQuestion] = useState('');
  const [pending, setPending] = useState(false);
  const [turns, setTurns] = useState([]);
  const nextId = useRef(0);
  const history = useRef(null);
  const updateTurn = (id, changes) => setTurns(previous => previous.map(turn => turn.id === id ? {...turn, ...changes} : turn));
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
    const id = nextId.current++;
    setTurns(previous => [...previous, {id, question: value, result: null, reportStatus: ''}]);
    setQuestion('');
    field.current?.blur();
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question: value, language}), signal: controller.signal,
      });
      if (!response.ok) throw new Error('Chat unavailable');
      const body = await response.json();
      if (active.current === controller) updateTurn(id, {result: body});
    } catch {
      if (active.current === controller) updateTurn(id, {result: {error: true}});
    } finally {
      clearTimeout(timeout);
      if (active.current === controller) {
        active.current = null;
        setPending(false);
      }
    }
  }

  async function reportAnswer({id, result, reportStatus}) {
    if (!result?.answer || active.current || reportStatus === 'sent') return;
    const controller = new AbortController();
    active.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    updateTurn(id, {reportStatus: 'sending'});
    try {
      const response = await fetch(endpoint.replace(/\/ask\/?$/, '/report'), {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({answer: result.answer, language}), signal: controller.signal,
      });
      if (!response.ok || !(await response.json()).received) throw new Error('Report unavailable');
      if (active.current === controller) updateTurn(id, {reportStatus: 'sent'});
    } catch {
      if (active.current === controller) updateTurn(id, {reportStatus: 'error'});
    } finally {
      clearTimeout(timeout);
      if (active.current === controller) active.current = null;
    }
  }

  function confirmReport(turn) {
    Alert.alert(tr ? 'Yanıtı bildir?' : 'Report this answer?',
      tr ? 'Yanıt metni incelenmesi için Pena Studio’ya gönderilir.' : 'This answer will be sent to Pena Studio for review.',
      [{text: tr ? 'Vazgeç' : 'Cancel', style: 'cancel'}, {text: tr ? 'Bildir' : 'Report', onPress: () => reportAnswer(turn)}]);
  }

  const text = {color: colors.ink};
  const action = {color: colors.green};
  return <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView ref={history} style={styles.history} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled"
      onContentSizeChange={() => history.current?.scrollToEnd({animated: false})}>
      <Text accessibilityRole="header" style={[styles.title, text]}>{tr ? 'Hanedana Sor' : 'Ask the Dynasty'}</Text>
      <Text style={text}>{tr ? 'Osmanlı veraseti hakkında yapay zekâya soru sor. Sorun cevap üretmek üzere Cloudflare’a gönderilir. Kişisel bilgi yazma.' : 'Ask AI about Ottoman succession. Your question is sent to Cloudflare to generate an answer. Leave out personal information.'}</Text>
      {!endpoint && <Text style={text}>{tr ? 'Sohbet henüz kullanıma açık değil.' : 'Chat is not available yet.'}</Text>}
      {turns.map(turn => {
        const {id, result, reportStatus} = turn;
        return <View key={id} style={styles.exchange}>
          <View style={[styles.bubble, styles.question, {backgroundColor: colors.light}]}>
            <Text selectable style={text}>{turn.question}</Text>
          </View>
          <View accessibilityLiveRegion="polite" style={[styles.bubble, {backgroundColor: colors.surface}]}>
          {!result ? <Text style={text}>{tr ? 'Yanıt hazırlanıyor…' : 'Preparing an answer…'}</Text> : <>
        <Text selectable style={text}>{result.error ? (tr ? 'Sohbet şu anda kullanılamıyor. Tekrar dene.' : 'Chat is temporarily unavailable. Try again.') :
          result.answer || (tr ? 'Bu soruyu yanıtlamak için kaynaklarda yeterli bilgi yok.' : 'The available sources do not answer this question.')}</Text>
        {!!result.sources?.length && <SourceGroup sources={result.sources} preserveLabels onOpenSource={onOpenSource}/>}
        {!!result.answer && <Pressable onPress={() => confirmReport(turn)} accessibilityRole="button"
          disabled={reportStatus === 'sending' || reportStatus === 'sent'} style={styles.control}>
          <Text style={action}>{reportStatus === 'sent' ? (tr ? 'Yanıt bildirildi' : 'Answer reported') :
            reportStatus === 'sending' ? (tr ? 'Gönderiliyor…' : 'Sending…') :
              (tr ? 'Yanıtı bildir' : 'Report answer')}</Text>
        </Pressable>}
        {reportStatus === 'error' && <Text style={text}>{tr ? 'Bildirim gönderilemedi. Tekrar dene.' : 'Could not send the report. Try again.'}</Text>}
          </>}
          </View>
        </View>;
      })}
    </ScrollView>
    <View style={[styles.composer, {borderTopColor: colors.line, backgroundColor: colors.paper}]}>
      <TextInput ref={field} value={question} onChangeText={setQuestion} multiline maxLength={350}
        editable={!!endpoint && !pending} accessibilityLabel={tr ? 'Sorun' : 'Your question'}
        placeholder={tr ? 'Örn. I. Mustafa neden tahta çıktı?' : 'E.g. Why did Mustafa I inherit the throne?'}
        placeholderTextColor={colors.muted} style={[styles.input, text, {borderColor: colors.line}]}/>
      <Pressable onPress={confirmSend} accessibilityRole="button" disabled={!endpoint || pending || turns.some(turn => turn.reportStatus === 'sending') || !question.trim()}
        style={styles.send}>
        <Text style={action}>{tr ? 'Gönder' : 'Send'}</Text>
      </Pressable>
    </View>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  content: {width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 24, gap: 12},
  title: {fontSize: 26, fontWeight: '700'},
  control: {minHeight: 44, alignSelf: 'stretch', justifyContent: 'center'},
  history: {flex: 1},
  exchange: {gap: 8},
  bubble: {alignSelf: 'flex-start', maxWidth: '94%', padding: 12, borderRadius: 14},
  question: {alignSelf: 'flex-end', maxWidth: '84%'},
  composer: {flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderTopWidth: StyleSheet.hairlineWidth},
  send: {minHeight: 44, minWidth: 54, alignItems: 'center', justifyContent: 'center'},
  input: {flex: 1, minHeight: 44, maxHeight: 110, borderWidth: 1, borderRadius: 14, padding: 10, textAlignVertical: 'top'},
});
