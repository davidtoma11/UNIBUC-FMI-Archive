/*
 * Implementare joc 15-Puzzle folosind X11/Xlib
 *
 * Acest program creeaza un joc clasic de puzzle cu placi glisante unde jucatorii
 * aranjeaza placi numerotate in ordine prin glisarea lor in spatiul liber.
 */

#include <X11/Xlib.h>
#include <X11/Xutil.h>
#include <X11/Xft/Xft.h>
#include <stdlib.h>
#include <stdio.h>
#include <string.h>
#include <time.h>
#include <unistd.h>

// Constante joc
#define TILE_SIZE 80           // Dimensiunea fiecarei placi in pixeli
#define BOARD_SIZE 4           // Dimensiuni tabla (4x4)
#define BORDER 4               // Bordura intre placi
#define WINDOW_PADDING 20      // Spatiu in jurul tablei de joc
#define HEADER_HEIGHT 60       // Inaltimea zonei de antet

// Structura pentru fiecare piesa de puzzle
typedef struct {
    int value;  // Numarul placii (0 reprezinta spatiu liber)
    int x, y;   // Coordonate pe tabla
} Tile;

// Variabile de stare joc
Tile board[BOARD_SIZE][BOARD_SIZE];  // Tabla de joc
Display *display;                    // Conexiune afisaj X11
Window window;                       // Fereastra principala
GC gc;                               // Context grafic
XftDraw *xftdraw;                    // Context desenare fonturi
XftColor black, white, blue, dark_gray;  // Definitii culori
int screen;                          // Ecran implicit
int dark_mode = 0;                   // 0 = mod luminos, 1 = mod intunecat
int move_count = 0;                  // Numar de mutari
time_t start_time;                   // Timp de start joc
time_t last_time_update = 0;         // Ultima actualizare timer

// Initializeaza tabla de joc cu placi in pozitie rezolvata (Numere 1-15 cu spatiu liber in colt dreapta-jos)
void initialize_board() {
    int counter = 1;
    for (int y = 0; y < BOARD_SIZE; y++) {
        for (int x = 0; x < BOARD_SIZE; x++) {
            board[y][x].value = (x == BOARD_SIZE-1 && y == BOARD_SIZE-1) ? 0 : counter++;
            board[y][x].x = x;
            board[y][x].y = y;
        }
    }
}

// Deseneaza informatii de stare (timer si numar mutari)
void draw_status_info() {
    // Calculeaza timp scurs
    time_t now = time(NULL);
    int seconds = (int)difftime(now, start_time);

    // Formateaza text timer
    char timer_text[32];
    snprintf(timer_text, sizeof(timer_text), "Timp: %02d:%02d", seconds / 60, seconds % 60);

    // Formateaza text numar mutari
    char move_text[32];
    snprintf(move_text, sizeof(move_text), "Mutari: %d", move_count);

    // Incarca font si deseneaza informatii
    XftFont *info_font = XftFontOpenName(display, screen, "Arial-9");
    if (info_font) {
        // Deseneaza timer
        XftDrawStringUtf8(xftdraw, dark_mode ? &white : &black, info_font,
                          WINDOW_PADDING + 3 , 30,
                          (FcChar8*)timer_text, strlen(timer_text));

        // Deseneaza numar mutari
        XftDrawStringUtf8(xftdraw, dark_mode ? &white : &black, info_font,
                          WINDOW_PADDING +3 , 50,
                          (FcChar8*)move_text, strlen(move_text));
    }
}

