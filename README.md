# Mapa Wasali – Interaktywna Mapa Terenów

Interaktywna, powiększana i przesuwana mapa terytoriów (wasali) stworzona na podstawie oryginalnego zrzutu ekranu.

## Funkcje

- **Powiększanie / pomniejszanie** (scroll, przyciski ±, gesty na mobile)
- **Przesuwanie** mapy (drag)
- **Lista wszystkich terytoriów** z wyszukiwarką
- **Domy stworzone specjalnie** – 12 siedzib z opisami (klikalne markery 🏠)
- **Legenda** wasali vs. terytoriów wolnych
- Responsywny design (działa też na telefonie)

## Jak uruchomić lokalnie

1. Sklonuj repozytorium
2. Otwórz `index.html` w przeglądarce  
   **albo** uruchom prosty serwer:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Następnie wejdź na `http://localhost:8000`

## Struktura

```
mapa-wasali/
├── index.html      # główna strona
├── style.css       # style
├── app.js          # logika mapy + dane
├── mapa.png        # oryginalna mapa z nazwami
└── README.md
```

## Technologie

- Leaflet.js (mapa)
- Czysty HTML / CSS / JS (bez bundlera)
- Gotowe do wrzucenia na GitHub Pages

## GitHub Pages

Po wrzuceniu na GitHub włącz **Settings → Pages → Deploy from branch (main / root)**.

---

Stworzone dla społeczności wasali 🏰
