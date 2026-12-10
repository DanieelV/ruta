/* Ruta: lecciones y ejercicios, semanas 17 a 33 */
RUTA.add(17, {
  en: {
    b: [
      "**Comparativo** (más... que): adjetivos cortos + **-er than**: `Python is easier than Java.` `My city is bigger than yours.`",
      "Adjetivos largos (2 o más sílabas, salvo los que terminan en -y): **more** + adjetivo + **than**: `more expensive than`, `more interesting than`.",
      "**Superlativo** (el más...): **the** + **-est** o **the most**: `the fastest`, `the easiest`, `the most important`.",
      "Irregulares: good → **better** → **the best**; bad → **worse** → **the worst**; far → farther → the farthest.",
      "Escritura: big → bi**gg**er; easy → eas**ier**; nice → nic**er**.",
      "Igualdad: **as** + adjetivo + **as**: `Java is as popular as Python.` Negativo: `not as fast as`."
    ],
    ex: [["Python is easier than C.", "Python es más fácil que C."], ["This laptop is more expensive than that one.", "Esta laptop es más cara que aquella."], ["It is the best day of my life.", "Es el mejor día de mi vida."], ["My English is better than last month.", "Mi inglés está mejor que el mes pasado."], ["SQL is not as hard as I thought.", "SQL no es tan difícil como pensaba."], ["This is the most important project.", "Este es el proyecto más importante."]],
    q: [
      ['g', "My phone is ___ (fast) than yours.", ["faster"], "Corto: + er."],
      ['g', "This is ___ (expensive) restaurant in the city.", ["the most expensive"], "Largo: the most."],
      ['g', "Today is ___ (good) than yesterday.", ["better"], "good → better."],
      ['m', "¿Cuál es correcta?", ["more easy", "easier"], 1, "easy → easier."],
      ['m', "¿Cuál es correcta?", ["the worst", "the baddest"], 0, "bad → worse → the worst."],
      ['g', "Java is as popular ___ Python.", ["as"], "as ... as."]
    ],
    talk: [["Which is easier for you, English or Python?", "Python is easier than English for me."], ["What is the best city in your country?", "I think Guadalajara is the best. The food is amazing."], ["Is your city bigger than the capital?", "No, it is smaller and quieter."]]
  },
  sw: {
    b: [
      "**Git** guarda la historia de tu proyecto en fotos llamadas **commits**. Puedes volver a cualquier versión.",
      "Flujo básico:",
      "- `git status` → qué archivos cambiaron",
      "- `git add archivo.py` (o `git add .` para todo) → prepara los cambios",
      "- `git commit -m \"Add expense menu\"` → guarda la foto con un mensaje",
      "- `git log --oneline` → historial · `git diff` → qué cambió exactamente",
      "**Buenos mensajes de commit**: en inglés, en imperativo, cortos y claros: `Add total calculation`, `Fix crash on empty input`. Uno por cada cambio lógico.",
      "**.gitignore**: archivo con lo que Git NO debe guardar: entornos virtuales (`venv/`), cachés (`__pycache__/`), contraseñas (`.env`).",
      "Practica en tu PC con tu gestor de gastos: un commit por cada mejora. (Git no corre dentro de esta app.)"
    ],
    c: 'git status\ngit add .\ngit commit -m "Add expense menu"\ngit log --oneline',
    cl: "sh",
    q: [
      ['m', "¿Qué hace git add?", ["Sube a GitHub", "Prepara cambios para el próximo commit", "Crea un repositorio"], 1, "add prepara; commit guarda."],
      ['m', "¿Qué comando muestra el historial?", ["git log", "git status", "git diff"], 0, "log = registro."],
      ['m', "Mejor mensaje de commit:", ["cambios", "Fix crash when amount is empty", "asdf"], 1, "Claro, en imperativo, explica el cambio."],
      ['m', "¿Qué va en .gitignore?", ["El código principal", "venv/ y archivos con contraseñas", "El README"], 1, "Lo que no debe subirse."],
      ['m', "¿Qué hace git status?", ["Muestra qué archivos cambiaron", "Borra cambios", "Hace commit"], 0, "Úsalo seguido."]
    ]
  }
});

RUTA.add(18, {
  en: {
    b: [
      "**have / has + participio** (worked, done, seen...): conecta el pasado con el presente.",
      "- Experiencias, sin decir cuándo: `I have worked with Python.` `Have you ever used Git?`",
      "- Algo que acaba de pasar o sigue teniendo efecto: `I have finished the task.` (ya está lista)",
      "- Desde cuándo: `I have studied English **for** two months / **since** December.`",
      "Participios irregulares comunes: be → **been**, do → **done**, go → **gone**, see → **seen**, write → **written**, make → **made**, have → **had**.",
      "Negativo: `I haven't finished yet.` Pregunta: `Have you finished?`",
      "Con fecha concreta se usa pasado simple: `I finished it yesterday` (no *have finished yesterday*)."
    ],
    ex: [["I have worked with Python and SQL.", "He trabajado con Python y SQL."], ["Have you ever used Git?", "¿Alguna vez has usado Git?"], ["I haven't finished the project yet.", "Todavía no he terminado el proyecto."], ["She has lived here since 2020.", "Ella vive aquí desde 2020."], ["I've studied English for three months.", "Llevo tres meses estudiando inglés."], ["I have never been to the United States.", "Nunca he ido a Estados Unidos."]],
    q: [
      ['g', "I ___ my homework. (ya terminé: finish)", ["have finished", "'ve finished"], "have + participio."],
      ['g', "She ___ to Canada twice. (be)", ["has been", "'s been"], "she has been."],
      ['m', "¿Cuál es correcta?", ["I have seen that movie yesterday.", "I saw that movie yesterday."], 1, "Con yesterday: pasado simple."],
      ['g', "I have studied English ___ December.", ["since"], "since + momento de inicio."],
      ['g', "I have studied English ___ three months.", ["for"], "for + duración."],
      ['m', 'Participio de "write":', ["wrote", "written", "writed"], 1, "write → wrote → written."]
    ],
    talk: [["Have you ever worked in a team?", "Yes, I have. I worked in a team for my final project."], ["What programming languages have you used?", "I have used Python, Java and a little JavaScript."], ["How long have you studied English?", "I have studied English for a few months."]]
  },
  sw: {
    b: [
      "Una **rama** (branch) es una línea de trabajo separada: trabajas en algo nuevo sin romper la versión estable (`main`).",
      "- `git switch -c nueva-funcion` → crea una rama y se cambia a ella",
      "- `git switch main` → regresa a main",
      "- `git merge nueva-funcion` → une esa rama a la actual",
      "- `git push -u origin nueva-funcion` → sube la rama a GitHub",
      "Un **pull request** (PR) es una solicitud en GitHub para unir tu rama a `main`. Ahí otras personas revisan tu código antes de aceptarlo. Así trabajan casi todos los equipos.",
      "**Conflictos**: si dos ramas cambian las mismas líneas, Git te pide elegir. Edita el archivo, quita las marcas `<<<<<<<`, `=======` y `>>>>>>>`, y haz commit.",
      "`git pull` descarga los cambios nuevos del repositorio remoto.",
      "Practica: crea una rama para cada mejora de tu gestor de gastos y ábrete un PR a ti mismo."
    ],
    c: 'git switch -c add-categories\n# ... cambios y commits ...\ngit push -u origin add-categories\n# en GitHub: Compare & pull request',
    cl: "sh",
    q: [
      ['m', "¿Para qué sirve una rama?", ["Para borrar código", "Para trabajar en algo sin afectar main", "Para subir archivos grandes"], 1, "Aísla el trabajo nuevo."],
      ['m', "¿Qué es un pull request?", ["Descargar cambios", "Una solicitud para unir tu rama, con revisión", "Un tipo de error"], 1, "Se revisa antes de unir."],
      ['m', "¿Qué comando crea una rama y se cambia a ella?", ["git branch -d nombre", "git switch -c nombre", "git merge nombre"], 1, "-c = create."],
      ['m', "¿Qué hace git pull?", ["Descarga e integra los cambios del remoto", "Sube tus cambios", "Crea un PR"], 0, "pull = jalar."],
      ['m', "Un conflicto ocurre cuando...", ["dos ramas cambian las mismas líneas", "haces muchos commits", "no tienes internet"], 0, "Git no sabe cuál versión elegir."]
    ]
  }
});