// Deseneaza antetul jocului cu titlu, informatii si butoane
void draw_header() {
    // Deseneaza fundal antet
    XSetForeground(display, gc, dark_mode ? dark_gray.pixel : WhitePixel(display, screen));
    XFillRectangle(display, window, gc, 0, 0,
                  BOARD_SIZE*(TILE_SIZE+BORDER)+WINDOW_PADDING*2,
                  HEADER_HEIGHT);

    // Deseneaza titlu joc
    XftFont *title_font = XftFontOpenName(display, screen, "Ubuntu-20");
    if (title_font) {
        const char *title = "Game 15";
        XGlyphInfo extents;
        XftTextExtents8(display, title_font, (FcChar8*)title, strlen(title), &extents);
        int title_width = extents.xOff;
        int win_width = BOARD_SIZE*(TILE_SIZE+BORDER) + WINDOW_PADDING*2;

        // Centreaza titlul
        int text_x = (win_width - title_width) / 2;
        int text_y = HEADER_HEIGHT / 2 + (title_font->ascent - title_font->descent) / 2 + 10;

        XftDrawStringUtf8(xftdraw, dark_mode ? &white : &black, title_font,
                          text_x, text_y,
                          (FcChar8*)title, strlen(title));
    }

    // Deseneaza informatii stare (timer si mutari)
    draw_status_info();

    int win_width = BOARD_SIZE*(TILE_SIZE+BORDER) + WINDOW_PADDING*2;

    // Dimensiuni si pozitii butoane
    int button_width = 90;
    int button_height = 22;
    int button_x = win_width - WINDOW_PADDING - button_width;
    int reset_y = 10;
    int toggle_y = reset_y + button_height + 8;  // Spatiu 8px intre butoane

    // Deseneaza buton Reset
    XSetForeground(display, gc, blue.pixel);
    XFillRectangle(display, window, gc, button_x, reset_y, button_width, button_height);

    XftFont *btn_font = XftFontOpenName(display, screen, "Arial-9");
    if (btn_font) {
        XftDrawStringUtf8(xftdraw, &white, btn_font,
                          button_x + 20, reset_y + 15,
                          (FcChar8*)"RESET", 5);
    }

    // Deseneaza buton toggle Dark/Light Mode
    XSetForeground(display, gc, blue.pixel);
    XFillRectangle(display, window, gc, button_x, toggle_y, button_width, button_height);

    const char *mode_label = dark_mode ? "LIGHT MODE" : "DARK MODE";
    XftDrawStringUtf8(xftdraw, &white, btn_font,
                      button_x + 10, toggle_y + 15,
                      (FcChar8*)mode_label, strlen(mode_label));
}

// Deseneaza o singura placa la coordonate specifice (nu coordonate tabla) (folosit pentru animatie intre pozitii)
void draw_tile_at_pixel(int tile_x, int tile_y, int pixel_x, int pixel_y) {
    // Sari daca placa este goala (valoare 0)
    if (board[tile_y][tile_x].value == 0) return;

    // Deseneaza fundal placuta (negru pentru mod luminos, alb pentru mod intunecat)
    XSetForeground(display, gc, dark_mode ? white.pixel : BlackPixel(display, screen));
    XFillRectangle(display, window, gc, pixel_x, pixel_y, TILE_SIZE, TILE_SIZE);

    // Pregateste numarul placii ca sir
    char num[3];
    snprintf(num, sizeof(num), "%d", board[tile_y][tile_x].value);

    // Incarca font pentru desenare text
    XftFont *font = XftFontOpenName(display, screen, "Arial-22");
    if (font) {
        // Masoara dimensiunea textului pentru centrare
        XGlyphInfo extents;
        XftTextExtentsUtf8(display, font, (FcChar8*)num, strlen(num), &extents);

        int text_x = pixel_x + (TILE_SIZE - extents.width) / 2;
        int text_y = pixel_y + (TILE_SIZE + font->ascent - font->descent) / 2;

        // Deseneaza numarul centrat pe placa (culoare in functie de mod)
        XftDrawStringUtf8(xftdraw, dark_mode ? &black : &white, font,
                          text_x, text_y, (FcChar8*)num, strlen(num));
    }
}

// Deseneaza tabla de joc cu toate placile
void draw_board() {
    // Deseneaza fundalul tablei (in functie de mod)
    XSetForeground(display, gc, dark_mode ? dark_gray.pixel : WhitePixel(display, screen));
    XFillRectangle(display, window, gc,
                  0, HEADER_HEIGHT,
                  BOARD_SIZE * (TILE_SIZE + BORDER) + WINDOW_PADDING * 2,
                  BOARD_SIZE * (TILE_SIZE + BORDER) + WINDOW_PADDING * 2);

    // Deseneaza fiecare placa pe tabla
    for (int y = 0; y < BOARD_SIZE; y++) {
        for (int x = 0; x < BOARD_SIZE; x++) {
            if (board[y][x].value != 0) {
                // Calculeaza coordonate ecran pentru placa
                int pos_x = WINDOW_PADDING + x * (TILE_SIZE + BORDER);
                int pos_y = HEADER_HEIGHT + WINDOW_PADDING + y * (TILE_SIZE + BORDER);

                // Deseneaza placa folosind functia ajutatoare
                draw_tile_at_pixel(x, y, pos_x, pos_y);
            }
        }
    }
}

