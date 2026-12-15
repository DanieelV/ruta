/* Ruta: datos del plan, mazos de tarjetas y registro de lecciones */
const RUTA={W:{},add(w,o){this.W[w]=o}};
/* ---------- plan content ---------- */
const PH=[
 {name:'Arranque',w:3,en:'Línea base y hábito',sw:'Instalar y primeros pasos',res:'py'},
 {name:'Fundamentos',w:13,en:'A2 sólido',sw:'Python básico',res:'py'},
 {name:'Hábitos de desarrollador',w:8,en:'A2+',sw:'Git, POO y pruebas',res:'git'},
 {name:'Datos',w:9,en:'B1 inicial',sw:'SQL y SQLite',res:'sql'},
 {name:'APIs',w:13,en:'B1 y entrevistas',sw:'FastAPI',res:'api'},
 {name:'Empleabilidad',w:8,en:'B1 sólido',sw:'Despliegue y portafolio',res:'job'}];
let acc=0;PH.forEach((p,i)=>{p.i=i;p.first=acc+1;acc+=p.w;p.last=acc});
const NW=acc;
const RES={
 py:[['Python para todos (español)','https://es.py4e.com'],['Ejercicios: Exercism Python','https://exercism.org/tracks/python']],
 git:[['CS50P de Harvard (inglés)','https://cs50.harvard.edu/python/'],['Pro Git en español','https://git-scm.com/book/es/v2']],
 sql:[['SQLBolt (SQL interactivo)','https://sqlbolt.com'],['Documentación de sqlite3','https://docs.python.org/es/3/library/sqlite3.html']],
 api:[['Documentación de FastAPI','https://fastapi.tiangolo.com/es/'],['Roadmap backend','https://roadmap.sh/backend']],
 job:[['Docker: primeros pasos','https://docs.docker.com/get-started/'],['Roadmap backend','https://roadmap.sh/backend']],
 en:[['BBC 6 Minute English','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'],['YouGlish (pronunciación)','https://youglish.com'],['Write & Improve (corrección)','https://writeandimprove.com']]};
