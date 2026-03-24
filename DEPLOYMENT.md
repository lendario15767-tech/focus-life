# 📱 Guia de Publicação e Criação de APK

## Focus Life - Deployment & Mobile Guide

### ✨ Features de Produção Implementadas

- ✅ PWA (Progressive Web App)
- ✅ Service Worker (Offline Support)
- ✅ Web App Manifest
- ✅ Dark Mode
- ✅ Responsivo (Desktop, Tablet, Mobile)
- ✅ Safe Areas para Notch Devices
- ✅ Otimizado para iOS e Android
- ✅ Input Optimization (44px hit targets)
- ✅ Pomodoro Timer Funcional
- ✅ localStorage Seguro

---

## 🌐 Publicação Web

### 1. Build para Produção

```bash
npm run build
```

Isso criará a pasta `dist/` com todos os arquivos otimizados.

### 2. Deploy em Vercel (Recomendado)

```bash
# Instale Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### 3. Deploy em Netlify

```bash
# Instale Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### 4. Deploy em Firebase

```bash
# Instale Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Deploy
firebase deploy
```

---

## 📱 Criar APK com Capacitor

### 1. Instale Capacitor

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios
```

### 2. Initialize Capacitor

```bash
npx cap init
```

Siga as instruções:
- **App name:** Focus Life
- **App Package ID:** com.focuslife.app

### 3. Build do Projeto

```bash
npm run build
```

### 4. Adicione Plataforma Android

```bash
npx cap add android
```

### 5. Build APK

```bash
# Abre Android Studio
npx cap open android
```

Dentro do Android Studio:
1. Build > Build Bundle(s) / APK(s) > Build APK(s)
2. Aguarde a compilação
3. APK será criado em: `android/app/release/app-release.apk`

### 6. Para Signed APK (Publicação)

```bash
# Gere uma keystore
keytool -genkey -v -keystore my-release-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias my-key-alias
```

Configure em `android/app/build.gradle`:

```gradle
signingConfigs {
    release {
        storeFile file('../../my-release-key.keystore')
        storePassword 'your_password'
        keyAlias 'my-key-alias'
        keyPassword 'your_password'
    }
}
```

---

## 🍎 Publicação iOS

### 1. Adicione iOS

```bash
npx cap add ios
```

### 2. Abra Xcode

```bash
npx cap open ios
```

### 3. Configure Assinatura

- Abra proyecto.xcworkspace
- Select Target > Signing & Capabilities
- Login com Apple ID

### 4. Build & Archive

- Product > Archive
- Upload para App Store Connect

---

## 🔧 Otimizações Implementadas

### Performance
- ✅ Code splitting automático
- ✅ Lazy loading de rotas
- ✅ Minificação de assets
- ✅ Cache estratégico
- ✅ Service Worker para offline

### Acessibilidade
- ✅ Controles com 44px mínimo
- ✅ Suporte a tema claro/escuro
- ✅ ARIA labels
- ✅ Navegação por teclado

### Mobile
- ✅ Viewport otimizada
- ✅ Safe areas para notch
- ✅ Touch-friendly (sem zoom)
- ✅ Scrolling nativo (-webkit-overflow-scrolling)

---

## 📊 Checklist Pré-Publicação

### Geral
- [ ] Código lint sem erros
- [ ] Todas features testadas
- [ ] Build sem warnings
- [ ] Performance OK (Lighthouse 90+)

### Web
- [ ] Domínio configurado
- [ ] SSL certificate instalado
- [ ] Meta tags corretas
- [ ] Open Graph tags

### Mobile
- [ ] APK testado em diversos dispositivos
- [ ] Ícones em todas resoluções
- [ ] Screenshots adicionadas
- [ ] Descrição em App Store

---

## 🚀 Checklist Pre-Launch

### App Store Connect (iOS)
1. [ ] Bundle ID configurado
2. [ ] Certificados válidos
3. [ ] Screenshots (5.5" and 6.7")
4. [ ] Descrição em português
5. [ ] Keywords relevantes
6. [ ] Categoria: Produtividade
7. [ ] Versão mínima do iOS: 13.0

### Google Play (Android)
1. [ ] Aplicação assinada
2. [ ] Version code incrementado
3. [ ] Descrição traduzida
4. [ ] 2-4 Screenshots de cada formato
5. [ ] Feature graphic (1024x500px)
6. [ ] Icon (512x512px)
7. [ ] Categoria: Produtividade/Lifestyle

---

## 📈 Variáveis de Ambiente

Crie `.env.production`:

```
VITE_API_URL=https://api.focuslife.com
VITE_APP_VERSION=1.0.0
```

---

## 🔐 Segurança

- ✅ Dados armazenados localmente
- ✅ Sem requisições inseguras
- ✅ Content Security Policy
- ✅ Sem exposição de secrets

---

## 📊 Monitoramento

### Recomendado
- Sentry (Error Tracking)
- Firebase Analytics
- Crashlytics

```bash
npm install @sentry/react
npm install firebase
```

---

## 💡 Dicas Extras

1. **Google Play Console:** Custa $25 (uma vez)
2. **Apple Developer:** Custa $99/ano
3. **Testing:** Use TestFlight (iOS) e Beta Testing (Android)
4. **Versionamento:** Siga semver (1.0.0)
5. **Changelog:** Mantenha sempre atualizado

---

## 🆘 Troubleshooting

### APK não instala
```bash
# Limpar build
npx cap clean
npm run build
npx cap sync android
```

### Erro de assinatura
```bash
# Verificar chave
keytool -list -v -keystore my-release-key.keystore
```

### iOS Build falha
```bash
# Atualizar dependências
cd ios
pod install --repo-update
cd ..
```

---

**Parabéns! Seu app está pronto para o mundo! 🎉**

Para mais info: https://capacitorjs.com/docs