// Verifica daca configuratia curenta a tablei este rezolvabila (Dupa regulile 15-puzzle)
int is_solvable() {
    int inversions = 0;
    int flat_board[BOARD_SIZE * BOARD_SIZE - 1];  // Ignora spatiul liber
    int k = 0;

    // Transforma tabla in array 1D (excluzand spatiul liber)
    for (int y = 0; y < BOARD_SIZE; y++) {
        for (int x = 0; x < BOARD_SIZE; x++) {
            if (board[y][x].value != 0) {
                flat_board[k++] = board[y][x].value;
            }
        }
    }

    // Numara inversiunile (placi in ordine gresita)
    for (int i = 0; i < k; i++) {
        for (int j = i + 1; j < k; j++) {
            if (flat_board[i] > flat_board[j]) {
                inversions++;
            }
        }
    }

    // Gaseste randul spatiului liber (indexat de la 0 de sus)
    int empty_row;
    for (int y = 0; y < BOARD_SIZE; y++) {
        for (int x = 0; x < BOARD_SIZE; x++) {
            if (board[y][x].value == 0) {
                empty_row = y;
                break;
            }
        }
    }

    // Pentru puzzle 4x4: (inversiuni + empty_row) trebuie sa fie impar
    return (inversions + empty_row) % 2 == 1;
}

// Amesteca tabla pentru un joc nou + face mutari aleatoare valide pentru a asigura o configuratie rezolvabila
void shuffle_board() {
    srand(time(NULL));
    int empty_x = BOARD_SIZE-1, empty_y = BOARD_SIZE-1;

    // Face mutari aleatoare valide (ca un jucator)
    for (int i = 0; i < 200 + rand() % 100; i++) {
        int dir = rand() % 4;
        int new_x = empty_x, new_y = empty_y;

        // Calculeaza pozitie noua bazata pe directie aleatoare
        switch (dir) {
            case 0: if (empty_y > 0) new_y--; break;          // Sus
            case 1: if (empty_y < BOARD_SIZE-1) new_y++; break; // Jos
            case 2: if (empty_x > 0) new_x--; break;          // Stanga
            case 3: if (empty_x < BOARD_SIZE-1) new_x++; break; // Dreapta
        }

        // Daca mutarea este valida, schimba cu spatiul liber
        if (new_x != empty_x || new_y != empty_y) {
            board[empty_y][empty_x].value = board[new_y][new_x].value;
            board[new_y][new_x].value = 0;
            empty_x = new_x;
            empty_y = new_y;
        }
    }

    // Asigura ca puzzle este rezolvabil (daca nu, schimba doua placi nevide)
    if (!is_solvable()) {
        if (board[0][0].value != 0 && board[0][1].value != 0) {
            int temp = board[0][0].value;
            board[0][0].value = board[0][1].value;
            board[0][1].value = temp;
        }
    }
}

// Schimba intre modul intunecat si luminos
void toggle_dark_mode() {
    dark_mode = !dark_mode;
    draw_header();
    draw_board();
    XFlush(display);
}

// Reseteaza jocul la starea initiala
void reset_game() {
    initialize_board();
    shuffle_board();
    move_count = 0;
    start_time = time(NULL);
    draw_header();
    draw_board();
    XFlush(display);
}

