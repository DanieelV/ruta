/* Ruta: lecciones y ejercicios, semanas 1 a 8.
   Ejercicios: ['m', pregunta, opciones, índice correcto, explicación, código opcional]
               ['g', frase con ___, respuestas aceptadas, explicación] */
RUTA.add(1, {
  en: {
    b: [
      "Para presentarte usas el verbo **to be** (ser / estar) en presente:",
      "- **I am** (I'm): yo soy / estoy",
      "- **you are** (you're): tú eres",
      "- **he / she / it is** (he's, she's, it's)",
      "- **we / they are** (we're, they're)",
      "Frases clave: `My name is...`, `I'm from...` (soy de), `I live in...` (vivo en), `I study...`, `I'm a student`, `I'm a software engineer`.",
      "Ojo: en inglés el sujeto siempre va. Decimos **I am tired**, nunca solo *am tired*.",
      "La edad también usa *be*: **I am 23 (years old)**. Nunca *I have 23*."
    ],
    ex: [["Hi, my name is Carlos.", "Hola, me llamo Carlos."], ["I'm from Mexico.", "Soy de México."], ["I live in Guadalajara.", "Vivo en Guadalajara."], ["I'm 23 years old.", "Tengo 23 años."], ["I study software engineering.", "Estudio ingeniería en software."], ["I'm a junior developer.", "Soy desarrollador junior."]],
    q: [
      ['g', "I ___ a software engineer.", ["am", "'m"], "Con I se usa am."],
      ['g', "She ___ from Colombia.", ["is", "'s"], "He / she / it usan is."],
      ['g', "They ___ my classmates.", ["are", "'re"], "We / you / they usan are."],
      ['m', '¿Cómo dices "tengo 22 años"?', ["I have 22 years.", "I am 22 years old.", "I am 22 years."], 1, "La edad usa be: I am 22 (years old). Years va con old."],
      ['m', "¿Cuál es correcta?", ["Am from Peru.", "I from Peru.", "I'm from Peru."], 2, "El sujeto y el verbo siempre van: I am / I'm."],
      ['g', "My name ___ Ana.", ["is"], "My name es tercera persona: is."]
    ],
    talk: [["What is your name?", "My name is Luis. Nice to meet you."], ["Where are you from?", "I'm from Mexico. I live in Puebla."], ["What do you do?", "I'm a software engineering student. I finish this month."]]
  },
  sw: {
    b: [
      "Un programa es una lista de instrucciones que la computadora ejecuta **de arriba hacia abajo**.",
      "Para esta semana:",
      "- Instala **Python** desde python.org (en Windows marca la casilla *Add Python to PATH*).",
      "- Instala **VS Code** y su extensión *Python*.",
      "- Crea una carpeta `proyectos`, dentro un archivo `hola.py`, y ejecútalo con `python hola.py` en la terminal.",
      "`print()` muestra en pantalla lo que pongas entre paréntesis. El texto va entre comillas (simples o dobles). Los números van sin comillas y Python puede hacer operaciones con ellos.",
      "Todo lo que va después de `#` es un **comentario**: Python lo ignora. Sirve para explicar tu código.",
      "Mientras instalas, puedes practicar aquí mismo con el editor de la app: presiona **Ejecutar**."
    ],
    c: '# Mi primer programa\nprint("Hello, world!")\nprint("Me llamo Ana")\nprint(2 + 3)',
    q: [
      ['m', "¿Qué muestra este código?", ["5", "2 + 3", "Un error"], 1, "Entre comillas es texto: se muestra tal cual.", 'print("2 + 3")'],
      ['m', "¿Qué muestra este código?", ["5", "2 + 3", "Un error"], 0, "Sin comillas, Python calcula la operación.", 'print(2 + 3)'],
      ['m', "¿Qué hace Python con una línea que empieza con #?", ["La ejecuta dos veces", "La ignora: es un comentario", "La muestra en pantalla"], 1, "# marca un comentario."],
      ['m', "¿En qué orden se ejecutan las líneas?", ["De abajo hacia arriba", "En orden aleatorio", "De arriba hacia abajo"], 2, "Python ejecuta línea por línea, desde arriba."],
      ['m', "¿Qué le falta a este código?", ["Cerrar las comillas", "Nada, está bien", "Quitar los paréntesis"], 0, 'El texto debe abrir y cerrar comillas: print("Hola").', 'print("Hola)']
    ],
    task: { p: "Escribe un programa que muestre exactamente estas dos líneas:\nHello, world!\nI am learning Python.", s: "# Escribe tu código aquí\n", cases: [{ o: "Hello, world!\nI am learning Python." }] }
  }
});

