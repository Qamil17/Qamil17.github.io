/*
 * ============================================================================
 *  FLUTOWNIA.NET - BAZA PYTAŃ: Modelowanie baz danych (Semestr 3)
 * ============================================================================
 *  Wklej tutaj swoją tablicę pytań do zmiennej BAZA_PYTAN.
 *
 *  Obsługiwane formaty pojedynczego pytania (wybierz najwygodniejszy):
 *
 *  1) Tablica odpowiedzi + indeksy (0, 1, 2, 3) lub litery ("a", "b", "c", "d"):
 *     {
 *         pytanie: "Które z poniższych zdań dotyczą klucza głównego?",
 *         odpowiedzi: [
 *             "Musi być unikalny",
 *             "Może przyjmować wartość NULL",
 *             "Identyfikuje krotkę w relacji",
 *             "Zawsze musi być liczbą całkowitą"
 *         ],
 *         poprawne: [0, 2]
 *     }
 *
 *  2) Obiekt odpowiedzi { a, b, c, d } + litery poprawnych:
 *     {
 *         pytanie: "Treść pytania...",
 *         odpowiedzi: { a: "Opcja 1", b: "Opcja 2", c: "Opcja 3", d: "Opcja 4" },
 *         poprawne: ["a", "c"]
 *     }
 *
 *  3) Tablica obiektów odpowiedzi:
 *     {
 *         pytanie: "Treść pytania...",
 *         odpowiedzi: [
 *             { tekst: "Opcja 1", poprawna: true },
 *             { tekst: "Opcja 2", poprawna: false }
 *         ]
 *     }
 * ============================================================================
 */

const BAZA_PYTAN = [];