RUTA.add(19, {
  en: {
    b: [
      "Los mensajes de error siempre llegan en inglés. Palabras que vas a ver mucho:",
      "- **not found**: no encontrado · **invalid**: inválido · **expected**: se esperaba · **unexpected**: inesperado",
      "- **missing**: falta · **undefined / not defined**: no definido · **denied**: denegado · **timeout**: tiempo agotado",
      "- **cannot**: no se puede · **failed to**: no se pudo · **deprecated**: obsoleto, ya no se recomienda",
      "- **out of range**: fuera de rango · **permission**: permiso · **argument**: argumento · **required**: obligatorio",
      "Cómo leerlos: 1) tipo de error, 2) qué esperaba y qué recibió, 3) dónde (archivo y línea).",
      "Ejemplo: `TypeError: greet() missing 1 required positional argument: 'name'` → a la función greet le falta 1 argumento obligatorio: name.",
      "Copia el mensaje exacto en el buscador: casi siempre alguien ya tuvo el mismo problema."
    ],
    ex: [["File not found.", "Archivo no encontrado."], ["Permission denied.", "Permiso denegado."], ["Missing required argument.", "Falta un argumento obligatorio."], ["Unexpected end of input.", "Fin de entrada inesperado."], ["Connection timed out.", "La conexión agotó el tiempo de espera."], ["This function is deprecated.", "Esta función está obsoleta."]],
    q: [
      ['m', '"Permission denied" significa...', ["Permiso denegado", "Permiso pendiente", "Permiso aceptado"], 0, "denied = denegado."],
      ['m', '"missing 1 required positional argument" significa...', ["sobra un argumento", "falta un argumento obligatorio", "el argumento es incorrecto"], 1, "missing = falta."],
      ['m', '"deprecated" significa...', ["obsoleto, ya no se recomienda", "borrado", "nuevo"], 0, "Todavía funciona, pero lo quitarán."],
      ['m', '"list index out of range" significa...', ["la lista está vacía siempre", "pediste una posición que no existe", "la lista es muy grande"], 1, "out of range = fuera de rango."],
      ['m', '"expected an indented block" se arregla...', ["agregando sangría al bloque", "borrando el archivo", "agregando comillas"], 0, "Después de : debe venir un bloque con sangría."]
    ],
    talk: [["What do you do when you see an error?", "First I read the message. Then I search for it online."], ["What was your last error?", "It was a NameError. I misspelled a variable."]]
  },
  sw: {
    b: [
      "La **programación orientada a objetos** (POO) agrupa datos y comportamiento en **objetos**.",
      "Una **clase** es el molde; un **objeto** es algo creado con ese molde:",
      "```",
      "class Gasto:",
      "    def __init__(self, concepto, monto):",
      "        self.concepto = concepto",
      "        self.monto = monto",
      "",
      "    def descripcion(self):",
      "        return f\"{self.concepto}: {self.monto}\"",
      "```",
      "- `__init__` es el **constructor**: se ejecuta al crear el objeto y guarda sus datos.",
      "- `self` es el objeto mismo; `self.monto` es un **atributo** (un dato del objeto).",
      "- Las funciones dentro de la clase se llaman **métodos**.",
      "- Crear un objeto: `g = Gasto(\"café\", 35)`. Usarlo: `g.descripcion()`.",
      "Convención: nombres de clase en **PascalCase** (`Gasto`, `CuentaBancaria`)."
    ],
    c: 'class Cuenta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, monto):\n        self.saldo += monto\n\ncuenta = Cuenta("Ana")\ncuenta.depositar(500)\nprint(cuenta.titular, cuenta.saldo)',
    q: [
      ['m', "¿Qué es self?", ["Una palabra para borrar", "El objeto mismo dentro de sus métodos", "Una variable global"], 1, "self = este objeto."],
      ['m', "¿Cuándo se ejecuta __init__?", ["Al crear el objeto", "Al borrar el objeto", "Nunca"], 0, "Es el constructor."],
      ['m', "¿Qué muestra?", ["café", "35", "Gasto"], 0, "Accede al atributo concepto.", 'class Gasto:\n    def __init__(self, concepto, monto):\n        self.concepto = concepto\n        self.monto = monto\ng = Gasto("café", 35)\nprint(g.concepto)'],
      ['m', "¿Qué muestra?", ["0", "100", "150"], 2, "Cada depositar suma al saldo.", 'class C:\n    def __init__(self):\n        self.saldo = 0\n    def depositar(self, m):\n        self.saldo += m\nc = C()\nc.depositar(100)\nc.depositar(50)\nprint(c.saldo)'],
      ['m', "Nombre de clase recomendado:", ["cuenta_bancaria", "CuentaBancaria", "CUENTABANCARIA"], 1, "PascalCase."]
    ],
    task: { p: "Crea la clase Producto con los atributos nombre y precio, y el método con_iva() que devuelva el precio multiplicado por 1.16.", s: "class Producto:\n    pass\n", test: 'p = Producto("pan", 100)\nassert p.nombre == "pan", "Falta el atributo nombre"\nassert p.precio == 100, "Falta el atributo precio"\nassert abs(p.con_iva() - 116) < 0.001, "con_iva() debe devolver 116 si el precio es 100"' }
  }
});

RUTA.add(20, {
  en: {
    b: [
      "El **README.md** es la portada de tu proyecto en GitHub. Los reclutadores lo leen primero.",
      "Estructura mínima:",
      "- **Title** y una línea de qué es: `Expense Tracker: a command-line app to track daily expenses.`",
      "- **Features**: lista de lo que hace: `Add expenses`, `Show the total`, `Save data in JSON`",
      "- **How to run**: los comandos: `python main.py`",
      "- **Technologies**: Python 3, JSON",
      "- **What I learned**: 2 o 3 puntos",
      "Estilo: oraciones cortas, presente simple y verbos de acción (add, show, save, calculate).",
      "Markdown básico: `#` título, `##` subtítulo, `-` lista, `**negritas**`, y tres acentos graves para bloques de código."
    ],
    ex: [["A command-line app to track daily expenses.", "Una app de terminal para registrar gastos diarios."], ["Add, list and delete expenses.", "Agrega, lista y borra gastos."], ["Data is saved in a JSON file.", "Los datos se guardan en un archivo JSON."], ["Run the program with python main.py.", "Ejecuta el programa con python main.py."], ["I learned how to use classes and files.", "Aprendí a usar clases y archivos."], ["Feel free to open an issue.", "Siéntete libre de abrir un issue."]],
    q: [
      ['m', "Mejor descripción para un README:", ["This is my project, I made it.", "A command-line app to track daily expenses."], 1, "Dice qué es y para qué sirve."],
      ['m', "¿Qué sección dice cómo ejecutar el proyecto?", ["Features", "How to run", "License"], 1, "How to run = cómo ejecutarlo."],
      ['m', "En Markdown, ¿qué crea un título?", ["# Título", "* Título", "> Título"], 0, "# es título; ## subtítulo."],
      ['g', "Data ___ saved in a JSON file.", ["is"], "Pasiva: is + participio."],
      ['m', "Verbos típicos en una lista de features:", ["Add, show, save", "Added, showed, saved"], 0, "Presente: lo que hace hoy."]
    ],
    talk: [["Describe your project in two sentences.", "It is a command-line app to track expenses. You can add expenses and see the total."], ["What did you learn in this project?", "I learned how to use classes, files and JSON."]]
  },
  sw: {
    b: [
      "**Métodos especiales**: `__str__` define cómo se ve el objeto al imprimirlo:",
      "```",
      "def __str__(self):",
      "    return f\"{self.concepto} ({self.monto})\"",
      "```",
      "**Herencia**: una clase **hija** recibe todo de la clase **padre** y puede agregar o cambiar cosas:",
      "```",
      "class Animal:",
      "    def __init__(self, nombre):",
      "        self.nombre = nombre",
      "    def hablar(self):",
      "        return \"...\"",
      "",
      "class Perro(Animal):",
      "    def hablar(self):",
      "        return \"Guau\"",
      "```",
      "- `class Perro(Animal)`: Perro hereda de Animal.",
      "- Redefinir un método en la hija se llama **sobrescribir** (override).",
      "- `super().__init__(...)` llama al constructor del padre.",
      "Úsala con moderación: una clase simple es mejor que una jerarquía complicada."
    ],
    c: 'class Empleado:\n    def __init__(self, nombre, sueldo):\n        self.nombre = nombre\n        self.sueldo = sueldo\n    def __str__(self):\n        return f"{self.nombre}: {self.sueldo}"\n\nclass Gerente(Empleado):\n    def __init__(self, nombre, sueldo, bono):\n        super().__init__(nombre, sueldo)\n        self.bono = bono\n    def __str__(self):\n        return f"{self.nombre}: {self.sueldo + self.bono} (con bono)"\n\nprint(Empleado("Ana", 20000))\nprint(Gerente("Luis", 30000, 5000))',
    q: [
      ['m', "¿Qué muestra?", ["Guau", "...", "Error"], 0, "Perro sobrescribe hablar.", 'class Animal:\n    def hablar(self):\n        return "..."\nclass Perro(Animal):\n    def hablar(self):\n        return "Guau"\nprint(Perro().hablar())'],
      ['m', "¿Qué muestra?", ["...", "Guau"], 0, "Gato no sobrescribe hablar: usa el del padre.", 'class Animal:\n    def hablar(self):\n        return "..."\nclass Gato(Animal):\n    pass\nprint(Gato().hablar())'],
      ['m', "¿Para qué sirve __str__?", ["Para borrar el objeto", "Para definir cómo se ve al imprimirlo", "Para crear el objeto"], 1, "print(objeto) usa __str__."],
      ['m', "¿Qué hace super().__init__(...)?", ["Llama al constructor del padre", "Crea una clase nueva", "Borra el padre"], 0, "Reutiliza la inicialización del padre."],
      ['m', '"class B(A)" significa...', ["A hereda de B", "B hereda de A", "No tienen relación"], 1, "La hija va afuera; el padre, entre paréntesis."]
    ],
    task: { p: "Crea la clase Rectangulo(base, altura) con el método area(), y la clase Cuadrado(lado) que herede de Rectangulo usando super().", s: "class Rectangulo:\n    pass\n\nclass Cuadrado(Rectangulo):\n    pass\n", test: 'assert Rectangulo(3, 4).area() == 12, "Rectangulo(3, 4).area() debe ser 12"\nassert Cuadrado(5).area() == 25, "Cuadrado(5).area() debe ser 25"\nassert isinstance(Cuadrado(2), Rectangulo), "Cuadrado debe heredar de Rectangulo"' }
  }
});

