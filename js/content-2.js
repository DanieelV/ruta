/* Ruta: lecciones y ejercicios, semanas 9 a 16 */
RUTA.add(9, {
  en: {
    b: [
      "En pasado, las preguntas y negaciones usan **did** / **didn't** + verbo **base** (sin -ed y sin forma irregular):",
      "- **Did** you **finish** the task? → Yes, I did. / No, I didn't.",
      "- I **didn't go** to class. (no *didn't went*)",
      "Con palabra interrogativa: **What did** you do? **Where did** you go? **When did** it start? **Why did** you leave?",
      "El verbo **be** no usa did: **Were** you tired? **Was** it difficult? It **wasn't** easy.",
      "Error típico: *Did you went?* Lo correcto es **Did you go?** El pasado ya está en *did*."
    ],
    ex: [["Did you finish the exercise?", "¿Terminaste el ejercicio?"], ["No, I didn't. I need more time.", "No. Necesito más tiempo."], ["What did you do last weekend?", "¿Qué hiciste el fin de semana pasado?"], ["I didn't sleep well.", "No dormí bien."], ["Where did you study?", "¿Dónde estudiaste?"], ["Was the interview difficult?", "¿La entrevista fue difícil?"]],
    q: [
      ['g', "___ you watch the game yesterday?", ["Did"], "Pregunta en pasado: Did."],
      ['m', "¿Cuál es correcta?", ["Did you went to class?", "Did you go to class?", "Do you went to class?"], 1, "Después de did, verbo base."],
      ['g', "I ___ (not / eat) breakfast today.", ["didn't eat", "did not eat"], "didn't + verbo base."],
      ['m', "¿Cuál es correcta?", ["Did you be tired?", "Were you tired?", "Was you tired?"], 1, "Be no usa did; con you: were."],
      ['g', "What ___ you buy?", ["did"], "What + did + sujeto + verbo base."],
      ['m', 'Respuesta corta a "Did she call you?"', ["Yes, she called.", "Yes, she did.", "Yes, she was."], 1, "Se repite el auxiliar: did."]
    ],
    talk: [["Did you sleep well last night?", "Yes, I did. I slept eight hours."], ["What did you learn this week?", "I learned how to use lists in Python."], ["Where did you study your degree?", "I studied at a public university in my city."]]
  },
  sw: {
    b: [
      "Los textos (**strings**) tienen métodos útiles:",
      "- `.upper()` / `.lower()` → mayúsculas / minúsculas; `.capitalize()` → primera letra en mayúscula",
      "- `.strip()` → quita espacios al inicio y al final",
      "- `.replace(\"a\", \"o\")` → reemplaza",
      "- `.split()` → separa en una lista de palabras",
      "- `len(texto)` → número de caracteres",
      "Los métodos **no cambian** el texto original: devuelven uno nuevo. Por eso se escribe `nombre = nombre.strip()`.",
      "**f-strings**: la forma más cómoda de armar textos con variables. Pon una `f` antes de las comillas y las variables entre llaves: `f\"Hola {nombre}, tienes {edad} años\"`.",
      "Con decimales: `f\"{precio:.2f}\"` muestra 2 decimales.",
      "Índices y rebanadas: `texto[0]` es la primera letra; `texto[0:3]`, las tres primeras."
    ],
    c: 'nombre = "  ana garcía  "\nlimpio = nombre.strip().title()\nprint(limpio)\nprecio = 1234.5\nprint(f"{limpio} pagó {precio:.2f} pesos")\nprint("uno dos tres".split())',
    q: [
      ['m', "¿Qué muestra?", ["HOLA", "hola", "Hola"], 0, "upper() convierte a mayúsculas.", 'print("Hola".upper())'],
      ['m', "¿Qué muestra?", ["Hola Ana", "Hola {nombre}", "Error"], 0, "La f permite poner variables entre llaves.", 'nombre = "Ana"\nprint(f"Hola {nombre}")'],
      ['m', "¿Qué muestra?", ["Hola {nombre}", "Hola Ana"], 0, "Sin la f, las llaves se muestran tal cual.", 'nombre = "Ana"\nprint("Hola {nombre}")'],
      ['m', "¿Qué muestra?", ["['a', 'b', 'c']", "a b c", "abc"], 0, "split() separa por espacios y devuelve una lista.", 'print("a b c".split())'],
      ['m', "¿Qué muestra?", ["3.14159", "3.14", "3.1"], 1, ":.2f deja 2 decimales.", 'pi = 3.14159\nprint(f"{pi:.2f}")'],
      ['m', "¿Qué muestra?", ["5", "4", "6"], 0, '"Hello" tiene 5 caracteres.', 'print(len("Hello"))']
    ],
    task: { p: "Pide un nombre (puede venir con espacios y en mayúsculas o minúsculas) y muestra:\nBienvenido, Ana\nlimpio y con solo la primera letra en mayúscula (usa strip() y capitalize()).", s: 'nombre = input("Nombre: ")\n', cases: [{ i: "  ana", l: "Bienvenido, Ana" }, { i: "LUIS  ", l: "Bienvenido, Luis" }] }
  }
});

