#include <windows.h>        // Utilizarea functiilor de sistem Windows;
#include <stdlib.h>         // Biblioteci necesare pentru citirea shaderelor;
#include <stdio.h>
#include <GL/glew.h>        // Definește prototipurile functiilor OpenGL si constantele necesare;
#include <GL/freeglut.h>    // Include functii pentru gestionarea ferestrelor si evenimentelor;
#include <vector>


// Funcția pentru desenarea unui segment de dreaptă
void DrawSegment(float x1, float y1, float x2, float y2) {
    glBegin(GL_LINES);
    glVertex2f(x1, y1);
    glVertex2f(x2, y2);
    glEnd();
}

// Funcția pentru desenarea unei cifre folosind 7 segmente
void DrawDigit(char digit, float x, float y, float size) {
    float s = size; // Dimensiunea segmentelor

    switch (digit) {
    case '0':
        DrawSegment(x, y, x + s, y);             // a
        DrawSegment(x + s, y, x + s, y - s);     // b
        DrawSegment(x + s, y - s, x + s, y - 2 * s); // c
        DrawSegment(x, y - 2 * s, x + s, y - 2 * s); // d
        DrawSegment(x, y - s, x, y - 2 * s);     // e
        DrawSegment(x, y, x, y - s);            // f
        break;
    case '1':
        DrawSegment(x + s, y, x + s, y - s);     // b
        DrawSegment(x + s, y - s, x + s, y - 2 * s); // c
        break;
    case '2':
        DrawSegment(x, y, x + s, y);             // a
        DrawSegment(x + s, y, x + s, y - s);     // b
        DrawSegment(x, y - s, x + s, y - s);     // g
        DrawSegment(x, y - s, x, y - 2 * s);     // e
        DrawSegment(x, y - 2 * s, x + s, y - 2 * s); // d
        break;
    case '3':
        DrawSegment(x, y, x + s, y);             // a
        DrawSegment(x + s, y, x + s, y - s);     // b
        DrawSegment(x + s, y - s, x + s, y - 2 * s); // c
        DrawSegment(x, y - s, x + s, y - s);     // g
        DrawSegment(x, y - 2 * s, x + s, y - 2 * s); // d
        break;
    case '-':
        DrawSegment(x, y - s, x + s, y - s);     // g
        break;
    default:
        break;
    }
}

// Funcția pentru afișarea textului complet
void DrawText(const char* text, float startX, float startY, float size) {
    float spacing = size + 0.05f; // Distanța dintre caractere
    for (int i = 0; text[i] != '\0'; ++i) {
        DrawDigit(text[i], startX + i * spacing, startY, size);
    }
}

// Funcția de redare
void RenderFunction(void) {
    glClear(GL_COLOR_BUFFER_BIT);

    // Setează culoarea segmentelor (alb)
    glColor3f(1.0f, 1.0f, 1.0f);

    // Desenează textul "23-11-2024"
    DrawText("23-11-2024", -0.9f, 0.8f, 0.1f); // Poziția și mărimea textului

    glFlush();
}

// Funcția de inițializare
void Initialize(void) {
    glClearColor(0.0f, 0.0f, 0.0f, 1.0f); // Fundal negru
    glMatrixMode(GL_PROJECTION);
    glLoadIdentity();
    gluOrtho2D(-1.0, 1.0, -1.0, 1.0); // Setează fereastra de vizualizare
}

// Funcția principală
int main(int argc, char** argv) {
    glutInit(&argc, argv);
    glutInitDisplayMode(GLUT_SINGLE | GLUT_RGB);
    glutInitWindowSize(800, 600); // Dimensiunea ferestrei
    glutInitWindowPosition(100, 100); // Poziția ferestrei
    glutCreateWindow("Text cu segmente de dreapta");
    Initialize();
    glutDisplayFunc(RenderFunction);
    glutMainLoop();
    return 0;
}