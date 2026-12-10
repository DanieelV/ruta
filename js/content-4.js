/* Ruta: lecciones y ejercicios, semanas 34 a 54 */
RUTA.add(34, {
  en: {
    b: [
      "*Tell me about yourself* es casi siempre la primera pregunta de una entrevista. Prepara una respuesta de 1 a 2 minutos con la fórmula **presente → pasado → futuro**:",
      "- **Presente**: quién eres hoy: `I'm a software engineer from Mexico. I recently graduated and I focus on backend development with Python.`",
      "- **Pasado**: formación y experiencia relevante: `I studied software engineering. During my studies, I built...`",
      "- **Proyecto**: uno concreto: `My main project is an expense tracker with Python and SQLite, and now I'm building an API for it.`",
      "- **Futuro**: por qué este puesto: `I'm looking for a junior backend role where I can learn and contribute.`",
      "No cuentes tu vida personal: enfócate en lo profesional. Practica hasta decirla sin leer, con calma."
    ],
    ex: [["I'm a software engineer from Mexico.", "Soy ingeniero de software de México."], ["I recently graduated and I focus on backend development.", "Me gradué hace poco y me enfoco en desarrollo backend."], ["During my studies, I built several projects with Python.", "Durante mis estudios hice varios proyectos con Python."], ["My main project is an expense tracker with SQLite.", "Mi proyecto principal es un registro de gastos con SQLite."], ["I'm looking for a junior backend role.", "Busco un puesto de backend junior."], ["I'm a fast learner and I enjoy solving problems.", "Aprendo rápido y disfruto resolver problemas."]],
    q: [
      ['m', "Orden recomendado:", ["futuro → pasado → presente", "presente → pasado → futuro"], 1, "Quién eres, de dónde vienes, a dónde vas."],
      ['m', "¿Qué NO incluir?", ["Tu proyecto principal", "Detalles de tu vida personal"], 1, "Mantén el foco profesional."],
      ['g', "I ___ (graduate) recently.", ["graduated"], "Pasado simple."],
      ['g', "I'm looking ___ a junior role.", ["for"], "look for = buscar."],
      ['m', '"I focus on backend" significa...', ["me enfoco en backend", "evito el backend"], 0, "focus on = enfocarse en."]
    ],
    talk: [["Tell me about yourself.", "I'm a software engineer from Mexico. I graduated in 2026 and I focus on backend development with Python and SQL. My main project is an expense tracker, and now I'm building an API for it. I'm looking for a junior backend role."], ["Why did you choose software engineering?", "Because I like solving problems and building useful things."]]
  },
  sw: {
    b: [
      "Cuando abres una página o una app pide datos, hay un **cliente** (navegador, app) y un **servidor**. Se comunican con **HTTP**.",
      "Una **petición** (request) tiene:",
      "- **Método**: qué quieres hacer: `GET` (leer), `POST` (crear), `PUT` / `PATCH` (modificar), `DELETE` (borrar)",
      "- **URL**: a qué recurso: `https://api.ejemplo.com/gastos/5`",
      "- **Headers**: información extra (tipo de contenido, autenticación)",
      "- **Body** (cuerpo): datos que envías, normalmente en JSON (en POST y PUT)",
      "Una **respuesta** (response) trae un **código de estado** y un body:",
      "- **2xx** éxito: 200 OK, 201 Created, 204 No Content",
      "- **4xx** error del cliente: 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 datos inválidos",
      "- **5xx** error del servidor: 500 Internal Server Error",
      "HTTP **no tiene memoria** (stateless): cada petición es independiente.",
      "Abre las herramientas de desarrollador del navegador (F12 → Network) y mira las peticiones de cualquier página."
    ],
    c: 'from urllib.parse import urlparse, parse_qs\n\nurl = urlparse("https://api.ejemplo.com/gastos/5?mes=enero&limite=10")\nprint("Servidor:", url.netloc)\nprint("Ruta:", url.path)\nprint("Parámetros:", parse_qs(url.query))',
    q: [
      ['m', "¿Qué método se usa para leer datos?", ["POST", "GET", "DELETE"], 1, "GET = obtener."],
      ['m', "¿Qué significa 404?", ["Éxito", "No encontrado", "Error del servidor"], 1, "Not Found."],
      ['m', "¿Qué significa 201?", ["Creado", "No autorizado", "Prohibido"], 0, "Created: respuesta típica de un POST."],
      ['m', "Los códigos 5xx indican...", ["error del cliente", "error del servidor", "éxito"], 1, "Algo falló en el servidor."],
      ['m', "¿Dónde van los datos de un POST?", ["En el body", "En el código de estado"], 0, "Normalmente como JSON."],
      ['m', '"Stateless" significa...', ["cada petición es independiente", "el servidor está apagado"], 0, "El servidor no recuerda peticiones anteriores."]
    ]
  }
});

RUTA.add(35, {
  en: {
    b: [
      "Cómo hablar de tu formación (*education*) y tus habilidades (*skills*) en entrevistas y en tu CV:",
      "- `I have a degree in Software Engineering.` · `I graduated in 2026.` · `My final project was...`",
      "- **Hard skills** (técnicas): `I'm comfortable with Python and SQL.` `I have basic knowledge of Docker.` `I'm familiar with Git.`",
      "- **Soft skills**: `I'm a team player.` `I communicate clearly.` `I learn quickly.` `I'm organized.`",
      "Niveles honestos, de más a menos: **advanced** / **comfortable with** / **familiar with** / **basic knowledge of** / **currently learning**.",
      "Da **evidencia**: no solo `I'm a fast learner`, sino `I learned SQL in two months and used it in my project.`"
    ],
    ex: [["I have a degree in Software Engineering.", "Tengo título en Ingeniería en Software."], ["I'm comfortable with Python and SQL.", "Manejo con soltura Python y SQL."], ["I'm familiar with Git and GitHub.", "Conozco Git y GitHub."], ["I'm currently learning FastAPI.", "Actualmente estoy aprendiendo FastAPI."], ["I learned SQL in two months and used it in my project.", "Aprendí SQL en dos meses y lo usé en mi proyecto."], ["I'm a team player and I communicate clearly.", "Trabajo bien en equipo y me comunico con claridad."]],
    q: [
      ['m', `"I'm familiar with Docker" indica...`, ["dominio experto", "que lo conoces y lo has usado un poco", "que no lo conoces"], 1, "familiar with = lo conoces."],
      ['m', "Un ejemplo de soft skill:", ["SQL", "Teamwork", "Python"], 1, "Habilidades personales."],
      ['g', "I have a degree ___ Software Engineering.", ["in"], "a degree in..."],
      ['m', "Mejor forma de demostrar una habilidad:", ['Decir "I am the best"', "Dar un ejemplo concreto"], 1, "Evidencia > adjetivos."],
      ['g', "I'm currently ___ FastAPI. (aprendiendo)", ["learning"], "Presente continuo."]
    ],
    talk: [["What are your technical skills?", "I'm comfortable with Python, SQL and Git. I'm currently learning FastAPI."], ["What are your strengths?", "I learn quickly and I am very organized. For example, I followed a one-year study plan."]]
  },
  sw: {
    b: [
      "Una **API** permite que dos programas se comuniquen. Una **API REST** usa HTTP y organiza todo en **recursos** con URLs:",
      "- `GET /gastos` → lista de gastos · `GET /gastos/5` → el gasto con id 5",
      "- `POST /gastos` → crea un gasto (los datos van en el body, en JSON)",
      "- `PUT /gastos/5` → reemplaza el gasto 5 · `PATCH /gastos/5` → modifica una parte",
      "- `DELETE /gastos/5` → borra el gasto 5",
      "Buen diseño: sustantivos en plural (`/gastos`, no `/obtenerGastos`), el método dice la acción, y códigos de estado correctos (201 al crear, 404 si no existe).",
      "**JSON** es el formato de intercambio: objetos `{}` con claves entre comillas dobles, listas `[]`, números, `true` / `false` y `null`.",
      "Filtros con **query parameters**: `GET /gastos?categoria=comida&limite=10`."
    ],
    c: 'import json\n\nrespuesta = \'{"id": 5, "concepto": "café", "monto": 35.5, "pagado": true, "nota": null}\'\ngasto = json.loads(respuesta)\nprint(gasto["concepto"], gasto["pagado"], gasto["nota"])\nnuevo = {"concepto": "metro", "monto": 10}\nprint(json.dumps(nuevo))',
    q: [
      ['m', "Crear un gasto nuevo:", ["GET /gastos", "POST /gastos", "DELETE /gastos"], 1, "POST crea."],
      ['m', "Obtener el gasto 7:", ["GET /gastos/7", "POST /gastos/7"], 0, "GET lee."],
      ['m', "Mejor URL REST:", ["/obtenerGastos", "/gastos"], 1, "Sustantivos; el método dice la acción."],
      ['m', "En JSON, true se convierte en Python a...", ['"true"', "True", "1"], 1, "json.loads lo traduce."],
      ['m', '¿Qué es "?categoria=comida"?', ["Un query parameter (filtro)", "Un header"], 0, "Va después de ?."]
    ],
    task: { p: "Escribe filtrar(json_texto, categoria), que reciba un texto JSON con una lista de gastos y devuelva la lista de conceptos de esa categoría.", s: "import json\n\ndef filtrar(json_texto, categoria):\n    pass\n", test: 'datos = \'[{"concepto": "tacos", "categoria": "comida"}, {"concepto": "cine", "categoria": "ocio"}, {"concepto": "pan", "categoria": "comida"}]\'\nassert filtrar(datos, "comida") == ["tacos", "pan"], "Debe devolver tacos y pan"\nassert filtrar(datos, "casa") == [], "Sin resultados devuelve []"' }
  }
});