RUTA.add(10, {
  en: {
    b: [
      "Sonidos que más cuestan a hispanohablantes:",
      "- **th sorda** (think, three, thanks): la punta de la lengua entre los dientes y sopla. No es t ni s.",
      "- **th sonora** (this, the, that, mother): misma posición, pero vibrando, como una d suave.",
      "- **v**: el labio de abajo toca los dientes de arriba (very, video, of). **b** junta los dos labios (best, bug). En inglés son distintas: *very* no es *berry*.",
      "- **i corta vs larga**: *ship* (corta, relajada) vs *sheep* (larga, sonriendo). También *live / leave*, *fill / feel*. Cambia el significado.",
      "- **sh** (she, shop) vs **ch** (cheap, chip).",
      "- No agregues e antes de s: **s**tudy, **S**pain, **s**chool; no *estudy*.",
      "- La **h** sí suena (como una j muy suave): hello, house, have.",
      "Practica con pares de palabras y usa YouGlish para escuchar pronunciaciones reales."
    ],
    ex: [["I think three things are important.", "Creo que tres cosas son importantes."], ["This is my mother.", "Esta es mi mamá."], ["I live in a very big city.", "Vivo en una ciudad muy grande."], ["She has a ship, not a sheep.", "Ella tiene un barco, no una oveja."], ["I study at a school in Spain.", "Estudio en una escuela en España."], ["Thank you very much.", "Muchas gracias."]],
    q: [
      ['m', "¿Cuál palabra tiene i LARGA?", ["ship", "sheep", "fill"], 1, "sheep: i larga; ship: i corta."],
      ['m', 'Para pronunciar la v de "very"...', ["juntas los labios", "el labio de abajo toca los dientes de arriba", "la lengua toca el paladar"], 1, "Así se distingue de la b."],
      ['m', '"live" (vivir) vs "leave" (irse): ¿cuál tiene i corta?', ["live", "leave"], 0, "live: i corta; leave: i larga."],
      ['m', '¿Cómo empieza "study"?', ['"es-tudy"', '"s-tudy", sin e'], 1, "No agregues e antes de s."],
      ['m', 'En "think", la th se pronuncia...', ["como t", "como s", "con la lengua entre los dientes, soplando"], 2, "Es un sonido que no existe en español."],
      ['m', '¿La h de "house" suena?', ["No, es muda", "Sí, como una j suave"], 1, "En inglés la h casi siempre suena."]
    ],
    talk: [["Can you say: three, thirty, thirteen?", "Three, thirty, thirteen."], ["What do you think about Python?", "I think Python is very useful."], ["Where do you live?", "I live in a very nice neighborhood."]]
  },
  sw: {
    b: [
      "Un **diccionario** guarda pares **clave: valor**, entre llaves: `usuario = {\"nombre\": \"Ana\", \"edad\": 22}`.",
      "- Leer: `usuario[\"nombre\"]` → \"Ana\". Si la clave no existe da **KeyError**. `usuario.get(\"email\")` devuelve `None` en vez de error, y `usuario.get(\"email\", \"sin email\")` un valor por defecto.",
      "- Agregar o cambiar: `usuario[\"email\"] = \"ana@mail.com\"`",
      "- Borrar: `del usuario[\"edad\"]`",
      "- ¿Existe la clave?: `\"nombre\" in usuario`",
      "Recorrer:",
      "```",
      "for clave, valor in usuario.items():",
      "    print(clave, valor)",
      "```",
      "Cuándo usar qué: **lista** para cosas en orden (los gastos del mes); **diccionario** para buscar por nombre (el precio de cada producto).",
      "Patrón contador: `conteo[palabra] = conteo.get(palabra, 0) + 1`."
    ],
    c: 'precios = {"café": 35, "pan": 12}\nprecios["jugo"] = 40\nprint(precios["café"])\nprint(precios.get("té", "no hay"))\nfor producto, precio in precios.items():\n    print(f"{producto}: {precio}")',
    q: [
      ['m', "¿Qué muestra?", ["nombre", "Ana", "Error"], 1, "Con la clave obtienes el valor.", 'd = {"nombre": "Ana"}\nprint(d["nombre"])'],
      ['m', '¿Qué pasa con d["edad"] si "edad" no existe?', ["Devuelve None", "KeyError", "Devuelve 0"], 1, "Usa get() para evitar el error."],
      ['m', "¿Qué muestra?", ["None", "0", "Error"], 1, "get devuelve el valor por defecto si la clave no existe.", 'd = {}\nprint(d.get("x", 0))'],
      ['m', "¿Qué muestra?", ["2", "3", "1"], 0, 'Hay dos claves; "a" solo se sobrescribió.', 'd = {"a": 1, "b": 2}\nd["a"] = 5\nprint(len(d))'],
      ['m', "¿Qué muestra?", ["True", "False"], 0, "in revisa las claves.", 'print("b" in {"a": 1, "b": 2})']
    ],
    task: { p: "Cuenta cuántas veces aparece cada palabra de la lista y muestra el diccionario resultante con print(conteo).", s: 'palabras = ["sol", "mar", "sol", "luna", "sol"]\nconteo = {}\n', cases: [{ o: "{'sol': 3, 'mar': 1, 'luna': 1}" }] }
  }
});

