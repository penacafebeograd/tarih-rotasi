import React, {useEffect, useRef, useState} from 'react';
import {View, Text} from 'react-native';
import {WebView} from 'react-native-webview';
import {globeDocument} from './globe-renderer';
import {usePreferences} from './preferences';

const source = {html: globeDocument};

export function MigrationGlobe({route, lines, focus, stops}) {
  const {colors, dark, t} = usePreferences();
  const web = useRef(null);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(null);
  const send = code => web.current?.injectJavaScript(code + ';true;');

  useEffect(() => {
    if (!ready) return;
    const frame = {dark, routes: lines, places: stops, areas: [], borders: false, markers: true, routeArrows: true};
    send('window.setGlobeFrame(' + JSON.stringify(frame) + ',null);window.focusGlobe(' + focus.join(',') + ')');
  }, [ready, dark, lines, focus, stops]);

  const onMessage = event => {
    let message;
    try { message = JSON.parse(event.nativeEvent.data); } catch { return; }
    if (message.type === 'ready') setReady(true);
    if (message.type === 'selection') setSelected(message.hit?.kind === 'place' ? message.hit.index : null);
  };

  return <View style={{gap: 6}}>
    <View style={{height: 280, borderRadius: 16, overflow: 'hidden', backgroundColor: colors.canvas}}>
      <WebView ref={web} source={source} originWhitelist={['about:blank']} onMessage={onMessage}
        scrollEnabled={false} nestedScrollEnabled={false} style={{backgroundColor: colors.canvas}}
        accessibilityLabel={route}/>
    </View>
    <Text style={{color: colors.muted, fontSize: 13}}>
      {selected !== null && stops[selected] ? stops[selected].name : t('Küreyi döndür, yakınlaştır veya duraklara dokun.')}
    </Text>
    <Text style={{color: colors.muted, fontSize: 13}}>{t('Çizgiler hareketin yaklaşık yönünü gösterir.')}</Text>
  </View>;
}