RUTA.add(2, {
  en: {
    b: [
      "**Números**: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. Del 13 al 19 terminan en **-teen** (thirteen, fourteen...). Las decenas terminan en **-ty**: twenty, thirty, forty (¡sin u!), fifty.",
      "Cuidado con el acento: en **thirteen** va al final (thir-TEEN) y en **thirty** al inicio (THIR-ty). Igual con fourteen / forty y fifteen / fifty.",
      "**Teléfonos**: se dicen dígito por dígito; el 0 se dice *zero* u *oh*.",
      "**Deletrear** (to spell): `How do you spell your name?` → `It's A-N-A.`",
      "Letras que confunden a hispanohablantes: **A** (ei), **E** (i), **I** (ai), **G** (yi), **J** (yei), **H** (eich), **Y** (uai), **W** (dábel-iu)."
    ],
    ex: [["How do you spell your name?", "¿Cómo se escribe tu nombre?"], ["It's L-U-I-S.", "Es L-U-I-S."], ["My phone number is five five five, two one three.", "Mi número de teléfono es 555 213."], ["I have fifteen new words.", "Tengo quince palabras nuevas."], ["The class has thirty students.", "La clase tiene treinta estudiantes."], ["Can you repeat the number, please?", "¿Puedes repetir el número, por favor?"]],
    q: [
      ['m', "¿Cómo se escribe 40 en inglés?", ["fourty", "forty", "fourteen"], 1, "Forty no lleva u, aunque four sí."],
      ['m', '¿Dónde va el acento en "fifteen"?', ["FIF-teen", "fif-TEEN"], 1, "Los -teen llevan el acento al final; los -ty, al inicio."],
      ['g', "13 en inglés: ___", ["thirteen"], "Thir + teen."],
      ['g', "20 en inglés: ___", ["twenty"], "Las decenas terminan en -ty."],
      ['m', "¿Cómo preguntas cómo se escribe un nombre?", ["How do you write your name?", "How do you spell your name?", "How is your name write?"], 1, "Deletrear = to spell."],
      ['m', 'La letra "I" en inglés suena como...', ['"i"', '"ai"', '"ei"'], 1, "I suena ai; E suena i; A suena ei."]
    ],
    talk: [["How do you spell your last name?", "My last name is Perez. It's P-E-R-E-Z."], ["How old are you?", "I'm twenty-three years old."], ["What is your favorite number?", "My favorite number is seven."]]
  },
  sw: {
    b: [
      "Una **variable** es un nombre que guarda un valor, como una caja con etiqueta. Se crea con `=`: `nombre = \"Ana\"`.",
      "Tipos básicos:",
      "- **str** (texto): va entre comillas: `\"Hola\"`",
      "- **int** (entero): `25`",
      "- **float** (decimal): usa punto, no coma: `3.5`",
      "- **bool** (verdadero / falso): `True` o `False`",
      "`type(x)` te dice el tipo de un valor.",
      "Reglas para nombres: sin espacios ni acentos y sin empezar con número. Usa minúsculas con guion bajo: `edad_usuario`.",
      "Puedes cambiar el valor de una variable cuando quieras: vale lo último que guardaste.",
      "`print()` acepta varios valores separados por comas y pone un espacio entre ellos."
    ],
    c: 'nombre = "Ana"\nedad = 22\naltura = 1.65\nprint(nombre, edad, altura)\nprint(type(edad))\nedad = 23\nprint("Ahora:", edad)',
    q: [
      ['m', "¿Qué tipo es 3.0?", ["int", "float", "str"], 1, "Tiene punto decimal: float."],
      ['m', '¿Qué tipo es "25"?', ["int", "str", "float"], 1, "Está entre comillas: es texto."],
      ['m', "¿Qué muestra?", ["5", "x", "10"], 2, "Vale el último valor asignado.", 'x = 5\nx = 10\nprint(x)'],
      ['m', "¿Cuál nombre de variable es válido?", ["2nombre", "mi nombre", "mi_nombre"], 2, "Sin espacios y sin empezar con número."],
      ['m', "¿Qué muestra?", ["Ana 22", "Ana22", '"Ana" 22'], 0, "print separa los valores con un espacio.", 'print("Ana", 22)']
    ],
    task: { p: 'Crea las variables ciudad = "Puebla" y anio = 2003, y muestra con print:\nVivo en Puebla desde 2003\n(usa las variables, no escribas el texto completo).', s: "ciudad = \nanio = \n", cases: [{ o: "Vivo en Puebla desde 2003" }] }
  }
});