RUTA.add(11, {
  en: {
    b: [
      "**Can** expresa habilidad o posibilidad: `I can speak Spanish.` `I can't swim.` (can't = cannot)",
      "- Sin *to* después: *I can **play***, nunca *I can to play*.",
      "- Igual para todas las personas: *She can code* (sin -s).",
      "- Pregunta: **Can** you help me?",
      "**Could** es el pasado de can (`When I was a child, I could run fast`) y también la forma **más educada** de pedir algo:",
      "- **Could you** repeat that, please?",
      "- **Could you** speak more slowly?",
      "- **Can I** ask a question? / **Could I** ask a question? (más formal)",
      "En el trabajo, *Could you...?* suena profesional y amable. Úsalo en entrevistas cuando no entiendas algo."
    ],
    ex: [["I can read English, but I can't speak it well.", "Puedo leer inglés, pero no lo hablo bien."], ["Can you help me with this bug?", "¿Me puedes ayudar con este error?"], ["Could you repeat that, please?", "¿Podrías repetir eso, por favor?"], ["Could you speak more slowly?", "¿Podrías hablar más despacio?"], ["She can write code in Python.", "Ella sabe programar en Python."], ["When I was ten, I could play the guitar.", "Cuando tenía diez años, sabía tocar la guitarra."]],
    q: [
      ['m', "¿Cuál es correcta?", ["I can to swim.", "I can swim.", "I can swimming."], 1, "Después de can, verbo base sin to."],
      ['m', "¿Cuál es correcta?", ["He cans speak English.", "He can speaks English.", "He can speak English."], 2, "can no cambia y el verbo va en base."],
      ['m', "La forma más educada:", ["Repeat that.", "Can you repeat that?", "Could you repeat that, please?"], 2, "Could + please es lo más cortés."],
      ['g', "I ___ understand this error. (no puedo)", ["can't", "cannot", "can not"], "can't = cannot."],
      ['g', "___ I ask a question? (petición)", ["Can", "Could"], "Can I...? / Could I...?"],
      ['m', 'Pasado de "can":', ["canned", "could", "can did"], 1, "could = pude / podía."]
    ],
    talk: [["What can you do well?", "I can write simple programs in Python and I can cook."], ["What can't you do yet?", "I can't speak English fluently yet."], ["How do you ask someone to repeat something?", "Sorry, could you repeat that, please?"]]
  },
  sw: {
    b: [
      "Una **función** es un bloque de código con nombre que puedes usar muchas veces:",
      "```",
      "def saludar(nombre):",
      "    return f\"Hola, {nombre}\"",
      "",
      "mensaje = saludar(\"Ana\")",
      "print(mensaje)",
      "```",
      "- `def` + nombre + paréntesis con **parámetros** + dos puntos. El cuerpo lleva sangría.",
      "- `return` **devuelve** un valor y termina la función. Sin return, la función devuelve `None`.",
      "- Al **llamarla** le pasas **argumentos**: `saludar(\"Ana\")`.",
      "Diferencia clave: `print` **muestra** en pantalla; `return` **entrega** el valor para usarlo después (guardarlo, sumarlo, compararlo).",
      "Parámetros con valor por defecto: `def potencia(base, exp=2):`.",
      "Ventajas: no repites código, cada parte tiene un nombre claro y puedes probarla por separado."
    ],
    c: 'def area_rectangulo(base, altura):\n    return base * altura\n\ndef es_par(n):\n    return n % 2 == 0\n\nprint(area_rectangulo(3, 4))\nprint(es_par(10), es_par(7))',
    q: [
      ['m', "¿Qué muestra?", ["5", "6", "None"], 0, "return entrega 2 + 3.", 'def suma(a, b):\n    return a + b\nprint(suma(2, 3))'],
      ['m', "¿Qué muestra?", ["Hola y luego None", "Solo Hola", "Solo None"], 0, "La función muestra Hola, pero no tiene return: devuelve None.", 'def f():\n    print("Hola")\nprint(f())'],
      ['m', "¿Qué muestra?", ["9", "6", "3"], 0, "exp vale 2 por defecto: 3 ** 2.", 'def potencia(base, exp=2):\n    return base ** exp\nprint(potencia(3))'],
      ['m', "¿Cuál es la diferencia entre print y return?", ["Son iguales", "print muestra; return devuelve el valor para usarlo", "return muestra; print devuelve"], 1, "return entrega el valor a quien llamó la función."],
      ['m', "¿Qué muestra?", ["10", "20", "Nada"], 2, "La función se define, pero nunca se llama.", 'def doble(x):\n    print(x * 2)']
    ],
    task: { p: "Escribe la función es_mayor(edad) que devuelva True si la edad es 18 o más, y False si no.", s: "def es_mayor(edad):\n    pass\n", test: 'assert es_mayor(18) == True, "es_mayor(18) debe ser True"\nassert es_mayor(30) == True, "es_mayor(30) debe ser True"\nassert es_mayor(17) == False, "es_mayor(17) debe ser False"' }
  }
});