RUTA.add(36, {
  en: {
    b: [
      "Esta semana lees el tutorial oficial de FastAPI (fastapi.tiangolo.com) **en inglés**. Está muy bien escrito y es ideal para practicar.",
      "Vocabulario que vas a encontrar:",
      "- **path operation**: una ruta con su método (`@app.get(\"/items\")`)",
      "- **path parameter**: parte variable de la URL (`/items/{item_id}`)",
      "- **query parameter**: lo que va después de `?` (`?skip=0&limit=10`)",
      "- **request body**: datos que envía el cliente · **response model**: forma de la respuesta",
      "- **type hints**: anotaciones de tipo (`item_id: int`) · **validation**: validación",
      "- **dependency injection**: inyección de dependencias",
      "Estrategia: lee una sección, ejecuta el ejemplo en tu PC y escribe en tu diario un resumen de 3 oraciones en inglés."
    ],
    ex: [["FastAPI is a modern web framework for building APIs with Python.", "FastAPI es un framework web moderno para crear APIs con Python."], ["Declare the path parameter with a type.", "Declara el parámetro de ruta con un tipo."], ["The request body is validated automatically.", "El cuerpo de la petición se valida automáticamente."], ["Run the server with the following command.", "Ejecuta el servidor con el siguiente comando."], ["Open your browser at the docs URL.", "Abre tu navegador en la URL de la documentación."], ["You will see the automatic interactive documentation.", "Verás la documentación interactiva automática."]],
    q: [
      ['m', '"Path parameter" es...', ["parte variable de la URL", "un header", "un archivo"], 0, "/items/{item_id}"],
      ['m', '"Request body" es...', ["los datos que envía el cliente", "el código de estado"], 0, "body = cuerpo."],
      ['m', '"Type hints" son...', ["anotaciones de tipo", "pistas para un examen"], 0, "item_id: int"],
      ['m', '"The body is validated automatically" significa...', ["El body se valida automáticamente", "El body se borra"], 0, "Pasiva presente."],
      ['m', 'En "/items/{item_id}", item_id es...', ["un query parameter", "un path parameter"], 1, "Está dentro de la ruta."]
    ],
    talk: [["What is FastAPI?", "FastAPI is a Python framework to build APIs. It is fast and it validates data automatically."], ["What did you read this week?", "I read the first part of the FastAPI tutorial in English."]]
  },
  sw: {
    b: [
      "**FastAPI** es un framework de Python para crear APIs rápido. Instálalo en un entorno virtual: `pip install \"fastapi[standard]\"`.",
      "```",
      "from fastapi import FastAPI",
      "",
      "app = FastAPI()",
      "",
      "@app.get(\"/\")",
      "def inicio():",
      "    return {\"mensaje\": \"Hola\"}",
      "",
      "@app.get(\"/gastos/{gasto_id}\")",
      "def leer_gasto(gasto_id: int):",
      "    return {\"id\": gasto_id}",
      "```",
      "- Ejecuta con `fastapi dev main.py` y abre `http://127.0.0.1:8000`",
      "- `@app.get(\"/ruta\")` es un **decorador**: conecta la URL y el método con tu función",
      "- Lo que devuelves (diccionario, lista) se convierte en JSON automáticamente",
      "- `gasto_id: int` valida el tipo: si mandas texto, responde 422",
      "- Documentación automática en `/docs`: puedes probar tu API desde el navegador",
      "FastAPI no corre dentro de esta app: practica en tu PC con VS Code."
    ],
    q: [
      ['m', '¿Qué hace @app.get("/gastos")?', ["Conecta GET /gastos con la función de abajo", "Borra los gastos"], 0, "Es un decorador de ruta."],
      ['m', "¿En qué formato responde FastAPI si devuelves un diccionario?", ["XML", "JSON", "HTML"], 1, "Conversión automática."],
      ['m', "¿Dónde está la documentación automática?", ["/docs", "/help", "/readme"], 0, "Swagger UI en /docs."],
      ['m', 'Si gasto_id: int y mandas "abc", la respuesta es...', ["200", "422 (datos inválidos)", "500"], 1, "Validación automática."],
      ['m', "¿Con qué comando corres el servidor en desarrollo?", ["python run", "fastapi dev main.py", "pip start"], 1, "dev recarga al guardar."]
    ]
  }
});

RUTA.add(37, {
  en: {
    b: [
      "Para explicar un proyecto con impacto usa **problema → solución → resultado**:",
      "- **Problem**: `Many students don't know where their money goes.`",
      "- **Solution**: `I built an API that stores expenses and returns reports by category.`",
      "- **Tech**: `I used FastAPI, SQLite and pytest.`",
      "- **Result**, con datos si puedes: `It has 15 endpoints and 40 tests.` `I use it every day.`",
      "Verbos de acción para CV y entrevistas: **built, designed, implemented, improved, reduced, automated, tested, deployed**.",
      "Habla en primera persona aunque haya sido en equipo, pero con honestidad: `I was responsible for the database.`"
    ],
    ex: [["Many students don't know where their money goes.", "Muchos estudiantes no saben en qué se les va el dinero."], ["I built an API that stores expenses.", "Construí una API que guarda gastos."], ["I designed the database and implemented the endpoints.", "Diseñé la base de datos e implementé los endpoints."], ["I wrote tests for every endpoint.", "Escribí pruebas para cada endpoint."], ["I was responsible for the backend.", "Fui responsable del backend."], ["As a result, I use it every day.", "Como resultado, la uso todos los días."]],
    q: [
      ['m', "Orden recomendado:", ["resultado → problema → solución", "problema → solución → resultado"], 1, "Cuenta la historia en orden."],
      ['g', "I ___ (design) the database.", ["designed"], "Regular: -ed."],
      ['m', "Verbo de acción para un CV:", ["did", "implemented", "was"], 1, "Específico y fuerte."],
      ['m', '"I was responsible for..." sirve para...', ["decir de qué parte te encargaste", "culpar a otros"], 0, "Deja claro tu rol."],
      ['g', "I ___ (write) tests for the API.", ["wrote"], "write → wrote."]
    ],
    talk: [["Tell me about a project you are proud of.", "I built an expense API. The problem was tracking money. I used FastAPI and SQLite, and now I use it every day."], ["What was your role in the project?", "I did everything: the database, the endpoints and the tests."]]
  },
  sw: {
    b: [
      "**Pydantic** define la forma de tus datos con clases y los valida automáticamente:",
      "```",
      "from pydantic import BaseModel, Field",
      "",
      "class GastoNuevo(BaseModel):",
      "    concepto: str",
      "    monto: float = Field(gt=0)",
      "    categoria: str = \"general\"",
      "",
      "@app.post(\"/gastos\", status_code=201)",
      "def crear_gasto(gasto: GastoNuevo):",
      "    return {\"concepto\": gasto.concepto, \"monto\": gasto.monto}",
      "```",
      "- Si falta un campo obligatorio o el tipo no coincide, FastAPI responde **422** con el detalle del error.",
      "- `categoria: str = \"general\"` es opcional, con valor por defecto.",
      "- `Field(gt=0)` agrega restricciones: mayor que 0.",
      "- **Query parameters**: parámetros de la función que no están en la ruta: `def listar(limite: int = 10):` → `/gastos?limite=5`.",
      "- `response_model=` define qué campos se devuelven (para no filtrar datos privados)."
    ],
    q: [
      ['m', "¿Qué responde FastAPI si falta un campo obligatorio?", ["200", "422", "404"], 1, "Unprocessable Entity."],
      ['m', 'En categoria: str = "general", categoria es...', ["obligatoria", "opcional, con valor por defecto"], 1, "Tiene un valor por defecto."],
      ['m', "Field(gt=0) significa...", ["mayor que 0", "igual a 0", "menor que 0"], 0, "gt = greater than."],
      ['m', "En def listar(limite: int = 10), limite es...", ["un path parameter", "un query parameter"], 1, "No aparece en la ruta."],
      ['m', "¿Para qué sirve response_model?", ["Definir qué campos se devuelven", "Crear la base de datos"], 0, "Filtra y documenta la respuesta."]
    ],
    task: { p: 'Sin FastAPI, simula la validación: escribe validar_gasto(datos), que reciba un diccionario y devuelva una lista de errores:\n- "concepto es obligatorio" si falta concepto\n- "monto debe ser mayor a 0" si monto falta o es menor o igual a 0\nSi todo está bien, devuelve [].', s: "def validar_gasto(datos):\n    errores = []\n    # tu código\n    return errores\n", test: 'assert validar_gasto({"concepto": "café", "monto": 35}) == [], "Datos válidos: []"\nassert validar_gasto({"monto": 35}) == ["concepto es obligatorio"], "Falta concepto"\nassert validar_gasto({"concepto": "x", "monto": 0}) == ["monto debe ser mayor a 0"], "Monto 0 no es válido"\nassert len(validar_gasto({})) == 2, "Sin datos: 2 errores"' }
  }
});

RUTA.add(38, {
  en: {
    b: [
      "**What are your strengths?** Elige 2 o 3 y da un ejemplo de cada una:",
      "- `I'm persistent. When I don't understand something, I keep trying until I do.`",
      "- `I'm organized. I followed a one-year study plan and completed it.`",
      "**What is your greatest weakness?** Di una debilidad **real pero no crítica**, y qué haces para mejorarla:",
      "- `My English is not fluent yet, so I practice every day.`",
      "- `Sometimes I spend too much time on details. Now I set time limits for each task.`",
      "Evita clichés como *I'm a perfectionist* sin un ejemplo.",
      "Estructura: debilidad → impacto → acción concreta → progreso."
    ],
    ex: [["I'm persistent and I don't give up easily.", "Soy persistente y no me rindo fácilmente."], ["For example, I learned SQL on my own.", "Por ejemplo, aprendí SQL por mi cuenta."], ["My English is not fluent yet.", "Mi inglés todavía no es fluido."], ["I practice every day to improve it.", "Practico todos los días para mejorarlo."], ["Sometimes I spend too much time on details.", "A veces dedico demasiado tiempo a los detalles."], ["Now I set time limits for each task.", "Ahora pongo límites de tiempo a cada tarea."]],
    q: [
      ['m', "Buena respuesta sobre debilidades:", ["I don't have weaknesses.", "Una real, no crítica, con lo que haces para mejorar"], 1, "Muestra autoconocimiento."],
      ['m', "Cada fortaleza debe ir con...", ["un ejemplo", "una broma"], 0, "Evidencia."],
      ['g', "I don't give ___ easily. (rendirse)", ["up"], "give up = rendirse."],
      ['m', '"Persistent" significa...', ["persistente", "perezoso"], 0, "Que no se rinde."],
      ['g', "I practice every day to ___ my English. (mejorar)", ["improve"], "improve = mejorar."]
    ],
    talk: [["What are your strengths?", "I'm persistent and organized. For example, I studied every day for a year to learn Python and English."], ["What is your greatest weakness?", "My English is not fluent yet. I practice every day and I'm improving."]]
  },
  sw: {
    b: [
      "Conecta tu API con la base de datos que ya tienes:",
      "- Reutiliza tu `RepositorioGastos` de la Fase 3",
      "- Abre una conexión por petición usando una **dependencia**:",
      "```",
      "def get_db():",
      "    con = sqlite3.connect(\"gastos.db\")",
      "    con.row_factory = sqlite3.Row",
      "    try:",
      "        yield con",
      "    finally:",
      "        con.close()",
      "",
      "@app.get(\"/gastos\")",
      "def listar(con = Depends(get_db)):",
      "    filas = con.execute(\"SELECT * FROM gastos\").fetchall()",
      "    return [dict(f) for f in filas]",
      "```",
      "- `Depends(get_db)` le pasa la conexión a cada endpoint y la cierra al terminar.",
      "- Si un gasto no existe: `raise HTTPException(status_code=404, detail=\"Gasto no encontrado\")`.",
      "- Alternativa popular: un **ORM** como SQLModel o SQLAlchemy (trabajas con clases en vez de SQL). Aprende primero el SQL directo."
    ],
    q: [
      ['m', "¿Qué hace Depends(get_db)?", ["Le pasa la conexión a la función del endpoint", "Borra la base"], 0, "Inyección de dependencias."],
      ['m', "Si el gasto no existe, respondes...", ["200 con null", "404 con HTTPException"], 1, "El código correcto ayuda al cliente."],
      ['m', "¿Qué es un ORM?", ["Una forma de trabajar con la base usando clases", "Un tipo de servidor"], 0, "Object-Relational Mapping."],
      ['m', "¿Por qué el finally con con.close()?", ["Para cerrar la conexión aunque haya errores", "Para hacer commit"], 0, "finally siempre se ejecuta."],
      ['m', "dict(fila) con sqlite3.Row sirve para...", ["convertir la fila en diccionario (y luego en JSON)", "borrar la fila"], 0, "FastAPI sabe convertir diccionarios."]
    ]
  }
});

