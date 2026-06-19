export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  professorExplanation: string;
  correctorWarnings: string;
  exercisePromptA: string;
  canonicalSolutionA: string;
  exercisePromptB: string;
  canonicalSolutionB: string;
}

export const lessons: Lesson[] = [
  {
    id: "1",
    title: "Módulo 1: Flujos de Entrada Validada y Control de Buffers",
    subtitle: "Práctica 2.1 - Restricciones de Entrada en Papel",
    professorExplanation: "Explicación magistral sobre cómo `scanf` interactúa con el buffer de entrada `stdin`. Detalla por qué es obligatorio usar el operador de dirección `&` (ya que C necesita saber la casilla física de la memoria RAM donde guardará el dato leído) y cómo limpiar el carácter residual del salto de línea `\\n` mediante la instrucción exacta `while(getchar() != '\\n');` para evitar que se salten las lecturas de tipo `char` posteriores.",
    correctorWarnings: "En el examen a papel, olvidar el `&` en un `scanf` invalida por completo el ejercicio (causa Segmentation Fault). No limpiar el buffer tras leer números antes de un carácter se penaliza severamente porque el programa colapsa en la ejecución real.",
    exercisePromptA: "Escriba un fragmento de código completo en C que solicite al usuario por teclado un número entero positivo correspondiente a la dimensión de un tablero. Utilice un bucle `do-while` para forzar que el valor introducido sea estrictamente mayor que cero.",
    canonicalSolutionA: "#include <stdio.h>\n\nint main(void) {\n    int dimension;\n    do {\n        printf(\"Introduce la dimensión del tablero (mayor que 0): \");\n        scanf(\"%d\", &dimension);\n        while(getchar() != '\\n'); // Limpieza del buffer\n        if (dimension <= 0) {\n            printf(\"Error: La dimensión debe ser positiva.\\n\");\n        }\n    } while(dimension <= 0);\n    return 0;\n}",
    exercisePromptB: "Escriba un bucle de validación en C que solicite repetidamente una opción de menú numérica al usuario. La opción solo debe ser aceptada si se encuentra en el rango inclusivo de 1 a 4. Asegúrese de limpiar el buffer en cada iteración errónea.",
    canonicalSolutionB: "#include <stdio.h>\n\nint main(void) {\n    int opcion;\n    do {\n        printf(\"Seleccione una opción (1-4): \");\n        scanf(\"%d\", &opcion);\n        while(getchar() != '\\n');\n    } while(opcion < 1 || opcion > 4);\n    return 0;\n}"
  },
  {
    id: "2",
    title: "Módulo 2: Aritmética C y Conversiones Métricas",
    subtitle: "Práctica 2.2 - El Problema de los Radianes en math.h",
    professorExplanation: "Explicación detallada de las funciones de la librería `<math.h>` extraídas de la Práctica 02.ipynb (como `sqrt`, `pow`, `sin`, `cos`). Enfatiza bajo nivel de pizarra que las funciones trigonométricas en C NO aceptan grados sexagesimales; requieren obligatoriamente radianes. Muestra la fórmula exacta de conversión matemática en papel.",
    correctorWarnings: "El error clásico en los folios de examen de la UCA es pasar una variable en grados directamente a `sin()`. Esto destruye el cálculo matemático y el corrector bajará la nota drásticamente.",
    exercisePromptA: "Escriba un programa en C que pida al usuario el lado de un cuadrado y calcule su diagonal utilizando la función correspondiente de la librería matemática. Asegúrese de incluir las cabeceras obligatorias de examen.",
    canonicalSolutionA: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    float lado, diagonal;\n    printf(\"Introduce el lado del cuadrado: \");\n    scanf(\"%f\", &lado);\n    diagonal = lado * sqrt(2);\n    printf(\"La diagonal es: %f\\n\", diagonal);\n    return 0;\n}",
    exercisePromptB: "Escriba las líneas de código necesarias en C para calcular el área de un triángulo mediante la ley del seno, solicitando dos lados y el ángulo que forman en grados. Convierta el ángulo a radianes de forma explícita antes de invocar la función `sin()`.",
    canonicalSolutionB: "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    float lado1, lado2, grados, radianes, area;\n    // Supongamos lectura previa de datos\n    radianes = grados * (M_PI / 180.0);\n    area = 0.5 * lado1 * lado2 * sin(radianes);\n    return 0;\n}"
  },
  {
    id: "3",
    title: "Módulo 3: Menús Estructurados y Bifurcaciones Lógicas",
    subtitle: "Práctica 3 - Sentencias de Control Selectivo y Estructuras de Escape",
    professorExplanation: "Análisis técnico de cómo el flujo de ejecución se desvía usando `if-else` anidados y bloques `switch(opcion)`. Explica detalladamente la sangría (indentación) visual crucial para que el corrector a papel entienda el código y el papel de las llaves `{}`.",
    correctorWarnings: "Olvidar la sentencia `break;` al final de un `case` provoca el temido efecto 'fall-through' (el código sigue ejecutando los siguientes casos hacia abajo), destruyendo la lógica del menú del examen.",
    exercisePromptA: "Diseñe una estructura `switch` en C que evalúe una variable entera llamada 'opcion'. Si es 1, muestra 'Alta'; si es 2, 'Baja'; para cualquier otro valor, muestra 'Opción Inválida'. Asegúrese de colocar los escapes requeridos.",
    canonicalSolutionA: "switch(opcion) {\n    case 1:\n        printf(\"Alta\\n\");\n        break;\n    case 2:\n        printf(\"Baja\\n\");\n        break;\n    default:\n        printf(\"Opción Inválida\\n\");\n        break;\n}" ,
    exercisePromptB: "Escriba una estructura condicional anidada que verifique si una variable 'temperatura' es crítica. Si es mayor de 100, muestra 'Peligro'; si está entre 50 y 100 inclusivo, 'Precaución'; si es menor, 'Normal'.",
    canonicalSolutionB: "if (temperatura > 100) {\n    printf(\"Peligro\\n\");\n} else if (temperatura >= 50) {\n    printf(\"Precaución\\n\");\n} else {\n    printf(\"Normal\\n\");\n}"
  },
  {
    id: "4",
    title: "Módulo 4: Punteros y Paso por Referencia",
    subtitle: "Práctica 4 - Modificación y Persistencia de Datos entre Funciones",
    professorExplanation: "Clase, prestad extrema atención a la pizarra porque este concepto determina el aprobado. En C, las funciones normales reciben copias de los valores (paso por valor). Si modificas una variable estándar dentro de una función, los cambios mueren al salir de ella. Para que una función pueda modificar variables reales del `main` (por ejemplo, para actualizar la posición `X` e `Y` de un jugador en los exámenes de matrices, o para devolver el pueblo más cercano y el más lejano a la vez), necesitamos el PASO POR REFERENCIA. Esto se logra pasando la DIRECCIÓN de memoria con el ampersand (`&`) desde la llamada, y recibiéndola con un PUNTERO usando el asterisco (`*`) en la declaración de los parámetros. El asterisco dentro de la función significa: 'ir a la dirección física real de la memoria RAM y alterar el dato original'.",
    correctorWarnings: "En un examen manuscrito, los errores fatales con punteros son dos: 1) Olvidar colocar el asterisco `*` dentro de la función al cambiar el valor (ej. escribir `p = 10;` en lugar de `*p = 10;`, lo que destruye la dirección de memoria en vez de modificar el dato almacenado). 2) Olvidar poner el `&` en los argumentos al llamar a la función desde el `main`.",
    exercisePromptA: "Escriba una función completa en C llamada `actualizar_coordenadas` que simule el movimiento de la nave del examen. La función debe recibir dos punteros a enteros (`int *pos_x`, `int *pos_y`) y dos enteros normales correspondientes al desplazamiento (`int desp_x`, `int desp_y`). Modifique los valores originales directamente por referencia.",
    canonicalSolutionA: "void actualizar_coordenadas(int *pos_x, int *pos_y, int desp_x, int desp_y) {\n    *pos_x = *pos_x + desp_x;\n    *pos_y = *pos_y + desp_y;\n}",
    exercisePromptB: "Diseñe una función en C llamada `intercambiar` que reciba exclusivamente dos punteros a variables de tipo flotante (`float *a`, `float *b`) e intercambie sus contenidos físicos en la memoria utilizando una variable auxiliar.",
    canonicalSolutionB: "void intercambiar(float *a, float *b) {\n    float aux = *a;\n    *a = *b;\n    *b = aux;\n}"
  },
  {
    id: "5",
    title: "Módulo 5: Matrices de Tablero y Algoritmia de Desplazamientos",
    subtitle: "Práctica 7.1 y 7.2 - Mapeo de Cuadrículas y Recorridos Inversos",
    professorExplanation: "El objetivo final del examen escrito (Juegos de Marcianitos o Conducción Temeraria). Las matrices bidimensionales `tablero[F][C]` no son más que cuadrículas en tu folio de examen. Aprende a controlar los límites estrictos para no salirte del papel (índices de `0` a `N-1`). Analizaremos el algoritmo maestro de RECORRIDO INVERSO: para hacer que los enemigos desciendan una fila hacia abajo en la pantalla sin machacar los datos de las filas inferiores, el bucle externo `for` obligatoriamente debe recorrer la matriz al revés, partiendo desde la penúltima fila `F-2` y decrementando hacia `0`.",
    correctorWarnings: "Si en el examen haces un bucle clásico de `0` a `F-1` para mover objetos hacia abajo, terminarás duplicando el mismo carácter en todas las filas de la matriz, llenando el mapa con el mismo elemento. Este error algorítmico penaliza drásticamente la puntuación.",
    exercisePromptA: "Escriba una función en C que reciba una matriz de caracteres de tamaño constante `F` x `C` representando la pista de juego. Implemente los bucles anidados necesarios utilizando un recorrido inverso para desplazar todos los obstáculos hacia abajo una posición, dejando la fila superior limpia con caracteres punto (`.`).",
    canonicalSolutionA: "void desplazar_abajo(char tablero[F][C]) {\n    for (int i = F - 2; i >= 0; i--) {\n        for (int j = 0; j < C; j++) {\n            if (tablero[i][j] == 'o') {\n                tablero[i + 1][j] = 'o';\n                tablero[i][j] = '.';\n            }\n        }\n    }\n}",
    exercisePromptB: "Escriba el bucle de inicialización en C para limpiar por completo un tablero de simulación de dimensiones `F` x `C`, rellenando todas y cada una de sus coordenadas espaciales con el carácter punto (`.`) que denota una casilla vacía.",
    canonicalSolutionB: "void inicializar_tablero(char tablero[F][C]) {\n    for (int i = 0; i < F; i++) {\n        for (int j = 0; j < C; j++) {\n            tablero[i][j] = '.';\n        }\n    }\n}"
  }
];
