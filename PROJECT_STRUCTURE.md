# 🎮 PokeNative - Struttura del Progetto

Un'app React Native con Expo per esplorare il mondo Pokemon, completa di autenticazione utente, navigazione e gestione dati.

## 📁 Struttura del Progetto

```
PokeNative/
├── 📦 package.json                          # Dipendenze e script npm del progetto
├── 📦 package-lock.json                     # Lock file per versioni esatte delle dipendenze
├── ⚙️ tsconfig.json                         # Configurazione TypeScript
├── 🚀 index.ts                              # Punto di ingresso dell'app (Expo)
├── 📱 App.tsx                               # Componente radice dell'app con providers
├── ⚙️ app.json                              # Configurazione Expo (metadata, build settings)
├── 📋 architecture.txt                       # Documentazione dell'architettura del progetto
├── 🚫 .gitignore                            # File da ignorare in Git
│
├── 🎨 assets/                                # Risorse statiche dell'app
│   ├── 🖼️ icon.png                          # Icona principale dell'app
│   ├── 🖼️ adaptive-icon.png                 # Icona adattiva per Android
│   ├── 🖼️ favicon.png                       # Favicon per web
│   ├── 🖼️ splash-icon.png                   # Icona per splash screen
│   │
│   ├── 🎯 icons/                            # Icone dell'interfaccia
│   │   ├── 🖼️ ic_collection.png             # Icona sezione collezione
│   │   ├── 🖼️ ic_news.png                   # Icona sezione notizie
│   │   ├── 🖼️ ic_nuzlock.png                # Icona modalità Nuzlocke
│   │   ├── 🖼️ ic_pokedex.png                # Icona Pokedex
│   │   └── 🖼️ ic_shadow.png                 # Icona ombra
│   │
│   ├── 🖼️ images/                           # Immagini decorative
│   │   ├── 🖼️ pokedex-card-background.png   # Sfondo card Pokedex
│   │   ├── 🖼️ pokeball-background.png       # Sfondo con Pokeball
│   │   └── 🖼️ placeholder-trainer.png       # Placeholder allenatore
│   │
│   └── ✨ effects/                          # Effetti visivi
│       ├── 🖼️ red-blur-effect.png          # Effetto blur rosso generico
│       └── 🌈 blur/                         # Effetti blur per tipi Pokemon
│           ├── 🖼️ bug-blur.png              # Effetto blur tipo Coleottero
│           ├── 🖼️ dark-blur.png             # Effetto blur tipo Buio
│           ├── 🖼️ dragon-blur.png           # Effetto blur tipo Drago
│           ├── 🖼️ electric-blur.png         # Effetto blur tipo Elettro
│           ├── 🖼️ fairy-blur.png            # Effetto blur tipo Folletto
│           ├── 🖼️ fightling-blur.png        # Effetto blur tipo Lotta
│           ├── 🖼️ fire-blur.png             # Effetto blur tipo Fuoco
│           ├── 🖼️ flying-blur.png           # Effetto blur tipo Volante
│           ├── 🖼️ grass-blur.png            # Effetto blur tipo Erba
│           ├── 🖼️ ground-blur.png           # Effetto blur tipo Terra
│           ├── 🖼️ ice-blur.png              # Effetto blur tipo Ghiaccio
│           ├── 🖼️ normal-blur.png           # Effetto blur tipo Normale
│           ├── 🖼️ poison-blur.png           # Effetto blur tipo Veleno
│           ├── 🖼️ poison-blur-1.png         # Variante effetto blur tipo Veleno
│           ├── 🖼️ psychic-blur.png          # Effetto blur tipo Psico
│           ├── 🖼️ rock-blur.png             # Effetto blur tipo Roccia
│           ├── 🖼️ steel-blur.png            # Effetto blur tipo Acciaio
│           └── 🖼️ water-blur.png            # Effetto blur tipo Acqua
│
├── 🔤 constants/                            # Costanti dell'applicazione
│   └── 📝 strings.ts                       # Stringhe localizzate e testi dell'app
│
├── 🏛️ domain/                              # Logica di business e modelli
│   └── 📊 model/                           # Modelli di dati
│       ├── 🐾 Pokemon.ts                   # Interfaccia modello Pokemon
│       └── 🏷️ PokemonTypes.ts              # Enum tipi Pokemon e colori associati
│
├── 📡 data/                                # Gestione dati e API
│   └── 🌐 api/                            # Servizi API
│       ├── ⚙️ axiosInstance.ts             # Configurazione client HTTP
│       ├── 🐾 pokemonService.ts            # Servizio API per dati Pokemon
│       └── 🔄 evolutionService.ts          # Servizio API per evoluzioni Pokemon
│
└── 🎨 ui/                                  # Interfaccia utente
    ├── 🎭 theme/                           # Sistema di theming
    │   ├── 🎨 colors.tsx                   # Palette colori dell'app
    │   ├── ✍️ textStyles.tsx               # Stili tipografici (h1, h2, body, etc.)
    │   └── 🔄 themeContext.tsx             # Context Provider per tema
    │
    ├── 🧩 components/                      # Componenti riutilizzabili
    │   ├── 📱 appBar.tsx                   # Barra superiore personalizzata
    │   ├── 🏠 HomeButton.tsx               # Pulsante home personalizzato
    │   ├── 🃏 PokemonCard.tsx              # Card per visualizzare Pokemon
    │   ├── 📊 ProgressBar.tsx              # Barra di progresso per statistiche
    │   └── 🏷️ TypeCard.tsx                # Card per visualizzare tipi Pokemon
    │
    ├── 🧭 navigation/                      # Sistema di navigazione
    │   ├── 🏠 HomeStackNavigator.tsx       # Stack navigator per sezione Home
    │   └── 📑 MainTabNavigator.tsx         # Tab navigator principale
    │
    └── 📱 screens/                         # Schermate dell'applicazione
        ├── 🏠 HomeScreen.tsx               # Schermata principale
        ├── 📖 PokedexScreen.tsx            # Schermata Pokedex con lista Pokemon
        ├── 🗂️ CollectionScreen.tsx        # Schermata collezione utente
        ├── 📰 NewsScreen.tsx               # Schermata notizie Pokemon
        ├── ⚔️ NuzlockeScreen.tsx           # Schermata modalità Nuzlocke
        ├── 👤 ProfileScreen.tsx            # Schermata profilo utente
        ├── 🔍 PokemonDetailScreen.tsx      # Schermata dettagli Pokemon
        │
        └── 📋 DetailFragment/              # Fragment per dettagli Pokemon
            ├── 📊 StatsFragment.tsx        # Tab statistiche Pokemon
            ├── ⚔️ MovesFragment.tsx        # Tab mosse Pokemon
            └── ℹ️ DetailFragment.tsx       # Tab informazioni generali Pokemon
```