RUTA.add(39, {
  en: {
    b: [
      "Para preguntas de comportamiento (*Tell me about a time when...*) usa **STAR**:",
      "- **S**ituation: el contexto: `In my final project, our team had two weeks left.`",
      "- **T**ask: tu responsabilidad: `I was responsible for the database.`",
      "- **A**ction: lo que **tú** hiciste (la parte más larga): `I organized daily meetings and I wrote a script to test the data.`",
      "- **R**esult: el resultado, con números si puedes: `We finished on time and got the highest grade.`",
      "Preguntas típicas: *a time you solved a difficult problem*, *a conflict with a teammate*, *a mistake you made*, *when you learned something quickly*.",
      "Prepara 3 historias STAR de la escuela o tus proyectos: se adaptan a muchas preguntas."
    ],
    ex: [["In my final project, we had a very short deadline.", "En mi proyecto final teníamos una fecha límite muy corta."], ["I was responsible for the database.", "Yo era responsable de la base de datos."], ["I organized short daily meetings.", "Organicé reuniones diarias cortas."], ["As a result, we finished on time.", "Como resultado, terminamos a tiempo."], ["I made a mistake, but I fixed it quickly.", "Cometí un error, pero lo corregí rápido."], ["I learned to ask for help earlier.", "Aprendí a pedir ayuda antes."]],
    q: [
      ['m', "¿Qué significa la A de STAR?", ["Answer", "Action", "Ability"], 1, "Lo que tú hiciste."],
      ['m', "¿Qué parte debe ser la más detallada?", ["Situation", "Action"], 1, "Ahí se ve tu aporte."],
      ['m', '"Tell me about a time when..." pide...', ["una historia real", "tu definición de algo"], 0, "Una experiencia concreta."],
      ['m', "En la parte Result conviene...", ["dar números o resultados concretos", "repetir la situación"], 0, "Cierra con impacto."],
      ['g', "I was responsible ___ the tests.", ["for"], "responsible for."]
    ],
    talk: [["Tell me about a time you solved a difficult problem.", "In my project, the app was very slow. I found that a query had no index. I added one, and the app became much faster."], ["Tell me about a mistake you made.", "I deleted a file without a backup. I recovered it with Git. Now I commit every day."]]
  },
  sw: {
    b: [
      "**CRUD** = Create, Read, Update, Delete: las 4 operaciones básicas de casi cualquier API.",
      "- **Create**: `POST /gastos` → 201 con el gasto creado",
      "- **Read**: `GET /gastos` (lista) y `GET /gastos/{id}` (uno) → 200, o 404 si no existe",
      "- **Update**: `PUT /gastos/{id}` (todo) o `PATCH /gastos/{id}` (una parte) → 200, o 404",
      "- **Delete**: `DELETE /gastos/{id}` → 204 sin contenido, o 404",
      "Buenas prácticas:",
      "- Modelos separados: `GastoNuevo` (lo que llega) y `Gasto` (lo que respondes, con `id`)",
      "- **Paginación** en listas: `?skip=0&limit=20`",
      "- Filtros: `?categoria=comida`",
      "- Mensajes de error claros en `detail`",
      "Prueba cada endpoint desde `/docs` y luego con pruebas automáticas."
    ],
    q: [
      ['m', "¿Qué significa CRUD?", ["Create, Read, Update, Delete", "Copy, Run, Upload, Download"], 0, "Las 4 operaciones básicas."],
      ['m', "Código al borrar con éxito sin devolver contenido:", ["200", "201", "204"], 2, "204 No Content."],
      ['m', "PATCH sirve para...", ["modificar solo una parte", "reemplazar todo", "borrar"], 0, "PUT reemplaza todo."],
      ['m', '"?skip=0&limit=20" sirve para...', ["paginar", "autenticar"], 0, "Trae los resultados por partes."],
      ['m', "Si piden GET /gastos/999 y no existe:", ["404", "500", "201"], 0, "Not Found."]
    ],
    task: { p: "Simula un CRUD en memoria. Completa la clase Almacen:\n- crear(datos): asigna ids 1, 2, 3... y devuelve el id\n- leer(id): devuelve los datos, o None si no existe\n- borrar(id): devuelve True si existía y False si no", s: "class Almacen:\n    def __init__(self):\n        self.datos = {}\n        self.siguiente_id = 1\n\n    def crear(self, datos):\n        pass\n\n    def leer(self, id):\n        pass\n\n    def borrar(self, id):\n        pass\n", test: 'a = Almacen()\nassert a.crear({"concepto": "café"}) == 1, "El primer id debe ser 1"\nassert a.crear({"concepto": "pan"}) == 2, "El segundo id debe ser 2"\nassert a.leer(1) == {"concepto": "café"}, "leer(1) debe devolver el café"\nassert a.leer(99) is None, "leer un id inexistente devuelve None"\nassert a.borrar(1) == True, "borrar(1) devuelve True"\nassert a.borrar(1) == False, "borrar(1) otra vez devuelve False"' }
  }
});

RUTA.add(40, {
  en: {
    b: [
      "En reuniones y entrevistas es normal no entender algo. Pedir aclaraciones es profesional, no una debilidad.",
      "- `Sorry, could you repeat that, please?` · `Could you speak a bit more slowly?`",
      "- `Sorry, I didn't catch that.` (no lo alcancé a oír)",
      "- `What do you mean by...?` · `Could you give me an example?`",
      "- **Confirmar** que entendiste: `So, if I understand correctly, you want...` · `Just to confirm, the deadline is Friday?`",
      "- **Ganar tiempo** para pensar: `That's a good question. Let me think for a second.`",
      "- Si no sabes algo: `I'm not sure, but I think...` / `I haven't used it, but I would...`"
    ],
    ex: [["Sorry, I didn't catch that.", "Perdón, no lo alcancé a oír."], ["Could you give me an example?", "¿Me podrías dar un ejemplo?"], ["So, if I understand correctly, you need an API.", "Entonces, si entiendo bien, necesitas una API."], ["Just to confirm, the deadline is Friday?", "Solo para confirmar, ¿la fecha límite es el viernes?"], ["That's a good question. Let me think for a second.", "Buena pregunta. Déjame pensar un segundo."], ["I haven't used it, but I would read the documentation first.", "No lo he usado, pero primero leería la documentación."]],
    q: [
      ['m', `"I didn't catch that" significa...`, ["No lo atrapé", "No lo alcancé a oír o entender"], 1, "catch = captar."],
      ['m', "Para confirmar lo que entendiste:", ["If I understand correctly...", "I understand everything."], 0, "Repite con tus palabras."],
      ['m', "Para ganar tiempo:", ["Next question.", "Let me think for a second."], 1, "Pensar está bien."],
      ['g', "Could you give me an ___? (ejemplo)", ["example"], "example."],
      ['m', "Si no sabes una respuesta en una entrevista:", ["Inventar algo", "Decir qué harías para averiguarlo"], 1, "La honestidad suma."]
    ],
    talk: [["(No entendiste la pregunta) What is your experience with microservices?", "Sorry, could you repeat the question, please? I haven't worked with microservices, but I know the basic idea."], ["How do you confirm a task with your boss?", "I say: Just to confirm, you need the report by Friday, right?"]]
  },
  sw: {
    b: [
      "**Autenticación**: comprobar quién eres (login). **Autorización**: qué puedes hacer.",
      "Reglas de oro:",
      "- **Nunca** guardes contraseñas en texto plano: guarda un **hash** con sal, usando una librería especializada (bcrypt o argon2).",
      "- Al hacer login, calculas el hash de lo que escribió el usuario y lo comparas con el guardado.",
      "- Tras el login, el servidor entrega un **token** (por ejemplo, un **JWT**). El cliente lo manda en cada petición en el header `Authorization: Bearer <token>`.",
      "- Los tokens **expiran**. Las claves secretas van en variables de entorno (`.env`), nunca en el código ni en GitHub.",
      "- Usa siempre **HTTPS** en producción.",
      "Códigos: **401** (no autenticado: falta el token o no es válido) y **403** (autenticado, pero sin permiso).",
      "FastAPI tiene un tutorial completo de *Security* con OAuth2 y JWT: léelo en inglés."
    ],
    c: 'import hashlib\nimport os\n\ndef hash_password(password, salt=None):\n    salt = salt or os.urandom(16)\n    h = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)\n    return salt, h\n\nsalt, guardado = hash_password("secreto123")\n_, intento = hash_password("secreto123", salt)\nprint("Contraseña correcta:", intento == guardado)\n_, intento2 = hash_password("otra", salt)\nprint("Contraseña incorrecta:", intento2 == guardado)',
    q: [
      ['m', "¿Cómo se guardan las contraseñas?", ["En texto plano", "Como hash con sal", "En base64"], 1, "base64 no protege nada."],
      ['m', '¿Qué código significa "no autenticado"?', ["401", "403", "404"], 0, "Unauthorized."],
      ['m', '¿Qué código significa "sin permiso"?', ["401", "403"], 1, "Forbidden."],
      ['m', "¿Dónde va la clave secreta del servidor?", ["En el código", "En variables de entorno (.env)"], 1, "Y .env en .gitignore."],
      ['m', "¿Cómo manda el cliente el token?", ["Authorization: Bearer <token>", "En la URL, siempre"], 0, "En un header."]
    ]
  }
});

RUTA.add(41, {
  en: {
    b: [
      "La **voz pasiva** pone el foco en la acción o el resultado, no en quién lo hizo. Es muy común en textos técnicos: **be + participio**.",
      "- Presente: `The data **is stored** in a database.` `Tests **are run** automatically.`",
      "- Pasado: `The bug **was fixed** yesterday.` `The new version **was deployed** on Friday.`",
      "- Presente perfecto: `The feature **has been released**.`",
      "- Futuro: `The report **will be sent** tomorrow.`",
      "Para decir quién lo hizo: **by**: `The API was designed by our team.`",
      "Úsala para describir sistemas: `Passwords are hashed.` `Requests are validated.` `Errors are logged.`"
    ],
    ex: [["The data is stored in a SQLite database.", "Los datos se guardan en una base SQLite."], ["The bug was fixed yesterday.", "El error se corrigió ayer."], ["The new version was deployed on Friday.", "La nueva versión se desplegó el viernes."], ["Passwords are hashed before they are saved.", "Las contraseñas se convierten en hash antes de guardarse."], ["The feature has been released.", "La funcionalidad ya se publicó."], ["The tests are run automatically.", "Las pruebas se ejecutan automáticamente."]],
    q: [
      ['g', "The bug ___ fixed yesterday.", ["was"], "Pasado: was + participio."],
      ['g', "Tests ___ run automatically. (presente)", ["are"], "are + participio."],
      ['g', "The data is ___ (store) in a database.", ["stored"], "Participio: stored."],
      ['m', "Pasiva correcta:", ["The app was deploy yesterday.", "The app was deployed yesterday."], 1, "be + participio."],
      ['m', "Para decir quién lo hizo en pasiva usas...", ["by", "for", "of"], 0, "by our team."]
    ],
    talk: [["How is the data stored in your app?", "The data is stored in SQLite, and passwords are hashed."], ["What was done in your last sprint?", "Two bugs were fixed and a new endpoint was added."]]
  },
  sw: {
    b: [
      "FastAPI trae un **TestClient** para probar tu API sin levantar el servidor:",
      "```",
      "from fastapi.testclient import TestClient",
      "from main import app",
      "",
      "client = TestClient(app)",
      "",
      "def test_crear_gasto():",
      "    r = client.post(\"/gastos\", json={\"concepto\": \"café\", \"monto\": 35})",
      "    assert r.status_code == 201",
      "    assert r.json()[\"concepto\"] == \"café\"",
      "",
      "def test_gasto_inexistente():",
      "    assert client.get(\"/gastos/999\").status_code == 404",
      "```",
      "Qué probar en cada endpoint: el caso feliz, datos inválidos (**422**), recurso inexistente (**404**) y sin token (**401**).",
      "Usa una base de datos de prueba separada (`:memory:` o un archivo temporal) con `app.dependency_overrides`.",
      "Corre `pytest` antes de cada commit. Más adelante lo automatizarás con GitHub Actions."
    ],
    q: [
      ['m', "¿Qué permite TestClient?", ["Probar la API sin levantar el servidor", "Desplegar la API"], 0, "Simula peticiones."],
      ['m', "Si mandas el monto como texto, esperas...", ["201", "422"], 1, "Datos inválidos."],
      ['m', "¿Qué devuelve r.json()?", ["El cuerpo de la respuesta como datos de Python", "El código de estado"], 0, "r.status_code es el código."],
      ['m', "¿Por qué usar una base de prueba?", ["Para no ensuciar los datos reales", "Porque es más lenta"], 0, "Pruebas aisladas."],
      ['m', "Herramienta para correr las pruebas en cada push:", ["GitHub Actions", "Docker Hub"], 0, "Integración continua."]
    ],
    task: { p: 'Escribe revisar_respuesta(status, body), que devuelva:\n- "ok" si status es 201 y body tiene la clave "id"\n- "sin id" si status es 201 pero falta "id"\n- "error <status>" en cualquier otro caso (por ejemplo "error 422")', s: "def revisar_respuesta(status, body):\n    pass\n", test: 'assert revisar_respuesta(201, {"id": 1}) == "ok", "201 con id debe dar ok"\nassert revisar_respuesta(201, {}) == "sin id", "201 sin id debe dar sin id"\nassert revisar_respuesta(422, {}) == "error 422", "422 debe dar error 422"' }
  }
});

