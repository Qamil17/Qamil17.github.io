const BAZA_PYTAN = [
  // === PYTANIA Z TESTU / MOODLE (28 pytań) ===
  {
    id: 2,
    question: "W SQL dopuszczalne jest stosowanie operatorów",
    options: [
      "ANY",
      "IN",
      "ALL",
      "NO"
    ],
    correct: [0, 1, 2]
  },
  {
    id: 3,
    question: "DBMS to skrót nazwy oprogramowania, które:",
    options: [
      "Umożliwia dostęp aplikacji do danych",
      "Umożliwia wstępną obróbkę danych w aplikacji klienckiej",
      "Optymalizuje czas dostępu do danych",
      "Jest odpowiedzialne za wygląd interfejsu użytkownika"
    ],
    correct: [0, 2]
  },
  {
    id: 4,
    question: "Widok obiektowy",
    options: [
      "może być zdefiniowany przy pomocy funkcji agregujących",
      "może zawierać referencję do innego widoku",
      "może być powiązany kluczem obcym z innym widokiem obiektowym",
      "może być utworzony na podstawie danych z tabeli relacyjnej"
    ],
    correct: [0, 1, 3]
  },
  {
    id: 5,
    question: "Słowo kluczowe USING w SQL",
    options: [
      "Formatuje napis",
      "Służy do łączenia relacji (tabel)",
      "Występuje po nazwie tabeli lub aliasu",
      "Używa podanego kodowania znaków"
    ],
    correct: [1, 2]
  },
  {
    id: 6,
    question: "Blok PL/SQL",
    options: [
      "Może zawierać obsługę wyjątków",
      "To najmniejsza jednostka kodu w PL/SQL",
      "Nie obsługuje instrukcji warunkowej",
      "Musi zawierać odwołanie do tabeli bazodanowej"
    ],
    correct: [0, 1]
  },
  {
    id: 7,
    question: "Użycie w Oracle słowa kluczowego:",
    options: [
      "UNDER - umożliwia na tworzenie typu potomnego bez typu bazowego",
      "TABLE - umożliwia stosowanie tabel obiektowych w SQL",
      "REF - z opcją CASCADE powoduje uaktualnienie wartości innych tabel",
      "OBJECT - występuje w instrukcji CREATE TYPE"
    ],
    correct: [1, 3]
  },
  {
    id: 8,
    question: "Kursory",
    options: [
      "Pozostawiają informację w predefiniowanej zmiennej SQL%NOTFOUND",
      "Mogą być obsługiwane przez pętlę LOOP lub FOR",
      "Mogą być zaimplementowane w ciele funkcji PL/SQL",
      "Można podzielić na jawne i niejawne"
    ],
    correct: [0, 1, 2, 3]
  },
  {
    id: 9,
    question: "Trigger (wyzwalacz)",
    options: [
      "Może implementować predefiniowane wartości :NEWER i :OLDER",
      "To bazodanowy odpowiednik zdarzenia (event)",
      "Reaguje m. in. na takie zdarzenia jak insert, update i delete",
      "Musi dotyczyć konkretnej tabeli bazodanowej"
    ],
    correct: [1, 2]
  },
  {
    id: 10,
    question: "Typy kolekcyjne w Oracle",
    options: [
      "NESTED TABLE jest przechowywana w osobnej tabeli",
      "VARRAY ma z góry określoną maksymalną liczbę elementów",
      "elementy VARRAY są przechowywane w tabeli jako oddzielne wiersze",
      "umożliwiają tworzenie zależności jeden do wielu"
    ],
    correct: [0, 1, 3]
  },
  {
    id: 11,
    question: "W skład aplikacji bazodanowej 2-warstwowej wchodzi",
    options: [
      "Użytkownik",
      "SZBD",
      "Serwer aplikacji",
      "Przeglądarka"
    ],
    correct: [1]
  },
  {
    id: 12,
    question: "Do DDL można zaliczyć",
    options: [
      "create, alter, drop",
      "revoke, delete, update",
      "grant, rollback, insert",
      "insert, update, delete"
    ],
    correct: [0]
  },
  {
    id: 13,
    question: "Do DML można zaliczyć",
    options: [
      "drop, rollback, savepoint",
      "grant, revoke, commit",
      "select, update, merge",
      "create, alter, drop"
    ],
    correct: [2]
  },
  {
    id: 14,
    question: "Encja słaba",
    options: [
      "To rodzaj encji występujący w ER",
      "Istnieje tylko w kontekście innych encji",
      "Odwzorowuje związki wiele do wielu",
      "Tworzy związek z dokładnie jedną encją mocną"
    ],
    correct: [0, 1]
  },
  {
    id: 15,
    question: "Związek Czytelnik - Wypożyczenie",
    options: [
      "Nie może być zaimplementowany w bazach relacyjnych",
      "To związek typu 1:N",
      "To związek typu N:M",
      "Nie występuje bo wypożyczenia są wykonywane przez bibliotekarza"
    ],
    correct: [1]
  },
  {
    id: 16,
    question: "Do funkcji agregujących można zaliczyć",
    options: [
      "AVG",
      "MAX",
      "UPDATE",
      "UPPER"
    ],
    correct: [0, 1]
  },
  {
    id: 17,
    question: "Perspektywa",
    options: [
      "Może uprościć dostęp do skomplikowanych baz danych",
      "To struktura tymczasowa bazująca na zapytaniach SQL",
      "Nazwy pól musi mieć takie same jak pola w tabelach",
      "Jest przechowywana poza strukturą bazodanową"
    ],
    correct: [0]
  },
  {
    id: 18,
    question: "SQL umożliwia",
    options: [
      "Tworzenie struktur bazy danych",
      "Tworzenie wykresów do raportów",
      "Tworzenie checklist z opcjami wyboru",
      "Wysyłanie formularzy w protokole HTTP"
    ],
    correct: [0]
  },
  {
    id: 19,
    question: "Model bazy danych definiują następujące elementy:",
    options: [
      "Ograniczenia integralnościowe",
      "Szybkość dostępu do danych",
      "Struktury danych",
      "Operacje na danych"
    ],
    correct: [0, 2, 3]
  },
  {
    id: 20,
    question: "MEMBER FUNCTION:",
    options: [
      "może zwracać wynik nieokreślonego typu",
      "można zwrócić wynik obiektowy",
      "ma bezpośredni dostęp do zmiennych instancji obiektu",
      "nie potrzebuje instancji obiektu do działania"
    ],
    correct: [1, 2]
  },
  {
    id: 21,
    question: "Operatorem logicznym w SQL może być",
    options: [
      "NOT",
      "AND",
      "OR",
      "XOR"
    ],
    correct: [0, 1, 2]
  },
  {
    id: 23,
    question: "CREATE VIEW",
    options: [
      "może utworzyć dodatkową tabelę w bazie",
      "służy do tworzenia widoków relacyjnych",
      "może zdefiniować dodatkowe typy w bazie",
      "służy do tworzenia widoków obiektowych"
    ],
    correct: [1, 3]
  },
  {
    id: 24,
    question: "Model ER",
    options: [
      "Wymaga konwersji do modelu fizycznego",
      "Ma ustalone klucze główne i obce",
      "To skrótowa nazwa modelu relacyjnego",
      "Jest niezależny od implementacji bazodanowej"
    ],
    correct: [0, 3]
  },
  {
    id: 25,
    question: "Słowo kluczowe ON w SQL",
    options: [
      "Służy do łączenia relacji (tabel)",
      "Występuje po nazwie tabeli lub aliasu",
      "Formatuje znaki wyjściowe",
      "Zmienia znaki na duże"
    ],
    correct: [0, 1]
  },
  {
    id: 26,
    question: "Procedura PL/SQL",
    options: [
      "Może być wywołana z SQL Developera",
      "Może być wywołana z aplikacji",
      "Może być wywołana z zapytania SQL",
      "Może przyjmować parametry wejściowe i wyjściowe"
    ],
    correct: [0, 1, 3]
  },
  {
    id: 27,
    question: "W szkole związek uczeń - nauczyciel to związek typu",
    options: [
      "Związek ternarny",
      "M:N",
      "1:1",
      "1:N"
    ],
    correct: [1]
  },
  {
    id: 28,
    question: "Do konkatenacji napisów w SQL może służyć operator",
    options: [
      "||",
      "|",
      ":",
      "."
    ],
    correct: [0]
  },
  {
    id: 29,
    question: "Funkcja PL/SQL",
    options: [
      "Przypisuje wartości zmiennym za pomocą instrukcji '='",
      "Zwraca wynik przy pomocy RETURN",
      "Może definiować typy zmiennych za pomocą typów zdefiniowanych w tabeli bazodanowej",
      "Musi zwracać wynik liczbowy"
    ],
    correct: [1, 2]
  },
  {
    id: 30,
    question: "Typy obiektowe w Oracle",
    options: [
      "mogą zawierać triggery (wyzwalacze)",
      "mogą zawierać definicje atrybutów i metod",
      "mogą być dziedziczone",
      "mogą być używane jako typ kolumny w tabeli"
    ],
    correct: [1, 2, 3]
  },

  // === NOWE PYTANIA Z WYKŁADU (19 pytań) ===
  {
    id: 101,
    question: "Które typy tabel występują w bazach danych?",
    options: [
      "Tabele danych, łączące, podzbioru i walidacyjne.",
      "Tabele główne, zależności, podrzędne i systemowe.",
      "Tabele encji, relacji, operacyjne i logiczne.",
      "Tabele fizyczne, logiczne, konceptualne i relacyjne."
    ],
    correct: [0]
  },
  {
    id: 102,
    question: "Jakie informacje przechowuje model konceptualny?",
    options: [
      "Encje i ich atrybuty.",
      "Relacje między encjami.",
      "Typy danych w tabelach.",
      "Struktury danych specyficzne dla systemu SZBD."
    ],
    correct: [0, 1]
  },
  {
    id: 103,
    question: "Czym charakteryzują się analityczne bazy danych (OLAP)?",
    options: [
      "Są wykorzystywane wyłącznie w bankowości.",
      "Przetwarzają transakcje w czasie rzeczywistym.",
      "Służą do analizowania trendów i danych zmieniających się w czasie.",
      "Nigdy nie są powiązane z bazami operacyjnymi."
    ],
    correct: [2]
  },
  {
    id: 104,
    question: "Które zdanie o encji jest prawdziwe?",
    options: [
      "Encja zawsze reprezentuje pojedyncze wystąpienie obiektu.",
      "Encja może zawierać różne właściwości dla różnych wystąpień.",
      "Encja musi mieć unikalną nazwę w liczbie pojedynczej.",
      "Encja nigdy nie zawiera identyfikatora."
    ],
    correct: [2]
  },
  {
    id: 105,
    question: "Jakie są zalety obiektowych baz danych?",
    options: [
      "Spójność reprezentacji.",
      "Trudność w modelowaniu złożonych encji.",
      "Hermetyzacja danych.",
      "Łatwiejsza integracja z obiektowymi językami programowania."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 106,
    question: "Jak transformuje się związek binarny M:N w modelu relacyjnym?",
    options: [
      "Tworzy się tabela pośrednia z dwoma kluczami obcymi.",
      "Klucze obce są przenoszone do jednej z tabel źródłowych.",
      "Związek jest reprezentowany przez dodatkowe atrybuty w tabelach.",
      "Nie transformuje się, ponieważ nie występuje w modelu relacyjnym."
    ],
    correct: [0]
  },
  {
    id: 107,
    question: "Co odróżnia dane od informacji?",
    options: [
      "Dane są dynamiczne, informacje statyczne.",
      "Dane to wartości przechowywane w bazie, informacje to przetworzone dane.",
      "Informacje nie zależą od danych.",
      "Dane zawsze są przetwarzane automatycznie."
    ],
    correct: [1]
  },
  {
    id: 108,
    question: "Jakie są cechy encji słabej?",
    options: [
      "Posiada własny klucz główny.",
      "Istnieje tylko w kontekście encji nadrzędnej.",
      "Jest zawsze związana z inną encją za pomocą związku.",
      "Może istnieć samodzielnie."
    ],
    correct: [1, 2]
  },
  {
    id: 109,
    question: "Encja może mieć więcej niż jeden identyfikator.",
    options: [
      "Prawda",
      "Fałsz"
    ],
    correct: [0]
  },
  {
    id: 110,
    question: "Co oznacza krotka w relacyjnej bazie danych?",
    options: [
      "Kolumnę w tabeli.",
      "Wiersz w tabeli.",
      "Klucz główny tabeli.",
      "Powiązanie między tabelami."
    ],
    correct: [1]
  },
  {
    id: 111,
    question: "Jakie cechy posiada encja?",
    options: [
      "Ma unikalną nazwę.",
      "Przedstawia zestaw obiektów o takich samych właściwościach.",
      "Zawsze posiada atrybuty opcjonalne.",
      "Każde jej wystąpienie musi być unikalne."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 112,
    question: "Klucz główny może składać się z więcej niż jednego atrybutu.",
    options: [
      "Prawda",
      "Fałsz"
    ],
    correct: [0]
  },
  {
    id: 113,
    question: "Który związek pozwala modelować powiązanie hierarchiczne pomiędzy wystąpieniami jednej encji?",
    options: [
      "Związek binarny.",
      "Związek rekursywny.",
      "Związek unarny.",
      "Związek wiele-do-wiele."
    ],
    correct: [1]
  },
  {
    id: 114,
    question: "Jakie relacje między encjami występują w związku 1:N?",
    options: [
      "Jedno wystąpienie encji A jest powiązane z wieloma wystąpieniami encji B.",
      "Każda encja A jest związana z dokładnie jedną encją B.",
      "Jedno wystąpienie encji A jest powiązane z dokładnie jedną encją B.",
      "Wiele wystąpień encji A jest powiązanych z wieloma wystąpieniami encji B."
    ],
    correct: [0]
  },
  {
    id: 115,
    question: "Który z poniższych elementów NIE jest zaletą relacyjnych baz danych?",
    options: [
      "Łatwa modyfikacja struktury tabel.",
      "Dane są przechowywane w postaci hierarchicznej.",
      "Wbudowana wielopoziomowa integralność danych.",
      "Logiczna i fizyczna niezależność danych."
    ],
    correct: [1]
  },
  {
    id: 116,
    question: "Co oznacza dziedziczenie w hierarchii encji?",
    options: [
      "Nadencje dziedziczą atrybuty od podencji.",
      "Podencje dziedziczą wszystkie atrybuty swojej nadencji.",
      "Nadencje i podencje mają niezależne atrybuty.",
      "Podencje nigdy nie dziedziczą relacji."
    ],
    correct: [1]
  },
  {
    id: 117,
    question: "Co oznacza modelowanie danych?",
    options: [
      "Proces projektowania struktur baz danych.",
      "Tworzenie algorytmów do analizy danych.",
      "Odkrywanie podstawowych elementów danych i ich wzajemnych relacji.",
      "Projektowanie aplikacji do przetwarzania dużych zbiorów danych."
    ],
    correct: [2]
  },
  {
    id: 118,
    question: "Czym jest model konceptualny bazy danych?",
    options: [
      "Jest najbardziej szczegółowym modelem danych.",
      "Dokumentuje teoretyczne reguły i struktury danych.",
      "Reprezentuje obiekty i związki na poziomie ogólnym, niezależnym od implementacji.",
      "Jest podstawą implementacji modelu logicznego."
    ],
    correct: [2]
  },
  {
    id: 119,
    question: "Co zawiera model logiczny?",
    options: [
      "Bezpośrednią implementację danych w systemie bazy danych.",
      "Ogólną reprezentację obiektów biznesowych bez szczegółów technicznych.",
      "Szczegółowy opis struktur danych, typów i relacji między tabelami.",
      "Fizyczną organizację plików i indeksów na dysku."
    ],
    correct: [2]
  }
];