/* software topic | english topic | english search words | extra task of the week */
const WK=String.raw`
Instalar Python y VS Code; tu primer programa|Presentarte: I am, I'm from, I study|install python vs code for beginners|Haz la prueba EF SET (línea base) y anota tu resultado en Progreso. Cambia el idioma de tu teléfono a inglés.
Variables y tipos de datos (str, int, float)|Números, alfabeto y deletrear tu nombre|python variables data types for beginners|
input() y operadores aritméticos|Rutina diaria: presente simple|python input arithmetic operators|
Condicionales: if, elif, else|Presente simple: negaciones y preguntas con do/does|python if elif else for beginners|
Comparaciones y operadores lógicos (and, or, not)|Presente continuo: I am learning|python logical operators|
Bucle while|Vocabulario de computadora y oficina|python while loop for beginners|
Bucle for y range()|Pasado simple: verbos regulares y la pronunciación de -ed|python for loop range|
Listas: crear, recorrer y modificar|Pasado simple: verbos irregulares frecuentes|python lists for beginners|
Strings: métodos y f-strings|Preguntas en pasado: Did you...?|python string methods f-strings|
Diccionarios|Sonidos difíciles: th, v/b, vocales cortas y largas|python dictionaries for beginners|
Funciones: def, parámetros y return|Can y could: habilidades y peticiones|python functions for beginners|
Funciones II: alcance y buenas prácticas|Describir personas y lugares: adjetivos|python variable scope|
Archivos: leer y escribir texto|Planes futuros: going to y will|python read write files|
Errores y excepciones: try / except|Vocabulario técnico: bug, debug, deploy, feature|python try except|
Proyecto: gestor de gastos en consola (parte 1)|Contar tu semana en pasado, escrito y oral|python json project for beginners|
Proyecto: gestor de gastos (parte 2) y publicarlo en GitHub|Repaso de la fase|upload project to github for beginners|Segunda prueba EF SET: anota el resultado en Progreso.
Git: commits, historial y .gitignore|Comparativos y superlativos|git basics tutorial|Empieza a postular a prácticas o puestos trainee en español.
Git: ramas y pull requests en GitHub|Presente perfecto: introducción|git branches pull requests|
POO: clases y objetos|Leer mensajes de error en inglés|python classes objects|
POO: métodos y herencia básica|Escribir un README corto en inglés|python inheritance for beginners|
Módulos, pip y entornos virtuales|Phrasal verbs técnicos: set up, log in, run into|python virtual environment pip|
Pruebas con pytest|Escuchar charlas técnicas cortas|pytest tutorial for beginners|
Proyecto: gestor de gastos con clases|Consejos y obligaciones: should, have to|python oop project|
Proyecto: pruebas y publicación|Describir tu proyecto en un minuto|python project testing|
Bases de datos relacionales: tablas, filas y claves|Explicar tu código en voz alta|relational database basics|
SQL: SELECT, WHERE y ORDER BY|Conectores: because, so, however, although|sql select where order by|
SQL: INSERT, UPDATE y DELETE|Leer documentación técnica|sql insert update delete|
SQL: JOIN|Presente perfecto vs pasado simple|sql join explained|
SQL: GROUP BY y funciones de agregación|Experiencias: Have you ever...?|sql group by|
SQLite desde Python|Small talk: presentarte en una reunión|python sqlite3 tutorial|
Diseño de tablas y relaciones|Escribir correos cortos de trabajo|database design basics|
Proyecto: gestor de gastos con SQLite|Vocabulario de bases de datos|python sqlite project|
Proyecto: cierre y README|Repaso de la fase|how to write a good readme|Tercera prueba EF SET: anota el resultado en Progreso.
Cómo funciona la web: HTTP|Tell me about yourself (versión 1)|how http works|
APIs REST y JSON|Describir tu formación y tus habilidades|rest api explained|
FastAPI: tu primer endpoint|Leer la documentación de FastAPI en inglés|fastapi tutorial for beginners|
FastAPI: parámetros y validación con Pydantic|Explicar un proyecto: problema, solución, resultado|fastapi pydantic|
FastAPI con SQLite|Entrevista: fortalezas y debilidades|fastapi sqlite|
CRUD completo|Método STAR para responder|fastapi crud|
Autenticación básica|Pedir aclaraciones: Could you repeat...?|fastapi authentication|
Pruebas de API|Voz pasiva en el trabajo: It was deployed|fastapi testing|
Proyecto Ruta API: diseño|Escribir issues y commits en inglés|api design best practices|
Proyecto Ruta API: progreso y tarjetas|Simulacro de entrevista 1|fastapi project|
Proyecto Ruta API: sincronización|Vocabulario de trabajo remoto: standup, deadline|fastapi project tutorial|
Proyecto Ruta API: pruebas|Simulacro de entrevista 2: preguntas técnicas|pytest fastapi|
Proyecto Ruta API: documentación|Presentar tu proyecto en tres minutos|api documentation|
Docker: imágenes y contenedores|Tu CV en inglés|docker for beginners|
Dockerizar tu API|Tu perfil de LinkedIn en inglés|dockerize fastapi|
Despliegue en la nube (plan gratuito)|Intercambio de idioma (Tandem o HelloTalk)|deploy fastapi free|
README profesional y portafolio|Explicar conceptos técnicos en inglés|developer portfolio github|
Repaso: estructuras de datos básicas|Simulacro de entrevista 3|python data structures interview|
Repaso: SQL y APIs para entrevistas|Intercambio de idioma 2|junior backend interview questions|
Preparar respuestas técnicas y postular|Preguntas para el entrevistador|junior developer interview tips|
Cierre del plan y siguiente paso|Prueba final y grabación de cierre|backend developer roadmap|Cuarta prueba EF SET y grabación final de 1 minuto.
`.trim().split('\n').map(l=>{const p=l.split('|');return {sw:p[0],en:p[1],q:p[2],x:(p[3]||'').trim()}});
const TRACK={'sw-learn':'sw','en-input':'en','sw-practice':'sw','en-output':'en','sw-build':'sw','bridge':'mix','review':'mix'};
/* Búsqueda de videos en inglés para cada unidad (actividad Video en inglés) */
const EQ=String.raw`
introduce yourself in English for beginners
English numbers and alphabet spelling for beginners
daily routine present simple English lesson
present simple negatives and questions do does
present continuous English lesson for beginners
computer and office vocabulary in English
past simple regular verbs ed pronunciation
past simple irregular verbs English lesson
past simple questions with did English lesson
English pronunciation th sound v and b ship sheep
can and could English grammar lesson
describing people and places adjectives English
going to vs will English grammar
IT vocabulary in English bug debug deploy
talking about your weekend in English past simple
A2 English grammar review
comparative and superlative adjectives English
present perfect for beginners English lesson
common programming error messages explained
how to write a good README file
phrasal verbs for technology in English
BBC 6 minute English technology
should have to must English grammar
how to talk about your projects in English
how to explain your code in English
linking words because so however although
how to read programming documentation
present perfect vs past simple
have you ever present perfect experiences
small talk in English at work
how to write a professional email in English
database vocabulary in English
B1 English grammar review
tell me about yourself software developer interview
how to describe your skills in a job interview
FastAPI tutorial for beginners
how to explain your project in a technical interview
strengths and weaknesses interview answers
STAR method interview answers
how to ask for clarification in English
passive voice English lesson
how to write good commit messages
junior developer mock interview in English
remote work vocabulary standup meeting English
junior developer technical interview questions
how to present a software project demo
how to write a CV in English for software developers
LinkedIn profile tips for software engineers
language exchange tips to speak English
explain technical concepts simply
mock job interview in English
how to keep talking in English when you forget a word
questions to ask at the end of a job interview
how to reach B2 English level
`.trim().split('\n');
const PROMPTS=String.raw`
What did you do today?
Describe your room.
What is your favorite food? Why?
What did you learn this week?
Describe a person you admire.
What do you usually do on weekends?
What is your dream job?
Describe your city.
What was the last movie or series you watched?
What are your plans for next week?
What is difficult for you in English?
Describe your morning routine.
What did you program this week?
Tell me about your family.
What music do you like?
What skill do you want to learn this year?
Describe your perfect day.
What did you do last weekend?
Why do you want to learn English?
What technology do you use every day?
Describe a problem you solved recently.
What makes you happy?
Where do you want to live in five years?
What is your favorite app? Why?
Tell me about your university.
What do you do when you feel tired?
Describe the place where you study.
What advice would you give to a new student?
`.trim().split('\n');