RUTA.add(3, {
  en: {
    b: [
      "El **presente simple** se usa para hábitos y rutinas: lo que haces normalmente.",
      "Forma: sujeto + verbo. Con **he / she / it** el verbo lleva **-s**:",
      "- I work → She work**s**",
      "- I study → He stud**ies** (consonante + y → ies)",
      "- I watch → She watch**es** (después de ch, sh, s, x, o → es)",
      "- I have → He **has** (irregular)",
      "Palabras de frecuencia: always (siempre), usually (normalmente), often (a menudo), sometimes (a veces), never (nunca). Van **antes** del verbo: `I usually wake up at 7.` Pero después de *be*: `I am always tired.`",
      "Horas: `at 7` / `at seven o'clock`, `in the morning`, `in the afternoon`, `at night`."
    ],
    ex: [["I wake up at seven.", "Me despierto a las siete."], ["I usually have coffee in the morning.", "Normalmente tomo café en la mañana."], ["She works from home.", "Ella trabaja desde casa."], ["He studies English at night.", "Él estudia inglés en la noche."], ["I never skip breakfast.", "Nunca me salto el desayuno."], ["We go to bed at eleven.", "Nos dormimos a las once."]],
    q: [
      ['g', "She ___ (work) in a bank.", ["works"], "He / she / it: verbo + s."],
      ['g', "He ___ (study) every day.", ["studies"], "Consonante + y → ies."],
      ['g', "My brother ___ (watch) TV at night.", ["watches"], "Después de ch se agrega -es."],
      ['g', "I ___ (have) breakfast at eight.", ["have"], "Con I el verbo no cambia."],
      ['m', '¿Dónde va "usually"?', ["I wake up usually at 7.", "I usually wake up at 7.", "Usually I at 7 wake up."], 1, "Los adverbios de frecuencia van antes del verbo principal."],
      ['m', '"Ella tiene un perro" es...', ["She have a dog.", "She has a dog.", "She haves a dog."], 1, "Have con he / she / it es has."]
    ],
    talk: [["What time do you wake up?", "I usually wake up at seven."], ["What do you do in the morning?", "I have breakfast and I check my phone."], ["What do you do at night?", "I study English and I watch a series."]]
  },
  sw: {
    b: [
      "`input()` pide al usuario que escriba algo y lo devuelve **siempre como texto (str)**: `nombre = input(\"¿Cómo te llamas? \")`.",
      "Para hacer cuentas con lo que escribe el usuario, conviértelo a número con `int()` o `float()`: `edad = int(input(\"Edad: \"))`.",
      "Operadores aritméticos:",
      "- `+` suma, `-` resta, `*` multiplicación, `/` división (siempre da float)",
      "- `//` división entera, `%` residuo (módulo), `**` potencia",
      "Ojo: `\"2\" + \"3\"` da `\"23\"` (une textos), pero `2 + 3` da `5`.",
      "En el editor de la app, lo que \"escribe el usuario\" va en la caja **Entradas**: una línea por cada `input()`."
    ],
    c: 'nombre = input("Nombre: ")\nedad = int(input("Edad: "))\nprint("Hola", nombre)\nprint("En 5 años tendrás", edad + 5)\nprint(7 / 2, 7 // 2, 7 % 2, 2 ** 3)',
    ci: "Ana\n22",
    q: [
      ['m', "¿Qué muestra?", ["5", "23", "Un error"], 1, "Con comillas son textos y + los une.", 'print("2" + "3")'],
      ['m', "¿Qué tipo devuelve input()?", ["int", "str", "Depende de lo que escribas"], 1, "input() siempre devuelve texto."],
      ['m', "¿Qué muestra?", ["3.5", "3", "1"], 2, "% da el residuo: 7 = 2 × 3 + 1.", 'print(7 % 2)'],
      ['m', "¿Qué muestra?", ["3", "3.5", "4"], 1, "/ siempre da decimal.", 'print(7 / 2)'],
      ['m', "¿Qué muestra?", ["6", "8", "9"], 1, "** es potencia: 2 × 2 × 2.", 'print(2 ** 3)'],
      ['m', '¿Qué da int("5") + 1?', ["51", "6", "Error"], 1, 'int("5") convierte el texto a número.']
    ],
    task: { p: "Pide dos números enteros con input() y muestra su suma con este formato:\nLa suma es 12", s: 'a = int(input("Primer número: "))\n# completa\n', cases: [{ i: "5\n7", l: "La suma es 12" }, { i: "10\n-3", l: "La suma es 7" }] }
  }
});