RUTA.add(42, {
  en: {
    b: [
      "En equipos remotos casi todo se escribe. Plantillas que funcionan:",
      "**Commits** (imperativo, unos 50 caracteres): `Add pagination to expenses endpoint` · `Fix 500 error when amount is null` · `Update README with setup steps`.",
      "**Issue de un bug**:",
      "- **Title**: `Login fails with valid credentials`",
      "- **Steps to reproduce**: 1. Go to... 2. Click... 3. See error",
      "- **Expected behavior** (lo que debería pasar) / **Actual behavior** (lo que pasa)",
      "- **Environment**: versión, sistema operativo, navegador",
      "**Pull request**: `This PR adds... It also fixes #12. How to test: ...`",
      "Verbos útiles: add, remove, fix, update, refactor (reorganizar sin cambiar el comportamiento), rename, improve."
    ],
    ex: [["Add pagination to the expenses endpoint.", "Agrega paginación al endpoint de gastos."], ["Fix crash when the amount is empty.", "Corrige el error cuando el monto está vacío."], ["Steps to reproduce the bug.", "Pasos para reproducir el error."], ["Expected behavior: the user logs in.", "Comportamiento esperado: el usuario inicia sesión."], ["This PR adds tests for the login.", "Este PR agrega pruebas para el login."], ["Refactor the database module.", "Reorganiza el módulo de base de datos."]],
    q: [
      ['m', "Mejor mensaje de commit:", ["Fixed stuff", "Fix crash when amount is empty"], 1, "Específico y en imperativo."],
      ['m', '"Steps to reproduce" son...', ["pasos para reproducir el error", "pasos para instalar"], 0, "Para que otro vea el bug."],
      ['m', '"Refactor" significa...', ["reorganizar el código sin cambiar lo que hace", "agregar funciones nuevas"], 0, "Mejora interna."],
      ['m', '"Expected behavior" es...', ["lo que debería pasar", "lo que pasa"], 0, "Actual behavior es lo que pasa."],
      ['m', "Los commits se escriben en...", ["imperativo (Add, Fix)", "pasado continuo"], 0, "Como una orden."]
    ],
    talk: [["How do you report a bug?", "I write the steps to reproduce it, the expected behavior and the actual behavior."], ["What did you commit today?", "I committed a fix for the login error and added tests."]]
  },
  sw: {
    b: [
      "Proyecto final de portafolio: el **backend de tu propia app Ruta**, para guardar tu progreso en un servidor.",
      "Esta semana **diseñas** antes de programar:",
      "- **Recursos**: `usuarios`, `dias` (bloques cumplidos), `tarjetas` (estado de repaso), `diario`",
      "- **Endpoints** (ejemplo): `POST /auth/registro`, `POST /auth/login`, `GET /progreso`, `PUT /dias/{fecha}`, `GET /tarjetas/pendientes`, `POST /tarjetas/{id}/repaso`",
      "- **Tablas** con sus columnas y relaciones (todo pertenece a un usuario)",
      "- **Respuestas** de ejemplo en JSON",
      "Escribe el diseño en un archivo `DESIGN.md` en inglés. Revisa: ¿nombres en plural?, ¿códigos de estado correctos?, ¿qué pasa si el recurso no existe?",
      "Buenas prácticas: versión en la URL (`/v1/...`), respuestas consistentes y errores con `detail`."
    ],
    q: [
      ['m', "¿Qué se hace primero en un proyecto?", ["Diseñar recursos, endpoints y tablas", "Desplegar"], 0, "Diseñar ahorra rehacer."],
      ['m', "Endpoint para registrar el repaso de una tarjeta:", ["POST /tarjetas/{id}/repaso", "GET /repasarTarjeta"], 0, "Recurso + acción con POST."],
      ['m', "¿Por qué poner /v1/ en la URL?", ["Para poder cambiar la API sin romper clientes viejos", "Porque se ve mejor"], 0, "Versionado."],
      ['m', "Todos los datos deben pertenecer a...", ["un usuario (usuario_id)", "nadie"], 0, "Cada quien ve lo suyo."],
      ['m', "¿Dónde documentas el diseño?", ["En DESIGN.md", "En un comentario borrado"], 0, "En el repositorio."]
    ]
  }
});

RUTA.add(43, {
  en: {
    b: [
      "Primer simulacro completo. Practica en **Practicar → Hablar**: escucha cada pregunta, respóndela en voz alta (1 minuto) y compara con la respuesta modelo.",
      "Preguntas típicas de una entrevista junior:",
      "- Tell me about yourself.",
      "- Why do you want to work here? (investiga la empresa antes)",
      "- Tell me about a project you worked on.",
      "- What are your strengths and weaknesses?",
      "- Where do you see yourself in five years?",
      "- Do you have any questions for us?",
      "Grábate y escúchate: ¿hablas claro?, ¿usas pasado para lo que hiciste?, ¿das ejemplos?",
      "Si alguien de confianza habla inglés, pídele que te haga las preguntas."
    ],
    ex: [["Why do you want to work here?", "¿Por qué quieres trabajar aquí?"], ["I like your product and your focus on quality.", "Me gusta su producto y su enfoque en la calidad."], ["Where do you see yourself in five years?", "¿Dónde te ves en cinco años?"], ["In five years, I see myself as a senior backend developer.", "En cinco años me veo como desarrollador backend senior."], ["Do you have any questions for us?", "¿Tienes alguna pregunta para nosotros?"], ["What does a typical day look like for this role?", "¿Cómo es un día normal en este puesto?"]],
    q: [
      ['m', "Antes de la entrevista debes...", ["investigar la empresa", "no preparar nada"], 0, "Para responder por qué ahí."],
      ['m', 'Respuesta a "Do you have any questions?":', ["No.", "Hacer 2 o 3 preguntas preparadas"], 1, "Muestra interés."],
      ['g', "In five years, I see ___ as a senior developer.", ["myself"], "see myself = me veo."],
      ['m', '"Why do you want to work here?" busca...', ["saber si conoces la empresa y por qué encajas", "saber tu salario"], 0, "Investiga antes."],
      ['m', "Para contar lo que hiciste usas...", ["pasado simple", "futuro"], 0, "Acciones terminadas."]
    ],
    talk: [["Why do you want to work here?", "I like your product, and I want to grow as a backend developer in a team that values quality."], ["Where do you see yourself in five years?", "I see myself as a strong backend developer, maybe leading small projects."], ["Do you have any questions for us?", "Yes. What does a typical day look like for a junior developer here?"]]
  },
  sw: {
    b: [
      "Implementa el núcleo de la API:",
      "- Modelos Pydantic: `DiaRegistro` (fecha, bloque_a, bloque_b, minutos) y `EstadoTarjeta` (tarjeta_id, facilidad, intervalo, proxima_fecha)",
      "- `PUT /dias/{fecha}` guarda o actualiza el día",
      "- `GET /progreso` devuelve la consistencia de 30 días y la racha (la misma lógica de la app, ahora en Python)",
      "- `GET /tarjetas/pendientes` devuelve las tarjetas con `proxima_fecha <= hoy`",
      "- `POST /tarjetas/{id}/repaso` recibe la calificación (0 a 3) y calcula el siguiente intervalo",
      "Escribe la lógica pura (intervalos, racha) en funciones separadas y pruébalas sin la API. El reto de abajo es justo esa lógica."
    ],
    q: [
      ['m', "¿Dónde conviene poner la lógica de intervalos?", ["Mezclada dentro del endpoint", "En funciones puras separadas que se prueban solas"], 1, "Más fácil de probar."],
      ['m', "PUT /dias/{fecha} sirve para...", ["crear o reemplazar el registro de ese día", "borrar todos los días"], 0, "PUT es idempotente."],
      ['m', "Las tarjetas pendientes son las que tienen...", ["proxima_fecha <= hoy", "proxima_fecha > hoy"], 0, "Ya toca repasarlas."],
      ['m', "¿Qué valida que la calificación esté entre 0 y 3?", ["Field(ge=0, le=3) en Pydantic", "Nada"], 0, "ge = mayor o igual; le = menor o igual."],
      ['m', "¿Por qué reutilizar la lógica de la app?", ["Para que la API y la app calculen igual", "No hay razón"], 0, "Una sola fuente de verdad."]
    ],
    task: { p: "Implementa siguiente_intervalo(intervalo, facilidad, calificacion) para el repaso espaciado:\n- calificación 0 (otra vez): devuelve 0\n- 1 (difícil): max(intervalo + 1, round(intervalo * 1.2))\n- 2 (bien): si intervalo es 0, devuelve 1; si no, round(intervalo * facilidad)\n- 3 (fácil): si intervalo es 0, devuelve 4; si no, round(intervalo * facilidad * 1.4)", s: "def siguiente_intervalo(intervalo, facilidad, calificacion):\n    pass\n", test: 'assert siguiente_intervalo(5, 2.5, 0) == 0, "Otra vez: 0"\nassert siguiente_intervalo(10, 2.5, 1) == 12, "Difícil con 10: 12"\nassert siguiente_intervalo(0, 2.5, 2) == 1, "Bien con 0: 1"\nassert siguiente_intervalo(4, 2.5, 2) == 10, "Bien con 4: 10"\nassert siguiente_intervalo(0, 2.5, 3) == 4, "Fácil con 0: 4"\nassert siguiente_intervalo(4, 2.5, 3) == 14, "Fácil con 4: 14"' }
  }
});