RUTA.add(21, {
  en: {
    b: [
      "Un **phrasal verb** es verbo + partícula, y su significado cambia: *look* (mirar) vs *look into* (investigar).",
      "Los más usados en tecnología:",
      "- **set up**: configurar · **log in / log out**: entrar / salir · **sign up**: registrarse",
      "- **run into**: toparse con (un problema) · **figure out**: averiguar · **look into**: investigar",
      "- **back up**: respaldar · **roll back**: regresar a una versión · **shut down**: apagar",
      "- **go over**: revisar · **come up with**: proponer una idea · **find out**: enterarse",
      "- **turn on / off**: prender / apagar · **sort out**: resolver",
      "Truco: apréndelos en frases completas, no sueltos: `I ran into a problem with the database.`"
    ],
    ex: [["Let's set up the project.", "Configuremos el proyecto."], ["I ran into a problem with the database.", "Me topé con un problema con la base de datos."], ["I can't figure out this error.", "No logro entender este error."], ["Please back up your files.", "Por favor respalda tus archivos."], ["Let's go over the code together.", "Revisemos el código juntos."], ["She came up with a great idea.", "A ella se le ocurrió una gran idea."]],
    q: [
      ['m', '"Me topé con un problema" es...', ["I ran into a problem.", "I ran out a problem.", "I run a problem."], 0, "run into = toparse con."],
      ['m', '"Sign up" significa...', ["cerrar sesión", "registrarse", "firmar arriba"], 1, "sign up = crear una cuenta."],
      ['g', "I can't ___ out why this test fails. (averiguar)", ["figure"], "figure out."],
      ['g', "Always ___ up your database. (respaldar)", ["back"], "back up."],
      ['m', `"Let's go over the code" significa...`, ["Saltemos el código", "Revisemos el código", "Borremos el código"], 1, "go over = revisar."]
    ],
    talk: [["What problems did you run into this week?", "I ran into a problem with my virtual environment."], ["How do you set up a new Python project?", "I create a folder, a virtual environment and a Git repository."]]
  },
  sw: {
    b: [
      "Un **módulo** es un archivo .py que puedes importar. Python trae muchos: `math`, `random`, `datetime`, `json`.",
      "- `import math` → `math.sqrt(16)`",
      "- `from random import randint` → `randint(1, 6)`",
      "- Tus archivos también son módulos: si tienes `utilidades.py`, escribes `import utilidades`.",
      "**pip** instala paquetes de terceros desde PyPI: `pip install requests`.",
      "**Entorno virtual** (venv): una carpeta con las librerías de UN proyecto, para no mezclar versiones entre proyectos.",
      "- Crear: `python -m venv venv`",
      "- Activar en Windows: `venv\\Scripts\\activate` · en Mac o Linux: `source venv/bin/activate`",
      "- Guardar dependencias: `pip freeze > requirements.txt` · Instalarlas en otra PC: `pip install -r requirements.txt`",
      "Agrega `venv/` a tu `.gitignore`.",
      "`if __name__ == \"__main__\":` ejecuta código solo cuando corres el archivo directamente, no cuando lo importas."
    ],
    c: 'import math\nfrom random import randint\nfrom datetime import date\n\nprint(math.sqrt(81))\nprint(randint(1, 6))\nprint(date(2027, 1, 1).year)',
    q: [
      ['m', "¿Qué muestra?", ["4.0", "16", "8"], 0, "sqrt es raíz cuadrada y devuelve float.", 'import math\nprint(math.sqrt(16))'],
      ['m', "¿Para qué sirve un entorno virtual?", ["Para que el código corra más rápido", "Para aislar las librerías de cada proyecto", "Para programar sin internet"], 1, "Cada proyecto con sus versiones."],
      ['m', "¿Qué archivo lista las dependencias de un proyecto?", ["README.md", "requirements.txt", ".gitignore"], 1, "pip install -r requirements.txt."],
      ['m', "¿Qué comando instala un paquete?", ["pip install nombre", "python install nombre", "import nombre"], 0, "pip es el instalador."],
      ['m', '¿Qué hace if __name__ == "__main__":?', ["Ejecuta ese bloque solo si corres el archivo directamente", "Importa todos los módulos", "Hace el código privado"], 0, "Al importar el archivo, ese bloque no corre."]
    ],
    task: { p: "Usa el módulo math para escribir area_circulo(r), que devuelva el área redondeada a 2 decimales (usa math.pi y round).", s: "import math\n\ndef area_circulo(r):\n    pass\n", test: 'assert area_circulo(1) == 3.14, "area_circulo(1) debe ser 3.14"\nassert area_circulo(2) == 12.57, "area_circulo(2) debe ser 12.57"' }
  }
});

RUTA.add(22, {
  en: {
    b: [
      "Esta semana entrenas el oído con contenido técnico real.",
      "Estrategia en 3 pasadas:",
      "- **1ª**: escucha sin pausar, solo para captar la idea general. ¿De qué habla?",
      "- **2ª**: con subtítulos en inglés; pausa y anota 5 palabras nuevas.",
      "- **3ª**: sin subtítulos otra vez. Notarás cuánto más entiendes.",
      "Busca videos de 5 a 10 minutos: *Python tutorial for beginners*, *What is an API*, *Git explained*. Canales con buena dicción: freeCodeCamp, Corey Schafer; Fireship es rápido, para cuando avances.",
      "Frases que usan mucho: *Let's take a look at...* (veamos), *As you can see...* (como pueden ver), *Under the hood...* (por dentro), *In a nutshell...* (en resumen), *That's it!* (¡eso es todo!).",
      "No necesitas entender todo: entender el 70% ya es un gran avance."
    ],
    ex: [["Let's take a look at the code.", "Veamos el código."], ["As you can see, the test passes.", "Como pueden ver, la prueba pasa."], ["In a nutshell, an API is a contract.", "En resumen, una API es un contrato."], ["Under the hood, it uses a dictionary.", "Por dentro, usa un diccionario."], ["That's it for today.", "Eso es todo por hoy."], ["Don't forget to subscribe.", "No olviden suscribirse."]],
    q: [
      ['m', '"In a nutshell" significa...', ["en resumen", "en una nuez", "en detalle"], 0, "Expresión idiomática."],
      ['m', '"Under the hood" significa...', ["debajo del carro", "por dentro, internamente", "por encima"], 1, "Cómo funciona por dentro."],
      ['m', "En la primera escucha debes...", ["pausar en cada palabra", "captar la idea general", "escribir todo"], 1, "Primero la idea, luego el detalle."],
      ['m', `"Let's take a look" significa...`, ["tomemos un descanso", "veamos", "tomemos una foto"], 1, "take a look = echar un vistazo."],
      ['m', "Entender el 70% de un video técnico es...", ["un fracaso", "un gran avance"], 1, "El resto llega con práctica."]
    ],
    talk: [["What was the last video you watched in English?", "I watched a video about Git branches."], ["What did you learn from it?", "I learned how to create a branch and merge it."]]
  },
  sw: {
    b: [
      "Una **prueba** es código que verifica que tu código hace lo que debe. Te avisa si algo se rompe cuando cambias otra cosa.",
      "Con `assert` compruebas una condición: si es falsa, lanza `AssertionError`.",
      "**pytest** es la herramienta estándar:",
      "- Instala: `pip install pytest`",
      "- Crea `test_gastos.py` con funciones que empiecen con `test_`:",
      "```",
      "from gastos import calcular_total",
      "",
      "def test_total_vacio():",
      "    assert calcular_total([]) == 0",
      "```",
      "- Ejecuta en la terminal: `pytest`",
      "Qué probar: el caso normal, casos límite (lista vacía, cero, negativos) y los errores esperados.",
      "Patrón AAA: **Arrange** (prepara los datos), **Act** (ejecuta), **Assert** (verifica).",
      "Los retos de esta app ya usan pruebas: son los assert que revisan tu solución."
    ],
    c: 'def calcular_descuento(precio, porcentaje):\n    return precio - precio * porcentaje / 100\n\ndef test_descuento_normal():\n    assert calcular_descuento(200, 10) == 180\n\ndef test_sin_descuento():\n    assert calcular_descuento(200, 0) == 200\n\ntest_descuento_normal()\ntest_sin_descuento()\nprint("Pruebas OK")',
    q: [
      ['m', "¿Qué pasa si un assert es falso?", ["No pasa nada", "Lanza AssertionError", "Imprime False"], 1, "Detiene la prueba con un error."],
      ['m', "¿Cómo deben empezar las funciones de prueba en pytest?", ["check_", "test_", "prueba_"], 1, "pytest las busca por ese prefijo."],
      ['m', "¿Qué es un caso límite?", ["Un caso extremo, como una lista vacía o un cero", "El caso más común", "Un caso imposible"], 0, "Ahí suelen esconderse los errores."],
      ['m', "¿Qué significa AAA?", ["Arrange, Act, Assert", "Add, Apply, Accept", "All Assertions Approved"], 0, "Preparar, ejecutar, verificar."],
      ['m', "¿Qué muestra?", ["Nada", "AssertionError", "True"], 0, "La condición es verdadera, así que assert no hace nada.", 'assert 2 + 2 == 4']
    ],
    task: { p: 'Escribe es_palindromo(texto), que devuelva True si el texto se lee igual al revés, sin importar mayúsculas ni espacios. Pista: texto[::-1] invierte un string.', s: "def es_palindromo(texto):\n    pass\n", test: 'assert es_palindromo("oso") == True, "oso es palíndromo"\nassert es_palindromo("Anita lava la tina") == True, "Anita lava la tina es palíndromo"\nassert es_palindromo("python") == False, "python no es palíndromo"' }
  }
});