RUTA.add(12, {
  en: {
    b: [
      "En inglés el adjetivo va **antes** del sustantivo y **no cambia** en plural: `a big city`, `two big cities` (no *bigs*).",
      "Con **be**: `The city is big.` `My friends are friendly.`",
      "- Personas, físico: tall, short, young, old, *has long / short / curly hair*",
      "- Personas, personalidad: friendly, kind, funny, smart, patient, hard-working, shy",
      "- Lugares: big, small, quiet, noisy, crowded, clean, modern, old, beautiful, expensive, cheap",
      "Intensificar: **very** big, **really** nice, **too** expensive (*too* = demasiado, algo negativo).",
      "Preguntas: `What is she like?` (¿cómo es de personalidad?) y `What does she look like?` (¿cómo es físicamente?).",
      "Con varios adjetivos, la opinión va antes que el tamaño: `a nice big house`."
    ],
    ex: [["My city is big and noisy.", "Mi ciudad es grande y ruidosa."], ["My best friend is very funny.", "Mi mejor amigo es muy divertido."], ["She is tall and has long hair.", "Ella es alta y tiene el pelo largo."], ["It is a quiet neighborhood.", "Es un barrio tranquilo."], ["This laptop is too expensive.", "Esta laptop es demasiado cara."], ["What is your boss like?", "¿Cómo es tu jefe?"]],
    q: [
      ['m', "¿Cuál es correcta?", ["a city big", "a big city", "a bigs city"], 1, "Adjetivo antes del sustantivo."],
      ['m', "¿Cuál es correcta?", ["They are smarts.", "They are smart."], 1, "Los adjetivos no llevan plural."],
      ['m', '"What is he like?" pregunta por...', ["lo que le gusta", "su personalidad", "su aspecto físico"], 1, "What... like? = ¿cómo es?"],
      ['g', "The coffee is ___ hot. I can't drink it. (demasiado)", ["too"], "too = demasiado (problema)."],
      ['m', 'Lo opuesto de "noisy":', ["quiet", "crowded", "modern"], 0, "noisy = ruidoso; quiet = tranquilo."],
      ['m', '"Hard-working" significa...', ["trabajo difícil", "trabajador, dedicado", "que trabaja poco"], 1, "Describe a alguien que se esfuerza."]
    ],
    talk: [["Describe your city.", "My city is big and a little noisy, but the food is amazing."], ["What is your best friend like?", "He is funny, kind and very patient."], ["Describe your house.", "It is small but comfortable. It has two bedrooms."]]
  },
  sw: {
    b: [
      "**Alcance (scope)**: una variable creada dentro de una función es **local**: solo existe ahí. Afuera no se puede usar:",
      "```",
      "def f():",
      "    mensaje = \"hola\"   # local",
      "f()",
      "print(mensaje)  # NameError",
      "```",
      "Las variables de afuera se pueden **leer** dentro, pero lo correcto es pasarlas como **parámetros** y devolver resultados con **return**. Así la función no depende de nada externo.",
      "Buenas prácticas:",
      "- Una función hace **una sola cosa**, y su nombre lo dice con un verbo: `calcular_total`, `es_valido`.",
      "- Pocas líneas; si crece mucho, divídela.",
      "- Documéntala con un **docstring**: `\"\"\"Devuelve el total con IVA.\"\"\"`",
      "- Si copias y pegas código, probablemente necesitas una función.",
      "- Una función puede llamar a otra."
    ],
    c: 'def calcular_iva(monto, tasa=0.16):\n    """Devuelve el IVA de un monto."""\n    return monto * tasa\n\ndef total_con_iva(monto):\n    return monto + calcular_iva(monto)\n\nprint(total_con_iva(100))',
    q: [
      ['m', "¿Qué pasa?", ["Muestra 5", "NameError: x no existe afuera", "Muestra None"], 1, "x es local a la función.", 'def f():\n    x = 5\nf()\nprint(x)'],
      ['m', "¿Qué muestra?", ["10", "20", "Error"], 0, "La función lee la variable de afuera.", 'precio = 10\ndef mostrar():\n    print(precio)\nmostrar()'],
      ['m', "¿Qué nombre de función es mejor?", ["hacer_cosas", "f1", "calcular_promedio"], 2, "Un verbo que dice exactamente lo que hace."],
      ['m', "¿Qué muestra?", ["8", "6", "16"], 0, "doble(3) es 6, y se le suma 2.", 'def doble(x):\n    return x * 2\ndef doble_mas_dos(x):\n    return doble(x) + 2\nprint(doble_mas_dos(3))'],
      ['m', "¿Para qué sirve un docstring?", ["Hace la función más rápida", "Explica qué hace la función", "Es obligatorio para que funcione"], 1, "Es documentación dentro de la función."]
    ],
    task: { p: "Escribe promedio(numeros), que devuelva el promedio de una lista, y aprobado(numeros), que devuelva True si el promedio es 70 o más. aprobado debe usar promedio.", s: "def promedio(numeros):\n    pass\n\ndef aprobado(numeros):\n    pass\n", test: 'assert promedio([80, 90]) == 85, "promedio([80, 90]) debe ser 85"\nassert aprobado([80, 90]) == True, "aprobado([80, 90]) debe ser True"\nassert aprobado([50, 60]) == False, "aprobado([50, 60]) debe ser False"' }
  }
});

