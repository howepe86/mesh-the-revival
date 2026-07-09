import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { WebView } from 'react-native-webview';

const STORAGE_KEY = 'mesh.webUrl';
const DEFAULT_PORT = 5173;

function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!url) return '';
  if (!/^https?:\/\//i.test(url)) {
    url = `http://${url}`;
  }
  return url.replace(/\/$/, '');
}

function MeshApp() {
  const [webUrl, setWebUrl] = useState<string | null>(null);
  const [draftUrl, setDraftUrl] = useState('');
  const [booting, setBooting] = useState(true);
  const [webViewLoading, setWebViewLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadUrl() {
      const envUrl = Constants.expoConfig?.extra?.webUrl as string | undefined;
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const initial = normalizeUrl(envUrl || stored || '');
      setWebUrl(initial || null);
      setDraftUrl(initial.replace(/^https?:\/\//, ''));
      setBooting(false);
    }

    loadUrl();
  }, []);

  const handleConnect = useCallback(async () => {
    const url = normalizeUrl(draftUrl);
    if (!url) {
      setError(`Enter your computer's IP and port (e.g. 192.168.1.5:${DEFAULT_PORT})`);
      return;
    }

    setError(null);
    await AsyncStorage.setItem(STORAGE_KEY, url);
    setWebUrl(url);
    setWebViewLoading(true);
  }, [draftUrl]);

  const handleChangeServer = useCallback(() => {
    setWebUrl(null);
    setError(null);
    setWebViewLoading(false);
  }, []);

  if (booting) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6B9D96" />
      </View>
    );
  }

  if (!webUrl) {
    return (
      <SafeAreaView style={styles.setup}>
        <StatusBar style="dark" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.setupInner}
        >
          <Text style={styles.logo}>Mesh</Text>
          <Text style={styles.subtitle}>Connect to your dev server</Text>
          <Text style={styles.help}>
            {'1. On your Mac, run: pnpm dev:iphone\n'}
            {'2. Enter the URL shown in the terminal\n'}
            {'3. iPhone must be on the same Wi-Fi network'}
          </Text>
          <TextInput
            style={styles.input}
            placeholder={`192.168.1.5:${DEFAULT_PORT}`}
            placeholderTextColor="#999"
            autoCapitalize="none"
            autoCorrect={false}
            value={draftUrl}
            onChangeText={setDraftUrl}
            keyboardType="url"
            returnKeyType="go"
            onSubmitEditing={handleConnect}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={handleConnect}>
            <Text style={styles.buttonText}>Connect</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      {webViewLoading ? (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#6B9D96" />
        </View>
      ) : null}
      <WebView
        source={{ uri: webUrl }}
        style={styles.webview}
        onLoadStart={() => setWebViewLoading(true)}
        onLoadEnd={() => setWebViewLoading(false)}
        onError={() => {
          setWebViewLoading(false);
          setError('Could not load the app. Check that the dev server is running and the URL is correct.');
          setWebUrl(null);
        }}
        onHttpError={() => {
          setWebViewLoading(false);
          setError('Server returned an error. Make sure pnpm dev:iphone is running.');
          setWebUrl(null);
        }}
        allowsBackForwardNavigationGestures
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        originWhitelist={['*']}
        setSupportMultipleWindows={false}
      />
      {__DEV__ ? (
        <TouchableOpacity style={styles.changeServer} onPress={handleChangeServer}>
          <Text style={styles.changeServerText}>Change server</Text>
        </TouchableOpacity>
      ) : null}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MeshApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  setup: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  setupInner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  logo: {
    fontSize: 36,
    fontWeight: '700',
    color: '#6B9D96',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111111',
    textAlign: 'center',
  },
  help: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666666',
    marginVertical: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111111',
    backgroundColor: '#f8f8f8',
  },
  error: {
    color: '#d4183d',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#6B9D96',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  webview: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    zIndex: 1,
  },
  changeServer: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  changeServerText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
});