/* ---------- flashcard decks: front | back | example | week (append only: ids depend on order) ---------- */
const CORE=String.raw`
be|ser / estar|I am a software engineer.
have|tener|I have a new laptop.
do|hacer (acciones, tareas)|I do my homework at night.
make|hacer (crear, fabricar)|I want to make an app.
go|ir|I go to work by bus.
get|conseguir / obtener / llegar|I get home at seven.
know|saber / conocer|I know a little Python.
think|pensar / creer|I think it is a good idea.
take|tomar / llevar|Take a short break.
see|ver|I can see the problem now.
come|venir|Can you come tomorrow?
want|querer|I want to learn English.
look|mirar / parecer|Look at this code.
use|usar|I use my phone every day.
find|encontrar|I can't find the file.
give|dar|Give me a minute, please.
tell|decir / contar (a alguien)|Tell me about your project.
work|trabajar / funcionar|My code doesn't work.
call|llamar|I will call you later.
try|intentar / probar|Try again, please.
ask|preguntar / pedir|Can I ask a question?
need|necesitar|I need more practice.
feel|sentir / sentirse|I feel tired today.
leave|salir / dejar|I leave home at eight.
put|poner|Put your phone on the table.
mean|significar / querer decir|What does this word mean?
keep|mantener / seguir|Keep going!
let|dejar / permitir|Let me check.
begin|empezar|The class begins at nine.
help|ayudar|Can you help me?
talk|hablar / conversar|We talk every morning.
start|empezar / iniciar|Start the program.
show|mostrar|Show me your screen.
hear|oír|I can't hear you.
play|jugar / reproducir|Play the video again.
run|correr / ejecutar|Run the code.
like|gustar|I like learning new things.
live|vivir|I live with my family.
believe|creer|I believe in you.
bring|traer|Bring your laptop to class.
write|escribir|Write one sentence every day.
learn|aprender|I learn something new every day.
understand|entender|I don't understand this error.
change|cambiar|Change the language of your phone.
read|leer|I read the documentation.
spend|gastar / pasar (tiempo)|I spend forty minutes studying.
remember|recordar|I remember your name.
build|construir|We build web apps.
send|enviar|Send me the link.
fix|arreglar / corregir|I need to fix this bug.
pay|pagar|I pay with my card.
open|abrir|Open the file.
close|cerrar|Close the window.
wait|esperar|Wait a second.
finish|terminar|I finish work at six.
choose|elegir|Choose one option.
improve|mejorar|I want to improve my English.
explain|explicar|Can you explain it again?
agree|estar de acuerdo|I agree with you.
decide|decidir|I decided to study every day.
time|tiempo / vez|I don't have time today.
day|día|Have a nice day!
week|semana|I study seven days a week.
year|año|Next year I want a remote job.
people|gente / personas|People here are friendly.
way|manera / camino|This is the best way.
thing|cosa|One more thing.
job|empleo / trabajo|I am looking for a job.
company|empresa|She works for a big company.
team|equipo|Our team has five people.
meeting|reunión|The meeting starts at ten.
problem|problema|No problem!
question|pregunta|I have a question.
answer|respuesta|That is the right answer.
skill|habilidad|Communication is an important skill.
goal|meta / objetivo|My goal is to speak fluently.
mistake|error (de una persona)|Everyone makes mistakes.
example|ejemplo|Can you give me an example?
word|palabra|I learn five new words every day.
sentence|oración / frase|Write a short sentence.
good|bueno|This is a good start.
new|nuevo|I have a new idea.
easy|fácil|Python is easy to read.
hard|difícil / duro|This exercise is hard.
important|importante|Practice is important.
ready|listo / preparado|Are you ready?
busy|ocupado|I am busy right now.
tired|cansado|I am too tired to study today.
better|mejor|My English is getting better.
enough|suficiente|Ten minutes is enough.
still|todavía / aún|I am still learning.
already|ya|I already finished.
yet|todavía (en negativas) / ya (en preguntas)|I haven't finished yet.
often|a menudo|I often listen to podcasts.
usually|normalmente|I usually study at night.
sometimes|a veces|Sometimes I forget words.
never|nunca|Never give up.
again|otra vez|Say it again, please.
maybe|quizás|Maybe tomorrow.
almost|casi|I am almost done.
because|porque|I study because I want a better job.
but|pero|It is hard, but I like it.
so|así que / entonces|I was tired, so I slept.
although|aunque|Although it was late, I kept coding.
however|sin embargo|It works. However, it is slow.
before|antes (de)|Read the error before you search.
after|después (de)|After dinner, I practice English.
while|mientras|I listen to music while I code.
until|hasta|Wait until tomorrow.
during|durante|I can't talk during work.
How are you?|¿Cómo estás?|How are you? I'm fine, thanks.
Nice to meet you.|Mucho gusto.|Hi, I'm Ana. Nice to meet you.
Could you repeat that?|¿Podrías repetir eso?|Sorry, could you repeat that, please?
Could you speak more slowly?|¿Podrías hablar más despacio?|Could you speak more slowly, please?
How do you say...?|¿Cómo se dice...?|How do you say "computadora" in English?
What do you mean?|¿Qué quieres decir?|What do you mean by that?
I'm not sure.|No estoy seguro.|I'm not sure, let me check.
Let me think.|Déjame pensar.|Hmm, let me think.
I'm looking for...|Estoy buscando...|I'm looking for a junior position.
I'm interested in...|Me interesa...|I'm interested in backend development.
That makes sense.|Tiene sentido.|Oh, that makes sense now.
I got it.|Entendido / Ya entendí.|OK, I got it. Thanks!
See you later.|Nos vemos luego.|Thanks for your help. See you later!
It depends.|Depende.|It depends on the project.
`;
const TECH=String.raw`
bug|error o fallo en el código|I found a bug in the login page.
debug|depurar: buscar y corregir errores|I debug my code step by step.
feature|funcionalidad|We are adding a new feature.
deploy|desplegar / publicar|We deploy on Fridays.
release|lanzamiento / versión publicada|The new release is out.
developer|desarrollador|I want to be a backend developer.
backend|parte del servidor|The backend saves the data.
frontend|parte visual|The frontend shows the data.
database|base de datos|We store users in a database.
server|servidor|The server is down.
request|petición / solicitud|The app sends a request to the server.
response|respuesta|The server returns a response.
file|archivo|Save the file.
folder|carpeta|Open the project folder.
function|función|This function returns a number.
loop|bucle / ciclo|The loop runs ten times.
string|cadena de texto|A name is a string.
integer|número entero|Age is an integer.
value|valor|Print the value.
input|entrada|The program reads the user input.
output|salida / resultado|Check the output.
error message|mensaje de error|Read the error message carefully.
install|instalar|Install Python first.
update|actualizar / actualización|Update your packages.
set up|configurar|Let's set up the project.
test|prueba / probar|Run the tests before you push.
repository|repositorio|Clone the repository.
commit|guardar un cambio en Git|Write a clear commit message.
branch|rama|Create a new branch for this feature.
merge|fusionar / unir|Merge the branch into main.
pull request|solicitud de cambios|I opened a pull request.
review|revisar / revisión|Can you review my code?
issue|incidencia / problema reportado|I created an issue on GitHub.
documentation|documentación|The documentation is in English.
framework|marco de trabajo|FastAPI is a Python framework.
library|biblioteca de código|We use a library for dates.
tool|herramienta|Git is a useful tool.
user|usuario|The user clicks the button.
password|contraseña|Never share your password.
log in|iniciar sesión|Log in with your email.
run into|toparse con (un problema)|I ran into a problem.
figure out|averiguar / descubrir|I figured out the solution.
work on|trabajar en|I'm working on a new project.
deadline|fecha límite|The deadline is Friday.
standup|reunión diaria corta|We have a standup at nine.
remote|remoto|I want a remote job.
skill set|conjunto de habilidades|My skill set includes Python and SQL.
`;
const PY=String.raw`
¿Qué hace print()?|Muestra un valor en pantalla.|print("Hello")|1
¿Cómo ejecutas un archivo de Python desde la terminal?|Con python seguido del nombre del archivo.|python main.py|1
¿Qué es una variable?|Un nombre que guarda un valor.|name = "Ana"|2
¿Qué tipo de dato es "hola"?|str: texto.|type("hola")  # <class 'str'>|2
¿Qué tipo de dato es 42?|int: número entero.|age = 42|2
¿Qué tipo de dato es 3.5?|float: número decimal.|price = 3.5|2
¿Qué hace input()?|Pide texto al usuario y lo devuelve como str.|name = input("Name: ")|3
¿Cómo conviertes "7" en número?|Con int().|n = int("7")|3
¿Qué hace el operador %?|Da el residuo de una división.|7 % 2  # 1|3
¿Qué diferencia hay entre / y //?|/ da un decimal; // da la división entera.|7 / 2   # 3.5\n7 // 2  # 3|3
¿Para qué sirve if?|Ejecuta código solo si la condición es verdadera.|if age >= 18:\n    print("adult")|4
¿Qué significa elif?|"else if": otra condición si la anterior fue falsa.|elif age >= 13:\n    print("teen")|4
¿Qué diferencia hay entre = y ==?|= asigna un valor; == compara dos valores.|x = 5\nx == 5  # True|4
¿Qué devuelve True and False?|False: and necesita que ambas sean verdaderas.|True and False  # False|5
¿Qué devuelve True or False?|True: or necesita que al menos una sea verdadera.|True or False  # True|5
¿Qué hace un bucle while?|Repite mientras la condición sea verdadera.|while n > 0:\n    n -= 1|6
¿Qué hace break?|Sale del bucle inmediatamente.|if done:\n    break|6
¿Qué genera range(3)?|Los números 0, 1 y 2.|for i in range(3):\n    print(i)|7
¿Cuándo usar for en vez de while?|Cuando recorres una colección o sabes cuántas veces repetir.|for name in names:\n    print(name)|7
¿Cómo creas una lista?|Con corchetes.|nums = [1, 2, 3]|8
¿Cómo agregas un elemento al final de una lista?|Con append().|nums.append(4)|8
¿Cuál es el índice del primer elemento de una lista?|0.|nums[0]|8
¿Cómo sabes cuántos elementos tiene una lista?|Con len().|len(nums)  # 3|8
¿Qué es un f-string?|Texto con valores dentro de llaves.|f"Hi {name}"|9
¿Qué hace .lower()?|Convierte el texto a minúsculas.|"HI".lower()  # "hi"|9
¿Qué es un diccionario?|Una colección de pares clave: valor.|user = {"name": "Ana", "age": 22}|10
¿Cómo lees un valor de un diccionario?|Con la clave entre corchetes, o con get().|user["name"]\nuser.get("age")|10
¿Cómo defines una función?|Con def, un nombre, parámetros y dos puntos.|def greet(name):\n    return "Hi " + name|11
¿Qué hace return?|Devuelve un valor y termina la función.|return total|11
¿Qué es un parámetro?|Una variable que recibe la función.|def add(a, b):\n    return a + b|11
¿Qué es el alcance (scope) de una variable?|Dónde existe: una variable creada dentro de una función solo existe ahí.|def f():\n    x = 1  # solo existe dentro de f|12
¿Cómo abres un archivo de forma segura?|Con with open(): el archivo se cierra solo.|with open("data.txt") as f:\n    text = f.read()|13
¿Qué modo usas para agregar texto al final de un archivo?|"a" (append). "w" escribe desde cero.|open("log.txt", "a")|13
¿Para qué sirve try / except?|Para manejar un error sin que el programa se detenga.|try:\n    n = int(text)\nexcept ValueError:\n    print("Not a number")|14
¿Qué es un traceback?|El mensaje que muestra dónde y por qué falló el programa. Se lee de abajo hacia arriba.|ValueError: invalid literal for int()|14
¿Cómo guardas datos en un archivo JSON?|Con json.dump().|import json\njson.dump(data, f)|15
¿Qué hace git commit?|Guarda una foto de tus cambios en el historial.|git commit -m "Add login"|17
¿Qué hace git status?|Muestra qué archivos cambiaron.|git status|17
¿Qué es una rama en Git?|Una línea de trabajo independiente.|git switch -c new-feature|18
¿Qué es una clase?|Un molde para crear objetos con datos y comportamiento.|class Expense:\n    def __init__(self, amount):\n        self.amount = amount|19
¿Qué es self?|El propio objeto, dentro de sus métodos.|self.amount|19
¿Qué es una prueba unitaria?|Código que comprueba que una función da el resultado esperado.|def test_add():\n    assert add(2, 3) == 5|22
¿Qué hace SELECT?|Lee datos de una tabla.|SELECT name FROM users;|26
¿Para qué sirve WHERE?|Filtra filas.|SELECT * FROM users WHERE age > 18;|26
¿Qué hace un JOIN?|Combina filas de dos tablas relacionadas.|SELECT * FROM orders\nJOIN users ON orders.user_id = users.id;|28
¿Qué es una API?|Una forma en que dos programas se comunican.|GET /users/1|34
¿Qué significa el código HTTP 404?|Recurso no encontrado.|404 Not Found|34
¿Qué hace el método POST?|Crea un recurso nuevo.|POST /expenses|35
`;
const parse=(src,deck)=>src.trim().split('\n').map((l,i)=>{const p=l.split('|');return {id:deck+(i+1),deck,f:p[0].trim(),b:(p[1]||'').trim(),x:(p[2]||'').replace(/\\n/g,'\n'),w:+(p[3]||1)}});
const BASE=[...parse(CORE,'en'),...parse(TECH,'tech'),...parse(PY,'py')];
const DECK={en:'Inglés',tech:'Inglés técnico',py:'Python'};
const DCOL={en:'var(--en)',tech:'var(--en)',py:'var(--sw)'};