RUTA.add(44, {
  en: {
    b: [
      "Vocabulario de equipos remotos:",
      "- **standup / daily**: reunión diaria corta: *What did you do yesterday? What will you do today? Any blockers?*",
      "- **blocker**: algo que te impide avanzar: `I'm blocked by the API keys.`",
      "- **sprint**: ciclo de trabajo de 1 o 2 semanas · **backlog**: lista de tareas pendientes",
      "- **deadline**: fecha límite · **ETA**: cuándo estará listo",
      "- **async** (asíncrono): comunicación sin estar conectados a la vez (mensajes, documentos)",
      "- **time zone**: zona horaria · **overlap**: horas en común con el equipo",
      "- **to catch up**: ponerse al día · **heads-up**: aviso: `Just a heads-up: I'll be offline tomorrow.`",
      "- **out of office (OOO)**: fuera de la oficina",
      "Formato de standup: `Yesterday I worked on the login. Today I'll write the tests. No blockers.`"
    ],
    ex: [["Yesterday I worked on the login endpoint.", "Ayer trabajé en el endpoint de login."], ["Today I'll write the tests.", "Hoy voy a escribir las pruebas."], ["I'm blocked. I need access to the database.", "Estoy bloqueado. Necesito acceso a la base de datos."], ["Just a heads-up: I'll be offline tomorrow.", "Solo un aviso: mañana estaré desconectado."], ["What's the ETA for this feature?", "¿Para cuándo estará esta funcionalidad?"], ["Let's catch up after the meeting.", "Pongámonos al día después de la reunión."]],
    q: [
      ['m', 'Un "blocker" es...', ["algo que te impide avanzar", "un compañero"], 0, "Se menciona en el standup."],
      ['m', '"Heads-up" significa...', ["aviso", "cabeza arriba"], 0, "Avisar con tiempo."],
      ['m', '"Backlog" es...', ["la lista de tareas pendientes", "un error del servidor"], 0, "Lo que falta por hacer."],
      ['m', '"ETA" pregunta...', ["cuándo estará listo", "quién lo hizo"], 0, "Estimated time of arrival."],
      ['m', 'Comunicación "async" es...', ["sin estar conectados al mismo tiempo", "solo videollamadas"], 0, "Mensajes, documentos."]
    ],
    talk: [["Give me your standup update.", "Yesterday I finished the progress endpoint. Today I will start the cards endpoint. I have no blockers."], ["How do you work with people in other time zones?", "I write clear messages and I use the overlap hours for meetings."]]
  },
  sw: {
    b: [
      "La app guarda datos en el navegador; la API, en el servidor. **Sincronizar** es lograr que ambos coincidan.",
      "Estrategia sencilla: **gana el último en escribir** (last-write-wins):",
      "- Cada registro tiene `actualizado_en` (fecha y hora)",
      "- El cliente manda sus cambios con `PUT` y el servidor se queda con el más reciente",
      "- `GET /cambios?desde=<fecha>` devuelve lo que cambió desde la última sincronización",
      "Habilita **CORS** en FastAPI para que la app (en otro dominio) pueda llamar a la API: `CORSMiddleware` con el dominio de la app.",
      "Prueba el flujo: cambia algo en el celular, sincroniza, abre en la PC y verifica.",
      "Bonus: modifica la app Ruta para que use tu API (con `fetch`). ¡Tu propio producto completo!"
    ],
    q: [
      ['m', '"Last-write-wins" significa...', ["gana el cambio más reciente", "gana el primero"], 0, "Por fecha de actualización."],
      ['m', "¿Para qué sirve CORS?", ["Permitir que una página de otro dominio llame a tu API", "Cifrar contraseñas"], 0, "El navegador lo exige."],
      ['m', "GET /cambios?desde=... devuelve...", ["lo que cambió desde esa fecha", "todo, siempre"], 0, "Sincronización incremental."],
      ['m', "Cada registro necesita...", ["un campo con la fecha de actualización", "un color"], 0, "Para comparar."],
      ['m', "fetch en JavaScript sirve para...", ["hacer peticiones HTTP desde la app", "guardar archivos"], 0, "El cliente habla con la API."]
    ],
    task: { p: 'Escribe fusionar(local, remoto), que reciba dos diccionarios de la forma {clave: {"valor": ..., "t": número}} y devuelva uno que tenga, para cada clave, el registro con mayor "t" (gana el último en escribir).', s: "def fusionar(local, remoto):\n    pass\n", test: 'l = {"a": {"valor": 1, "t": 5}, "b": {"valor": 2, "t": 1}}\nr = {"a": {"valor": 9, "t": 3}, "b": {"valor": 7, "t": 4}, "c": {"valor": 3, "t": 2}}\nf = fusionar(l, r)\nassert f["a"]["valor"] == 1, "a: gana el local (t=5)"\nassert f["b"]["valor"] == 7, "b: gana el remoto (t=4)"\nassert f["c"]["valor"] == 3, "c: solo existe en el remoto"' }
  }
});

RUTA.add(45, {
  en: {
    b: [
      "Segundo simulacro, ahora con preguntas **técnicas** en inglés. Responde en voz alta en **Practicar → Hablar**:",
      "- What is the difference between a list and a dictionary in Python?",
      "- What is a REST API?",
      "- What is the difference between INNER JOIN and LEFT JOIN?",
      "- How do you handle errors in Python?",
      "- What is Git and why do you use branches?",
      "Estructura para respuestas técnicas: **definición corta → ejemplo → cuándo lo usas**.",
      "`A dictionary stores key-value pairs. For example, a user with a name and an email. I use it when I need to find values by key.`",
      "Si no sabes: `I'm not completely sure, but I think...` y razona en voz alta. Los entrevistadores valoran cómo piensas."
    ],
    ex: [["A list stores items in order.", "Una lista guarda elementos en orden."], ["A dictionary stores key-value pairs.", "Un diccionario guarda pares clave-valor."], ["For example, I use a dictionary to count words.", "Por ejemplo, uso un diccionario para contar palabras."], ["A REST API uses HTTP methods to work with resources.", "Una API REST usa métodos HTTP para trabajar con recursos."], ["I use branches to work on features without breaking main.", "Uso ramas para trabajar sin romper main."], ["I'm not completely sure, but I think it uses an index.", "No estoy del todo seguro, pero creo que usa un índice."]],
    q: [
      ['m', "Estructura para respuestas técnicas:", ["definición → ejemplo → cuándo lo usas", "solo la definición"], 0, "Clara y con ejemplo."],
      ['m', "Si no sabes la respuesta:", ["Quedarte callado", "Razonar en voz alta con lo que sabes"], 1, "Valoran tu forma de pensar."],
      ['g', "A dictionary stores key-___ pairs.", ["value"], "key-value."],
      ['m', '"Key-value pairs" son...', ["pares clave-valor", "llaves de una casa"], 0, "Como un diccionario."],
      ['m', '"I use it when..." explica...', ["cuándo lo usas", "quién lo inventó"], 0, "Muestra criterio."]
    ],
    talk: [["What is the difference between a list and a dictionary?", "A list stores items in order, and you access them by index. A dictionary stores key-value pairs, and you access values by key."], ["What is a REST API?", "It is a way for programs to communicate using HTTP. Each resource has a URL, and the method says the action."], ["Why do you use Git branches?", "I use branches to work on a feature without breaking the main version. Then I open a pull request."]]
  },
  sw: {
    b: [
      "Asegura la calidad de tu API:",
      "- Pruebas con **TestClient** para cada endpoint: éxito, 404, 422 y 401",
      "- Pruebas unitarias de la lógica pura (intervalos, racha, fusión)",
      "- **Cobertura**: `pip install pytest-cov` y `pytest --cov` te dicen qué líneas no se prueban. Apunta a más de 80%.",
      "- **GitHub Actions**: crea `.github/workflows/tests.yml` para correr `pytest` en cada push. Un check verde en tu repositorio da muy buena impresión.",
      "- Revisa casos límite: fechas inválidas, tarjetas inexistentes, usuario sin datos."
    ],
    q: [
      ['m', "¿Qué mide la cobertura de pruebas?", ["Qué líneas del código se ejecutan en las pruebas", "La velocidad"], 0, "Coverage."],
      ['m', "¿Dónde va el workflow de GitHub Actions?", [".github/workflows/", "src/"], 0, "Archivo .yml."],
      ['m', "Un check verde en GitHub significa...", ["las pruebas pasaron", "el repositorio es público"], 0, "Confianza para el equipo."],
      ['m', "La prueba de un endpoint sin token debe esperar...", ["401", "200"], 0, "No autenticado."],
      ['m', "pytest --cov requiere instalar...", ["pytest-cov", "coverage-js"], 0, "pip install pytest-cov."]
    ],
    task: { p: 'Escribe racha(dias, hoy), que reciba un set de fechas cumplidas ("AAAA-MM-DD") y la fecha de hoy, y devuelva cuántos días seguidos se cumplieron terminando hoy (o ayer, si hoy aún no se cumple). Usa date.fromisoformat y timedelta.', s: "from datetime import date, timedelta\n\ndef racha(dias, hoy):\n    pass\n", test: 'd = {"2027-10-01", "2027-10-02", "2027-10-03"}\nassert racha(d, "2027-10-03") == 3, "Tres días seguidos hasta hoy"\nassert racha(d, "2027-10-04") == 3, "Si hoy no está, cuenta desde ayer"\nassert racha(d, "2027-10-06") == 0, "Si se rompió, es 0"\nassert racha(set(), "2027-10-06") == 0, "Sin días, es 0"' }
  }
});

RUTA.add(46, {
  en: {
    b: [
      "Prepara una **demo de 3 minutos** de tu proyecto (para entrevistas o un video en LinkedIn):",
      "- **0:00 a 0:30** El problema y para quién: `I wanted a way to study every day without thinking about what to do.`",
      "- **0:30 a 1:30** La demo: muestra la app y la API en `/docs`: `Here you can see... When I click this...`",
      "- **1:30 a 2:30** Cómo está hecho: `The backend uses FastAPI and SQLite. Passwords are hashed. It has 40 tests.`",
      "- **2:30 a 3:00** Qué aprendiste y qué sigue: `Next, I want to add notifications.`",
      "Frases de presentación: *Let me show you...* · *As you can see...* · *Behind the scenes...* · *The main challenge was...* · *Thank you! Any questions?*",
      "Grábate en video, mírate, mejora una cosa y vuelve a grabar."
    ],
    ex: [["Let me show you how it works.", "Déjame mostrarte cómo funciona."], ["As you can see, the cards are updated.", "Como puedes ver, las tarjetas se actualizan."], ["Behind the scenes, the API stores the progress.", "Detrás de escena, la API guarda el progreso."], ["The main challenge was the synchronization.", "El reto principal fue la sincronización."], ["Next, I want to add notifications.", "Después quiero agregar notificaciones."], ["Thank you! Any questions?", "¡Gracias! ¿Alguna pregunta?"]],
    q: [
      ['m', '"Behind the scenes" significa...', ["detrás de escena, internamente", "en el escenario"], 0, "Lo que no se ve."],
      ['m', "¿Cuánto debe durar la demo?", ["3 minutos", "30 minutos"], 0, "Breve y clara."],
      ['m', "Para cerrar una presentación:", ["Thank you! Any questions?", "Bye."], 0, "Invita a preguntar."],
      ['g', "Let me ___ you how it works. (mostrar)", ["show"], "show = mostrar."],
      ['m', "¿Qué conviene hacer después de grabarte?", ["Mirar, mejorar una cosa y repetir", "Publicarlo sin verlo"], 0, "Mejora continua."]
    ],
    talk: [["Can you present your project?", "Sure. Ruta is a study app with its own API. Let me show you how it works. The backend uses FastAPI and SQLite."], ["What was the main challenge?", "The main challenge was the synchronization between devices."]]
  },
  sw: {
    b: [
      "Deja la API lista para que otra persona la entienda y la use:",
      "- **README** con: descripción, diagrama de arquitectura, cómo correrla localmente, variables de entorno y cómo correr las pruebas",
      "- Descripciones en los endpoints (`summary`, `description`) y ejemplos en los modelos: se ven en `/docs`",
      "- Archivo `.env.example` con las variables necesarias (sin valores secretos)",
      "- **Changelog** y una versión `v1.0.0`",
      "- Video corto de la demo enlazado en el README",
      "Revisa tu repositorio con ojos de reclutador: ¿en 2 minutos se entiende qué hace y qué sabes hacer?"
    ],
    q: [
      ['m', "¿Qué va en .env.example?", ["Los nombres de las variables, sin valores secretos", "Las contraseñas reales"], 0, "Una plantilla."],
      ['m', "¿Dónde se ven summary y description de los endpoints?", ["En /docs", "En la base de datos"], 0, "Documentación automática."],
      ['m', "En la versión v1.0.0, el primer número indica...", ["cambios mayores (incompatibles)", "correcciones pequeñas"], 0, "Versionado semántico: mayor.menor.parche."],
      ['m', "Un buen README de API incluye...", ["cómo correrla y probarla", "tu contraseña"], 0, "Instrucciones claras."],
      ['m', "¿Qué debería entender un reclutador en 2 minutos?", ["Qué hace el proyecto y qué sabes hacer", "Todo el código"], 0, "Lo esencial."]
    ]
  }
});