RUTA.add(23, {
  en: {
    b: [
      "**should** + verbo: consejo o recomendación: `You should practice every day.` `You shouldn't skip breakfast.`",
      "**have to** + verbo: obligación externa (una regla, el trabajo): `I have to finish this by Friday.` Con he / she: **has to**. En pasado: **had to**.",
      "**must** + verbo: obligación fuerte o regla escrita: `You must wear a badge.` Es más formal; al hablar se usa más *have to*.",
      "¡Cuidado! **don't have to** = no es necesario. **mustn't** = está prohibido.",
      "- `You don't have to come.` (si quieres, ven; no es obligatorio)",
      "- `You mustn't share your password.` (prohibido)",
      "Preguntas: `Should I learn Java?` `Do you have to work on Saturdays?`"
    ],
    ex: [["You should practice English every day.", "Deberías practicar inglés todos los días."], ["I have to finish this task by Friday.", "Tengo que terminar esta tarea para el viernes."], ["You don't have to pay. It's free.", "No tienes que pagar. Es gratis."], ["You mustn't share your password.", "No debes compartir tu contraseña."], ["She has to work on Saturdays.", "Ella tiene que trabajar los sábados."], ["Should I use Python or Java?", "¿Debería usar Python o Java?"]],
    q: [
      ['g', "You ___ sleep more. You look tired. (consejo)", ["should"], "Consejo: should."],
      ['g', "She ___ to wake up at 6 for work.", ["has"], "she has to."],
      ['m', `"You don't have to come" significa...`, ["No debes venir (prohibido)", "No es necesario que vengas"], 1, "don't have to = no es obligatorio."],
      ['m', "Prohibido compartir la contraseña:", ["You don't have to share your password.", "You mustn't share your password."], 1, "mustn't = prohibido."],
      ['m', "¿Cuál es correcta?", ["You should to study.", "You should study."], 1, "should + verbo base."],
      ['g', "Yesterday I ___ to stay late at work.", ["had"], "Pasado de have to: had to."]
    ],
    talk: [["What should a junior developer learn first?", "I think a junior developer should learn Git and SQL."], ["What do you have to do this week?", "I have to finish my project and practice for interviews."]]
  },
  sw: {
    b: [
      "Rehaz el gestor de gastos con **POO**:",
      "- Clase `Gasto` (concepto, monto, categoria, fecha) con `__str__`",
      "- Clase `GestorGastos` que guarda la lista y tiene métodos: `agregar()`, `total()`, `por_categoria()`, `guardar()`, `cargar()`",
      "- El menú (input / print) queda **separado** de la lógica: el gestor no imprime, solo devuelve datos. Así puedes probarlo.",
      "- Organiza en archivos: `modelos.py`, `gestor.py`, `main.py`",
      "- Haz un **commit por cada paso**, en una rama, y un pull request al terminar.",
      "`por_categoria()` debe devolver un diccionario: `{\"comida\": 450.0, \"transporte\": 120.0}`."
    ],
    c: 'class Gasto:\n    def __init__(self, concepto, monto, categoria):\n        self.concepto = concepto\n        self.monto = monto\n        self.categoria = categoria\n\nclass GestorGastos:\n    def __init__(self):\n        self.gastos = []\n    def agregar(self, gasto):\n        self.gastos.append(gasto)\n    def total(self):\n        return sum(g.monto for g in self.gastos)\n\ngestor = GestorGastos()\ngestor.agregar(Gasto("tacos", 120, "comida"))\ngestor.agregar(Gasto("metro", 10, "transporte"))\nprint(gestor.total())',
    q: [
      ['m', "¿Por qué separar el menú de la lógica?", ["Para que el código sea más largo", "Para poder probar la lógica sin escribir en el menú", "Porque Python lo exige"], 1, "La lógica sin input/print se prueba fácil."],
      ['m', "¿Qué devuelve sum(g.monto for g in gastos)?", ["La suma de los montos", "Una lista de montos", "El número de gastos"], 0, "Suma el monto de cada gasto."],
      ['m', "¿Qué estructura conviene para el total por categoría?", ["Una lista", "Un diccionario categoría → total", "Un texto"], 1, "Buscas por nombre de categoría."],
      ['m', "¿Cuántos commits conviene hacer?", ["Uno al final con todo", "Uno por cada cambio lógico"], 1, "Así el historial cuenta la historia."],
      ['m', "¿Qué muestra?", ["2", "130", "[120, 10]"], 1, "Suma de los dos montos.", 'montos = [120, 10]\nprint(sum(montos))']
    ],
    task: { p: 'Escribe por_categoria(gastos), que reciba una lista de diccionarios con "categoria" y "monto", y devuelva un diccionario con el total por categoría.', s: "def por_categoria(gastos):\n    pass\n", test: 'g = [{"categoria": "comida", "monto": 100}, {"categoria": "transporte", "monto": 20}, {"categoria": "comida", "monto": 50}]\nassert por_categoria(g) == {"comida": 150, "transporte": 20}, "Debe sumar por categoría"\nassert por_categoria([]) == {}, "Con lista vacía devuelve {}"' }
  }
});

RUTA.add(24, {
  en: {
    b: [
      "En entrevistas te pedirán: *Tell me about a project you worked on.* Prepara una respuesta de 1 minuto:",
      "- **What**: qué es: `I built a command-line app to track expenses.`",
      "- **Why**: por qué: `I wanted to control my spending and practice Python.`",
      "- **How**: cómo y con qué: `I used Python, classes, JSON files and pytest.`",
      "- **Challenge**: un problema y cómo lo resolviste: `The hardest part was saving the data. I learned to use JSON.`",
      "- **Result**: resultado o aprendizaje: `Now it works, it has tests and it's on GitHub.`",
      "Usa pasado simple para lo que hiciste y presente para lo que el proyecto hace hoy.",
      "Escríbelo, apréndelo y grábate. Repite hasta que te salga natural, sin leer."
    ],
    ex: [["I built a command-line app to track expenses.", "Construí una app de terminal para registrar gastos."], ["I wanted to practice Python with a real problem.", "Quería practicar Python con un problema real."], ["I used classes, JSON files and pytest.", "Usé clases, archivos JSON y pytest."], ["The hardest part was saving the data.", "La parte más difícil fue guardar los datos."], ["I solved it with the json module.", "Lo resolví con el módulo json."], ["Now it has tests and it's on GitHub.", "Ahora tiene pruebas y está en GitHub."]],
    q: [
      ['m', "Tiempo verbal para contar lo que hiciste:", ["presente continuo", "pasado simple", "futuro"], 1, "Acciones terminadas: pasado simple."],
      ['g', "I ___ (build) an app to track expenses.", ["built"], "build → built."],
      ['g', "The hardest part ___ (be) the tests.", ["was"], "it → was."],
      ['m', "¿Qué NO va en la estructura?", ["What", "Why", "Your salary"], 2, "Habla del proyecto, no de dinero."],
      ['m', '"I solved it" significa...', ["Lo vendí", "Lo resolví", "Lo guardé"], 1, "solve = resolver."]
    ],
    talk: [["Tell me about a project you worked on.", "I built a command-line app to track expenses. I used Python, classes and JSON. The hardest part was the tests, but now it works."], ["What was the biggest challenge?", "The biggest challenge was organizing the code in classes."]]
  },
  sw: {
    b: [
      "Cierra la Fase 2 con un proyecto **presentable**:",
      "- **Pruebas** con pytest para `total()`, `por_categoria()` y los casos límite",
      "- **README** en inglés (el de la semana 20) con una captura de pantalla",
      "- **requirements.txt** y `.gitignore` con `venv/` y `__pycache__/`",
      "- Código limpio: nombres claros, funciones cortas, sin código comentado que no se usa",
      "- Revisa tu historial: `git log --oneline` debe contar la historia del proyecto",
      "Lo que revisa un reclutador: README claro, cómo ejecutarlo, pruebas, commits descriptivos y nada de contraseñas.",
      "Sigue postulando a prácticas y puestos trainee: ya tienes un proyecto que mostrar."
    ],
    c: 'from gestor import GestorGastos, Gasto\n\ndef test_total_con_dos_gastos():\n    g = GestorGastos()\n    g.agregar(Gasto("a", 10, "x"))\n    g.agregar(Gasto("b", 5, "x"))\n    assert g.total() == 15',
    cl: "py",
    q: [
      ['m', "¿Qué NO debe estar en tu repositorio?", ["README", "Contraseñas o claves", "Pruebas"], 1, "Nunca subas secretos."],
      ['m', "¿Qué archivo evita subir venv/?", [".gitignore", "README.md", "requirements.txt"], 0, ".gitignore lista lo que Git ignora."],
      ['m', "¿Qué revisa primero un reclutador?", ["El README", "Los commits de hace un año", "El tamaño del repo"], 0, "Es la portada."],
      ['m', "Un buen historial de commits...", ["tiene un solo commit gigante", "cuenta la historia del proyecto paso a paso"], 1, "Commits pequeños y descriptivos."],
      ['m', "¿Para qué sirve requirements.txt?", ["Para instalar las mismas dependencias en otra PC", "Para documentar los bugs"], 0, "pip install -r requirements.txt."]
    ]
  }
});

RUTA.add(25, {
  en: {
    b: [
      "Explicar código en inglés es clave en entrevistas técnicas y en el trabajo (code reviews, pair programming).",
      "Frases útiles:",
      "- `This function takes a list and returns the total.` (recibe... y devuelve...)",
      "- `First, it checks if the list is empty.` · `Then, it loops through each item.` · `Finally, it returns the result.`",
      "- `This variable stores the user's name.` (guarda)",
      "- `If the amount is negative, it raises an error.` (lanza un error)",
      "- `I'm using a dictionary here because...` (explicar decisiones)",
      "Técnica **rubber duck**: explica tu código línea por línea en voz alta (a un pato de hule, o a ti mismo). Muchas veces encuentras el error mientras lo explicas.",
      "Esta semana: elige una función de tu proyecto y explícala en voz alta en inglés cada día."
    ],
    ex: [["This function takes a list and returns the total.", "Esta función recibe una lista y devuelve el total."], ["First, it checks if the list is empty.", "Primero revisa si la lista está vacía."], ["Then, it loops through each item.", "Después recorre cada elemento."], ["This variable stores the user input.", "Esta variable guarda lo que escribe el usuario."], ["If the input is invalid, it shows an error message.", "Si la entrada es inválida, muestra un mensaje de error."], ["I'm using a dictionary because it's faster to search.", "Uso un diccionario porque es más rápido para buscar."]],
    q: [
      ['m', '"This function takes a list" significa...', ["Esta función recibe una lista", "Esta función borra una lista", "Esta función crea una lista"], 0, "takes = recibe."],
      ['m', '"It loops through each item" significa...', ["Recorre cada elemento", "Borra cada elemento", "Cuenta los elementos"], 0, "loop through = recorrer."],
      ['g', "This variable ___ the total. (guarda)", ["stores", "saves", "keeps"], "store = guardar."],
      ['m', '"It raises an error" significa...', ["Corrige un error", "Lanza un error", "Ignora un error"], 1, "raise = lanzar (una excepción)."],
      ['m', "Orden natural para explicar pasos:", ["Finally, then, first", "First, then, finally"], 1, "Primero, luego, al final."]
    ],
    talk: [["Can you explain what this function does?", "This function takes a list of numbers and returns the average."], ["Why did you use a dictionary?", "I used a dictionary because I need to find values by name."]]
  },
  sw: {
    b: [
      "Una **base de datos relacional** guarda datos en **tablas**, como hojas de cálculo con reglas.",
      "- **Tabla**: un tipo de cosa (`usuarios`, `gastos`)",
      "- **Columna**: un dato con un tipo (`nombre TEXT`, `monto REAL`, `edad INTEGER`)",
      "- **Fila** (registro): un elemento concreto",
      "- **Clave primaria** (primary key): identifica cada fila de forma única, normalmente `id`",
      "- **Clave foránea** (foreign key): columna que apunta al `id` de otra tabla. Así se **relacionan** (cada gasto tiene un `usuario_id`)",
      "**SQL** es el lenguaje para consultar y modificar estas bases. Sistemas populares: SQLite (un archivo, ideal para aprender), PostgreSQL y MySQL (servidores).",
      "Crear una tabla:",
      "```",
      "CREATE TABLE gastos (",
      "    id INTEGER PRIMARY KEY,",
      "    concepto TEXT NOT NULL,",
      "    monto REAL",
      ");",
      "```",
      "En el editor de la app puedes usar SQLite desde Python con el módulo `sqlite3`."
    ],
    c: 'import sqlite3\n\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (id INTEGER PRIMARY KEY, concepto TEXT, monto REAL)")\ncon.execute("INSERT INTO gastos (concepto, monto) VALUES (\'café\', 35)")\ncon.execute("INSERT INTO gastos (concepto, monto) VALUES (\'metro\', 10)")\nfor fila in con.execute("SELECT * FROM gastos"):\n    print(fila)',
    q: [
      ['m', "¿Qué identifica de forma única cada fila?", ["La clave primaria", "La clave foránea", "El nombre de la tabla"], 0, "primary key."],
      ['m', "Una clave foránea sirve para...", ["relacionar una tabla con otra", "borrar filas", "ordenar"], 0, "Apunta al id de otra tabla."],
      ['m', "Una fila es...", ["un tipo de dato", "un registro concreto", "una base de datos"], 1, "Un gasto, un usuario..."],
      ['m', "¿Qué base de datos es un solo archivo, ideal para aprender?", ["PostgreSQL", "SQLite", "Oracle"], 1, "SQLite no necesita servidor."],
      ['m', "Tipo para números decimales en SQLite:", ["TEXT", "REAL", "INTEGER"], 1, "REAL = decimal."]
    ]
  }
});