RUTA.add(4, {
  en: {
    b: [
      "Para **negar** en presente simple usas **don't** (do not) o **doesn't** (does not) + verbo base:",
      "- I **don't** like coffee.",
      "- She **doesn't** work on Sundays. (¡Sin -s en work! La -s ya está en does.)",
      "Para **preguntar**: **Do / Does** + sujeto + verbo base:",
      "- **Do** you speak English? → Yes, I do. / No, I don't.",
      "- **Does** he live here? → Yes, he does. / No, he doesn't.",
      "Con palabra interrogativa: **Where do** you work? **What time does** the class start?",
      "Excepción: el verbo **be** no usa do: `Are you tired?` `She isn't here.`"
    ],
    ex: [["I don't drink coffee.", "No tomo café."], ["She doesn't work on Sundays.", "Ella no trabaja los domingos."], ["Do you speak English?", "¿Hablas inglés?"], ["Yes, I do. A little.", "Sí. Un poco."], ["Where do you live?", "¿Dónde vives?"], ["What time does the class start?", "¿A qué hora empieza la clase?"]],
    q: [
      ['g', "He ___ like tea. (negativo)", ["doesn't", "does not"], "He / she / it: doesn't."],
      ['g', "___ you work on Saturdays?", ["Do"], "Con you: Do."],
      ['g', "___ she study English?", ["Does"], "Con she: Does."],
      ['m', "¿Cuál es correcta?", ["She doesn't works here.", "She doesn't work here.", "She don't work here."], 1, "Después de doesn't, verbo base sin -s."],
      ['m', 'Respuesta corta a "Do you like pizza?"', ["Yes, I like.", "Yes, I do.", "Yes, I am."], 1, "Se repite el auxiliar: Yes, I do."],
      ['m', "¿Cuál es correcta?", ["Do you are tired?", "Are you tired?", "Does you tired?"], 1, "Be no usa do."]
    ],
    talk: [["Do you like your city?", "Yes, I do. It is quiet and the food is great."], ["What don't you like?", "I don't like traffic. I don't like waiting."], ["Does your family speak English?", "No, they don't. Only my sister speaks a little."]]
  },
  sw: {
    b: [
      "Un **condicional** ejecuta código solo si algo es verdadero:",
      "```",
      "if condición:",
      "    código (con 4 espacios de sangría)",
      "elif otra_condición:",
      "    ...",
      "else:",
      "    ...",
      "```",
      "- Después de la condición van **dos puntos** `:`.",
      "- El código de adentro lleva **sangría** (4 espacios). Es obligatoria: así Python sabe qué está dentro del if.",
      "- `elif` (else if) revisa otra condición si la anterior fue falsa. Puedes poner varios.",
      "- `else` se ejecuta si ninguna fue verdadera.",
      "Python revisa de arriba hacia abajo y ejecuta **solo el primer bloque** que se cumple.",
      "Comparaciones: `==` igual, `!=` diferente, `>`, `<`, `>=`, `<=`. No confundas `=` (asignar) con `==` (comparar)."
    ],
    c: 'edad = int(input("Edad: "))\nif edad >= 18:\n    print("Eres mayor de edad")\nelif edad >= 13:\n    print("Eres adolescente")\nelse:\n    print("Eres niño")',
    ci: "15",
    q: [
      ['m', "¿Qué muestra?", ["A", "B", "A y B"], 0, "Solo se ejecuta el primer bloque verdadero.", 'x = 10\nif x > 5:\n    print("A")\nelif x > 2:\n    print("B")'],
      ['m', "¿Qué muestra?", ["Par", "Impar", "Nada"], 1, "7 % 2 es 1, no 0.", 'n = 7\nif n % 2 == 0:\n    print("Par")\nelse:\n    print("Impar")'],
      ['m', "¿Qué le falta?", ["Los dos puntos después de la condición", "Paréntesis", "Un punto y coma"], 0, "Cada if termina con :", 'if x > 3\n    print("ok")'],
      ['m', "¿Qué operador compara si dos valores son iguales?", ["=", "==", "==="], 1, "= asigna; == compara."],
      ['m', "¿Qué muestra?", ["Hola", "Adiós", "Hola y luego Adiós"], 2, 'print("Adiós") no tiene sangría: está fuera del if y siempre se ejecuta.', 'x = 1\nif x == 1:\n    print("Hola")\nprint("Adiós")']
    ],
    task: { p: 'Pide una calificación (0 a 100) y muestra:\n- "Excelente" si es 90 o más\n- "Aprobado" si es 60 o más\n- "Reprobado" en otro caso', s: 'cal = int(input("Calificación: "))\n', cases: [{ i: "95", l: "Excelente" }, { i: "75", l: "Aprobado" }, { i: "40", l: "Reprobado" }, { i: "60", l: "Aprobado" }] }
  }
});