RUTA.add(47, {
  en: {
    b: [
      "Estructura de un CV para un puesto junior (1 página):",
      "- **Header**: nombre, ciudad y país, email, LinkedIn, GitHub",
      "- **Summary** (2 o 3 líneas): `Software engineer focused on backend development with Python, SQL and FastAPI. Built and deployed a full study app with its own API.`",
      "- **Skills**: *Languages*: Python, SQL · *Frameworks*: FastAPI · *Tools*: Git, Docker, pytest",
      "- **Projects** (lo más importante si no tienes experiencia): nombre, tecnologías y 2 o 3 puntos con verbos de acción y resultados",
      "- **Education**: `B.S. in Software Engineering, [University], 2026`",
      "- **Languages**: `Spanish (native), English (B1)`",
      "Escribe en pasado lo terminado (*Built, Designed*) y sin \"I\": `Implemented JWT authentication`. Para empresas internacionales: sin foto, edad ni estado civil."
    ],
    ex: [["Software engineer focused on backend development.", "Ingeniero de software enfocado en backend."], ["Built a REST API with FastAPI and SQLite.", "Construí una API REST con FastAPI y SQLite."], ["Implemented JWT authentication.", "Implementé autenticación con JWT."], ["Wrote 40 automated tests with pytest.", "Escribí 40 pruebas automatizadas con pytest."], ["Spanish (native), English (intermediate).", "Español (nativo), inglés (intermedio)."], ["B.S. in Software Engineering, 2026.", "Licenciatura en Ingeniería en Software, 2026."]],
    q: [
      ['m', "En un CV en inglés, los logros se escriben así:", ["Built a REST API...", "I am building an API..."], 0, "Verbo de acción en pasado, sin I."],
      ['m', "¿Qué NO poner en un CV para empresas internacionales?", ["Proyectos", "Foto, edad y estado civil"], 1, "Evita sesgos."],
      ['m', "Sin experiencia laboral, la sección más importante es...", ["Hobbies", "Projects"], 1, "Muestra lo que sabes hacer."],
      ['m', '"Summary" es...', ["un resumen profesional de 2 o 3 líneas", "la lista de materias"], 0, "Va arriba."],
      ['m', "Extensión ideal para un CV junior:", ["1 página", "5 páginas"], 0, "Breve."]
    ],
    talk: [["Walk me through your CV.", "I'm a software engineer focused on backend. My main project is Ruta, a study app with its own API. I use Python, SQL and FastAPI."], ["What is your English level?", "My English is intermediate, around B1. I practice every day."]]
  },
  sw: {
    b: [
      "**Docker** empaqueta tu aplicación con todo lo que necesita (Python, librerías, configuración) para que corra igual en cualquier computadora.",
      "- **Imagen**: la plantilla (una receta congelada) de tu app",
      "- **Contenedor**: una imagen en ejecución",
      "- **Dockerfile**: las instrucciones para construir la imagen",
      "- **Docker Hub**: repositorio público de imágenes (`python`, `postgres`...)",
      "Comandos básicos:",
      "- `docker run hello-world` · `docker ps` (contenedores corriendo) · `docker images`",
      "- `docker build -t mi-api .` (construir) · `docker run -p 8000:8000 mi-api` (correr y exponer el puerto)",
      "- `docker stop <id>` · `docker logs <id>`",
      "Instala **Docker Desktop** en tu PC (en Windows usa WSL 2). Esto no corre dentro de la app."
    ],
    q: [
      ['m', "Una imagen es...", ["la plantilla de la app", "la app corriendo"], 0, "La receta."],
      ['m', "Un contenedor es...", ["una imagen en ejecución", "un archivo de texto"], 0, "La receta cocinada."],
      ['m', "¿Qué archivo define cómo construir la imagen?", ["Dockerfile", "requirements.txt"], 0, "Sin extensión."],
      ['m', "¿Qué hace -p 8000:8000?", ["Conecta el puerto 8000 de tu PC con el del contenedor", "Instala Python 8000"], 0, "Expone el puerto."],
      ['m', "¿Qué comando lista los contenedores corriendo?", ["docker ps", "docker list"], 0, "ps = procesos."]
    ]
  }
});

RUTA.add(48, {
  en: {
    b: [
      "LinkedIn es donde te encuentran los reclutadores internacionales:",
      "- **Headline** (titular): `Backend Developer | Python · SQL · FastAPI | Open to remote opportunities`",
      "- **About** (3 o 4 párrafos cortos, en primera persona): quién eres, qué construiste y qué buscas",
      "- **Featured**: tu proyecto Ruta, con el video de la demo y el enlace a GitHub",
      "- **Experience / Projects**: igual que en el CV, con verbos de acción",
      "- **Skills**: 10 a 15 habilidades relevantes",
      "- Activa **Open to work** (puede ser visible solo para reclutadores)",
      "Publica algo corto cada una o dos semanas: qué aprendiste, un problema que resolviste. Escribir en inglés también es práctica."
    ],
    ex: [["Backend Developer. Python, SQL and FastAPI.", "Desarrollador backend. Python, SQL y FastAPI."], ["I'm a software engineer who loves building useful tools.", "Soy un ingeniero de software al que le encanta crear herramientas útiles."], ["I'm open to remote opportunities.", "Estoy abierto a oportunidades remotas."], ["This week I learned how to use Docker.", "Esta semana aprendí a usar Docker."], ["Check out my project on GitHub.", "Mira mi proyecto en GitHub."], ["Feel free to connect with me.", "Siéntete libre de conectar conmigo."]],
    q: [
      ['m', 'El "headline" es...', ["el titular debajo de tu nombre", "tu foto"], 0, "Lo primero que leen."],
      ['m', 'La sección "About" se escribe...', ["en primera persona, breve", "en tercera persona, muy larga"], 0, "Cercana y concreta."],
      ['m', '"Open to work" indica...', ["que buscas empleo", "que tu perfil es público"], 0, "Puede ser solo para reclutadores."],
      ['g', "I'm open ___ remote opportunities.", ["to"], "open to."],
      ['m', "Publicar lo que aprendes ayuda a...", ["mostrar tu progreso y practicar inglés", "nada"], 0, "Visibilidad."]
    ],
    talk: [["How would you describe yourself on LinkedIn?", "I'm a backend developer who loves building useful tools with Python."], ["What did you learn this week?", "This week I learned how to put my API in a Docker container."]]
  },
  sw: {
    b: [
      "Crea un `Dockerfile` en la raíz de tu proyecto:",
      "```",
      "FROM python:3.12-slim",
      "WORKDIR /app",
      "COPY requirements.txt .",
      "RUN pip install --no-cache-dir -r requirements.txt",
      "COPY . .",
      "CMD [\"fastapi\", \"run\", \"main.py\", \"--port\", \"8000\"]",
      "```",
      "- `FROM`: imagen base · `WORKDIR`: carpeta de trabajo · `COPY`: copia archivos · `RUN`: se ejecuta al construir · `CMD`: comando al arrancar",
      "- Copiar `requirements.txt` antes que el código aprovecha la **caché** de Docker: si solo cambia tu código, no reinstala las librerías",
      "- `.dockerignore`: como `.gitignore`, para no copiar `venv/`, `.git/` ni `.env`",
      "- **docker compose** (`compose.yaml`) levanta varios servicios juntos (API + base de datos) con `docker compose up`",
      "- Los datos de SQLite deben ir en un **volumen** para no perderlos al recrear el contenedor"
    ],
    q: [
      ['m', "¿Qué hace FROM python:3.12-slim?", ["Define la imagen base", "Instala Docker"], 0, "Punto de partida."],
      ['m', "¿Por qué copiar requirements.txt antes que el código?", ["Para aprovechar la caché y no reinstalar librerías", "Porque es obligatorio"], 0, "Builds más rápidos."],
      ['m', "¿Qué evita .dockerignore?", ["Copiar archivos innecesarios a la imagen", "Errores de sintaxis"], 0, "Imágenes más pequeñas y seguras."],
      ['m', "¿Para qué sirve un volumen?", ["Para que los datos persistan fuera del contenedor", "Para subir el volumen del audio"], 0, "Los contenedores son desechables."],
      ['m', "RUN se ejecuta...", ["al construir la imagen", "cada vez que arranca el contenedor"], 0, "CMD es al arrancar."]
    ]
  }
});

RUTA.add(49, {
  en: {
    b: [
      "Momento de hablar con **personas reales**. En apps de intercambio como Tandem o HelloTalk tú ayudas con español y te ayudan con inglés.",
      "Consejos:",
      "- Busca a alguien que aprenda español y tenga intereses parecidos (tecnología, videojuegos...)",
      "- Propón: `30 minutes in English and 30 minutes in Spanish?`",
      "- Prepara 3 temas y algunas preguntas antes de la llamada",
      "- Pide que te corrijan: `Please correct me if I make mistakes.`",
      "- Anota las correcciones y conviértelas en tarjetas",
      "Frases: `Nice to meet you! Where are you from?` · `How long have you been learning Spanish?` · `What do you do for work?` · `Sorry, how do you say...?`",
      "Cuida tu privacidad: no compartas datos personales sensibles."
    ],
    ex: [["Would you like to practice together?", "¿Te gustaría practicar juntos?"], ["Thirty minutes in English and thirty minutes in Spanish?", "¿Treinta minutos en inglés y treinta en español?"], ["Please correct me if I make mistakes.", "Por favor corrígeme si me equivoco."], ["How long have you been learning Spanish?", "¿Cuánto tiempo llevas aprendiendo español?"], ["Sorry, how do you say ahorrar in English?", "Perdón, ¿cómo se dice ahorrar en inglés?"], ["It was really nice talking to you.", "Fue muy agradable hablar contigo."]],
    q: [
      ['m', "Para pedir correcciones:", ["Please correct me if I make mistakes.", "Never correct me."], 0, "Así aprendes más."],
      ['m', "Un buen formato de intercambio:", ["30 minutos en cada idioma", "Todo en tu idioma"], 0, "Justo para ambos."],
      ['m', "Antes de la llamada conviene...", ["preparar temas y preguntas", "no pensar en nada"], 0, "Menos nervios."],
      ['g', "How long have you ___ learning Spanish?", ["been"], "have been + -ing."],
      ['m', "Las correcciones que recibas...", ["las conviertes en tarjetas", "las olvidas"], 0, "Así no repites el error."]
    ],
    talk: [["Why are you learning English?", "I want to work for an international company, so I practice every day."], ["What do you do for work?", "I'm a backend developer. I build APIs with Python."]]
  },
  sw: {
    b: [
      "**Desplegar** es poner tu API en un servidor público para que cualquiera la use con una URL.",
      "Opciones con plan gratuito o de prueba (cambian con el tiempo; revisa sus condiciones actuales): **Render**, **Railway**, **Fly.io**, **Google Cloud Run**.",
      "Pasos generales:",
      "- Conecta tu repositorio de GitHub (o sube tu imagen de Docker)",
      "- Define el comando de inicio y el puerto",
      "- Configura las **variables de entorno** (clave secreta, URL de la base de datos) en el panel, nunca en el código",
      "- Para producción, una base de datos gestionada (por ejemplo **PostgreSQL**) es mejor que un archivo SQLite",
      "- Revisa los **logs** si algo falla",
      "Después: actualiza la app Ruta para usar la URL pública de tu API, y pon el enlace en tu README y en LinkedIn."
    ],
    q: [
      ['m', "¿Dónde van las claves secretas en producción?", ["En variables de entorno del servicio", "En el README"], 0, "Nunca en el código."],
      ['m', "¿Qué revisas si el despliegue falla?", ["Los logs", "El color de la app"], 0, "Ahí está el error."],
      ['m', "Para producción, mejor base de datos:", ["PostgreSQL gestionado", "Un archivo de texto"], 0, "Respaldo y concurrencia."],
      ['m', "Desplegar significa...", ["publicar la app en un servidor accesible", "borrar la app"], 0, "Deploy."],
      ['m', "Los planes gratuitos...", ["pueden cambiar: revisa sus condiciones", "son siempre ilimitados"], 0, "Lee los límites."]
    ]
  }
});