// Animeaza o placa care se misca dintr-o pozitie in alta
void animate_move(int from_x, int from_y, int to_x, int to_y) {
    const int ANIMATION_STEPS = 10;  // Numar cadre animatie
    const int DELAY_MS = 15;         // Intarziere intre cadre

    // Converteste coordonate tabla in coordonate pixel
    int start_px = WINDOW_PADDING + from_x * (TILE_SIZE + BORDER);
    int start_py = HEADER_HEIGHT + WINDOW_PADDING + from_y * (TILE_SIZE + BORDER);
    int end_px = WINDOW_PADDING + to_x * (TILE_SIZE + BORDER);
    int end_py = HEADER_HEIGHT + WINDOW_PADDING + to_y * (TILE_SIZE + BORDER);

    // Calculeaza pasi animatie
    int step_x = (end_px - start_px) / ANIMATION_STEPS;
    int step_y = (end_py - start_py) / ANIMATION_STEPS;

    // Bucla animatie
    for (int i = 0; i <= ANIMATION_STEPS; i++) {
        // Curata zona (deseneaza fundal)
        XSetForeground(display, gc, dark_mode ? dark_gray.pixel : WhitePixel(display, screen));
        XFillRectangle(display, window, gc,
                      start_px, start_py,
                      TILE_SIZE + abs(step_x) * 2,  // Zona extra pentru miscare
                      TILE_SIZE + abs(step_y) * 2);

        // Deseneaza placa la pozitie intermediara
        int current_x = start_px + i * step_x;
        int current_y = start_py + i * step_y;
        draw_tile_at_pixel(from_x, from_y, current_x, current_y);

        XFlush(display);
        usleep(DELAY_MS * 1000);
    }
}

// Incearca sa misti o placa in spatiul liber - Returneaza 1 daca mutarea a fost valida, 0 altfel
int move_tile(int x, int y) {
    // Verifica daca pozitia selectata este in limitele tablei
    if (x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) {
        return 0; // Mutare invalida
    }

    // Gaseste pozitia curenta a spatului liber (valoare 0)
    int empty_x = -1, empty_y = -1;
    for (int i = 0; i < BOARD_SIZE; i++) {
        for (int j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j].value == 0) {
                empty_x = j;
                empty_y = i;
                break;
            }
        }
    }

    // Verifica daca placa selectata este adiacenta spatului liber
    int is_adjacent = (abs(x - empty_x) == 1 && y == empty_y) ||
                      (abs(y - empty_y) == 1 && x == empty_x);

    if (is_adjacent) {
        // Animeaza miscarea placii (efect vizual)
        animate_move(x, y, empty_x, empty_y);

        // Actualizeaza structura tablei prin schimbare valori
        board[empty_y][empty_x].value = board[y][x].value;
        board[y][x].value = 0;

        // Incrementeaza contorul de mutari
        move_count++;

        return 1; // Mutare valida
    }

    return 0; // Mutare invalida (placa nu e adiacenta)
}

// Verifica daca puzzle-ul este rezolvat (toate placile in ordine)
int check_win() {
    int counter = 1;
    for (int y = 0; y < BOARD_SIZE; y++) {
        for (int x = 0; x < BOARD_SIZE; x++) {
            // Ultima pozitie trebuie sa fie goala (0)
            if (y == BOARD_SIZE-1 && x == BOARD_SIZE-1) {
                if (board[y][x].value != 0) return 0;
            } else {
                if (board[y][x].value != counter++) return 0;
            }
        }
    }
    return 1;
}

// Afiseaza mesaj de castig si reseteaza jocul dupa intarziere
void show_win_message() {
    XftFont *font = XftFontOpenName(display, screen, "Arial-20");
    if (font) {
        const char *msg = "Ai castigat!";
        XGlyphInfo extents;
        XftTextExtents8(display, font, (FcChar8*)msg, strlen(msg), &extents);

        // Centreaza mesajul pe ecran
        int x = (BOARD_SIZE*(TILE_SIZE+BORDER) - extents.width)/2;
        int y = (HEADER_HEIGHT + BOARD_SIZE*(TILE_SIZE+BORDER))/2;

        // Deseneaza fundal semi-transparent
        XSetForeground(display, gc, 0x333333);
        XFillRectangle(display, window, gc,
                      x-10, y-font->ascent-10,
                      extents.width+20, font->ascent+font->descent+20);

        // Deseneaza mesajul de castig
        XftDrawStringUtf8(xftdraw, &white, font, x, y, (FcChar8*)msg, strlen(msg));
        XFlush(display);
    }

    // Asteapta 3 secunde inainte de resetare joc
    sleep(3);
    reset_game();
}