RUTA.add(5, {
  en: {
    b: [
      "El **presente continuo** habla de lo que pasa **ahora mismo** o en esta temporada: **am / is / are + verbo-ing**.",
      "- I **am learning** Python. She **is working** now. They **are studying**.",
      "- Negativo: I'm **not** working. He **isn't** sleeping.",
      "- Pregunta: **Are** you listening? **What are** you doing?",
      "Reglas del -ing: work → working; write → writ**ing** (se va la e); run → ru**nn**ing, sit → si**tt**ing (consonante doble en palabras cortas).",
      "Diferencia con el presente simple: simple = rutina (`I work from home.`); continuo = ahora (`I'm working on a new project this week.`).",
      "Palabras típicas: now, right now, at the moment, today, this week.",
      "Algunos verbos casi nunca van en -ing: like, want, need, know, understand. Se dice `I want coffee`, no *I'm wanting*."
    ],
    ex: [["I'm learning English right now.", "Estoy aprendiendo inglés ahora mismo."], ["She is writing an email.", "Ella está escribiendo un correo."], ["What are you doing?", "¿Qué estás haciendo?"], ["I'm not working today.", "Hoy no estoy trabajando."], ["They are running the tests.", "Están corriendo las pruebas."], ["I'm working on a new project this week.", "Esta semana estoy trabajando en un proyecto nuevo."]],
    q: [
      ['g', "She ___ (write) a message now.", ["is writing", "'s writing"], "is + verbo-ing; write pierde la e."],
      ['g', "I ___ (study) at the moment.", ["am studying", "'m studying"], "am + studying."],
      ['m', '"run" en -ing es...', ["runing", "running", "runeing"], 1, "Palabra corta consonante-vocal-consonante: se duplica la última."],
      ['m', "¿Cuál es correcta para una rutina?", ["I'm going to the gym every Monday.", "I go to the gym every Monday."], 1, "Rutina (every Monday) → presente simple."],
      ['m', "¿Cuál es correcta?", ["I'm wanting a coffee.", "I want a coffee."], 1, "want casi nunca va en -ing."],
      ['g', "___ you listening to me?", ["Are"], "Pregunta: Are + you + -ing."]
    ],
    talk: [["What are you doing right now?", "I'm practicing English with my app."], ["What are you learning this month?", "I'm learning Python and English."], ["Are you working at the moment?", "No, I'm not. I'm looking for a job."]]
  },
  sw: {
    b: [
      "Las comparaciones devuelven un **bool**: `True` o `False`. Por ejemplo `5 > 3` → True y `\"a\" == \"A\"` → False (las mayúsculas importan).",
      "Para combinar condiciones:",
      "- `and`: True solo si **ambas** son verdaderas.",
      "- `or`: True si **al menos una** es verdadera.",
      "- `not`: invierte el valor: `not True` → False.",
      "Ejemplo: `if edad >= 18 and tiene_ine:`",
      "Puedes encadenar comparaciones: `0 <= x <= 100` significa x entre 0 y 100.",
      "Si una condición se vuelve larga, usa paréntesis para que se lea mejor: `(a > 0) and (b > 0)`."
    ],
    c: 'edad = 20\ntiene_ine = True\nprint(edad >= 18 and tiene_ine)\nprint(edad < 18 or tiene_ine)\nprint(not tiene_ine)\nx = 50\nprint(0 <= x <= 100)',
    q: [
      ['m', "¿Qué muestra?", ["True", "False"], 1, "and necesita que ambas sean verdaderas.", 'print(5 > 3 and 2 > 4)'],
      ['m', "¿Qué muestra?", ["True", "False"], 0, "or necesita al menos una verdadera.", 'print(5 > 3 or 2 > 4)'],
      ['m', "¿Qué muestra?", ["True", "False"], 1, 'Las mayúsculas cuentan: "Ana" y "ana" son distintos.', 'print("Ana" == "ana")'],
      ['m', "¿Qué muestra?", ["True", "False"], 0, "3 > 5 es False, y not False es True.", 'print(not 3 > 5)'],
      ['m', "¿Qué muestra?", ["Entra", "No entra"], 1, "edad >= 18 es False, así que and da False.", 'edad = 16\nboleto = True\nif edad >= 18 and boleto:\n    print("Entra")\nelse:\n    print("No entra")']
    ],
    task: { p: 'Pide una temperatura (número entero). Si está entre 18 y 26 (incluidos) muestra "Agradable"; si no, "No agradable".', s: 't = int(input("Temperatura: "))\n', cases: [{ i: "20", l: "Agradable" }, { i: "30", l: "No agradable" }, { i: "18", l: "Agradable" }, { i: "10", l: "No agradable" }] }
  }
});