## 🏗️ Architettura del Progetto

### 📱 **Presentation Layer (UI)**
- **Screens**: Schermate complete dell'app
- **Components**: Componenti riutilizzabili
- **Navigation**: Sistema di navigazione React Navigation
- **Theme**: Sistema di theming centralizzato

### 🏛️ **Domain Layer**
- **Models**: Definizioni TypeScript per entità di business
- **Types**: Enum e tipi per classificazioni Pokemon

### 📡 **Data Layer**
- **API Services**: Servizi per comunicazione con API esterne
- **HTTP Client**: Configurazione Axios per richieste HTTP

### ⚙️ **Configuration**
- **Constants**: Stringhe e costanti dell'app
- **Assets**: Risorse statiche (immagini, icone, effetti)

## 🎨 Sistema di Design

### **Colori**
- **Background scuro**: `#0A0909`
- **Testo primario**: `#ffffff`
- **Accent colors**: Basati sui tipi Pokemon
- **UI elements**: Grigi e varianti per contrasto

### **Tipografia**
- **Font famiglia**: Poppins (Regular, Medium, Bold)
- **Scala tipografica**: Hero, H1, H2, H3, Body, Small, Micro
- **Responsive**: Dimensioni adattive per diversi dispositivi

### **Componenti**
- **Cards**: Layout a schede con bordi arrotondati
- **Buttons**: Pulsanti con stati attivi e di caricamento
- **Progress Bars**: Barre di progresso con gradienti tipo Pokemon
- **Navigation**: Tab bar e stack navigation personalizzati

## 🔧 Tecnologie Utilizzate

### **Frontend**
- ⚛️ **React Native**: Framework per app native
- 📱 **Expo**: Piattaforma di sviluppo e build
- 🧭 **React Navigation**: Navigazione tra schermate
- 🎨 **Expo Linear Gradient**: Gradienti per UI
- 📱 **React Native Safe Area**: Gestione aree sicure

### **State Management**
- ⚛️ **React Context**: Gestione stato globale
- 🔄 **React Hooks**: useState, useEffect, useContext

### **Networking**
- 🌐 **Axios**: Client HTTP per API
- 📡 **PokeAPI**: API pubblica per dati Pokemon

### **Development**
- 📝 **TypeScript**: Tipizzazione statica
- 📦 **NPM**: Gestione dipendenze
- 🔧 **Expo CLI**: Strumenti di sviluppo

## 🚀 Funzionalità Principali

### **🔍 Esplorazione Pokemon**
- Lista completa Pokemon dal PokeAPI
- Dettagli approfonditi (statistiche, mosse, evoluzioni)
- Visualizzazione tipi con colori tematici

### **👤 Gestione Profilo**
- Sistema di autenticazione locale
- Profilo utente personalizzabile
- Statistiche e progressi

### **🎨 Interfaccia Moderna**
- Design system coerente
- Tema scuro ottimizzato
- Animazioni e transizioni fluide
- Responsive design

### **📱 Navigazione Intuitiva**
- Tab navigation principale
- Stack navigation per dettagli
- Navigazione fluida tra sezioni

Questo progetto rappresenta un'app Pokemon completa e moderna, con architettura scalabile e design system professionale.