RUTA.add(13, {
  en: {
    b: [
      "**Going to** + verbo: planes e intenciones ya decididos.",
      "- I'**m going to** study tonight. She'**s going to** apply for the job.",
      "- Pregunta: **Are you going to** come? Negativo: I'**m not going to** buy it.",
      "**Will** + verbo: decisiones del momento, promesas, ofrecimientos y predicciones.",
      "- *The phone is ringing.* → I'**ll** answer it. (decisión en el momento)",
      "- I **will** help you. (promesa) · I think it **will** rain. (predicción)",
      "- Negativo: **won't** (will not): I won't forget.",
      "El **presente continuo** también sirve para planes con fecha y hora: `I'm meeting Ana at 5.`",
      "Expresiones: tomorrow, next week, next year, in two months, soon, tonight."
    ],
    ex: [["I'm going to apply for a job next month.", "Voy a postularme a un trabajo el próximo mes."], ["I'll help you with the code.", "Te ayudo con el código."], ["I think it will be a good year.", "Creo que será un buen año."], ["I won't forget your birthday.", "No olvidaré tu cumpleaños."], ["Are you going to study tonight?", "¿Vas a estudiar esta noche?"], ["She's going to learn Docker.", "Ella va a aprender Docker."]],
    q: [
      ['m', "Plan ya decidido desde antes:", ["I'll visit my parents next weekend.", "I'm going to visit my parents next weekend."], 1, "Plan previo: going to."],
      ['m', "Tocan la puerta y decides abrir:", ["I'm going to open it.", "I'll open it."], 1, "Decisión en el momento: will."],
      ['g', "I ___ be late, I promise. (no + will)", ["won't", "will not"], "won't = will not."],
      ['g', "She is ___ to learn English this year.", ["going"], "be + going to + verbo."],
      ['m', "¿Cuál es correcta?", ["I will to call you.", "I will call you.", "I will calling you."], 1, "will + verbo base."],
      ['m', "¿Cuál es correcta?", ["I think Python will be very popular.", "I think Python is going be popular."], 0, "A la segunda le falta to: is going to be."]
    ],
    talk: [["What are you going to do this weekend?", "I'm going to study and visit my family."], ["What are your plans for next year?", "I'm going to find a job as a developer."], ["What do you think will happen in your career?", "I think I will work with Python and APIs."]]
  },
  sw: {
    b: [
      "Para guardar datos que sobrevivan cuando el programa termina, se usan **archivos**.",
      "La forma segura es con `with`, que cierra el archivo automáticamente:",
      "```",
      "with open(\"notas.txt\", \"w\") as f:",
      "    f.write(\"Hola\\n\")",
      "```",
      "Modos de apertura:",
      "- `\"r\"` leer (por defecto). Si el archivo no existe: **FileNotFoundError**.",
      "- `\"w\"` escribir desde cero (**borra** lo que había).",
      "- `\"a\"` agregar al final (append).",
      "Leer: `f.read()` (todo el texto), `f.readlines()` (lista de líneas), o `for linea in f:` línea por línea (usa `linea.strip()` para quitar el salto de línea).",
      "`write()` no agrega saltos de línea: escribe `\\n` tú mismo.",
      "Para acentos, usa `encoding=\"utf-8\"`: `open(\"notas.txt\", \"w\", encoding=\"utf-8\")`.",
      "En la app, los archivos viven en memoria mientras usas el editor."
    ],
    c: 'with open("diario.txt", "w", encoding="utf-8") as f:\n    f.write("Día 1: instalé Python\\n")\n    f.write("Día 2: aprendí variables\\n")\n\nwith open("diario.txt", encoding="utf-8") as f:\n    for linea in f:\n        print(linea.strip())',
    q: [
      ['m', "¿Qué modo borra el contenido anterior?", ['"r"', '"w"', '"a"'], 1, '"w" escribe desde cero.'],
      ['m', "¿Qué modo agrega al final?", ['"a"', '"w"', '"r"'], 0, '"a" = append.'],
      ['m', "¿Qué error da abrir para leer un archivo que no existe?", ["KeyError", "FileNotFoundError", "IndexError"], 1, "El archivo no se encontró."],
      ['m', "¿Por qué usar with open(...)?", ["Es más rápido", "Cierra el archivo automáticamente", "Es obligatorio"], 1, "Evita olvidar f.close()."],
      ['m', "¿Qué muestra?", ["2", "1", "3"], 0, "Se escribieron dos líneas.", 'with open("x.txt", "w") as f:\n    f.write("a\\nb\\n")\nwith open("x.txt") as f:\n    print(len(f.readlines()))']
    ],
    task: { p: "Escribe las tareas de la lista en el archivo tareas.txt (una por línea). Luego lee el archivo y muestra cada línea con un guion al inicio:\n- estudiar\n- programar\n- descansar", s: 'tareas = ["estudiar", "programar", "descansar"]\n', cases: [{ o: "- estudiar\n- programar\n- descansar" }] }
  }
});

