import React, {createContext, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {Platform, useColorScheme} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {languages, translate} from './localization';


const legacyKey = '@tarih-rotasi/preferences-v1';
const storedKey = Platform.OS === 'ios' ? '@tarih-rotasi/preferences-v2' : legacyKey;
const choices = ['system', 'light', 'dark'];
const defaults = {language: 'en', appearance: 'system'};
const colors = {
  light: {
    paper: '#F5F0E6', surface: '#FFFBF3', ink: '#222B26', green: '#204438',
    muted: '#545E54', line: '#DAD2C3', copper: '#87462F', light: '#E5ECE0',
    solid: '#204438', onSolid: '#FFFBF3', onSolidMuted: '#F0D2AD',
    canvas: '#EAE5D9', canvasLine: '#52776A', photo: '#D9CBB5',
  },
  dark: {
    paper: '#171E1B', surface: '#222B27', ink: '#F7F0DF', green: '#A9D3BA',
    muted: '#C0CCBF', line: '#414F45', copper: '#F0AF90', light: '#294135',
    solid: '#244539', onSolid: '#FFFBF3', onSolidMuted: '#F0D2AD',
    canvas: '#1C2822', canvasLine: '#8FBAA2', photo: '#384B40',
  },
};
const Preferences = createContext(null);


export function PreferenceProvider({children}) {
  const system = useColorScheme();
  const [preferences, setPreferences] = useState(defaults);
  const [loaded, setLoaded] = useState(false);
  const edited = useRef(false);
  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        let saved = JSON.parse(await AsyncStorage.getItem(storedKey));
        if (!saved && storedKey !== legacyKey) {
          // Older builds stored Turkish even when the user had never picked a language.
          const legacy = JSON.parse(await AsyncStorage.getItem(legacyKey));
          if (legacy) saved = {appearance: legacy.appearance};
        }
        if (!active || edited.current || !saved) return;
        const {language, appearance} = saved;
        setPreferences({
          language: languages.some(([code]) => code === language) ? language : defaults.language,
          appearance: choices.includes(appearance) ? appearance : defaults.appearance,
        });
      } catch {
        // An unreadable record falls back to the defaults.
      } finally {
        if (active) setLoaded(true);
      }
    }
    restore();
    return () => {active = false;};
  }, []);
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(storedKey, JSON.stringify(preferences)).catch(() => {});
  }, [loaded, preferences]);
  const value = useMemo(() => {
    const {appearance, language} = preferences;
    const dark = appearance === 'dark' || (appearance === 'system' && system === 'dark');
    const update = patch => {
      edited.current = true;
      setPreferences(previous => ({...previous, ...patch}));
    };
    return {
      language, appearance, dark,
      colors: colors[dark ? 'dark' : 'light'],
      setLanguage: language => update({language}),
      setAppearance: appearance => update({appearance}),
      t: text => translate(language, text),
    };
  }, [preferences, system]);
  return <Preferences.Provider value={value}>{children}</Preferences.Provider>;
}


export function usePreferences() {
  return useContext(Preferences);
}
