# Mapa Królestw

Interaktywna makieta polityczna. Granice, kształty i oryginalne napisy pochodzą ze zrzutu i są wtopione w teksturę terenu (nie zostały przerysowane). Etykiety nad mapą powtarzają nazwę i status **wasal**.

## Uruchomienie

Tekstury są lokalne, więc otwórz przez serwer statyczny, nie przez `file://`:

```bash
python3 -m http.server 8080
```

Potem wejdź na `http://localhost:8080`.

## Sterowanie

- Lewy przycisk — przesuwanie
- Kółko — zoom
- Prawy przycisk + przeciągnięcie — pochylenie; po puszczeniu kamera wraca do widoku z góry
- Lista z wyszukiwarką — klik dolatuje kamerą
- Przełączniki: domy, lasy, chmury
- Na telefonie: przycisk trybu pochylenia (jeden palec wtedy pochyla zamiast przesuwać), szczypanie przybliża

## Pliki

- `index.html` — scena (Three.js z CDN)
- `assets/terrain-color.png` — teren + dokładne granice i napisy ze zrzutu
- `assets/terrain-height.png` — wypukłość makiety
- `assets/terrain-normal.png` — oświetlenie zboczy
- `assets/oryginal.png` — nietknięty zrzut