RUTA.add(14, {
  en: {
    b: [
      "El inglés técnico que vas a oír en cualquier equipo de software:",
      "- **bug**: error en el código · **debug**: buscar y corregir errores · **fix**: arreglar",
      "- **feature**: funcionalidad · **release**: versión publicada · **deploy**: desplegar, publicar en el servidor",
      "- **test**: prueba · **run**: ejecutar · **build**: compilar o construir",
      "- **crash**: el programa se cae · **slow**: lento · **broken**: roto, no funciona",
      "- **ticket / issue**: tarea o problema registrado · **deadline**: fecha límite · **estimate**: estimar",
      "Verbos de dos palabras muy comunes: **set up** (configurar), **roll back** (regresar a la versión anterior), **look into** (investigar), **figure out** (descubrir cómo).",
      "Frases del día a día: `I'm working on the login feature.` `I found a bug in the payment page.` `I'll look into it.` `It works on my machine.`",
      "En los equipos en español se dice \"hacer deploy\", pero en inglés se conjugan: deployed, debugging, fixed."
    ],
    ex: [["I found a bug in the login page.", "Encontré un error en la página de inicio de sesión."], ["I'm working on a new feature.", "Estoy trabajando en una nueva funcionalidad."], ["I'll look into it today.", "Lo reviso hoy."], ["The app crashed after the update.", "La app se cayó después de la actualización."], ["We deploy every Friday.", "Desplegamos cada viernes."], ["Can you help me debug this function?", "¿Me ayudas a depurar esta función?"]],
    q: [
      ['m', '"Desplegar a producción" es...', ["to debug", "to deploy", "to delay"], 1, "deploy = desplegar, publicar."],
      ['m', '"I\'ll look into it" significa...', ["Lo voy a investigar", "Lo voy a borrar", "Ya lo arreglé"], 0, "look into = investigar."],
      ['m', 'Una "feature" es...', ["un error", "una funcionalidad", "una prueba"], 1, "feature = funcionalidad."],
      ['g', "The app ___ when I clicked the button. (se cayó)", ["crashed"], "crash → crashed."],
      ['m', '"Roll back" significa...', ["regresar a la versión anterior", "avanzar rápido", "borrar todo"], 0, "Se usa cuando una versión nueva falla."],
      ['g', "I need to ___ this bug before the deadline. (arreglar)", ["fix"], "fix = arreglar."]
    ],
    talk: [["What are you working on?", "I'm working on a small app to track my expenses."], ["Tell me about a bug you fixed.", "My loop never stopped. I forgot to update the counter, so I fixed it."], ["How do you debug your code?", "I read the error message and I print the values of my variables."]]
  },
  sw: {
    b: [
      "Cuando algo falla, Python lanza una **excepción** y el programa se detiene mostrando un **traceback**.",
      "Cómo leer un traceback: empieza por **la última línea** (el tipo de error y su mensaje). Arriba están el archivo y la línea donde ocurrió.",
      "Errores comunes:",
      "- `SyntaxError`: escribiste algo que Python no entiende (falta `:`, una comilla o un paréntesis)",
      "- `NameError`: usas una variable que no existe (¿mal escrita?)",
      "- `TypeError`: operación con tipos incompatibles (`\"5\" + 3`)",
      "- `ValueError`: el tipo es correcto, pero el valor no (`int(\"hola\")`)",
      "- `IndexError` / `KeyError`: índice o clave que no existe",
      "- `ZeroDivisionError`: dividir entre cero",
      "Para manejar un error sin que el programa se caiga:",
      "```",
      "try:",
      "    n = int(input(\"Número: \"))",
      "except ValueError:",
      "    print(\"Eso no es un número\")",
      "```",
      "Atrapa solo los errores que esperas, no todos. Y combínalo con while para pedir el dato hasta que sea válido."
    ],
    c: 'while True:\n    try:\n        edad = int(input("Edad: "))\n        break\n    except ValueError:\n        print("Escribe solo números")\nprint("Tu edad es", edad)',
    ci: "veinte\n20",
    q: [
      ['m', "¿Qué error da?", ["ValueError", "TypeError", "NameError"], 1, "No puedes sumar texto y número.", 'print("5" + 3)'],
      ['m', "¿Qué error da?", ["ValueError", "SyntaxError", "KeyError"], 0, '"hola" no se puede convertir a entero.', 'int("hola")'],
      ['m', "¿Qué error da?", ["NameError", "IndexError", "TypeError"], 0, "La variable se llama nombre, no nombr.", 'nombre = "Ana"\nprint(nombr)'],
      ['m', "¿Qué muestra?", ["Un error", "No se puede", "0"], 1, "except atrapa el ZeroDivisionError.", 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("No se puede")'],
      ['m', "¿Dónde empiezas a leer un traceback?", ["En la primera línea", "En la última línea", "En medio"], 1, "La última línea dice el tipo de error."]
    ],
    task: { p: 'Escribe dividir(a, b) que devuelva a / b; pero si b es 0, que devuelva el texto "No se puede dividir entre cero". Usa try / except.', s: "def dividir(a, b):\n    pass\n", test: 'assert dividir(10, 2) == 5, "dividir(10, 2) debe ser 5"\nassert dividir(1, 0) == "No se puede dividir entre cero", "dividir(1, 0) debe devolver el mensaje"' }
  }
});

RUTA.add(15, {
  en: {
    b: [
      "Esta semana juntas todo el pasado que aprendiste para **contar una historia corta**.",
      "Estructura simple:",
      "- **Inicio**: cuándo y dónde: `Last Monday, I was at home.`",
      "- **Acciones en orden** con conectores: **first**, **then**, **after that**, **later**, **finally**",
      "- **Opinión**: `It was great / boring / difficult.` `I felt tired but happy.`",
      "Mezcla regulares (worked, studied, watched) e irregulares (went, had, made, saw).",
      "Para la parte oral: escribe primero 5 oraciones, léelas en voz alta tres veces y luego intenta contarlas sin mirar.",
      "Error común: cambiar a presente a mitad de la historia (*Yesterday I go...*). Mantén todo en pasado."
    ],
    ex: [["Last Monday, I woke up early.", "El lunes pasado me desperté temprano."], ["First, I had breakfast with my family.", "Primero desayuné con mi familia."], ["Then, I studied Python for an hour.", "Después estudié Python una hora."], ["After that, I went to the gym.", "Luego fui al gimnasio."], ["Finally, I watched a movie and went to bed.", "Al final vi una película y me fui a dormir."], ["It was a good day.", "Fue un buen día."]],
    q: [
      ['m', "¿Cuál mantiene el pasado?", ["Yesterday I go to the park and I played.", "Yesterday I went to the park and I played."], 1, "No mezcles presente y pasado."],
      ['m', "Conector para la última acción:", ["First", "Then", "Finally"], 2, "finally = al final."],
      ['g', "After that, I ___ (see) my friends.", ["saw"], "see → saw."],
      ['g', "It ___ (be) a long week.", ["was"], "it → was."],
      ['m', '"Me sentí cansado" es...', ["I felt tired.", "I feeled tired.", "I was feel tired."], 0, "feel → felt."],
      ['g', "Then I ___ (make) dinner.", ["made"], "make → made."]
    ],
    talk: [["Tell me about your last weekend.", "On Saturday I studied in the morning. Then I went out with friends. It was fun."], ["What was the best part of your week?", "The best part was when my program worked."], ["What did you do yesterday evening?", "I cooked dinner, I practiced English and I went to bed early."]]
  },
  sw: {
    b: [
      "Primer proyecto real: un **gestor de gastos** en la terminal que junta todo lo que aprendiste.",
      "Qué debe hacer (versión 1):",
      "- Mostrar un **menú** en un bucle: 1) Agregar gasto 2) Ver gastos 3) Ver total 4) Salir",
      "- Cada gasto es un **diccionario**: `{\"concepto\": \"café\", \"monto\": 35.0}`",
      "- Los gastos se guardan en una **lista**",
      "- Validar el monto con **try / except**",
      "- Usar **funciones**: `agregar_gasto(gastos)`, `mostrar_gastos(gastos)`, `calcular_total(gastos)`",
      "Esta semana: el menú y las funciones. La próxima: guardar los datos en un archivo **JSON** para que no se pierdan.",
      "**JSON** es un formato de texto para guardar datos (se parece a los diccionarios y listas de Python). Con el módulo `json`:",
      "- `json.dump(datos, f)` guarda en un archivo · `json.load(f)` lee del archivo",
      "- `json.dumps(datos)` convierte a texto · `json.loads(texto)` convierte de texto",
      "Hazlo en tu PC con VS Code: es tu primer proyecto para el portafolio. El reto de abajo practica una de sus funciones."
    ],
    c: 'import json\n\ngastos = [{"concepto": "café", "monto": 35.0}, {"concepto": "pasaje", "monto": 12.5}]\ntexto = json.dumps(gastos, ensure_ascii=False)\nprint(texto)\nde_vuelta = json.loads(texto)\nprint(de_vuelta[0]["concepto"])',
    q: [
      ['m', "¿Qué hace json.dump(datos, f)?", ["Lee datos de un archivo", "Guarda datos en un archivo en formato JSON", "Borra el archivo"], 1, "dump guarda; load lee."],
      ['m', "¿Qué estructura conviene para un gasto?", ["Un diccionario con concepto y monto", "Un número suelto", "Un texto con todo junto"], 0, 'Así accedes por nombre: gasto["monto"].'],
      ['m', "¿Qué muestra?", ["47.5", "35.012.5", "Error"], 0, "Suma el monto de cada diccionario.", 'gastos = [{"monto": 35.0}, {"monto": 12.5}]\ntotal = 0\nfor g in gastos:\n    total += g["monto"]\nprint(total)'],
      ['m', "Para que el menú se repita hasta elegir Salir, usas...", ["un if", "un while", "un return"], 1, "while True, con break al elegir salir."],
      ['m', "¿Qué devuelve json.loads('[1, 2]')?", ['El texto "[1, 2]"', "La lista [1, 2]", "Un error"], 1, "loads convierte texto JSON en datos de Python."]
    ],
    task: { p: 'Escribe calcular_total(gastos), que reciba una lista de diccionarios con la clave "monto" y devuelva la suma. Con una lista vacía debe devolver 0.', s: "def calcular_total(gastos):\n    pass\n", test: 'assert calcular_total([{"concepto": "a", "monto": 10}, {"concepto": "b", "monto": 5.5}]) == 15.5, "Debe sumar 15.5"\nassert calcular_total([]) == 0, "Con lista vacía debe ser 0"' }
  }
});

RUTA.add(16, {
  en: {
    b: [
      "Semana de repaso: no hay tema nuevo. Repasa lo de las semanas 1 a 15:",
      "- **be**: I am / she is / they are · **presente simple** con -s en he / she / it",
      "- **do / does / don't / doesn't** para preguntas y negaciones",
      "- **presente continuo**: am / is / are + -ing (ahora mismo)",
      "- **pasado**: -ed (3 sonidos) + irregulares · **did / didn't** + verbo base",
      "- **can / could** · **going to / will**",
      "- Pronunciación: th, v / b, i corta y larga",
      "Esta semana haz la **segunda prueba EF SET** y compara con tu línea base.",
      "Reto: graba un audio de 1 minuto presentándote y contando tu semana. Guárdalo para compararlo al final del plan."
    ],
    ex: [["Hi, I'm Carlos. I'm from Mexico.", "Hola, soy Carlos. Soy de México."], ["I studied software engineering.", "Estudié ingeniería en software."], ["Right now I'm learning Python and English.", "Ahora estoy aprendiendo Python e inglés."], ["I'm going to look for a job this year.", "Voy a buscar trabajo este año."], ["I can write simple programs.", "Puedo escribir programas sencillos."], ["I don't speak fluently yet, but I practice every day.", "Todavía no hablo con fluidez, pero practico cada día."]],
    q: [
      ['g', "She ___ coffee. (no + like)", ["doesn't like", "does not like"], "doesn't + verbo base."],
      ['g', "Right now I ___ (work) on my project.", ["am working", "'m working"], "Ahora mismo: presente continuo."],
      ['g', "Yesterday we ___ (go) to the cinema.", ["went"], "go → went."],
      ['m', "¿Cuál es correcta?", ["Did she called you?", "Did she call you?"], 1, "did + verbo base."],
      ['m', "¿Cuál es correcta?", ["I'm going to study tomorrow.", "I going to study tomorrow."], 0, "Falta am: I'm going to."],
      ['m', "¿Cuál es correcta?", ["He can speaks English.", "He can speak English."], 1, "can + verbo base."],
      ['g', "___ you help me, please? (petición educada)", ["Could"], "Could you...? es lo más educado."],
      ['m', "¿Cuál tiene i larga?", ["live", "leave"], 1, "leave: i larga."]
    ],
    talk: [["Tell me about yourself.", "I'm Carlos. I'm 23 and I'm from Mexico. I studied software engineering, and now I'm learning Python and English."], ["What did you learn in the last three months?", "I learned the basics of Python and a lot of English grammar."], ["What are you going to do next?", "I'm going to learn Git and build better projects."]]
  },
  sw: {
    b: [
      "Termina el gestor de gastos y publícalo:",
      "- **Guardar** la lista en `gastos.json` cada vez que agregas un gasto",
      "- **Cargar** el archivo al iniciar; si no existe (`FileNotFoundError`), empezar con una lista vacía",
      "- Mostrar los gastos con formato: `café: 35.00`",
      "**Publicarlo en GitHub** (primera vez):",
      "- Crea un repositorio nuevo en github.com (por ejemplo `gestor-gastos`)",
      "- En la carpeta del proyecto: `git init`, `git add .`, `git commit -m \"Primera versión\"`",
      "- Conecta y sube con los comandos que GitHub te muestra al crear el repositorio (`git remote add origin ...` y `git push -u origin main`)",
      "- Agrega un `README.md` con: qué hace, cómo ejecutarlo y una captura",
      "En la Fase 2 aprenderás Git a fondo; por ahora basta con subirlo."
    ],
    c: 'import json\n\ndef cargar():\n    try:\n        with open("gastos.json", encoding="utf-8") as f:\n            return json.load(f)\n    except FileNotFoundError:\n        return []\n\ndef guardar(gastos):\n    with open("gastos.json", "w", encoding="utf-8") as f:\n        json.dump(gastos, f, ensure_ascii=False)\n\ngastos = cargar()\nprint("Gastos al iniciar:", gastos)\ngastos.append({"concepto": "café", "monto": 35.0})\nguardar(gastos)\nprint("Guardado. Ahora hay", len(cargar()), "gasto(s)")',
    q: [
      ['m', "Si gastos.json no existe al iniciar, ¿qué debe pasar?", ["El programa se cae", "Empezar con una lista vacía", "Crear gastos al azar"], 1, "Atrapa FileNotFoundError y devuelve []."],
      ['m', "¿Qué comando guarda una foto de tus cambios en Git?", ["git save", "git commit", "git push"], 1, "commit guarda en tu historial local; push lo sube."],
      ['m', "¿Qué hace git push?", ["Sube tus commits a GitHub", "Descarga cambios", "Borra el repositorio"], 0, "push = empujar hacia el remoto."],
      ['m', "¿Qué debe tener un README?", ["Tu contraseña", "Qué hace el proyecto y cómo ejecutarlo", "Todo el código copiado"], 1, "Es la portada del proyecto."],
      ['m', "¿Qué muestra?", ["35.00", "35.0", "35"], 0, ":.2f muestra 2 decimales.", 'monto = 35\nprint(f"{monto:.2f}")']
    ],
    task: { p: 'Escribe formatear(gasto), que reciba un diccionario y devuelva el texto "concepto: monto" con el monto a 2 decimales.\nEjemplo: formatear({"concepto": "café", "monto": 35}) devuelve "café: 35.00"', s: "def formatear(gasto):\n    pass\n", test: 'assert formatear({"concepto": "café", "monto": 35}) == "café: 35.00", "Debe devolver café: 35.00"\nassert formatear({"concepto": "pan", "monto": 12.5}) == "pan: 12.50", "Debe devolver pan: 12.50"' }
  }
});