RUTA.add(26, {
  en: {
    b: [
      "Los conectores hacen que tu inglés suene más natural y organizado:",
      "- **because** (porque): causa: `I study at night because I work during the day.`",
      "- **so** (así que): consecuencia: `I was tired, so I went to bed.`",
      "- **but** (pero): contraste simple: `It's hard, but I like it.`",
      "- **however** (sin embargo): contraste más formal, al inicio de la oración y con coma: `The app works. However, it is slow.`",
      "- **although / even though** (aunque): `Although it was late, I finished the task.`",
      "- **also** (también), antes del verbo: `I also know SQL.` · **too**, al final: `I know SQL too.`",
      "- **for example**, **in addition** (además), **finally**",
      "Ojo: *because* explica la causa; *so* va antes del resultado."
    ],
    ex: [["I study at night because I work during the day.", "Estudio de noche porque trabajo de día."], ["I was tired, so I went to bed early.", "Estaba cansado, así que me dormí temprano."], ["The app works. However, it is slow.", "La app funciona. Sin embargo, es lenta."], ["Although it was hard, I finished the project.", "Aunque fue difícil, terminé el proyecto."], ["I also know a little SQL.", "También sé un poco de SQL."], ["For example, I built an expense tracker.", "Por ejemplo, construí un registro de gastos."]],
    q: [
      ['g', "It was raining, ___ I took a taxi. (así que)", ["so"], "Consecuencia: so."],
      ['g', "I like Python ___ it is easy to read. (porque)", ["because"], "Causa: because."],
      ['m', "Contraste formal al inicio de oración:", ["But,", "However,", "So,"], 1, "However, + coma."],
      ['g', "___ it was late, I kept coding. (aunque)", ["Although", "Even though"], "Although / even though."],
      ['m', "¿Cuál es correcta?", ["I know also SQL.", "I also know SQL."], 1, "also va antes del verbo principal."]
    ],
    talk: [["Why do you want to work in software?", "I like solving problems, so software is perfect for me."], ["What is difficult about English for you?", "Listening is difficult because people speak fast. However, I am improving."]]
  },
  sw: {
    b: [
      "**SELECT** lee datos:",
      "- `SELECT * FROM gastos;` → todas las columnas",
      "- `SELECT concepto, monto FROM gastos;` → solo esas columnas",
      "**WHERE** filtra filas: `SELECT * FROM gastos WHERE monto > 100;`",
      "- Operadores: `=`, `<>` o `!=`, `>`, `<`, `>=`, `<=`",
      "- Combinar: `AND`, `OR` · Rango: `BETWEEN 10 AND 50` · Lista: `IN ('comida', 'ocio')`",
      "- Texto parecido: `LIKE 'ca%'` (empieza con ca) · Vacío: `IS NULL`",
      "**ORDER BY** ordena: `ORDER BY monto DESC` (de mayor a menor); `ASC` es el orden por defecto.",
      "**LIMIT** limita: `LIMIT 5` → solo 5 filas.",
      "En SQL los textos van entre comillas **simples**: `'comida'`. Las palabras clave suelen escribirse en mayúsculas."
    ],
    c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (concepto TEXT, monto REAL, categoria TEXT)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?, ?)", [\n    ("renta", 5000, "casa"), ("tacos", 120, "comida"),\n    ("cine", 90, "ocio"), ("súper", 800, "comida")])\nsql = "SELECT concepto, monto FROM gastos WHERE categoria = \'comida\' ORDER BY monto DESC"\nfor fila in con.execute(sql):\n    print(fila)',
    q: [
      ['m', "¿Qué hace SELECT *?", ["Borra todo", "Trae todas las columnas", "Cuenta las filas"], 1, "* = todas las columnas."],
      ['m', "¿Qué cláusula filtra filas?", ["ORDER BY", "WHERE", "LIMIT"], 1, "WHERE + condición."],
      ['m', "Ordenar de mayor a menor:", ["ORDER BY monto ASC", "ORDER BY monto DESC"], 1, "DESC = descendente."],
      ['m', "¿Qué filas trae LIKE 'ca%'?", ["Las que terminan en ca", "Las que empiezan con ca", "Las que son exactamente ca"], 1, "% = cualquier texto."],
      ['m', "En SQL, los textos van entre...", ["comillas simples", "comillas dobles", "paréntesis"], 0, "'comida'."]
    ],
    task: { p: "Completa la consulta SQL para obtener los conceptos de los gastos mayores a 100, ordenados de mayor a menor monto.", s: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (concepto TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("renta", 5000), ("tacos", 120), ("cine", 90), ("súper", 800)])\n\nsql = "SELECT concepto FROM gastos"  # completa aquí\n\nfor (concepto,) in con.execute(sql):\n    print(concepto)\n', cases: [{ o: "renta\nsúper\ntacos" }] }
  }
});

RUTA.add(27, {
  en: {
    b: [
      "La documentación oficial casi siempre está en inglés y es la mejor fuente. Cómo leerla sin perderte:",
      "- Empieza por **Getting Started / Quickstart / Tutorial**, no por la referencia completa.",
      "- La **API Reference** describe cada función: *Parameters* (parámetros), *Returns* (qué devuelve), *Raises* (errores que lanza), *Example*.",
      "- Busca primero los **ejemplos de código**: muchas veces explican más que el texto.",
      "Palabras frecuentes: *optional*, *default* (valor por defecto), *required* (obligatorio), *returns* (devuelve), *note* / *warning*, *see also* (ver también), *deprecated* (obsoleto).",
      "Ejemplo real de la documentación de Python: *sorted(iterable, key=None, reverse=False): Return a new sorted list from the items in iterable.* → Devuelve una lista nueva ordenada; key y reverse son opcionales.",
      "Practica: lee la página de `json` o `sqlite3` en docs.python.org en inglés."
    ],
    ex: [["This parameter is optional.", "Este parámetro es opcional."], ["The default value is None.", "El valor por defecto es None."], ["This function returns a new list.", "Esta función devuelve una lista nueva."], ["It raises a ValueError if the input is invalid.", "Lanza un ValueError si la entrada es inválida."], ["See the example below.", "Mira el ejemplo de abajo."], ["Note: this method is deprecated.", "Nota: este método es obsoleto."]],
    q: [
      ['m', '"Returns" en la documentación indica...', ["qué devuelve la función", "qué parámetros recibe", "quién la escribió"], 0, "returns = devuelve."],
      ['m', '"Raises" indica...', ["qué errores puede lanzar", "qué tan rápida es", "la versión"], 0, "raise = lanzar."],
      ['m', '"default" significa...', ["valor por defecto", "error", "obligatorio"], 0, "Lo que usa si no pasas nada."],
      ['m', "¿Por dónde conviene empezar?", ["La API Reference completa", "Getting Started / Tutorial"], 1, "Primero lo práctico."],
      ['m', '"reverse=False" significa que, por defecto...', ["ordena de mayor a menor", "ordena de menor a mayor"], 1, "reverse en False: orden normal."]
    ],
    talk: [["Where do you look for information when you are stuck?", "First I read the official documentation. Then I search online."], ["Is it hard to read documentation in English?", "It was hard at the beginning, but now I understand most of it."]]
  },
  sw: {
    b: [
      "Modificar datos:",
      "- **INSERT**: `INSERT INTO gastos (concepto, monto) VALUES ('café', 35);`",
      "- **UPDATE**: `UPDATE gastos SET monto = 40 WHERE id = 1;`",
      "- **DELETE**: `DELETE FROM gastos WHERE id = 1;`",
      "**¡Peligro!** UPDATE o DELETE **sin WHERE** afectan **todas** las filas. Escribe siempre el WHERE primero y pruébalo con un SELECT.",
      "Desde Python, nunca armes el SQL pegando texto del usuario (riesgo de **inyección SQL**). Usa **parámetros** con `?`: `con.execute(\"INSERT INTO gastos (concepto, monto) VALUES (?, ?)\", (concepto, monto))`.",
      "Después de modificar, llama a `con.commit()` para guardar los cambios en el archivo.",
      "`cursor.rowcount` dice cuántas filas se modificaron."
    ],
    c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (id INTEGER PRIMARY KEY, concepto TEXT, monto REAL)")\nfor c, m in [("café", 35), ("metro", 10), ("cine", 90)]:\n    con.execute("INSERT INTO gastos (concepto, monto) VALUES (?, ?)", (c, m))\ncon.execute("UPDATE gastos SET monto = ? WHERE concepto = ?", (40, "café"))\ncur = con.execute("DELETE FROM gastos WHERE monto < ?", (20,))\nprint("Borradas:", cur.rowcount)\ncon.commit()\nprint(con.execute("SELECT concepto, monto FROM gastos").fetchall())',
    q: [
      ['m', "¿Qué pasa con DELETE FROM gastos; (sin WHERE)?", ["Borra la última fila", "Borra todas las filas", "Da error"], 1, "Siempre usa WHERE."],
      ['m', "¿Por qué usar ? en lugar de pegar texto?", ["Para evitar inyección SQL", "Porque es más corto", "Para que sea más rápido de escribir"], 0, "Los parámetros se escapan solos."],
      ['m', "¿Qué hace con.commit()?", ["Sube a GitHub", "Guarda los cambios en la base de datos", "Cierra Python"], 1, "Confirma la transacción."],
      ['m', "Cambiar el monto del gasto con id 3:", ["UPDATE gastos SET monto = 50 WHERE id = 3", "INSERT gastos monto = 50", "CHANGE gastos 3 50"], 0, "UPDATE ... SET ... WHERE."],
      ['m', "Antes de un DELETE conviene...", ["probar el WHERE con un SELECT", "borrar la tabla"], 0, "Así ves qué filas se borrarán."]
    ],
    task: { p: "Escribe agregar_gasto(con, concepto, monto), que inserte un gasto usando parámetros (?), y total(con), que devuelva la suma de los montos (SELECT SUM(monto) FROM gastos).", s: "import sqlite3\n\ndef agregar_gasto(con, concepto, monto):\n    pass\n\ndef total(con):\n    pass\n", test: 'con = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (concepto TEXT, monto REAL)")\nagregar_gasto(con, "café", 35)\nagregar_gasto(con, "pan", 15)\nassert total(con) == 50, "total(con) debe ser 50"' }
  }
});