RUTA.add(6, {
  en: {
    b: [
      "Palabras básicas para hablar de tu equipo y tu espacio de trabajo:",
      "- **laptop**, **screen** (pantalla), **keyboard** (teclado), **mouse**, **charger** (cargador), **headphones** (audífonos)",
      "- **desk** (escritorio), **chair** (silla), **office** (oficina), **meeting room** (sala de juntas)",
      "- **file** (archivo), **folder** (carpeta), **email**, **password** (contraseña), **account** (cuenta)",
      "Verbos útiles: **turn on / turn off** (prender / apagar), **log in / log out** (iniciar / cerrar sesión), **download / upload** (descargar / subir), **save** (guardar), **delete** (borrar), **share** (compartir), **type** (escribir en teclado).",
      "Frases: `My laptop is slow.` `I can't log in.` `Can you share your screen?` `Let me save the file.`",
      "Falsos amigos: **carpet** es alfombra (no carpeta); **actually** significa 'en realidad' (no 'actualmente', que es *currently*)."
    ],
    ex: [["Can you share your screen?", "¿Puedes compartir tu pantalla?"], ["I can't log in to my account.", "No puedo iniciar sesión en mi cuenta."], ["My laptop is very slow today.", "Mi laptop está muy lenta hoy."], ["Please save the file in this folder.", "Por favor guarda el archivo en esta carpeta."], ["Turn off your computer before you leave.", "Apaga tu computadora antes de irte."], ["I need to download the update.", "Necesito descargar la actualización."]],
    q: [
      ['m', '"Carpeta" en inglés es...', ["carpet", "folder", "file"], 1, "carpet = alfombra."],
      ['m', '"Iniciar sesión" es...', ["log in", "turn on", "sign out"], 0, "log in / sign in."],
      ['m', '"Currently" significa...', ["en realidad", "actualmente", "correctamente"], 1, "actually = en realidad; currently = actualmente."],
      ['g', "Please ___ off your computer. (apagar)", ["turn", "switch"], "turn off = apagar."],
      ['m', '"Subir un archivo" es...', ["download a file", "upload a file", "load up a file"], 1, "up = subir, down = bajar."],
      ['g', "I forgot my ___. I can't log in. (contraseña)", ["password"], "password = contraseña."]
    ],
    talk: [["What do you have on your desk?", "I have a laptop, a notebook and a cup of coffee."], ["Describe your computer.", "I have a laptop. It is old but it works well."], ["What apps do you use every day?", "I use WhatsApp, YouTube and VS Code."]]
  },
  sw: {
    b: [
      "Un **bucle** repite código. `while` repite **mientras** la condición sea verdadera:",
      "```",
      "contador = 1",
      "while contador <= 3:",
      "    print(contador)",
      "    contador = contador + 1",
      "```",
      "Muestra 1, 2 y 3. Cada vuelta se llama **iteración**.",
      "- Necesitas una variable que **cambie** en cada vuelta (aquí `contador`). Si nunca cambia, el bucle es **infinito**. (En la app, el código se detiene solo después de unos segundos.)",
      "- `contador += 1` es lo mismo que `contador = contador + 1`.",
      "- `break` sale del bucle inmediatamente.",
      "Uso típico: pedir un dato hasta que sea válido, o repetir un menú hasta que el usuario elija salir."
    ],
    c: 'clave = ""\nintentos = 0\nwhile clave != "python":\n    clave = input("Clave: ")\n    intentos += 1\nprint("Correcto en", intentos, "intentos")',
    ci: "java\nhola\npython",
    q: [
      ['m', '¿Cuántas veces se muestra "Hola"?', ["2", "3", "4"], 1, "i toma 0, 1 y 2; con 3 la condición es falsa.", 'i = 0\nwhile i < 3:\n    print("Hola")\n    i += 1'],
      ['m', "¿Qué problema tiene este código?", ["Es un bucle infinito: n nunca cambia", "No muestra nada", "Ninguno"], 0, "Falta n += 1 dentro del bucle.", 'n = 1\nwhile n < 5:\n    print(n)'],
      ['m', "¿Qué muestra al final?", ["10", "15", "5"], 1, "1 + 2 + 3 + 4 + 5 = 15.", 'total = 0\nn = 1\nwhile n <= 5:\n    total += n\n    n += 1\nprint(total)'],
      ['m', "¿Qué hace break?", ["Pausa el programa", "Sale del bucle", "Reinicia el bucle"], 1, "break termina el bucle en ese momento."],
      ['m', "¿Qué muestra?", ["1, 2 y 3", "1 y 2", "Solo 1"], 1, "Cuando n vale 3, break sale antes del print.", 'n = 1\nwhile True:\n    if n == 3:\n        break\n    print(n)\n    n += 1']
    ],
    task: { p: 'Usa while para mostrar una cuenta regresiva de 5 a 1 (un número por línea) y al final "¡Despegue!".', s: "n = 5\n", cases: [{ o: "5\n4\n3\n2\n1\n¡Despegue!" }] }
  }
});