// Program principal
int main() {
    // Initializeaza conexiune afisaj X11
    display = XOpenDisplay(NULL);
    screen = DefaultScreen(display);

    // Calculeaza dimensiuni fereastra
    int win_width = BOARD_SIZE*(TILE_SIZE+BORDER) + WINDOW_PADDING*2;
    int win_height = HEADER_HEIGHT + BOARD_SIZE*(TILE_SIZE+BORDER) + WINDOW_PADDING*2;

    // Creeaza fereastra principala
    window = XCreateSimpleWindow(display, RootWindow(display, screen),
                                0, 0, win_width, win_height,
                                0,
                                WhitePixel(display, screen),
                                WhitePixel(display, screen));

    // Seteaza proprietati fereastra
    XStoreName(display, window, "Game 15");
    XSelectInput(display, window, ExposureMask | ButtonPressMask);
    XMapWindow(display, window);

    // Creeaza context grafic si desenator fonturi
    gc = XCreateGC(display, window, 0, NULL);
    xftdraw = XftDrawCreate(display, window,
                           DefaultVisual(display, screen),
                           DefaultColormap(display, screen));

    // Aloca culori
    XftColorAllocName(display, DefaultVisual(display, screen),
                     DefaultColormap(display, screen), "black", &black);
    XftColorAllocName(display, DefaultVisual(display, screen),
                     DefaultColormap(display, screen), "white", &white);
    XftColorAllocName(display, DefaultVisual(display, screen),
                     DefaultColormap(display, screen), "#4285F4", &blue); // Albastru modern
    XftColorAllocName(display, DefaultVisual(display, screen),
                     DefaultColormap(display, screen), "#2D2D2D", &dark_gray); // Gri inchis

    // Initializeaza stare joc
    initialize_board();
    shuffle_board();
    start_time = time(NULL);

    // Desenare initiala
    draw_header();
    draw_board();
    XFlush(display);

    // Bucla principala de evenimente
    XEvent event;
    while (1) {
        // Verifica evenimente in asteptare
        if (XPending(display)) {
            XNextEvent(display, &event);

            if (event.type == ButtonPress) {
                int x = event.xbutton.x;
                int y = event.xbutton.y;

                // Verifica daca click-ul este in zona antet (butoane)
                if (y < HEADER_HEIGHT) {
                    int win_width = BOARD_SIZE*(TILE_SIZE+BORDER) + WINDOW_PADDING*2;
                    int button_width = 90;
                    int button_height = 22;
                    int button_x = win_width - WINDOW_PADDING - button_width;
                    int reset_y = 10;
                    int toggle_y = reset_y + button_height + 8;

                    // Gestioneaza click-uri pe butoane
                    if (x >= button_x && x <= button_x + button_width) {
                        if (y >= reset_y && y <= reset_y + button_height) {
                            reset_game();
                        } else if (y >= toggle_y && y <= toggle_y + button_height) {
                            toggle_dark_mode();
                        }
                    }
                }
                // Click pe tabla de joc
                else {
                    // Calculeaza ce placa a fost apasata
                    int tile_x = (x - WINDOW_PADDING) / (TILE_SIZE + BORDER);
                    int tile_y = (y - HEADER_HEIGHT - WINDOW_PADDING) / (TILE_SIZE + BORDER);

                    // Valideaza coordonatele
                    if (tile_x >= 0 && tile_x < BOARD_SIZE &&
                        tile_y >= 0 && tile_y < BOARD_SIZE) {

                        // Incearca sa misti placa
                        if (move_tile(tile_x, tile_y)) {
                            draw_board();
                            XFlush(display);

                            // Verifica conditie de castig
                            if (check_win()) {
                                show_win_message();
                            }
                        }
                    }
                }
            }
        }

        // Actualizeaza timer in fiecare secunda
        time_t now = time(NULL);
        if (now != last_time_update) {
            last_time_update = now;
            draw_header();
            XFlush(display);
        }

        // Mica intarziere pentru reducere utilizare CPU
        usleep(10000); // 10ms
    }

    // Curatare resurse (neatingibil in implementarea curenta)
    XftDrawDestroy(xftdraw);
    XFreeGC(display, gc);
    XDestroyWindow(display, window);
    XCloseDisplay(display);
    return 0;
}