RUTA.add(28, {
  en: {
    b: [
      "**Pasado simple**: acción terminada en un momento **concreto** del pasado (yesterday, in 2023, last week, two days ago):",
      "- `I graduated in December.` `I worked there for two years.` (ya no trabajo ahí)",
      "**Presente perfecto**: sin momento concreto, o el periodo sigue abierto (ever, never, already, yet, so far, this year, for / since hasta hoy):",
      "- `I have graduated.` `I have worked here for two years.` (sigo trabajando aquí)",
      "A una pregunta con *ever* se responde y se dan detalles en pasado:",
      "- `Have you ever worked with SQL?` → `Yes, I have. I used it in my final project last year.`",
      "Palabras clave: **already** (ya), **yet** (todavía / ya, en negativas y preguntas), **just** (acabo de): `I've just finished.`"
    ],
    ex: [["I graduated in December 2026.", "Me gradué en diciembre de 2026."], ["I've already finished the course.", "Ya terminé el curso."], ["Have you finished yet? No, not yet.", "¿Ya terminaste? No, todavía no."], ["I have just pushed my code.", "Acabo de subir mi código."], ["I worked at a store for two years.", "Trabajé en una tienda dos años."], ["I've worked on three projects so far.", "Hasta ahora he trabajado en tres proyectos."]],
    q: [
      ['m', 'Con "last year":', ["I have learned Java last year.", "I learned Java last year."], 1, "Momento concreto: pasado simple."],
      ['m', "Experiencia, sin fecha:", ["I have used Docker.", "I used Docker in 2025."], 0, "Sin fecha y como experiencia: presente perfecto."],
      ['g', "I've ___ finished. (acabo de)", ["just"], "just = acabo de."],
      ['g', "Have you done it ___? (ya, en pregunta)", ["yet"], "yet al final en preguntas."],
      ['m', "Sigues trabajando ahí desde 2025:", ["I worked here since 2025.", "I have worked here since 2025."], 1, "Periodo abierto: presente perfecto."]
    ],
    talk: [["Have you ever had a job interview in English?", "No, I haven't. But I'm preparing for one."], ["What have you learned this year?", "I have learned Python, Git and SQL."], ["When did you start programming?", "I started programming at university in 2021."]]
  },
  sw: {
    b: [
      "**JOIN** combina filas de dos tablas relacionadas por una clave.",
      "Ejemplo con `usuarios(id, nombre)` y `gastos(id, usuario_id, monto)`:",
      "```",
      "SELECT usuarios.nombre, gastos.monto",
      "FROM gastos",
      "JOIN usuarios ON gastos.usuario_id = usuarios.id;",
      "```",
      "- **INNER JOIN** (o solo JOIN): solo filas que tienen pareja en ambas tablas.",
      "- **LEFT JOIN**: todas las filas de la tabla izquierda, aunque no tengan pareja (lo que falta sale como NULL). Útil para \"usuarios sin gastos\".",
      "Alias para escribir menos: `FROM gastos g JOIN usuarios u ON g.usuario_id = u.id`.",
      "Piensa en JOIN como: \"para cada gasto, busca su usuario\"."
    ],
    c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.executescript("""\nCREATE TABLE usuarios (id INTEGER PRIMARY KEY, nombre TEXT);\nCREATE TABLE gastos (id INTEGER PRIMARY KEY, usuario_id INTEGER, monto REAL);\nINSERT INTO usuarios VALUES (1, \'Ana\'), (2, \'Luis\'), (3, \'Eva\');\nINSERT INTO gastos (usuario_id, monto) VALUES (1, 100), (1, 50), (2, 80);\n""")\nsql = "SELECT u.nombre, g.monto FROM gastos g JOIN usuarios u ON g.usuario_id = u.id"\nfor fila in con.execute(sql):\n    print(fila)\nsin_gastos = "SELECT u.nombre FROM usuarios u LEFT JOIN gastos g ON g.usuario_id = u.id WHERE g.id IS NULL"\nprint("Sin gastos:", con.execute(sin_gastos).fetchall())',
    q: [
      ['m', "¿Qué hace un JOIN?", ["Borra tablas", "Combina filas de tablas relacionadas", "Ordena resultados"], 1, "Une por una clave."],
      ['m', "Para ver también los usuarios SIN gastos usas...", ["INNER JOIN", "LEFT JOIN"], 1, "LEFT JOIN conserva toda la tabla izquierda."],
      ['m', "En un LEFT JOIN, los datos que faltan aparecen como...", ["0", "NULL", "texto vacío"], 1, "NULL = sin valor."],
      ['m', "¿Qué une la condición ON g.usuario_id = u.id?", ["Cada gasto con su usuario", "Cada usuario consigo mismo"], 0, "Clave foránea = clave primaria."],
      ['m', '"FROM gastos g" significa...', ["g es un alias de gastos", "g es una columna"], 0, "Un nombre corto."]
    ],
    task: { p: "Completa la consulta para mostrar el nombre del usuario y el monto de cada gasto (JOIN entre gastos y usuarios), ordenado por monto de mayor a menor.", s: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.executescript("""\nCREATE TABLE usuarios (id INTEGER PRIMARY KEY, nombre TEXT);\nCREATE TABLE gastos (id INTEGER PRIMARY KEY, usuario_id INTEGER, monto REAL);\nINSERT INTO usuarios VALUES (1, \'Ana\'), (2, \'Luis\');\nINSERT INTO gastos (usuario_id, monto) VALUES (1, 100), (2, 300), (1, 50);\n""")\n\nsql = ""  # escribe tu consulta\n\nfor nombre, monto in con.execute(sql):\n    print(nombre, monto)\n', cases: [{ o: "Luis 300.0\nAna 100.0\nAna 50.0" }] }
  }
});

RUTA.add(29, {
  en: {
    b: [
      "**Have you ever + participio?** pregunta por experiencias en toda tu vida:",
      "- `Have you ever worked remotely?` → `Yes, I have.` / `No, I haven't.` / `No, never.`",
      "Responde y **amplía** con pasado simple (cuándo, dónde, cómo fue): `Yes, I have. I worked remotely during my internship. It was great.`",
      "Otras expresiones:",
      "- **never**: `I've never been to another country.`",
      "- **once / twice / three times**: `I've been to Mexico City twice.`",
      "- **been** vs **gone**: `She has been to Paris` (fue y regresó) / `She has gone to Paris` (está allá ahora).",
      "Preguntas típicas de entrevista: `Have you ever worked in a team?` `Have you ever had a conflict at work?` `Have you ever used Docker?`"
    ],
    ex: [["Have you ever worked in a team?", "¿Alguna vez has trabajado en equipo?"], ["Yes, I have. We built an app for a local store.", "Sí. Hicimos una app para una tienda local."], ["I've never used Docker, but I want to learn it.", "Nunca he usado Docker, pero quiero aprenderlo."], ["I've been to Mexico City twice.", "He ido a la Ciudad de México dos veces."], ["Have you ever had a problem with a teammate?", "¿Alguna vez tuviste un problema con un compañero?"], ["It was difficult, but we solved it by talking.", "Fue difícil, pero lo resolvimos hablando."]],
    q: [
      ['g', "Have you ever ___ (use) Linux?", ["used"], "have + participio."],
      ['g', "I've ___ (be) to the beach many times.", ["been"], "be → been."],
      ['m', "Respuesta corta negativa:", ["No, I didn't.", "No, I haven't."], 1, "Se repite el auxiliar: have."],
      ['m', "Está en Canadá ahora mismo:", ["He has been to Canada.", "He has gone to Canada."], 1, "gone = se fue y sigue allá."],
      ['m', '"Twice" significa...', ["dos veces", "siempre", "a veces"], 0, "once, twice, three times."]
    ],
    talk: [["Have you ever worked remotely?", "No, I haven't, but I would like to."], ["Have you ever made a big mistake in a project?", "Yes, I have. I deleted a file without a backup. Now I always use Git."], ["Have you ever presented a project in front of people?", "Yes, I presented my final project at university."]]
  },
  sw: {
    b: [
      "Las **funciones de agregación** calculan un valor sobre muchas filas:",
      "- `COUNT(*)` cuántas · `SUM(monto)` suma · `AVG(monto)` promedio · `MIN()` / `MAX()`",
      "`SELECT SUM(monto) FROM gastos;` → total de todo.",
      "**GROUP BY** agrupa filas por una columna y calcula por grupo:",
      "```",
      "SELECT categoria, SUM(monto) AS total",
      "FROM gastos",
      "GROUP BY categoria;",
      "```",
      "**HAVING** filtra **grupos** (WHERE filtra filas antes de agrupar): `... GROUP BY categoria HAVING SUM(monto) > 500;`",
      "**AS** pone nombre a una columna calculada.",
      "Orden de las cláusulas: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT."
    ],
    c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (categoria TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("comida", 120), ("comida", 300), ("ocio", 90), ("casa", 5000), ("ocio", 150)])\nsql = "SELECT categoria, COUNT(*), SUM(monto) AS total FROM gastos GROUP BY categoria ORDER BY total DESC"\nfor fila in con.execute(sql):\n    print(fila)',
    q: [
      ['m', "¿Qué devuelve COUNT(*)?", ["La suma", "El número de filas", "El promedio"], 1, "count = contar."],
      ['m', "¿Qué filtra HAVING?", ["Filas antes de agrupar", "Grupos después de agrupar"], 1, "WHERE filtra filas; HAVING, grupos."],
      ['m', "Promedio en SQL:", ["MEAN()", "AVG()", "AVERAGE()"], 1, "AVG = average."],
      ['m', '¿Qué hace "AS total"?', ["Pone nombre a la columna calculada", "Suma todo", "Crea una tabla"], 0, "Es un alias."],
      ['m', "¿Qué va primero en la consulta?", ["GROUP BY", "WHERE"], 1, "WHERE filtra antes de agrupar."]
    ],
    task: { p: "Escribe la consulta que devuelva cada categoría con su promedio de gasto, solo para categorías con más de 1 gasto, ordenadas alfabéticamente.", s: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (categoria TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("comida", 100), ("comida", 300), ("ocio", 90), ("casa", 5000), ("ocio", 150)])\n\nsql = ""  # escribe tu consulta\n\nfor categoria, promedio in con.execute(sql):\n    print(categoria, promedio)\n', cases: [{ o: "comida 200.0\nocio 120.0" }] }
  }
});