RUTA.add(7, {
  en: {
    b: [
      "El **pasado simple** habla de acciones terminadas: yesterday, last week, in 2020, two days ago.",
      "Verbos regulares: agrega **-ed**: work → work**ed**, play → play**ed**, study → stud**ied**, stop → sto**pped**. Es igual para todas las personas: I worked, she worked.",
      "La **-ed** tiene 3 pronunciaciones:",
      "- **/t/** después de sonidos sordos (p, k, s, sh, ch, f): worked (\"workt\"), watched, stopped",
      "- **/d/** después de sonidos sonoros: played, called, opened",
      "- **/id/** solo después de **t** o **d**: wanted (\"wánt-id\"), needed, started",
      "Error común: decir *work-ed* con dos sílabas. Solo los verbos que terminan en t o d agregan una sílaba.",
      "Expresiones de tiempo: yesterday, last night, last Monday, two weeks ago, in December."
    ],
    ex: [["I worked from home yesterday.", "Ayer trabajé desde casa."], ["She watched a movie last night.", "Ella vio una película anoche."], ["We started the project two weeks ago.", "Empezamos el proyecto hace dos semanas."], ["I needed more time.", "Necesitaba más tiempo."], ["They called me last Monday.", "Me llamaron el lunes pasado."], ["I studied for three hours.", "Estudié tres horas."]],
    q: [
      ['g', "Yesterday I ___ (work) until 8.", ["worked"], "Regular: work + ed."],
      ['g', "She ___ (study) English last year.", ["studied"], "Consonante + y → ied."],
      ['m', '¿Cómo suena la -ed de "wanted"?', ["/t/", "/d/", "/id/ (una sílaba extra)"], 2, "Después de t o d: /id/."],
      ['m', '¿Cómo suena la -ed de "watched"?', ["/t/", "/d/", "/id/"], 0, "ch es sordo: /t/ → watcht."],
      ['m', "¿Cuál es correcta?", ["I play soccer yesterday.", "I played soccer yesterday.", "I plaied soccer yesterday."], 1, "Vocal + y solo agrega -ed: played."],
      ['g', "We ___ (stop) the server two hours ago.", ["stopped"], "Palabra corta consonante-vocal-consonante: dobla la p."]
    ],
    talk: [["What did you do yesterday?", "I worked on my project and I watched a series."], ["When did you start studying English?", "I started this month."], ["What did you cook last weekend?", "I cooked pasta with my family."]]
  },
  sw: {
    b: [
      "`for` recorre los elementos de algo, uno por uno:",
      "```",
      "for letra in \"Hola\":",
      "    print(letra)",
      "```",
      "`range()` genera una secuencia de números:",
      "- `range(5)` → 0, 1, 2, 3, 4 (empieza en 0 y **no incluye** el 5)",
      "- `range(1, 6)` → 1, 2, 3, 4, 5",
      "- `range(0, 10, 2)` → 0, 2, 4, 6, 8 (de 2 en 2)",
      "Usa **for** cuando sabes cuántas veces repetir o recorres una colección. Usa **while** cuando repites hasta que algo pase.",
      "Patrón **acumulador**: una variable que empieza en 0 y suma en cada vuelta.",
      "`print(x, end=\" \")` muestra sin saltar de línea."
    ],
    c: 'for i in range(1, 6):\n    print(i, "x 3 =", i * 3)\n\ntotal = 0\nfor n in range(1, 11):\n    total += n\nprint("Suma del 1 al 10:", total)',
    q: [
      ['m', "¿Qué números genera range(4)?", ["1, 2, 3, 4", "0, 1, 2, 3", "0, 1, 2, 3, 4"], 1, "Empieza en 0 y no incluye el 4."],
      ['m', "¿Qué números genera range(2, 8, 2)?", ["2, 4, 6", "2, 4, 6, 8", "2, 8"], 0, "De 2 en 2, sin incluir el 8."],
      ['m', "¿Qué muestra?", ["6", "5", "10"], 0, "0 + 1 + 2 + 3 = 6.", 't = 0\nfor i in range(4):\n    t += i\nprint(t)'],
      ['m', "¿Cuántas líneas muestra?", ["3", "4", "5"], 0, 'Recorre "a", "b" y "c".', 'for c in "abc":\n    print(c)'],
      ['m', "¿Qué muestra?", ["1 2 3 en una línea", "1, 2 y 3 en líneas separadas", "123"], 0, 'end=" " cambia el salto de línea por un espacio.', 'for i in range(1, 4):\n    print(i, end=" ")']
    ],
    task: { p: "Muestra la tabla del 7 del 1 al 10 con el formato:\n7 x 1 = 7\n7 x 2 = 14\n...\n7 x 10 = 70", s: "for i in range(1, 11):\n    \n", cases: [{ o: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70" }] }
  }
});

RUTA.add(8, {
  en: {
    b: [
      "Muchos verbos comunes no usan -ed: su pasado se aprende de memoria. Los más útiles:",
      "- go → **went**, have → **had**, do → **did**, make → **made**, get → **got**",
      "- see → **saw**, say → **said**, take → **took**, come → **came**, give → **gave**",
      "- know → **knew**, think → **thought**, find → **found**, buy → **bought**, write → **wrote**",
      "- be → **was** (I / he / she / it) y **were** (you / we / they)",
      "Igual que los regulares, la forma es la misma para todas las personas (excepto be).",
      "Truco: apréndelos en frases, no en listas: `I went to the gym`, `I had a meeting`, `I made a mistake`."
    ],
    ex: [["I went to the university yesterday.", "Ayer fui a la universidad."], ["We had a meeting this morning.", "Tuvimos una junta esta mañana."], ["I made a mistake in the code.", "Cometí un error en el código."], ["She bought a new laptop.", "Ella compró una laptop nueva."], ["I was tired last night.", "Anoche estaba cansado."], ["They were at home.", "Ellos estaban en casa."]],
    q: [
      ['g', "Last week I ___ (go) to the beach.", ["went"], "go → went."],
      ['g', "She ___ (have) a job interview yesterday.", ["had"], "have → had."],
      ['g', "I ___ (be) very happy yesterday.", ["was"], "I / he / she / it → was."],
      ['g', "We ___ (be) late to the meeting.", ["were"], "you / we / they → were."],
      ['m', 'Pasado de "think":', ["thinked", "thought", "thank"], 1, "think → thought."],
      ['m', "¿Cuál es correcta?", ["I buyed a phone.", "I bought a phone.", "I boughted a phone."], 1, "buy → bought."]
    ],
    talk: [["Where did you go last weekend?", "I went to my grandmother's house."], ["What did you have for dinner yesterday?", "I had tacos with my brother."], ["What was the last thing you bought?", "I bought a new keyboard."]]
  },
  sw: {
    b: [
      "Una **lista** guarda varios valores en orden, entre corchetes: `frutas = [\"manzana\", \"pera\", \"uva\"]`.",
      "- Índices: el primero es `frutas[0]`, el segundo `frutas[1]`; el último es `frutas[-1]`.",
      "- `len(frutas)` → cuántos elementos tiene.",
      "- `frutas.append(\"kiwi\")` agrega al final; `frutas.remove(\"pera\")` quita ese valor.",
      "- `frutas[0] = \"mango\"` cambia un elemento.",
      "- `\"uva\" in frutas` → True si existe.",
      "Recorrer: `for f in frutas: print(f)`.",
      "Funciones útiles con números: `sum(lista)`, `max(lista)`, `min(lista)`, `sorted(lista)`.",
      "Error común: pedir un índice que no existe (`frutas[10]`) da **IndexError**."
    ],
    c: 'gastos = [120, 45, 300]\ngastos.append(80)\nprint(gastos)\nprint("Total:", sum(gastos))\nprint("Mayor:", max(gastos))\nfor g in gastos:\n    print("-", g)',
    q: [
      ['m', "¿Qué muestra?", ["a", "b", "c"], 1, "Los índices empiezan en 0.", 'letras = ["a", "b", "c"]\nprint(letras[1])'],
      ['m', "¿Qué muestra?", ["3", "4", "2"], 0, "Hay tres elementos.", 'print(len([5, 8, 2]))'],
      ['m', "¿Qué muestra?", ["[1, 2, 3]", "[4, 1, 2, 3]", "[1, 2, 3, 4]"], 2, "append agrega al final.", 'n = [1, 2, 3]\nn.append(4)\nprint(n)'],
      ['m', "¿Qué muestra?", ["c", "a", "Error"], 0, "-1 es el último elemento.", 'x = ["a", "b", "c"]\nprint(x[-1])'],
      ['m', "¿Qué muestra?", ["True", "False"], 1, '"kiwi" no está en la lista.', 'print("kiwi" in ["pera", "uva"])']
    ],
    task: { p: "Dada la lista de calificaciones, muestra el promedio con el formato:\nPromedio: 85.0\n(usa sum() y len()).", s: "cal = [90, 80, 85]\n", cases: [{ o: "Promedio: 85.0" }] }
  }
});