RUTA.add(50, {
  en: {
    b: [
      "Practica explicar conceptos como si hablaras con alguien que **no es programador**. Si lo explicas simple, lo entiendes de verdad.",
      "Fórmula: **qué es → analogía → ejemplo**.",
      "- **API**: `An API is like a waiter. You tell the waiter what you want, the waiter tells the kitchen, and then brings you the food.`",
      "- **Database**: `It's like a very organized spreadsheet that many programs can use at the same time.`",
      "- **Git**: `It's like a save button with a history. You can go back to any saved version.`",
      "- **Docker**: `It's like a shipping container for software: it runs the same everywhere.`",
      "Frases: `In simple terms...` · `It's like...` · `For example...` · `The main idea is...` · `Does that make sense?`"
    ],
    ex: [["In simple terms, an API is like a waiter.", "En términos simples, una API es como un mesero."], ["It's like a save button with a history.", "Es como un botón de guardar con historial."], ["The main idea is to run the same code everywhere.", "La idea principal es correr el mismo código en todos lados."], ["For example, when you log in to an app.", "Por ejemplo, cuando inicias sesión en una app."], ["Does that make sense?", "¿Tiene sentido?"], ["Let me give you an example.", "Déjame darte un ejemplo."]],
    q: [
      ['m', '"In simple terms" significa...', ["en términos simples", "en términos legales"], 0, "Para simplificar."],
      ['m', "Fórmula para explicar:", ["qué es → analogía → ejemplo", "solo jerga técnica"], 0, "Claridad."],
      ['m', '"Does that make sense?" pregunta...', ["si se entendió", "si tienes sentido del humor"], 0, "Para confirmar."],
      ['g', "It's ___ a waiter. (como)", ["like"], "like = como."],
      ['m', "Una buena analogía para Git:", ["un botón de guardar con historial", "un mesero"], 0, "Versiones guardadas."]
    ],
    talk: [["Explain what a database is to a child.", "It's like a big, organized notebook where a computer saves information and finds it very fast."], ["Explain what Docker is.", "In simple terms, Docker is like a shipping container for software. Your app runs the same on any computer."]]
  },
  sw: {
    b: [
      "Tu portafolio son tus **repositorios de GitHub** y tu **perfil**:",
      "- **README de perfil**: crea un repositorio con tu mismo nombre de usuario; su README aparece en tu perfil. Pon quién eres, tu stack, tus proyectos destacados y cómo contactarte.",
      "- **Fija (pin)** tus 3 mejores proyectos: gestor de gastos, Ruta API y uno más",
      "- Cada proyecto con descripción, capturas o GIF, cómo correrlo, tecnologías y enlace a la demo en vivo",
      "- Opcional: una página personal sencilla en GitHub Pages con los mismos proyectos",
      "Calidad sobre cantidad: 3 proyectos bien hechos valen más que 20 a medias."
    ],
    q: [
      ['m', "¿Cómo creas un README de perfil?", ["Un repositorio con tu mismo nombre de usuario", "Un repositorio llamado readme"], 0, "GitHub lo muestra en tu perfil."],
      ['m', "¿Cuántos proyectos fijar?", ["Los 3 mejores", "Todos"], 0, "Lo mejor primero."],
      ['m', "Más valioso:", ["3 proyectos bien hechos", "20 proyectos a medias"], 0, "Calidad."],
      ['m', "Un proyecto destacado debe tener...", ["README, capturas y cómo correrlo", "solo el código"], 0, "Que se entienda rápido."],
      ['m', "GitHub Pages sirve para...", ["publicar páginas web estáticas gratis", "correr bases de datos"], 0, "Como esta app."]
    ]
  }
});

RUTA.add(51, {
  en: {
    b: [
      "Simulacro final y completo: personal, técnico y de comportamiento. Responde las preguntas de **Practicar → Hablar** de esta semana sin mirar las respuestas modelo, y grábate.",
      "Revisa con esta lista:",
      "- ¿Respondes en 1 o 2 minutos, sin divagar?",
      "- ¿Usas STAR en las preguntas de comportamiento?",
      "- ¿Das ejemplos concretos de tus proyectos?",
      "- ¿Pides aclaraciones cuando no entiendes?",
      "- ¿Haces preguntas al final?",
      "Si puedes, consigue una entrevista simulada con alguien real (amigos, comunidades de programadores, tu intercambio de idioma)."
    ],
    ex: [["Tell me about a time you worked under pressure.", "Cuéntame de una vez que trabajaste bajo presión."], ["How do you keep learning new technologies?", "¿Cómo sigues aprendiendo tecnologías nuevas?"], ["I follow a study plan and I build small projects.", "Sigo un plan de estudio y hago proyectos pequeños."], ["Why should we hire you?", "¿Por qué deberíamos contratarte?"], ["I learn fast, I'm consistent and I can show my work.", "Aprendo rápido, soy constante y puedo mostrar mi trabajo."], ["Thank you for your time. I enjoyed our conversation.", "Gracias por su tiempo. Disfruté nuestra conversación."]],
    q: [
      ['m', "Duración ideal de una respuesta:", ["1 o 2 minutos", "10 minutos"], 0, "Concreta."],
      ['m', "Para preguntas de comportamiento usas...", ["STAR", "SQL"], 0, "Situation, Task, Action, Result."],
      ['g', "Why should we ___ you? (contratar)", ["hire"], "hire = contratar."],
      ['m', "Al final de la entrevista:", ["haces preguntas", "te vas sin decir nada"], 0, "Muestra interés."],
      ['m', '"Under pressure" significa...', ["bajo presión", "bajo la lluvia"], 0, "Con poco tiempo o mucho estrés."]
    ],
    talk: [["Why should we hire you?", "I learn fast and I'm consistent. I studied every day for a year, and I built a complete app with its own API."], ["How do you keep learning?", "I follow a study plan, I read documentation and I build small projects."], ["Tell me about a time you worked under pressure.", "In my final project we had one week left. I made a list of priorities, and we finished on time."]]
  },
  sw: {
    b: [
      "Repaso para entrevistas técnicas junior:",
      "- **list**: ordenada y modificable; acceso por índice muy rápido; buscar un valor recorre todo (O(n))",
      "- **dict**: clave → valor; buscar por clave es muy rápido (O(1) en promedio)",
      "- **set**: valores únicos, sin orden; ideal para quitar duplicados y saber si algo existe",
      "- **tuple**: como una lista, pero **inmutable**; útil para datos fijos (coordenadas)",
      "- **Pila (stack)**: el último en entrar es el primero en salir: `append()` + `pop()`",
      "- **Cola (queue)**: el primero en entrar es el primero en salir: `collections.deque` con `append()` + `popleft()`",
      "**Notación O grande** (la idea): cómo crece el tiempo con el tamaño de los datos. O(1) constante, O(n) lineal, O(n²) cuadrático (un bucle dentro de otro).",
      "Ejercicios clásicos: invertir un texto, contar frecuencias, encontrar duplicados, el número más repetido, saber si dos palabras son anagramas."
    ],
    c: 'from collections import deque\n\nnumeros = [3, 1, 3, 2, 1]\nprint(set(numeros))\npila = [1, 2, 3]\nprint(pila.pop())\ncola = deque([1, 2, 3])\nprint(cola.popleft())',
    q: [
      ['m', "¿Qué estructura elimina duplicados automáticamente?", ["list", "set", "tuple"], 1, "set = conjunto."],
      ['m', "Una tupla es...", ["inmutable", "modificable"], 0, "No se puede cambiar."],
      ['m', "Una pila funciona como...", ["el último en entrar es el primero en salir", "el primero en entrar es el primero en salir"], 0, "LIFO."],
      ['m', "Un bucle dentro de otro, sobre n elementos, es...", ["O(1)", "O(n)", "O(n²)"], 2, "n × n."],
      ['m', "¿Qué muestra?", ["3", "2", "1"], 0, "pop() quita y devuelve el último.", 'p = [1, 2, 3]\nprint(p.pop())']
    ],
    task: { p: "Escribe son_anagramas(a, b), que devuelva True si las dos palabras tienen exactamente las mismas letras (sin importar mayúsculas).", s: "def son_anagramas(a, b):\n    pass\n", test: 'assert son_anagramas("roma", "amor") == True, "roma y amor son anagramas"\nassert son_anagramas("Listen", "Silent") == True, "Listen y Silent son anagramas"\nassert son_anagramas("hola", "halo") == True, "hola y halo son anagramas"\nassert son_anagramas("python", "java") == False, "python y java no lo son"' }
  }
});