RUTA.add(30, {
  en: {
    b: [
      "El **small talk** es la conversación ligera al inicio de una reunión o al conocer a alguien. En equipos remotos es muy común.",
      "Para empezar:",
      "- `Hi, I'm Carlos. I'm the new backend developer.` · `Nice to meet you.` → `Nice to meet you too.`",
      "- `How's it going?` / `How are you doing?` → `Pretty good, thanks. And you?`",
      "Temas seguros: el fin de semana, el clima, dónde vive cada uno, la zona horaria, los hobbies.",
      "- `How was your weekend?` · `What's the weather like there?` · `Where are you based?` (¿desde dónde trabajas?)",
      "Para mantener la conversación: haz una pregunta de regreso (`And you?`, `What about you?`) y reacciona: `Oh, nice!`, `That sounds fun!`, `Really?`",
      "Para cerrar: `Well, it was nice talking to you.` `Let's get started.` (empecemos)"
    ],
    ex: [["Hi, I'm Carlos. I'm the new backend developer.", "Hola, soy Carlos. Soy el nuevo desarrollador backend."], ["How's it going?", "¿Cómo va todo?"], ["Pretty good, thanks. And you?", "Bastante bien, gracias. ¿Y tú?"], ["How was your weekend?", "¿Qué tal tu fin de semana?"], ["Where are you based?", "¿Desde dónde trabajas?"], ["That sounds fun!", "¡Suena divertido!"]],
    q: [
      ['m', `Respuesta natural a "How's it going?":`, ["I go to the office.", "Pretty good, thanks. And you?", "Yes, it is going."], 1, "Responde y pregunta de regreso."],
      ['m', '"Where are you based?" pregunta...', ["dónde vives o trabajas", "cuál es tu base de datos", "qué estudiaste"], 0, "based = con base en."],
      ['m', "Para mantener la conversación:", ['Responder solo "yes"', "Hacer una pregunta de regreso"], 1, "And you? / What about you?"],
      ['m', `"Let's get started" significa...`, ["Vámonos", "Empecemos", "Terminemos"], 1, "get started = empezar."],
      ['g', "Nice to meet you ___. (también)", ["too"], "too al final."]
    ],
    talk: [["How was your weekend?", "It was good, thanks. I visited my family. How about yours?"], ["Where are you based?", "I'm based in Guadalajara, Mexico."], ["What do you do in your free time?", "I like playing video games and going for walks."]]
  },
  sw: {
    b: [
      "Flujo completo con el módulo `sqlite3`:",
      "- **Conectar**: `con = sqlite3.connect(\"gastos.db\")` (crea el archivo si no existe)",
      "- **Crear la tabla** si no existe: `CREATE TABLE IF NOT EXISTS ...`",
      "- **Ejecutar** con parámetros: `con.execute(sql, (valor1, valor2))`",
      "- **Leer**: `.fetchall()` (todas las filas), `.fetchone()` (una)",
      "- **Guardar**: `con.commit()` · **Cerrar**: `con.close()`",
      "`with con:` hace commit automático si todo sale bien (o deshace los cambios si hay un error).",
      "`con.row_factory = sqlite3.Row` permite leer columnas por nombre: `fila[\"monto\"]`.",
      "Organiza el acceso a datos en funciones (o una clase `Repositorio`) para que el resto del programa no escriba SQL directamente."
    ],
    c: 'import sqlite3\n\ncon = sqlite3.connect(":memory:")\ncon.row_factory = sqlite3.Row\ncon.execute("CREATE TABLE IF NOT EXISTS gastos (id INTEGER PRIMARY KEY, concepto TEXT, monto REAL)")\nwith con:\n    con.execute("INSERT INTO gastos (concepto, monto) VALUES (?, ?)", ("libro", 250))\nfila = con.execute("SELECT * FROM gastos WHERE id = ?", (1,)).fetchone()\nprint(fila["concepto"], fila["monto"])',
    q: [
      ['m', '¿Qué hace sqlite3.connect("gastos.db") si el archivo no existe?', ["Da error", "Lo crea", "Pide permiso"], 1, "SQLite crea el archivo."],
      ['m', "fetchone() devuelve...", ["todas las filas", "una fila (o None)", "el número de filas"], 1, "one = una."],
      ['m', "¿Qué evita CREATE TABLE IF NOT EXISTS?", ["Un error si la tabla ya existe", "Borrar la tabla", "Duplicar filas"], 0, "Puedes correrlo cada vez que inicia el programa."],
      ['m', '¿Qué hace "with con:"?', ["Commit automático si no hay errores", "Cierra Python", "Borra la conexión"], 0, "Y deshace si hay error."],
      ['m', "Con row_factory = sqlite3.Row puedes...", ["leer columnas por nombre", "ordenar automáticamente"], 0, 'fila["monto"].']
    ],
    task: { p: 'Escribe buscar_por_concepto(con, texto), que devuelva una lista con los conceptos que contienen ese texto. Usa LIKE con un parámetro: "%" + texto + "%".', s: "import sqlite3\n\ndef buscar_por_concepto(con, texto):\n    pass\n", test: 'con = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (concepto TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("café", 35), ("cafetería", 80), ("metro", 10)])\nassert sorted(buscar_por_concepto(con, "caf")) == ["cafetería", "café"], "Debe encontrar café y cafetería"\nassert buscar_por_concepto(con, "xyz") == [], "Sin coincidencias devuelve []"' }
  }
});

RUTA.add(31, {
  en: {
    b: [
      "Estructura de un correo profesional corto:",
      "- **Saludo**: `Hi Sarah,` / `Hello team,` (profesional cercano) · `Dear Mr. Smith,` (formal)",
      "- **Propósito** en la primera línea: `I'm writing to ask about...` / `Just a quick question about...`",
      "- **Detalle** breve (2 o 3 oraciones)",
      "- **Acción** que esperas: `Could you review it by Friday?` `Let me know if you have any questions.`",
      "- **Cierre**: `Thanks,` / `Best regards,` + tu nombre",
      "Frases útiles: `Please find attached my CV.` (adjunto mi CV) · `Thank you for your time.` · `I look forward to hearing from you.` (espero su respuesta) · `Sorry for the late reply.`",
      "Sé breve y claro: en inglés profesional se valora ir al punto."
    ],
    ex: [["Hi Sarah, I hope you are well.", "Hola Sarah, espero que estés bien."], ["I'm writing to apply for the junior developer position.", "Escribo para postularme al puesto de desarrollador junior."], ["Please find attached my CV.", "Adjunto mi CV."], ["Could you review my pull request by Friday?", "¿Podrías revisar mi pull request para el viernes?"], ["Let me know if you have any questions.", "Avísame si tienes alguna pregunta."], ["I look forward to hearing from you.", "Espero tu respuesta."]],
    q: [
      ['m', '"Please find attached" significa...', ["Por favor busca", "Adjunto", "Por favor encuentra el error"], 1, "Para mencionar un archivo adjunto."],
      ['m', "Cierre profesional:", ["Bye bye,", "Best regards,", "See ya,"], 1, "Best regards o Thanks."],
      ['m', '"I look forward to hearing from you" significa...', ["Espero tu respuesta", "Te escucho", "Mira hacia adelante"], 0, "Muy común al final."],
      ['g', "Sorry for the late ___. (respuesta)", ["reply", "response"], "reply = respuesta."],
      ['m', "¿Dónde va el propósito del correo?", ["Al final", "En la primera línea"], 1, "Ve al punto."]
    ],
    talk: [["How do you start a work email?", "I start with Hi and the name, and then I say why I am writing."], ["What do you write when you send your CV?", "I write: Please find attached my CV. Thank you for your time."]]
  },
  sw: {
    b: [
      "Diseñar bien las tablas evita datos repetidos y errores.",
      "Relaciones:",
      "- **Uno a muchos** (1:N): un usuario tiene muchos gastos → `gastos.usuario_id` apunta a `usuarios.id`.",
      "- **Muchos a muchos** (N:M): un gasto puede tener varias etiquetas y una etiqueta, muchos gastos → **tabla intermedia** `gasto_etiqueta(gasto_id, etiqueta_id)`.",
      "- **Uno a uno** (1:1): un usuario tiene un perfil.",
      "**Normalización** (la idea básica): cada dato se guarda **en un solo lugar**. En vez de escribir el nombre de la categoría en cada gasto, crea una tabla `categorias` y guarda solo `categoria_id`.",
      "Restricciones útiles: `NOT NULL` (obligatorio), `UNIQUE` (no se repite), `DEFAULT` (valor por defecto), `REFERENCES` (la relación).",
      "Antes de programar, dibuja tus tablas en papel: nombres, columnas, tipos y flechas de relación."
    ],
    c: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.executescript("""\nCREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT UNIQUE NOT NULL);\nCREATE TABLE gastos (\n    id INTEGER PRIMARY KEY,\n    concepto TEXT NOT NULL,\n    monto REAL NOT NULL,\n    categoria_id INTEGER REFERENCES categorias(id)\n);\nINSERT INTO categorias (nombre) VALUES (\'comida\'), (\'ocio\');\nINSERT INTO gastos (concepto, monto, categoria_id) VALUES (\'tacos\', 120, 1), (\'cine\', 90, 2);\n""")\nprint(con.execute("SELECT g.concepto, c.nombre FROM gastos g JOIN categorias c ON g.categoria_id = c.id").fetchall())',
    q: [
      ['m', "Un usuario con muchos gastos es una relación...", ["1:1", "1:N", "N:M"], 1, "Uno a muchos."],
      ['m', "Para una relación muchos a muchos necesitas...", ["una tabla intermedia", "una columna de texto con comas"], 0, "Con dos claves foráneas."],
      ['m', "¿Qué asegura UNIQUE?", ["Que el valor no se repita", "Que no esté vacío"], 0, "NOT NULL asegura que no esté vacío."],
      ['m', "La idea de normalizar es...", ["guardar cada dato en un solo lugar", "repetir datos para ir más rápido"], 0, "Evita inconsistencias."],
      ['m', "NOT NULL significa...", ["el campo es obligatorio", "el campo vale cero"], 0, "No puede quedar vacío."]
    ]
  }
});

