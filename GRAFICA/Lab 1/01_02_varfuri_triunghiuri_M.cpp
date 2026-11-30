//
// ================================================
// | Grafica pe calculator                        |
// ================================================
// | Laboratorul I - 01_02_varfuri_triunghi.cpp |
// ==============================================
//
//  Prezentul cod sursa este adaptat dupa OpenGLBook.com;
//  Program ce deseneaza 3 puncte colorate diferit care reprezinta varfurile unui triunghi, folosidu-se tehnicile MODERN OpenGL;
//
//
//  Biblioteci



#include <windows.h>        // Utilizarea functiilor de sistem Windows;
#include <stdlib.h>         // Biblioteci necesare pentru citirea shaderelor;
#include <stdio.h>
#include <GL/glew.h>        // Definește prototipurile functiilor OpenGL si constantele necesare;
#include <GL/freeglut.h>    // Include functii pentru gestionarea ferestrelor si evenimentelor;



GLuint VaoId, VboId, ColorBufferId, VertexShaderId, FragmentShaderId, ProgramId;



const GLchar* VertexShader = {
    "#version 400\n"
    "layout(location=0) in vec4 in_Position;\n"
    "layout(location=1) in vec4 in_Color;\n"
    "out vec4 ex_Color;\n"
    "void main(void)\n"
    "{\n"
    "  gl_Position = in_Position;\n"
    "  ex_Color = in_Color;\n"
    "}\n"
};



const GLchar* FragmentShader = {
    "#version 400\n"
    "in vec4 ex_Color;\n"
    "out vec4 out_Color;\n"
    "void main(void)\n"
    "{\n"
    "  out_Color = ex_Color;\n"
    "}\n"
};



void CreateVBO(void) {
    // Coordonatele varfurilor; Fiecare varf are 4 coordonate. Momentan: a 3-a este 0, a 4-a este 1
    GLfloat Vertices[] = {
        -0.8f, -0.8f, 0.0f, 1.0f,  // Stânga jos
         0.0f,  0.8f, 0.0f, 1.0f,  // Vârf sus
         0.8f, -0.8f, 0.0f, 1.0f   // Dreapta jos
    };



    // Culorile in spectrul RGB(A) ca atribute ale varfurilor;
    // MODIFICARE: Culorile vârfurilor au fost schimbate la roșu, galben și albastru
    GLfloat Colors[] = {
        1.0f, 0.0f, 0.0f, 1.0f,  // Roșu
        1.0f, 1.0f, 0.0f, 1.0f,  // Galben
        0.0f, 0.0f, 1.0f, 1.0f   // Albastru
    };



    glGenVertexArrays(1, &VaoId);
    glBindVertexArray(VaoId);



    // Se creeaza un buffer pentru VARFURI;
    glGenBuffers(1, &VboId);
    glBindBuffer(GL_ARRAY_BUFFER, VboId);
    glBufferData(GL_ARRAY_BUFFER, sizeof(Vertices), Vertices, GL_STATIC_DRAW);
    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 4, GL_FLOAT, GL_FALSE, 0, 0);



    // Se creeaza un buffer pentru CULOARE;
    glGenBuffers(1, &ColorBufferId);
    glBindBuffer(GL_ARRAY_BUFFER, ColorBufferId);
    glBufferData(GL_ARRAY_BUFFER, sizeof(Colors), Colors, GL_STATIC_DRAW);
    glEnableVertexAttribArray(1);
    glVertexAttribPointer(1, 4, GL_FLOAT, GL_FALSE, 0, 0);
}



void DestroyVBO(void) {
    glDisableVertexAttribArray(1);
    glDisableVertexAttribArray(0);
    glBindBuffer(GL_ARRAY_BUFFER, 0);
    glDeleteBuffers(1, &ColorBufferId);
    glDeleteBuffers(1, &VboId);
    glBindVertexArray(0);
    glDeleteVertexArrays(1, &VaoId);
}



void CreateShaders(void) {
    VertexShaderId = glCreateShader(GL_VERTEX_SHADER);
    glShaderSource(VertexShaderId, 1, &VertexShader, NULL);
    glCompileShader(VertexShaderId);



    FragmentShaderId = glCreateShader(GL_FRAGMENT_SHADER);
    glShaderSource(FragmentShaderId, 1, &FragmentShader, NULL);
    glCompileShader(FragmentShaderId);



    ProgramId = glCreateProgram();
    glAttachShader(ProgramId, VertexShaderId);
    glAttachShader(ProgramId, FragmentShaderId);
    glLinkProgram(ProgramId);
    glUseProgram(ProgramId);
}



void DestroyShaders(void) {
    glUseProgram(0);
    glDetachShader(ProgramId, VertexShaderId);
    glDetachShader(ProgramId, FragmentShaderId);
    glDeleteShader(FragmentShaderId);
    glDeleteShader(VertexShaderId);
    glDeleteProgram(ProgramId);
}



void Initialize(void) {
    // MODIFICARE: Schimbarea culorii de fundal - un verde închis
    glClearColor(0.2f, 0.3f, 0.3f, 1.0f);
    CreateVBO();
    CreateShaders();
}



void RenderFunction(void) {
    glClear(GL_COLOR_BUFFER_BIT);



    // MODIFICARE: Schimbarea tipului de primitivă - se desenează un triunghi complet
    glDrawArrays(GL_TRIANGLES, 0, 3);



    glFlush();
}



void Cleanup(void) {
    DestroyShaders();
    DestroyVBO();
}



int main(int argc, char* argv[]) {
    // MODIFICARE: Dimensiunea și poziția ferestrei au fost actualizate
    glutInit(&argc, argv);
    glutInitDisplayMode(GLUT_SINGLE | GLUT_RGB);
    glutInitWindowPosition(150, 150);     // Poziția ferestrei
    glutInitWindowSize(800, 600);         // Dimensiunea ferestrei
    glutCreateWindow("Triunghi colorat - OpenGL");



    glewInit();



    Initialize();
    glutDisplayFunc(RenderFunction);
    glutCloseFunc(Cleanup);
    glutMainLoop();



    return 0;
}