RUTA.add(52, {
  en: {
    b: [
      "Segunda ronda de conversación real. Esta vez con un **reto**: habla los 30 minutos de inglés **sin cambiar al español**, aunque te equivoques.",
      "Qué hacer cuando no sabes una palabra:",
      "- Descríbela: `It's a thing you use to...` / `It's a kind of...` (*It's a thing you use to open a bottle*)",
      "- Usa una palabra más simple: *huge* → *very big*",
      "- Pregunta: `What's the word for...?`",
      "Después de la llamada, escribe en el diario: de qué hablaron, 3 palabras nuevas y 1 error que quieres corregir.",
      "Compara con tu primera llamada: ¿hablaste más tiempo seguido? ¿Te sentiste más cómodo?"
    ],
    ex: [["It's a thing you use to open a bottle.", "Es una cosa que usas para abrir una botella."], ["What's the word for the person who fixes cars?", "¿Cuál es la palabra para la persona que arregla autos?"], ["It's a kind of software for teams.", "Es un tipo de software para equipos."], ["I mean, it was very, very big.", "Digo, era muy, muy grande."], ["I'm not sure how to say it, but...", "No sé bien cómo decirlo, pero..."], ["Thanks for your patience!", "¡Gracias por tu paciencia!"]],
    q: [
      ['m', "Cuando no sabes una palabra, conviene...", ["describirla con otras palabras", "cambiar al español"], 0, "Se llama circunlocución."],
      ['m', 'Si no sabes "corkscrew" (sacacorchos):', ["It's a thing you use to open a bottle.", "Quedarte callado"], 0, "Describe su uso."],
      ['g', "What's the ___ for this in English? (palabra)", ["word"], "word = palabra."],
      ['m', "El reto de esta semana es...", ["no cambiar al español", "hablar solo 5 minutos"], 0, "Aunque te equivoques."],
      ['m', "Después de la llamada conviene...", ["anotar palabras nuevas y errores", "olvidarla"], 0, "Y convertirlas en tarjetas."]
    ],
    talk: [["Describe a keyboard without saying its name.", "It's a thing you use to type on a computer. It has many keys with letters."], ["How was your last language exchange?", "It was good. I spoke for thirty minutes in English and I learned new words."]]
  },
  sw: {
    b: [
      "Preguntas técnicas frecuentes para backend junior (prepáralas en inglés):",
      "- Diferencia entre **INNER JOIN** y **LEFT JOIN**",
      "- ¿Qué es un **índice** y cuándo usarlo? (búsquedas rápidas; cuesta espacio y hace más lentas las escrituras)",
      "- ¿Qué es la **inyección SQL** y cómo evitarla? (con parámetros)",
      "- ¿Qué es una **transacción**? (varias operaciones que se aplican todas o ninguna: commit / rollback)",
      "- Diferencia entre **PUT** y **PATCH**, y entre **401** y **403**",
      "- ¿Qué significa que HTTP sea **stateless**?",
      "- ¿Cómo guardarías contraseñas? (hash con sal, nunca texto plano)",
      "- ¿Qué es **idempotente**? (repetir la petición da el mismo resultado: GET, PUT y DELETE sí; POST no)"
    ],
    q: [
      ['m', "¿Qué es una transacción?", ["Operaciones que se aplican todas o ninguna", "Un pago con tarjeta"], 0, "commit / rollback."],
      ['m', "¿Qué método NO es idempotente?", ["GET", "PUT", "POST"], 2, "Cada POST crea algo nuevo."],
      ['m', "Un índice hace más rápidas...", ["las búsquedas", "las escrituras"], 0, "Las escrituras se vuelven un poco más lentas."],
      ['m', "¿Cómo se evita la inyección SQL?", ["Con consultas con parámetros", "Escribiendo en mayúsculas"], 0, "Nunca pegues texto del usuario."],
      ['m', "Diferencia entre 401 y 403:", ["401 no autenticado; 403 sin permiso", "Son iguales"], 0, "Quién eres vs qué puedes hacer."]
    ],
    task: { p: "Ejercicio clásico de SQL: escribe la consulta que devuelva el nombre del usuario que más gastó en total, junto con ese total.", s: 'import sqlite3\ncon = sqlite3.connect(":memory:")\ncon.executescript("""\nCREATE TABLE usuarios (id INTEGER PRIMARY KEY, nombre TEXT);\nCREATE TABLE gastos (usuario_id INTEGER, monto REAL);\nINSERT INTO usuarios VALUES (1, \'Ana\'), (2, \'Luis\'), (3, \'Eva\');\nINSERT INTO gastos VALUES (1, 100), (2, 300), (1, 250), (3, 50);\n""")\n\nsql = ""  # escribe tu consulta\n\nprint(con.execute(sql).fetchone())\n', cases: [{ o: "('Ana', 350.0)" }] }
  }
});

RUTA.add(53, {
  en: {
    b: [
      "Al final casi siempre te preguntan *Do you have any questions for us?* Decir *No* da mala impresión. Prepara 3 o 4:",
      "- Sobre el puesto: `What does a typical day look like for this role?` `What would you expect me to achieve in the first three months?`",
      "- Sobre el equipo: `How big is the team?` `How do you do code reviews?`",
      "- Sobre el aprendizaje: `Is there any mentoring for junior developers?`",
      "- Sobre el proceso: `What are the next steps in the process?`",
      "Evita preguntar por salario o vacaciones en la primera entrevista, a menos que ellos lo mencionen.",
      "Cierra con: `Thank you for your time. I'm very interested in this position.`"
    ],
    ex: [["What does a typical day look like for this role?", "¿Cómo es un día normal en este puesto?"], ["How do you do code reviews?", "¿Cómo hacen las revisiones de código?"], ["Is there any mentoring for junior developers?", "¿Hay mentoría para desarrolladores junior?"], ["What are the next steps in the process?", "¿Cuáles son los siguientes pasos del proceso?"], ["Thank you for your time. I'm very interested in this position.", "Gracias por su tiempo. Me interesa mucho este puesto."], ["What would you expect me to achieve in the first three months?", "¿Qué esperarían que lograra en los primeros tres meses?"]],
    q: [
      ['m', 'Si te preguntan "Do you have any questions?":', ["No, thanks.", "Haces 2 o 3 preguntas preparadas"], 1, "Muestra interés."],
      ['m', "Mejor evitar en la primera entrevista:", ["Preguntar por el equipo", "Preguntar por vacaciones"], 1, "Eso va más adelante."],
      ['m', '"Mentoring" es...', ["acompañamiento de alguien con experiencia", "mentir"], 0, "Muy valioso para juniors."],
      ['g', "What are the next ___ in the process? (pasos)", ["steps"], "step = paso."],
      ['m', "Buen cierre:", ["Thank you for your time. I'm very interested in this position.", "OK, bye."], 0, "Amable y con interés."]
    ],
    talk: [["Do you have any questions for us?", "Yes, thank you. What does a typical day look like for a junior developer here? And how do you do code reviews?"], ["How do you close an interview?", "Thank you for your time. I'm very interested in this position."]]
  },
  sw: {
    b: [
      "Semana de **postulaciones**. Rutina sugerida:",
      "- Busca ofertas junior en LinkedIn, portales locales y sitios de trabajo remoto para Latinoamérica",
      "- Adapta tu CV a cada oferta: usa las mismas palabras clave que la descripción del puesto",
      "- Postula a pocas ofertas bien elegidas cada semana y lleva una tabla con empresa, fecha y estado",
      "- En **pruebas técnicas** (para hacer en casa o en vivo): lee todo el enunciado, pregunta dudas, empieza simple, escribe pruebas y explica tus decisiones en el README",
      "- En retos en vivo: piensa en voz alta (en inglés, si la entrevista es en inglés)",
      "Los rechazos son normales: cada entrevista es práctica. Anota qué te preguntaron y prepáralo para la siguiente."
    ],
    q: [
      ['m', "Al adaptar tu CV a una oferta...", ["usas las palabras clave del puesto", "lo dejas siempre igual"], 0, "Los filtros buscan palabras clave."],
      ['m', "En una prueba técnica en vivo conviene...", ["pensar en voz alta", "quedarte callado"], 0, "Que vean tu razonamiento."],
      ['m', "Primer paso en una prueba para hacer en casa:", ["leer todo el enunciado", "empezar a programar sin leer"], 0, "Entender antes de hacer."],
      ['m', "Ante un rechazo:", ["anotar lo que preguntaron y prepararlo", "dejar de postular"], 0, "Cada entrevista enseña."],
      ['m', "Llevar una tabla de postulaciones sirve para...", ["dar seguimiento", "nada"], 0, "Orden y constancia."]
    ],
    task: { p: "Ejercicio típico de prueba técnica: escribe mas_frecuente(lista), que devuelva el elemento que más se repite. Si hay empate, el que aparece primero.", s: "def mas_frecuente(lista):\n    pass\n", test: 'assert mas_frecuente([1, 3, 3, 2, 1, 3]) == 3, "3 aparece 3 veces"\nassert mas_frecuente(["a", "b", "b", "a"]) == "a", "En empate gana el primero"\nassert mas_frecuente([7]) == 7, "Con un solo elemento"' }
  }
});

RUTA.add(54, {
  en: {
    b: [
      "¡Última semana del plan!",
      "- Haz la **cuarta prueba EF SET** y compara con las anteriores en Progreso",
      "- Graba **1 minuto** presentándote (el mismo tema que al inicio) y compáralo con tus grabaciones anteriores",
      "- Escribe en el diario, en inglés: qué lograste este año, qué fue lo más difícil y qué sigue",
      "Siguiente paso: si llegaste a B1, el objetivo es **B2**, el nivel que suelen pedir los trabajos remotos. Mantén el hábito diario, aumenta la conversación real y consume contenido sin subtítulos.",
      "Lo más importante que construiste no es una lista de temas: es el **hábito** de aprender todos los días."
    ],
    ex: [["This year I learned Python, SQL and English.", "Este año aprendí Python, SQL e inglés."], ["The hardest part was speaking.", "Lo más difícil fue hablar."], ["I'm proud of my consistency.", "Estoy orgulloso de mi constancia."], ["My next goal is to reach B2.", "Mi siguiente meta es llegar a B2."], ["I'm going to keep practicing every day.", "Voy a seguir practicando todos los días."], ["Thank you for following my journey.", "Gracias por seguir mi camino."]],
    q: [
      ['g', "This year I ___ (learn) a lot.", ["learned", "learnt"], "Pasado simple."],
      ['g', "I'm proud ___ my progress.", ["of"], "proud of."],
      ['m', "Nivel que suelen pedir los trabajos remotos:", ["A2", "B2"], 1, "Tu siguiente meta."],
      ['m', '"Consistency" significa, en este contexto...', ["constancia", "la textura de un material"], 0, "Hacerlo todos los días."],
      ['g', "I'm going to keep ___ (practice) every day.", ["practicing", "practising"], "keep + -ing."]
    ],
    talk: [["What did you achieve this year?", "This year I learned Python, SQL and FastAPI, I built two projects and my English improved a lot."], ["What is your next goal?", "My next goal is to reach B2 and get a remote job as a backend developer."]]
  },
  sw: {
    b: [
      "¡Terminaste las 54 semanas! Repasa lo que construiste: el gestor de gastos (consola → clases → SQLite), Ruta API con FastAPI, Docker y el despliegue.",
      "Caminos para seguir creciendo (elige uno):",
      "- **Backend más profundo**: PostgreSQL, SQLAlchemy, caché con Redis, colas de tareas",
      "- **IA aplicada**: integrar modelos de lenguaje en tus APIs (la misma base de Python te sirve)",
      "- **Cloud / DevOps**: CI/CD, AWS o GCP, infraestructura como código",
      "- **Frontend**: JavaScript y React para hacer full stack",
      "Haz una retrospectiva: qué funcionó del plan, qué cambiarías y cuánto tiempo puedes dedicar ahora. Con eso arma tu siguiente plan.",
      "Sigue postulando y practicando: el aprendizaje en software nunca termina, y ya sabes cómo hacerlo."
    ],
    q: [
      ['m', "¿Qué es una retrospectiva?", ["Revisar qué funcionó y qué cambiar", "Volver a empezar desde cero"], 0, "Para mejorar el siguiente ciclo."],
      ['m', "Base de datos recomendada para profundizar en backend:", ["PostgreSQL", "Excel"], 0, "La más usada en la industria."],
      ['m', "CI/CD se relaciona con...", ["automatizar pruebas y despliegues", "diseñar logos"], 0, "Integración y entrega continuas."],
      ['m', "Para hacer full stack te falta...", ["frontend (JavaScript, React)", "más SQL"], 0, "La parte visual."],
      ['m', "Lo más importante que construiste:", ["el hábito de aprender", "una lista de temas"], 0, "Eso no se olvida."]
    ]
  }
});