RUTA.add(32, {
  en: {
    b: [
      "Vocabulario para hablar de datos en inglés:",
      "- **table**, **row** (fila), **column**, **record** (registro), **field** (campo)",
      "- **primary key**, **foreign key**, **index** (índice para buscar rápido), **schema** (estructura de la base)",
      "- **query** (consulta), **to query** (consultar), **to fetch** (obtener), **to store** (guardar)",
      "- **to insert / update / delete**, **to join tables**",
      "- **migration** (cambio en la estructura), **backup** (respaldo), **to restore** (restaurar)",
      "- **duplicate** (duplicado), **null** (vacío), **constraint** (restricción)",
      "Frases: `The query is too slow; we need an index.` `This table stores all the orders.` `Each row is one user.` `We need a migration to add a column.`"
    ],
    ex: [["This table stores all the orders.", "Esta tabla guarda todos los pedidos."], ["Each row represents one user.", "Cada fila representa un usuario."], ["The query is too slow. We need an index.", "La consulta es muy lenta. Necesitamos un índice."], ["We need a migration to add a new column.", "Necesitamos una migración para agregar una columna."], ["The app fetches the data from the database.", "La app obtiene los datos de la base de datos."], ["Always make a backup before you delete data.", "Siempre haz un respaldo antes de borrar datos."]],
    q: [
      ['m', '"Row" es...', ["columna", "fila", "tabla"], 1, "row = fila; column = columna."],
      ['m', '"Query" es...', ["consulta", "respaldo", "error"], 0, "query = consulta."],
      ['m', "Para que una búsqueda sea más rápida se agrega un...", ["index", "backup", "field"], 0, "index = índice."],
      ['g', "This table ___ the users. (guarda)", ["stores"], "store = guardar."],
      ['m', '"Schema" es...', ["la estructura de la base de datos", "un tipo de error", "una fila"], 0, "Tablas, columnas y relaciones."]
    ],
    talk: [["How does your expense app store data?", "It stores the data in a SQLite database with two tables."], ["What is a primary key?", "A primary key is a column that identifies each row."]]
  },
  sw: {
    b: [
      "Migra tu gestor de gastos de JSON a **SQLite**:",
      "- Tablas `categorias` y `gastos` (con `categoria_id`)",
      "- Una clase `RepositorioGastos` con métodos: `agregar()`, `listar()`, `total()`, `total_por_categoria()`, `borrar(id)`",
      "- Todas las consultas con parámetros `?`",
      "- Pruebas con pytest usando una base en memoria (`\":memory:\"`) para no tocar tus datos reales",
      "- Bonus: un comando para **exportar** a CSV con el módulo `csv`",
      "Ventajas frente a JSON: consultas rápidas con filtros (por fecha, por categoría), integridad de los datos y una base lista para la API de la Fase 4."
    ],
    q: [
      ['m', '¿Por qué usar ":memory:" en las pruebas?', ["Para no tocar tus datos reales", "Porque es obligatorio"], 0, "Cada prueba empieza limpia."],
      ['m', "¿Qué ventaja tiene SQLite sobre un JSON?", ["Consultas con filtros e integridad de datos", "Ninguna"], 0, "Además escala mejor."],
      ['m', "¿Dónde debe estar el SQL?", ["Repartido por todo el programa", "Concentrado en el repositorio de datos"], 1, "Un solo lugar para el acceso a datos."],
      ['m', "Para exportar a CSV usas el módulo...", ["csv", "json", "sql"], 0, "csv.writer."],
      ['m', "¿Qué hace borrar(id)?", ["DELETE FROM gastos WHERE id = ?", "DELETE FROM gastos"], 0, "¡Siempre con WHERE!"]
    ],
    task: { p: "Escribe gastos_entre(con, minimo, maximo), que devuelva la lista de conceptos con monto entre minimo y maximo (incluidos), ordenados por monto de menor a mayor. Usa BETWEEN y parámetros.", s: "import sqlite3\n\ndef gastos_entre(con, minimo, maximo):\n    pass\n", test: 'con = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (concepto TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("a", 10), ("b", 50), ("c", 100), ("d", 500)])\nassert gastos_entre(con, 50, 100) == ["b", "c"], "Entre 50 y 100 deben salir b y c"\nassert gastos_entre(con, 600, 700) == [], "Sin resultados devuelve []"' }
  }
});

RUTA.add(33, {
  en: {
    b: [
      "Repaso de las semanas 25 a 32:",
      "- Explicar código: *takes, returns, loops through, stores, checks*",
      "- Conectores: because, so, however, although",
      "- Presente perfecto vs pasado simple; *Have you ever...?*",
      "- Small talk y correos de trabajo",
      "- Vocabulario de bases de datos",
      "Esta semana haz la **tercera prueba EF SET**.",
      "Reto oral: graba 2 minutos explicando en inglés tu gestor de gastos con SQLite: qué hace, cómo está hecho y qué aprendiste."
    ],
    ex: [["I've worked with SQLite and Python.", "He trabajado con SQLite y Python."], ["The app stores expenses in a database.", "La app guarda gastos en una base de datos."], ["First, it connects to the database. Then, it runs the query.", "Primero se conecta a la base. Luego ejecuta la consulta."], ["Although it was hard, I learned a lot.", "Aunque fue difícil, aprendí mucho."], ["How was your weekend?", "¿Qué tal tu fin de semana?"], ["Please find attached the report.", "Adjunto el reporte."]],
    q: [
      ['g', "I ___ (graduate) in 2026.", ["graduated"], "Fecha concreta: pasado simple."],
      ['g', "Have you ever ___ (write) a SQL query?", ["written"], "write → written."],
      ['g', "It was late, ___ I went home. (así que)", ["so"], "Consecuencia: so."],
      ['m', '"This table stores the users" significa...', ["Esta tabla guarda los usuarios", "Esta tabla borra los usuarios"], 0, "store = guardar."],
      ['m', "Cierre de correo:", ["Best regards,", "Goodbye forever,"], 0, "Profesional y amable."],
      ['m', 'Con "since 2025" y sigues ahí:', ["I worked here since 2025.", "I have worked here since 2025."], 1, "Periodo abierto: presente perfecto."]
    ],
    talk: [["Tell me about your expense tracker.", "It is a Python app that stores expenses in SQLite. You can add expenses and see totals by category."], ["What have you learned in the last two months?", "I have learned SQL, database design and how to use SQLite from Python."]]
  },
  sw: {
    b: [
      "Cierre de la Fase 3: deja el proyecto listo para mostrar.",
      "- README actualizado: ahora usa **SQLite**; incluye un diagrama simple de las tablas",
      "- Pruebas pasando (`pytest`) y un ejemplo de uso",
      "- Un **release** en GitHub: etiqueta `v2.0` con la lista de cambios (changelog)",
      "- Actualiza tu CV y LinkedIn: *Python, SQL, SQLite, Git, pytest*",
      "SQL que ya debes dominar: SELECT con WHERE y ORDER BY, INSERT / UPDATE / DELETE con WHERE, JOIN, GROUP BY con SUM / COUNT / AVG, y parámetros `?`.",
      "Siguiente fase: convertir este proyecto en una **API web**."
    ],
    q: [
      ['m', "¿Qué es un release en GitHub?", ["Una versión etiquetada con sus cambios", "Un error"], 0, "Por ejemplo v2.0."],
      ['m', "¿Qué consulta suma por categoría?", ["SELECT categoria, SUM(monto) FROM gastos GROUP BY categoria", "SELECT SUM(categoria) FROM gastos"], 0, "SUM + GROUP BY."],
      ['m', '¿Qué le falta a "UPDATE gastos SET monto = 0"?', ["WHERE", "FROM", "JOIN"], 0, "Sin WHERE cambia todas las filas."],
      ['m', "¿Qué protege de la inyección SQL?", ["Los parámetros ?", "Escribir en mayúsculas"], 0, "Nunca pegues texto del usuario en el SQL."],
      ['m', "Un changelog es...", ["la lista de cambios de cada versión", "el registro de errores del servidor"], 0, "Qué cambió y cuándo."]
    ],
    task: { p: "Repaso de SQL: escribe la consulta que devuelva cuántos gastos hay y el total, solo de la categoría 'comida'. Debe mostrar: (2, 420.0)", s: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE gastos (categoria TEXT, monto REAL)")\ncon.executemany("INSERT INTO gastos VALUES (?, ?)", [("comida", 120), ("comida", 300), ("ocio", 90)])\n\nsql = ""  # escribe tu consulta\n\nprint(con.execute(sql).fetchone())\n', cases: [{ o: "(2, 420.0)" }] }
  }
});
