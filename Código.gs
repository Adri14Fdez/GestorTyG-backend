const VERSION_BACKEND = 23;
const DESPLIEGUE = "manual";
const CLAVE_TOKEN = "TOKEN_SECRETO";
const CLAVE_TOKEN_AVISOS = "TOKEN_AVISOS";
const CLAVE_AVISOS_PREVIOS = "TOKENS_AVISOS_PREVIOS";
const CLAVE_TOKENS_RETIRADOS = "TOKENS_RETIRADOS";
const MAX_TOKENS_ANTERIORES = 20;
const TOKEN_NUEVO_VALIDO = /^[\w-]{24,128}$/;
const PERMISO_TOTAL = "total";
const PERMISO_AVISOS = "avisos";
const ACCIONES_AVISO = ["", "notificacion", "transaccion_wallet", "probar_aviso", "apuntar_sueno"];
const NOMBRE_HOJA = "Gastos";
const CABECERA_GASTOS = ["fecha", "hora", "banco", "importe", "concepto", "categoria", "origen", "id", "revisado", "ia", "apartado"];
const HOJA_COMPARTIDOS = "Compartidos";
const HOJA_DEVOLUCIONES = "Devoluciones";
const NOMBRE_PERFIL_DEFECTO = "";
const ALIAS_PROPIOS_DEFECTO = [];
const CATEGORIAS_GASTO = [
  { nombre: "Comida", palabras: ["mercadona", "carrefour", "lidl", "aldi", "dia", "eroski", "alcampo", "consum", "bonpreu", "caprabo", "condis", "supermercado", "restaurante", "panaderia", "glovo", "uber eats", "just eat", "burger", "mcdonald", "telepizza"] },
  { nombre: "Trabajo", palabras: [] },
  { nombre: "Videojuegos", palabras: ["steam", "playstation store", "nintendo", "epic games"] },
  { nombre: "Ocio", palabras: ["cine", "yelmo", "cinesa", "teatro", "entradas"] },
  { nombre: "Transporte", palabras: ["renfe", "metro", "bus", "tmb", "fgc", "uber", "cabify", "bolt", "taxi", "gasolina", "gasolinera", "repsol", "cepsa", "galp", "shell", "parking", "peaje", "vueling", "ryanair"] },
  { nombre: "Suscripciones", palabras: ["netflix", "spotify", "amazon", "prime", "apple", "google", "hbo", "disney", "claude", "anthropic", "openai", "chatgpt", "youtube", "icloud", "movistar", "vodafone", "digi"] },
  { nombre: "Universidad", palabras: ["universidad", "universitat", "matricula", "copisteria", "papeleria", "libreria"] },
  { nombre: "Regalos", palabras: ["regalo", "regalos", "floristeria", "interflora", "jugueteria", "juguettos", "imaginarium", "toys r us", "perfumeria", "druni", "primor", "sephora"] },
  { nombre: "Snacks", palabras: ["vending", "easy vending", "selecta", "cafeteria", "cafe", "starbucks", "dunkin", "chuches", "golosinas", "kiosko", "quiosco", "snack", "snacks"] },
  { nombre: "Otros", palabras: [] }
];
const CATEGORIAS_FIJAS = ["Ingreso", "Traspaso"];
const MAX_LOTE = 3000;
const COLUMNAS_GASTOS = 8;
const COL_ID = 8;
const COL_REVISADO = 9;
const COL_IA = 10;
const COL_APARTADO = 11;
const SIN_APARTADO = "Ninguno";
const UMBRAL_IA = 0.7;
const MODELO_IA = "gemini-flash-lite-latest";
const EJEMPLOS_IA = 8;
const MAX_TAREAS_LISTA = 100;
const MAX_NOTAS = 1000;
const PREFIJO_COMERCIO = /(?:pagament acceptat(?: de [\d.,]+ ?(?:eur|€)?)? a|pago aceptado(?: de [\d.,]+ ?(?:eur|€)?)? en|compra(?: de)?(?: [\d.,]+ ?(?:eur|€)?)? en|pago con tarjeta(?: de [\d.,]+ ?(?:eur|€)?)? en|(?:has pagado|pagaste)(?: [\d.,]+ ?(?:eur|€)?)? en|pago en|cargo en|recibo de|bizum (?:a|de))\s+/;
const GENERICO_COMERCIO = /\b(?:transferencia|traspas\w*|nomina|has recibido|has rebut|abono|devolucion|reembolso|ingreso)\b/;
const RELLENO_COMERCIO = ["has", "pagado", "pagaste", "realizado", "realizada", "una", "un", "compra", "pago", "cargo", "recibo", "tarjeta", "con", "tu", "en", "de", "del", "la", "el", "los", "las", "eur", "euros", "ref", "referencia", "operacion", "aprobada", "autorizada", "bbva", "trade", "republic", "wallet", "bizum", "recibido", "recibida", "enviado", "enviada", "sl", "slu", "sa", "sau", "es", "esp"];
const MAX_PALABRAS_COMERCIO = 3;
const DINERO_RECIBIDO = /\b(?:transferencia recibida|bizum recibido|has recibido|has rebut|te han (?:enviado|ingresado|hecho una transferencia|transferido|pagado)|t['’ ]?han (?:enviat|ingressat|fet una transferencia)|you received|received from|money received|ingreso recibido)\b/;
const DINERO_ENVIADO = /\b(?:has|hemos|hem) (?:enviado|enviat|pagado|pagat)\b|\b(?:bizum|transferencia) (?:enviad[oa]|realizad[oa]|enviat|enviada)\b/;
const COMISION = /\bcomision(?:es)?\b|\bcomissi(?:o|ons)\b/;
const REEMBOLSO = /\b(?:devolucio(?:n|ns|nes)?|reembolsos?|reemborsaments?)\s+(?:de\b|del\b|d['’]|compra\b|pago\b|pagament\b|cargo\b|carrec\b|recibo\b|rebut\b)|\bte (?:han|hemos|ha) (?:devuelto|reembolsado|abonado)\b|\bt['’ ]?(?:han|hem|ha) (?:retornat|reemborsat|abonat)\b|\bhas (?:recibido|rebut) (?:una? |la |el )?(?:devolucion?|reembolso|reemborsament)\b|\babono en (?:tu|su|la) cuenta\b|\babonament (?:al|en el) (?:teu |seu )?compte\b/;
const ABONO_GASTO = /\babono\s+(?:de\s+|del\s+)?(?:transporte|mensual|anual|trimestral|gimnasio|gym|metro|bus|tren)\b|\bt-?\s?mobilitat\b|\bcuotas?\b|\bquot(?:a|es)\b|\brecibos?\b|\brebuts?\b/;
const MESES_HISTORICO = 6;
const DIAS_CLASES = 28;
const CLAVE_PRESUPUESTO = "PRESUPUESTO_CONFIG";
const APARTADOS = ["Transporte", "Regalos", "Ocio", "Snacks"];
const DIA_INICIO_DEFECTO = 27;
const MAX_CIERRES = 60;
const MAX_CORRECCIONES = 120;
const MAX_NOMINAS = 60;
const MAX_TRAMOS_CUOTA = 24;
const MAX_ANCLAS = 24;
const DIAS_NOMINA_REPETIDA = 20;
const DIAS_NOMINA_ATRAS = 60;
const MAX_RESUMENES = 24;
const MAX_CATEGORIAS_RESUMEN = 30;
const MAX_IMPORTE_RESUMEN = 10000000;
const MESES_HISTORICO_EXTRA = 13;
const MAX_CANCELADAS = 40;
const MAX_PEQUENOS = 1500;
const PEQUENOS_DESDE = "2026-12-13";
const HOJA_GYM = "Gym";
const HOJA_HABITOS = "Habitos";
const DIAS_GYM = 60;
const DIAS_HABITOS = 140;
const MAX_RUTINAS_PLAN = 10;
const DESCANSO_DEFECTO = [0, 6];
const MAX_MINUTOS_GYM = 600;
const GRUPOS_MUSCULARES = ["pecho", "hombros", "triceps", "biceps", "espalda", "abdomen", "cuadriceps", "isquios", "gluteos", "gemelos"];
const MINUTOS_POR_SERIE = 2.5;
const MINUTOS_GYM_SIN_SERIES = 60;
const MAX_TEXTO_GYM = 6000;
const MAX_SERIES_EJERCICIO = 30;
const MESES_TEXTO = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const TIPOS_APUNTE = ["gasto", "ingreso", "tarea", "plan", "gym", "laser", "tratamiento", "habito", "sueno"];
const MAX_APUNTES = 12;
const MAX_TEXTO_APUNTE = 1500;
const MAX_IMPORTE_APUNTE = 100000;
const BANCOS_FIJOS_APUNTE = ["Efectivo", "Otro"];
const ORIGEN_APUNTE = "Apuntar";
const ACCIONES_ENVIO = ["guardar_apunte", "completar_tarea", "marcar_habito", "marcar_revisado", "leer_correo", "confirmar_nomina", "guardar_regla"];
const CLAVE_ENVIOS = "ENVIOS_RECIENTES";
const MAX_ENVIOS = 150;
const SEGUNDOS_ENVIO_CURSO = 120;
const SEGUNDOS_ENVIO_RESULTADO = 21600;
const DIAS_MAX_REGISTRO = 30;
const CLAVE_CACHE_CLASES = "clases";
const SEGUNDOS_CACHE_CLASES = 1800;
const CLAVE_CACHE_ASIGNATURAS = "asignaturas_clases";
const SEGUNDOS_CACHE_ASIGNATURAS = 21600;
const DIAS_ASIGNATURAS = 150;
const MAX_ASIGNATURAS = 30;

const MAX_NOMBRES_ASIGNATURA = 5;
const HOJA_SALUD = "Salud";
const COLUMNAS_SALUD = ["fecha", "pasos", "sueno_min", "dormir", "despertar"];
const DIAS_SALUD = 30;
const DIAS_SYNC_PASOS = 3;
const OBJETIVO_PASOS = 6000;
const MAX_SUENO_MIN = 960;
const MAX_PASOS = 100000;
const URL_PASOS_GOOGLE_HEALTH = "https://health.googleapis.com/v4/users/me/dataTypes/steps/dataPoints:dailyRollUp";
const URL_TOKEN_GOOGLE = "https://oauth2.googleapis.com/token";
const CLAVE_CACHE_TOKEN_SALUD = "token_salud";
const NOMINA = /\b(?:nomina|nominas|mensualidad|mensualidades)\b/;
const AVISO_NOMINA = /\bnominas?\b/;
const NOMINA_LLEGA = /\b(?:ha (?:llegado|entrado|arribat|entrat)|han (?:ingresado|abonado|ingressat|abonat)|recibid[oa]s?|recibiste|has (?:recibido|cobrado|rebut|cobrat)|hemos (?:recibido|ingresado|abonado)|hem (?:rebut|ingressat|abonat)|rebuda|ingresad[oa]s?|ingressad[oa]|abonad[oa]s?|abono|abonament|ingreso|ingres|cobrad[oa]s?|cobrada|ya (?:esta|tienes|puedes)|ja (?:es|tens|pots)|en tu cuenta|al teu compte|disponible)\b/;
const NOMINA_PROMOCION = /\b(?:anticip\w*|adelant\w*|avanca\w*|domicili\w*|trae(?:r|te|la)?|porta|traslad\w*|gan(?:a|ar|es)|guanya\w*|consigue|aconsegueix|llevate|llevarte|emporta\w*|bonific\w*|prestam\w*|prestec\w*|credit\w*|simula\w*|ofert\w*|promoci\w*|solicita\w*|sin nomina|proxim[ao]s?|proximament|recibiras|cobraras|llegara|arribara|aun no|todavia no|retras\w*)\b/;
const ORDEN_INVERSION = /\b(?:operacion ejecutada|orden ejecutada|tu orden (?:comprar|vender|de compra|de venta)|orden de (?:compra|venta)|plan de inversion ejecutado|ejecucion del plan de inversion|order executed|savings plan executed)\b/;
const INTERESES = /\b(?:interes|intereses|interest)\b/;
const BANCO_PRINCIPAL_DEFECTO = "BBVA";
const BANCO_AHORRO_DEFECTO = "Trade Republic";
const BANCOS_CONOCIDOS = [
  { nombre: "BBVA", paquetes: ["com.bbva.bbvacontigo", "com.bbva.mbanking"], alias: ["bbva", "bbva espana"] },
  { nombre: "CaixaBank", paquetes: ["es.lacaixa.mobile.android.newwapicon"], alias: ["caixabank", "la caixa", "caixa"] },
  { nombre: "imagin", grupo: "CaixaBank", paquetes: ["com.imaginbank.app"], alias: ["imagin", "imaginbank"] },
  { nombre: "Santander", paquetes: ["es.bancosantander.apps", "es.bancosantander.empresas"], alias: ["santander", "banco santander"] },
  { nombre: "ING", paquetes: ["www.ingdirect.nativeframe"], alias: ["ing", "ing direct", "ing espana"] },
  { nombre: "Revolut", paquetes: ["com.revolut.revolut"], alias: ["revolut"] },
  { nombre: "N26", paquetes: ["de.number26.android"], alias: ["n26", "number26"] },
  { nombre: "Openbank", paquetes: ["es.openbank.mobile"], alias: ["openbank"] },
  { nombre: "Trade Republic", paquetes: ["de.traderepublic.app"], alias: ["trade republic", "traderepublic"] }
];
const MAX_ALIAS_BANCO = 10;
const MAX_FORMATOS_IMPORTAR = 8;
const ROLES_IMPORTAR = ["fecha", "fechaAlt", "concepto", "movimiento", "importe", "entrada", "salida", "saldo", "estado"];
const MAX_FIRMA_IMPORTAR = 400;
const SALDO_CERCA = /(?:saldo|disponible|balance|available)[^\d€]{0,25}$/;
const DIVISA_CERCA = /(?:€|\beur\b|\beuros?\b)/;
const CLAVE_AHORRO = "AHORRO_CONFIG";
const CLAVE_CONFIG_MIGRADA = "CONFIG_EN_HOJA";
const CLAVE_PERFIL_ERROR = "PERFIL_ERROR";
const HOJA_CONFIG = "Config";
const HOJA_COPIAS = "Config_copias";
const BLOQUES_CONFIG = ["presupuesto", "ahorro", "perfil"];
const BLOQUES_OBLIGATORIOS = ["presupuesto", "ahorro"];
const CABECERA_CONFIG = ["clave", "actualizado", "longitud", "huella"];
const CABECERA_COPIAS = ["id", "fecha", "motivo", "bloque", "longitud", "huella"];
const MARCA_CELDA = "~";
const TAMANO_PARTE = 40000;
const MAX_CONFIG = 300000;
const MAX_COPIAS = 30;
const MOTIVOS_DEL_DIA = ["diaria", "migracion"];
const FORMATO_CONFIG = 1;
const APP_CONFIG = "GestorTyG";
const MAX_METAS = 8;
const MAX_TRAMOS = 6;
const MAX_PAGADAS = 60;
const MAX_CUBIERTOS = 300;
const MAX_DESCARTADOS = 200;
const MAX_PERIODICOS = 30;
const MAX_PERIODICOS_NO = 60;
const MAX_NO_CARGO = 20;
const CADAS_PERIODICO = [3, 6, 12];
const COMO_PERIODICO = ["cargo", "mano", "saltado"];
const AVISO_PERIODICO = 14;
const MAX_AVISO_PERIODICO = 60;
const CAMPOS_AMPLIADOS = {
  presupuesto: ["reembolsos_descartados", "periodicos", "periodicos_descartados", "resumenes", "historico_ciclos", "cuadre"],
  ahorro: ["tin_revisado", "traspasos"],
  perfil: []
};
const MAX_IGNORADOS = 200;
const DIAS_IGNORADO = 180;
const MAX_REPETIDOS_CUADRE = 20;
const CLAVE_IGNORADO = /^(?:h:[A-Za-z0-9_-]{1,40}|d:[A-Za-z0-9_-]{1,40}:\d{1,12}|e:\d{4}-\d{2}-\d{2}:-?\d{1,12}:\d{1,3})$/;
const MAX_REEMBOLSOS = 30;
const MAX_CARGOS = 8;
const MAX_TAE = 25;
const MAX_OBJETIVO = 10000000;
const TRAMOS_DEFECTO = [{ desde: "2026-01-01", tae: 4 }, { desde: "2027-03-01", tae: 2.5 }];
const RETENCION_DEFECTO = 19;
const TOPE_DEFECTO = 20000;
const MAX_RETENCION = 50;
const HOJA_LASER = "Laser";
const ID_LASER = "laser";
const HOJA_TRATAMIENTOS = "Tratamientos";
const COLUMNAS_TRATAMIENTOS = ["id", "fecha", "tratamiento"];
const HOJA_REGLA = "Regla";
const COLUMNAS_REGLA = ["fecha", "sangrado", "registro", "temperatura", "notas", "origen"];
const FILA_AJUSTES_REGLA = "ajustes";
const SANGRADOS_REGLA = ["nada", "manchado", "ligero", "medio", "abundante"];
const METODOS_REGLA = ["pastilla", "parche", "anillo", "inyeccion", "implante", "diu_hormonal"];
const PAUSAS_REGLA = ["embarazo", "posparto", "lactancia", "otra"];
const DIAS_REGLA = 1100;
const MAX_DIAS_REGLA = 400;
const MAX_ETIQUETAS_REGLA = 60;
const MAX_NOTA_REGLA = 1000;
const MAX_PROPIAS_REGLA = 30;
const MAX_PAUSAS_REGLA = 20;
const MAX_GRUPOS_REGLA = 30;
const OBJETIVOS_REGLA = ["embarazo", "perimenopausia"];
const AVISOS_REGLA = ["regla", "fertil", "retraso"];
const MAX_AVISOS_REGLA = 40;
const DIAS_CONTEXTO_REGLA = 400;
const HORA_AVISO_REGLA = 9;
const HORA_FIN_AVISO_REGLA = 21;
const CLAVE_AVISO_REGLA = "REGLA_AVISO_ENVIADO";
const ASUNTO_AVISO_REGLA = "Recordatorio de GestorTyG";
const TEXTO_AVISO_REGLA = "Tienes un recordatorio. Abre GestorTyG para verlo.";
const CLAVE_PAREJA = "REGLA_PAREJA";
const CLAVE_PAREJA_VISTO = "REGLA_PAREJA_VISTO";
const CLAVE_PAREJA_AVISO = "REGLA_PAREJA_AVISO";
const TEXTO_AVISO_PAREJA = "Hay algo que mirar en el calendario que comparten contigo. Abre tu enlace o tu GestorTyG para verlo.";
const MAX_NOTA_PAREJA = 140;
const MAX_PREVISTAS_PAREJA = 4;
const MAX_FASES_PAREJA = 20;
const DIAS_ANTES_PAREJA = 2;
const FASES_PAREJA = ["menstrual", "folicular", "ovulatoria", "lutea"];
const OPCIONES_PAREJA = {
  fertil: [],
  animo: ["calma", "alegria", "sensible", "tristeza", "irritable", "ansiedad", "altibajos"],
  energia: ["energia_baja", "energia_normal", "energia_alta"],
  sintomas: ["colicos", "cabeza", "espalda", "pecho", "pelvis", "piernas", "hinchazon", "nauseas"],
  relaciones: ["sexo", "sexo_proteccion", "sexo_sin"]
};
const CLAVE_TRATAMIENTOS_MIGRADOS = "TRATAMIENTOS_MIGRADOS";
const FASES_DEFECTO = [{ nombre: "Sesiones", sesiones: 0, dias: 28 }];
const COLORES_TRATAMIENTO = ["#f778ba", "#5ab0ff", "#b58cff", "#4fd1a5", "#e8c547", "#8e99a8"];
const MAX_PALABRAS_IGNORADAS = 40;
const MAX_DESCRIPCION = 160;
const MAX_HABITOS_RETIRADOS = 40;
const LARGO_HABITO = 30;
const HABITOS_RESERVADOS = ["fecha"];
const FORMATO_PERFIL = 1;
const CLAVE_CACHE_PERFIL = "perfil";
const SEGUNDOS_CACHE_PERFIL = 21600;
const MODULOS = ["gastos", "ahorro", "compartidos", "clases", "planes", "trabajo", "tareas", "correos", "gym", "habitos", "salud", "tratamientos", "regla"];
const MODULOS_APAGADOS = ["regla"];
const DEPENDENCIAS_MODULOS = { ahorro: ["gastos"], compartidos: ["gastos"] };
const NOMBRES_MODULOS = { gastos: "Gastos", ahorro: "Ahorro", compartidos: "Compartidos", clases: "Clases", planes: "Planes", trabajo: "Turnos de trabajo", tareas: "Tareas", correos: "Correos", gym: "Gym", habitos: "Hábitos", salud: "Sueño y pasos", tratamientos: "Tratamientos", regla: "Regla" };
const IDIOMAS = ["es", "ca"];
const CAMPOS_PERFIL_ANIDADOS = ["modulos", "bancos", "clases", "planes", "trabajo", "correos", "habitos"];
const MAX_ALIAS = 10;
const MAX_BANCOS = 8;
const MAX_APARTADOS = 12;
const MAX_CATEGORIAS = 30;
const MAX_PALABRAS_CATEGORIA = 150;
const MAX_TIPOS_CLASE = 20;
const MAX_DOMINIOS = 10;
const MAX_HABITOS = 12;
const MAX_TRATAMIENTOS = 12;
const MAX_FASES = 6;
const MAX_SESIONES_FASE = 50;
const MAX_DIAS_FASE = 365;
const CALENDARIO_TRABAJO = "Trabajo";
const DIAS_TRABAJO = 84;
const CLAVE_CACHE_TRABAJO = "trabajo";
const SEGUNDOS_CACHE_TRABAJO = 1800;
const CALENDARIO_PLANES = "Principal";
const DIAS_PLANES = 63;
const CLAVE_CACHE_PLANES = "planes";
const SEGUNDOS_CACHE_PLANES = 1800;
const HORAS_PLAN_DEFECTO = 2;
const HOJA_CORREOS = "Correos";
const COLUMNAS_CORREOS = ["id_hilo", "id_mensaje", "fecha", "remitente", "asunto", "origen", "mensajes", "categoria", "prioridad", "interes", "resumen", "tarea", "tarea_fecha", "tarea_estado", "ia", "fragmento"];
const HOJA_APRENDIZAJE_CORREOS = "Correos_aprendizaje";
const COLUMNAS_APRENDIZAJE_CORREOS = ["fecha", "remitente", "asunto", "resumen", "campo", "antes", "ahora"];
const CATEGORIAS_CORREO_LISTA = [
  { nombre: "Urgente", corto: "Urgente", filtro: true },
  { nombre: "Uni", corto: "Uni", filtro: true },
  { nombre: "Trabajo", corto: "Trabajo", filtro: true },
  { nombre: "Eventos", corto: "Eventos", filtro: true },
  { nombre: "Ofertas", corto: "Ofertas", filtro: true },
  { nombre: "Personal", corto: "Personal", filtro: true },
  { nombre: "Info", corto: "Info", filtro: false },
  { nombre: "Promociones", corto: "Promos", filtro: false }
];
const CATEGORIAS_CORREO = CATEGORIAS_CORREO_LISTA.map(c => c.nombre);
const BUSQUEDA_CORREOS = "in:inbox is:unread -subject:\"Recordatorio de GestorTyG\"";
const MAX_CORREOS = 40;
const LOTE_CORREOS_IA = 12;
const MAX_FRAGMENTO_CORREO = 700;
const MAX_EJEMPLOS_CORREO = 30;
const MAX_APRENDIZAJE_CORREO = 400;
const MAX_INTERESES_CORREO = 600;
const MAX_RESUMEN_CORREO = 160;
const ORIGEN_UNI = "uni";
const CLAVE_INTERESES_CORREO = "CORREOS_INTERESES";
const CLAVE_RESUMEN_CORREO = "CORREOS_RESUMEN";
const CLAVE_ESTADO_CORREO = "CORREOS_ESTADO";
const HORA_RESUMEN_CORREO = 7;
const MINUTOS_ACTIVADOR_CORREOS = 15;
const PREFIJO_ETIQUETA_CORREO = "GestorTyG";
const CLAVE_ARCHIVAR_PROMOS = "CORREOS_ARCHIVAR_PROMOS";
const CLAVE_CACHE_NO_LEIDOS = "correos_no_leidos";
const SEGUNDOS_CACHE_NO_LEIDOS = 300;
const CLAVE_CACHE_TAREAS = "tareas";
const CLAVE_VERSION_TAREAS = "tareas_version";
const SEGUNDOS_CACHE_TAREAS = 180;
const SEGUNDOS_VERSION_TAREAS = 21600;
const URL_TASKS = "https://tasks.googleapis.com/tasks/v1/";
const CLAVE_CACHE_LIBRO = "libro_info";
const SEGUNDOS_CACHE_LIBRO = 3600;
const ZONA_LIBRO = "Europe/Madrid";
const VERSION_PERF = 5;
const BLOQUES_HUELLA = ["categorias", "gastos", "compartidos", "devoluciones", "tareas", "correos", "correos_info", "listas_tareas", "clases", "presupuesto", "gym", "habitos", "salud", "trabajo", "planes", "tratamientos", "regla", "sincronizacion", "perfil"];
const MODULO_BLOQUE = { gastos: "gastos", compartidos: "gastos", devoluciones: "gastos", tareas: "tareas", listas_tareas: "tareas", correos: "correos", correos_info: "correos", clases: "clases", gym: "gym", habitos: "habitos", salud: "salud", trabajo: "trabajo", planes: "planes", tratamientos: "tratamientos", regla: "regla" };
const MODULO_HOJA = { Gastos: "gastos", Compartidos: "gastos", Devoluciones: "gastos", Gym: "gym", Habitos: "habitos", Salud: "salud", Laser: "tratamientos", Tratamientos: "tratamientos", Correos: "correos", Regla: "regla" };
const MODULO_ACCION = { probar_aviso: "gastos", importar_lote: "gastos", editar_movimiento: "gastos", eliminar_movimiento: "gastos", compartir_gasto: "compartidos", asignar_bizum: "compartidos", reembolsar: "gastos", completar_tarea: "tareas", marcar_revisado: "gastos", confirmar_nomina: "gastos", historico_gastos: "gastos", apuntar_gym: "gym", apuntar_gym_texto: "gym", eliminar_gym: "gym", marcar_habito: "habitos", editar_habitos: "habitos", apuntar_sueno: "salud", apuntar_laser: "tratamientos", eliminar_laser: "tratamientos", apuntar_tratamiento: "tratamientos", eliminar_tratamiento: "tratamientos", leer_correo: "correos", corregir_correo: "correos", tarea_correo: "correos", guardar_intereses_correo: "correos", guardar_regla: "regla", ajustar_regla: "regla", leer_regla: "regla", contexto_regla: "regla", probar_aviso_regla: "regla", compartir_regla: "regla", cambiar_pareja: "regla" };
const CAMPOS_SIN_GASTOS = ["gym_plan"];
const MODULO_APUNTE = { gasto: "gastos", ingreso: "gastos", tarea: "tareas", plan: "planes", gym: "gym", laser: "tratamientos", tratamiento: "tratamientos", habito: "habitos", sueno: "salud" };
const MIN_CARACTERES_OMITIR = 200;
const HOJA_REGISTRO = "Registro";
const COLUMNAS_REGISTRO = ["fecha", "tipo", "app", "titulo", "importe", "resultado", "motivo"];
const MAX_REGISTRO = 30;
const SEGUNDOS_DUPLICADO = 120;
const SEGUNDOS_RECHAZO = 600;
const FUENTE_DEFECTO = "Automate";
const FUENTES_AVISO = [FUENTE_DEFECTO, "Atajos"];
const VIA_BANCO = "banco";
const VIA_WALLET = "wallet";
const SOLO_IMPORTE = /^[+\-−]?\s*(?:us)?(?:[€$£¥]|[a-z]{3})?\s*[+\-−]?\d[\d.,\s]*(?:€|(?:us)?[$£¥]|[a-z]{3})?$/i;
const LUGAR_WALLET = /^(.*[^.\s])\.\s+[^.,\d]+(?:,\s+[^.,\d]+)+$/;
const NOMBRES_VIA = { banco: "el aviso del banco", wallet: "Wallet" };
const CLAVE_PAGOS_RECIENTES = "pagos_recientes";
const SEGUNDOS_PAGO_CRUZADO = 180;
const MAX_PAGOS_RECIENTES = 40;
const ERROR_TOKENS_DISTINTOS = "El token de la dirección y el del contenido no coinciden";
const FORMATO_INSTANTE = "yyyy-MM-dd'T'HH:mm:ssXXX";
const CLAVE_SYNC_AUTOMATE = "SYNC_AUTOMATE";
const CLAVE_SYNC_SUENO = "SYNC_SUENO";
const CLAVE_SYNC_PASOS = "SYNC_PASOS";
const CLAVE_SYNC_CORREOS = "SYNC_CORREOS";
const CLAVE_CACHE_ACTIVADORES = "activadores";
const SEGUNDOS_CACHE_ACTIVADORES = 3600;
const ACTIVADORES = { pasos: "sincronizarPasos", correos: "clasificarCorreos", regla: "avisarRegla" };
const MODULO_ACTIVADOR = { pasos: "salud", correos: "correos", regla: "regla" };
const ERROR_INICIALIZAR = "Este backend ya está configurado. Conéctate con su token o desde «Conectar otro dispositivo» en un aparato que ya lo use";
const ERROR_JSON = "El contenido no es un JSON válido";
const CLAVES_SECRETAS = [CLAVE_TOKEN, CLAVE_TOKEN_AVISOS, "GEMINI_API_KEY", "HEALTH_CLIENT_ID", "HEALTH_CLIENT_SECRET", "HEALTH_REFRESH_TOKEN"];
let PERF = null;
let FRESCO = false;
let LECTURA = null;
let PROPIEDADES = null;
let PERFIL = null;
let BLOQUEOS = 0;
let TOKENS_TAPADOS = null;

function doPost(e) {
  let entrada = null;
  PERFIL = null;
  TOKENS_TAPADOS = null;
  try {
    const datos = datosPeticion(e);
    recordarTokens(datos.token);

    if (datos.accion === "inicializar" && !(e && e.parameter && e.parameter.token)) {
      return responderJSON(inicializar(datos));
    }

    if (datos.accion === "ver_pareja") {
      return responderJSON(verPareja(datos));
    }

    const app = sinToken(limpiarVarMacro(datos.app));
    if (datos.tokens_distintos) {
      console.log("Descartado: los tokens no coinciden");
      registrarRechazo(app, ERROR_TOKENS_DISTINTOS);
      return responderJSON({ ok: false, error: ERROR_TOKENS_DISTINTOS });
    }

    const permiso = permisoToken(datos.token);
    if (permiso !== PERMISO_TOTAL && !(permiso === PERMISO_AVISOS && esAccionAviso(datos.accion))) {
      console.log("Descartado: Token inválido");
      if (!datos.accion || datos.accion === "apuntar_sueno" || datos.accion === "transaccion_wallet") registrarRechazo(app, "Token inválido");
      return responderJSON(rechazoToken("Token inválido", datos.token, permiso));
    }

    const subtitulo = sinToken(limpiarVarMacro(datos.subtitulo));
    const cuerpoCorto = sinToken(limpiarVarMacro(datos.texto));
    const avisoWallet = leerAvisoWallet(sinToken(limpiarVarMacro(datos.titulo)), subtitulo, cuerpoCorto);
    const titulo = [sinToken(limpiarVarMacro(datos.titulo)), subtitulo].filter(Boolean).join(". ");
    const cuerpoLargo = sinToken(limpiarVarMacro(datos.texto_largo));
    console.log("Recibido:", JSON.stringify({
      accion: sinToken(textoSeguro(datos.accion, 40)) || "notificacion",
      app: textoSeguro(app, 40),
      caracteres: titulo.length + cuerpoCorto.length + cuerpoLargo.length
    }));

    const modulo = MODULO_ACCION[datos.accion];
    if (modulo && !moduloEncendido(null, modulo)) {
      return responderJSON(Object.assign(apagado(modulo), datos.id_envio !== undefined ? { id_envio: idEnvioValido(datos.id_envio), version_backend: VERSION_BACKEND } : {}));
    }

    if (datos.accion === "token_avisos") {
      return responderJSON(tokenAvisos(datos));
    }

    if (datos.accion === "cambiar_token") {
      return responderJSON(cambiarToken(datos));
    }

    if (datos.accion === "guardar_perfil") {
      return responderJSON(guardarPerfil(datos));
    }

    if (datos.accion === "instalar_activadores") {
      return responderJSON(instalarActivadores());
    }

    if (datos.id_envio !== undefined && ACCIONES_ENVIO.indexOf(datos.accion) >= 0) {
      return responderJSON(conEnvio(datos));
    }

    if (datos.accion === "probar_aviso") {
      return responderJSON(probarAviso(avisoWallet || datos, app, titulo, cuerpoCorto, cuerpoLargo));
    }

    if (datos.accion === "importar_lote") {
      return procesarImportacionLote(datos.movimientos);
    }

    if (datos.accion === "editar_movimiento" || datos.accion === "eliminar_movimiento") {
      return responderJSON(modificarMovimiento(datos));
    }

    if (datos.accion === "compartir_gasto") {
      return responderJSON(compartirGasto(datos));
    }

    if (datos.accion === "asignar_bizum") {
      return responderJSON(asignarBizum(datos));
    }

    if (datos.accion === "reembolsar") {
      return responderJSON(reembolsar(datos));
    }

    if (datos.accion === "completar_tarea" || datos.accion === "marcar_revisado" || datos.accion === "confirmar_nomina") {
      return responderJSON(ejecutarAccionEnvio(datos));
    }

    if (datos.accion === "guardar_presupuesto") {
      return responderJSON(guardarPresupuesto(datos));
    }

    if (datos.accion === "exportar_config") {
      return responderJSON(exportarConfig());
    }

    if (datos.accion === "importar_config") {
      return responderJSON(importarConfig(datos));
    }

    if (datos.accion === "listar_copias") {
      return responderJSON({ ok: true, copias: listarCopias() });
    }

    if (datos.accion === "historico_gastos") {
      return responderJSON(historicoGastos(datos));
    }

    if (datos.accion === "estado_sincronizacion") {
      return responderJSON(consultarSincronizacion());
    }

    if (datos.accion === "restaurar_copia") {
      return responderJSON(restaurarCopia(datos));
    }

    if (datos.accion === "apuntar_gym") {
      return responderJSON(apuntarGym(datos));
    }

    if (datos.accion === "apuntar_gym_texto") {
      return responderJSON(apuntarGymTexto(datos));
    }

    if (datos.accion === "eliminar_gym") {
      return responderJSON(eliminarGym(datos));
    }

    if (datos.accion === "marcar_habito") {
      return responderJSON(ejecutarAccionEnvio(datos));
    }

    if (datos.accion === "apuntar_sueno") {
      if (datos.origen === "app") return responderJSON(apuntarSueno(datos));
      entrada = { tipo: "sueno", app: "Automate", titulo: "Horas de sueño" };
      const resultado = apuntarSueno(datos);
      if (resultado.ok) entrada.titulo = "Sueño " + resultado.dormir + "–" + resultado.despertar;
      registrarEntrada(entrada, resultado.ok ? "guardado" : "error", resultado.ok ? "" : resultado.error);
      return responderJSON(resultado);
    }

    if (datos.accion === "apuntar_laser") {
      return responderJSON(apuntarLaser(datos));
    }

    if (datos.accion === "eliminar_laser") {
      return responderJSON(eliminarLaser(datos));
    }

    if (datos.accion === "apuntar_tratamiento") {
      return responderJSON(apuntarTratamiento(datos));
    }

    if (datos.accion === "eliminar_tratamiento") {
      return responderJSON(eliminarTratamiento(datos));
    }

    if (datos.accion === "guardar_regla") {
      return responderJSON(ejecutarAccionEnvio(datos));
    }

    if (datos.accion === "ajustar_regla") {
      return responderJSON(ajustarRegla(datos));
    }

    if (datos.accion === "leer_regla") {
      return responderJSON({ ok: true, regla: leerRegla("") });
    }

    if (datos.accion === "contexto_regla") {
      return responderJSON(contextoRegla());
    }

    if (datos.accion === "probar_aviso_regla") {
      enviarAvisoRegla();
      return responderJSON({ ok: true, aviso_enviado: true });
    }

    if (datos.accion === "compartir_regla") {
      return responderJSON(compartirRegla(datos));
    }

    if (datos.accion === "cambiar_pareja") {
      return responderJSON(cambiarPareja(datos));
    }

    if (datos.accion === "dejar_pareja") {
      return responderJSON(dejarPareja());
    }

    if (datos.accion === "borrar_regla") {
      return responderJSON(borrarRegla(datos));
    }

    if (datos.accion === "editar_habitos") {
      return responderJSON(editarHabitos(datos));
    }

    if (datos.accion === "leer_correo") {
      return responderJSON(ejecutarAccionEnvio(datos));
    }

    if (datos.accion === "corregir_correo") {
      return responderJSON(corregirCorreo(datos));
    }

    if (datos.accion === "tarea_correo") {
      const resultado = tareaCorreo(datos);
      invalidarTareas();
      return responderJSON(resultado);
    }

    if (datos.accion === "guardar_intereses_correo") {
      return responderJSON(guardarInteresesCorreo(datos));
    }

    if (datos.accion === "interpretar_apunte") {
      return responderJSON(interpretarApunte(datos));
    }

    if (datos.accion === "guardar_apunte") {
      return responderJSON(ejecutarAccionEnvio(datos));
    }

    if (datos.accion === "deshacer_apunte") {
      const resultado = deshacerApunte(datos);
      invalidarTareas();
      invalidarPlanes();
      return responderJSON(resultado);
    }

    const accionRecibida = limpiarVarMacro(datos.accion);
    const esWallet = accionRecibida === "transaccion_wallet";
    if (accionRecibida && accionRecibida !== "notificacion" && !esWallet) return responderJSON({ ok: false, error: "Acción desconocida: " + sinToken(textoSeguro(datos.accion, 40)) });

    const fuente = esWallet ? "Atajos" : fuenteAviso(datos.fuente);
    entrada = { tipo: "notificacion", app: app || (esWallet ? "Wallet" : ""), titulo: "", fuente: fuente };
    if (!moduloEncendido(null, "gastos")) {
      registrarEntrada(entrada, "descartado", "Gastos está apagado en el perfil");
      return responderJSON({ ok: true, ignorado: true, motivo: "Gastos está apagado en el perfil" });
    }

    const pagoWallet = esWallet ? datos : avisoWallet;
    const aviso = pagoWallet ? leerTransaccionWallet(pagoWallet, app) : leerAviso(app, titulo, cuerpoCorto, cuerpoLargo);
    entrada.titulo = aviso.titulo;
    if (aviso.banco) entrada.app = aviso.banco;
    const nomina = aviso.nomina ? avisoNomina(aviso.textoNormal) : null;
    if (nomina && aviso.importe === null) {
      console.log("Aviso de nómina:", nomina.resultado);
      registrarEntrada(entrada, nomina.resultado, nomina.motivo);
      return responderJSON({ ok: true, nomina: nomina.estado, ignorado: nomina.estado !== "sumada", motivo: nomina.motivo });
    }
    if (aviso.descarte) {
      console.log("Descartado:", aviso.descarte);
      registrarEntrada(entrada, "descartado", aviso.descarte);
      return responderJSON({ ok: true, ignorado: true, motivo: aviso.descarte });
    }
    entrada.importe = aviso.importe;

    const ahora = new Date();
    const fecha = Utilities.formatDate(ahora, "Europe/Madrid", "yyyy-MM-dd");
    const hora = Utilities.formatDate(ahora, "Europe/Madrid", "HH:mm");
    const huella = huellaConfig(JSON.stringify(pagoWallet ? [VIA_WALLET, aviso.tarjeta, aviso.concepto, aviso.importe] : [app, titulo, cuerpoCorto, cuerpoLargo]));
    const responderDuplicada = motivo => {
      console.log("Descartado: Notificación duplicada");
      registrarEntrada(entrada, "duplicado", motivo);
      return responderJSON({ ok: true, ignorado: true, motivo: "Notificación duplicada" });
    };
    if (esNotificacionRepetida(huella)) return responderDuplicada(MOTIVO_REPETIDA);

    const hojaGastos = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    const clase = clasificarAviso(aviso, hojaGastos.getDataRange().getValues(), true);
    const pago = pagoCruzable(aviso, clase.categoria);

    const repetida = conBloqueo(() => {
      if (esNotificacionRepetida(huella)) return MOTIVO_REPETIDA;
      const gemelo = emparejarPago(pago);
      if (gemelo) {
        marcarNotificacion(huella);
        return "Ya apuntado por " + NOMBRES_VIA[gemelo.via] + ": " + gemelo.concepto;
      }
      hojaGastos.appendRow([fecha, hora, aviso.banco, aviso.importe, aviso.concepto, clase.categoria, fuente, nuevoId()]);
      marcarNotificacion(huella);
      recordarPago(pago);
      if (clase.ia) {
        hojaGastos.getRange(hojaGastos.getLastRow(), COL_IA).setValue(clase.ia.confianza);
        asegurarCabeceraIA(hojaGastos);
      }
      if (clase.apartado) {
        hojaGastos.getRange(hojaGastos.getLastRow(), COL_APARTADO).setValue(clase.apartado);
        asegurarCabeceraApartado(hojaGastos);
      }
      return "";
    });
    if (repetida) return responderDuplicada(repetida);

    registrarEntrada(entrada, "guardado", nomina ? clase.categoria + " · " + nomina.motivo : clase.categoria);
    console.log("Guardado OK:", aviso.importe, aviso.banco, clase.categoria, clase.ia ? "IA " + clase.ia.confianza : "");
    return responderJSON({ ok: true, importe: aviso.importe, banco: aviso.banco, categoria: clase.categoria, apartado: clase.apartado, ia: clase.ia ? clase.ia.confianza : null });
  } catch (err) {
    const esJSON = !entrada && err && err.name === "SyntaxError";
    const mensaje = esJSON ? ERROR_JSON : sinToken(err && err.message || err);
    console.error("Error en doPost:", mensaje);
    if (entrada) registrarEntrada(entrada, "error", mensaje);
    else if (esJSON) registrarRechazo("", ERROR_JSON);
    return responderJSON({ ok: false, error: mensaje });
  }
}

function datosPeticion(e) {
  const parametros = e && e.parameter || {};
  const contenido = String(e && e.postData && e.postData.contents || "").trim();
  if (parametros.token && contenido.charAt(0) !== "{") {
    const recibidos = e.parameters && e.parameters.token || [];
    const distintos = Array.prototype.some.call(recibidos, t => t !== parametros.token);
    return Object.assign({}, parametros, { tokens_distintos: distintos });
  }
  const cuerpo = contenido ? JSON.parse(contenido.replace(/[\r\n]+/g, " ")) : {};
  const datos = Object.assign({}, cuerpo, { tokens_distintos: false });
  if (!parametros.token) return datos;
  datos.tokens_distintos = cuerpo.token !== undefined && cuerpo.token !== parametros.token;
  datos.token = parametros.token;
  return datos;
}

function sinToken(valor) {
  if (!valor) return "";
  let texto = String(valor).replace(/(token(?:=|%3D))[^&\s"'<>]+/gi, "$1•••");
  if (!TOKENS_TAPADOS) recordarTokens("");
  TOKENS_TAPADOS.forEach(t => { texto = texto.split(t).join("•••"); });
  return texto;
}

function recordarTokens(recibido) {
  TOKENS_TAPADOS = [propiedadToken(CLAVE_TOKEN), propiedadToken(CLAVE_TOKEN_AVISOS), typeof recibido === "string" ? recibido.trim() : ""].filter(t => t.length >= 8);
}

function fuenteAviso(valor) {
  const nombre = normalizarTexto(limpiarVarMacro(valor)).trim();
  return FUENTES_AVISO.filter(f => normalizarTexto(f) === nombre)[0] || FUENTE_DEFECTO;
}

function leerAviso(app, titulo, cuerpoCorto, cuerpoLargo) {
  const texto = `${titulo} ${cuerpoCorto} ${cuerpoLargo}`.trim();
  const aviso = { via: VIA_BANCO, titulo: "", descarte: motivoDescarte(texto), textoNormal: normalizarTexto(texto) };
  if (aviso.descarte === MOTIVO_SEGURIDAD) return aviso;
  aviso.titulo = ocultarNumeros(texto);
  if (aviso.descarte) return aviso;
  aviso.importe = importeNotificacion(texto);
  const banco = reconocerBanco(app, titulo);
  aviso.nomina = tipoAvisoNomina(aviso.textoNormal, banco);
  if (aviso.importe === null) {
    if (aviso.nomina) aviso.banco = banco;
    aviso.descarte = "Sin importe detectado";
    return aviso;
  }
  aviso.banco = banco;
  aviso.claveBanco = claveBanco(app || titulo);
  const cuerpo = cuerpoLargo.length >= cuerpoCorto.length ? cuerpoLargo : cuerpoCorto;
  const conceptoPago = formatearConceptoPago(cuerpo) || formatearConceptoTarjeta(cuerpo);
  aviso.concepto = textoSeguro(formatearConceptoBizum(cuerpo) || conceptoPago || `${titulo ? titulo + ": " : ""}${cuerpo}`, 140);
  aviso.titulo = aviso.concepto;
  aviso.conTarjeta = !!conceptoPago || (PAGO_TARJETA.test(aviso.textoNormal) && !/\b(?:bizum|transferencias?)\b/.test(aviso.textoNormal));
  return aviso;
}

function leerAvisoWallet(titulo, subtitulo, cuerpo) {
  return titulo && subtitulo && SOLO_IMPORTE.test(cuerpo) ? { tarjeta: titulo, comercio: subtitulo, importe: cuerpo } : null;
}

function leerTransaccionWallet(datos, app) {
  const comercio = textoSeguro(sinToken(limpiarVarMacro(datos.comercio)), 100).replace(LUGAR_WALLET, "$1");
  const tarjeta = textoSeguro(sinToken(limpiarVarMacro(datos.tarjeta)), 60);
  const bruto = limpiarVarMacro(datos.importe);
  const importe = numeroTexto(bruto.replace(/€|\beur(?:os?)?\b/gi, ""));
  const aviso = { via: VIA_WALLET, tarjeta: tarjeta, titulo: comercio || "Pago con Apple Pay", descarte: "", conTarjeta: true };
  if (/[$£¥]|\b(?!eur\b)[a-z]{3}\b/i.test(bruto)) aviso.descarte = "Pago en otra divisa: apúntalo con el importe en euros";
  else if (!isFinite(importe) || importe === 0) aviso.descarte = "Sin importe detectado";
  else if (importe < 0) aviso.descarte = "Importe negativo: puede ser una devolución";
  if (aviso.descarte) return aviso;
  aviso.importe = Math.round(importe * 100) / 100;
  aviso.claveBanco = claveBanco(tarjeta) || claveBanco(app);
  aviso.banco = aviso.claveBanco || textoSeguro(app || tarjeta, 40) || "Desconocido";
  aviso.concepto = aviso.titulo;
  aviso.textoNormal = normalizarTexto("Pago con tarjeta en " + aviso.concepto);
  return aviso;
}

function claveBanco(texto) {
  if (!String(texto || "").trim()) return "";
  const perfil = perfilActual();
  const propios = bancosPropios(perfil);
  const propio = propios.filter(p => palabraEn(texto, p))[0];
  if (propio) return propio;
  const normal = normalizarTexto(texto).trim();
  const alias = (perfil.bancos.alias || []).filter(a => a.textos.some(x => normal === x || palabraEn(texto, x)))[0];
  if (alias) return alias.banco;
  const conocido = bancoConocido(texto);
  return conocido ? propioDeConocido(conocido, propios) : "";
}

function clasificarAviso(aviso, filas, conIA) {
  const aprendidas = categoriasAprendidas(filas);
  let categoria = clasificarConHistorial(aviso.concepto, aviso.textoNormal, aprendidas);
  let apartado = apartadosAprendidos(filas)[claveComercio(aviso.concepto)] || "";
  let ia = null;
  if (conIA && esComercioNuevo(aviso.concepto, aprendidas) && esGastoCategoria(categoria)) {
    ia = clasificarConIA(aviso.concepto, aviso.importe);
    if (ia) categoria = ia.categoria;
  }
  if (esMovimientoInterno(aviso.banco, aviso.textoNormal)) {
    categoria = "Traspaso";
    ia = null;
  }
  if (!esGastoCategoria(categoria)) apartado = "";
  return { categoria: categoria, apartado: apartado, ia: ia };
}

function probarAviso(datos, app, titulo, cuerpoCorto, cuerpoLargo) {
  const wallet = datos.importe !== undefined || datos.comercio !== undefined;
  const aviso = wallet ? leerTransaccionWallet(datos, app) : leerAviso(app, titulo, cuerpoCorto, cuerpoLargo);
  const respuesta = { ok: true, prueba: true, version_backend: VERSION_BACKEND, se_guardaria: !aviso.descarte, motivo: aviso.descarte || "" };
  if (aviso.nomina && aviso.importe === null && cuotasAlCobrar()) respuesta.motivo = "es un aviso de nómina sin importe, que solo sirve para sumar las cuotas";
  if (aviso.descarte) return respuesta;
  const clase = clasificarAviso(aviso, valoresHoja(NOMBRE_HOJA) || [], false);
  return Object.assign(respuesta, { importe: aviso.importe, banco: aviso.banco, concepto: aviso.concepto, categoria: clase.categoria, apartado: clase.apartado });
}

function pagoCruzable(aviso, categoria) {
  if (!aviso.conTarjeta || (aviso.via === VIA_BANCO && !esGastoCategoria(categoria))) return null;
  return { via: aviso.via, centimos: aCentimos(aviso.importe), banco: aviso.claveBanco, concepto: aviso.concepto, comercio: claveComercio(aviso.concepto) };
}

function leerPagosRecientes() {
  try {
    const lista = JSON.parse(CacheService.getScriptCache().get(CLAVE_PAGOS_RECIENTES) || "[]");
    const desde = Date.now() - SEGUNDOS_PAGO_CRUZADO * 1000;
    return lista.filter(p => p.momento > desde);
  } catch (err) {
    return [];
  }
}

function guardarPagosRecientes(lista) {
  try {
    CacheService.getScriptCache().put(CLAVE_PAGOS_RECIENTES, JSON.stringify(lista.slice(-MAX_PAGOS_RECIENTES)), SEGUNDOS_PAGO_CRUZADO);
  } catch (err) {
    console.log("No se pudieron recordar los pagos recientes:", err && err.message || err);
  }
}

function emparejarPago(pago) {
  if (!pago) return null;
  const lista = leerPagosRecientes();
  const posibles = lista.filter(p => p.via !== pago.via && p.centimos === pago.centimos && (!p.banco || !pago.banco || p.banco === pago.banco));
  const elegido = posibles.filter(p => p.comercio && p.comercio === pago.comercio)[0] || posibles[0];
  if (!elegido) return null;
  guardarPagosRecientes(lista.filter(p => p !== elegido));
  return elegido;
}

function recordarPago(pago) {
  if (!pago) return;
  guardarPagosRecientes(leerPagosRecientes().concat([Object.assign({ momento: Date.now() }, pago)]));
}

function tipoAvisoNomina(texto, banco) {
  if (!AVISO_NOMINA.test(texto) || /\bbizum\b/.test(texto)) return false;
  const principal = perfilActual().bancos.principal;
  return !!principal && (palabraEn(banco, principal) || palabraEn(principal, banco));
}

function cuotasAlCobrar() {
  const config = leerConfig(false);
  return !config.error && !!config.presupuesto && config.presupuesto.cobro.activo;
}

function avisoNomina(texto) {
  if (!cuotasAlCobrar()) return null;
  if (NOMINA_PROMOCION.test(texto)) return { estado: "ignorada", resultado: "descartado", motivo: "Habla de la nómina, pero no de que haya llegado" };
  if (!NOMINA_LLEGA.test(texto)) return { estado: "dudosa", resultado: "descartado", motivo: "Aviso de nómina que no reconozco: confírmala en Finanzas" };
  const r = anotarNomina(hoyMadrid(), "", "aviso");
  if (!r.ok) return { estado: "error", resultado: "error", motivo: r.error };
  if (r.ignorada) return { estado: "repetida", resultado: "descartado", motivo: "Nómina ya confirmada el " + r.fecha };
  return { estado: "sumada", resultado: "guardado", motivo: "Nómina: cuotas sumadas" };
}

function diasEntreFechas(a, b) {
  return Math.round((new Date(b + "T12:00:00Z").getTime() - new Date(a + "T12:00:00Z").getTime()) / 86400000);
}

function confirmarNomina(datos) {
  const fecha = String(datos.fecha == null ? "" : datos.fecha).trim();
  const anterior = String(datos.anterior == null ? "" : datos.anterior).trim();
  if (fecha && !esFechaValida(fecha)) return { ok: false, error: "Fecha de nómina no válida" };
  if (anterior && !esFechaValida(anterior)) return { ok: false, error: "Fecha de nómina no válida" };
  if (!fecha && !anterior) return { ok: false, error: "Falta la fecha de la nómina" };
  return anotarNomina(fecha, anterior, "mano");
}

function anotarNomina(fecha, anterior, origen) {
  return conBloqueo(() => {
    const config = leerConfig(true);
    if (config.error) return { ok: false, error: config.error.mensaje + ". Recupérala en Ajustes → Copia de seguridad", config_error: config.error };
    const cobro = config.presupuesto.cobro;
    if (!cobro.activo) return { ok: false, error: "Las cuotas no están en modo «al cobrar»" };
    const hoy = hoyMadrid();
    if (fecha && (fecha > hoy || diasEntreFechas(fecha, hoy) > DIAS_NOMINA_ATRAS)) return { ok: false, error: "La fecha de la nómina no puede ser futura ni de hace más de " + DIAS_NOMINA_ATRAS + " días" };
    const previa = JSON.parse(JSON.stringify({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: config.perfil }));
    const responder = extra => Object.assign({ ok: true, nomina_confirmada: true, presupuesto: unirConfig(config) }, extra);
    let lista = cobro.nominas.filter(x => !anterior || x.fecha !== anterior);
    if (fecha) {
      const cerca = f => Math.abs(diasEntreFechas(f, fecha)) < DIAS_NOMINA_REPETIDA;
      const repetida = lista.filter(x => cerca(x.fecha))[0];
      if (repetida && !(origen === "mano" && repetida.origen === "aviso")) return responder({ ignorada: true, fecha: repetida.fecha });
      if (!repetida && cobro.previa && cerca(cobro.previa)) return responder({ ignorada: true, fecha: cobro.previa });
      lista = lista.filter(x => x !== repetida).concat([{ fecha: fecha, origen: origen }]);
    }
    cobro.nominas = limpiarNominas(lista);
    const nueva = { presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: config.perfil };
    if (JSON.stringify(nueva) !== JSON.stringify(previa)) {
      copiaDiaria(previa);
      escribirConfig(nueva);
    }
    return responder({ fecha: fecha });
  });
}

function limpiarNominas(lista) {
  const vistas = {};
  return (Array.isArray(lista) ? lista : []).filter(x => {
    if (!x || !esDiaValido(x.fecha) || vistas[x.fecha]) return false;
    vistas[x.fecha] = true;
    return true;
  }).map(x => ({ fecha: String(x.fecha), origen: x.origen === "aviso" ? "aviso" : "mano" }))
    .sort((a, b) => a.fecha < b.fecha ? -1 : 1).slice(-MAX_NOMINAS);
}

function limpiarFechados(lista, campos, negativos, maximo) {
  const porDia = {};
  (Array.isArray(lista) ? lista : []).forEach(x => {
    if (x && esDiaValido(x.desde || x.fecha)) porDia[x.desde || x.fecha] = limpiarImportes(x, campos, negativos);
  });
  return Object.keys(porDia).sort().slice(-maximo).map(d => [d, porDia[d]]);
}

function limpiarCobro(objeto, apartados) {
  const o = objeto && typeof objeto === "object" && !Array.isArray(objeto) ? objeto : {};
  const anclas = {};
  const crudas = o.anclas && typeof o.anclas === "object" ? o.anclas : {};
  Object.keys(crudas).filter(k => /-01$/.test(k) && esDiaValido(k)).sort().slice(-MAX_ANCLAS).forEach(k => {
    anclas[k] = limpiarImportes(crudas[k], ["libre"].concat(apartados), true);
  });
  const desde = esDiaValido(o.desde) ? String(o.desde) : "";
  const ultimo = esClaveCiclo(o.ultimo) ? String(o.ultimo) : "";
  return {
    activo: o.activo === true && !!desde && !!ultimo,
    ultimo: ultimo,
    desde: desde,
    previa: esDiaValido(o.previa) ? String(o.previa) : "",
    tramos: limpiarFechados(o.tramos, ["extra"].concat(apartados), false, MAX_TRAMOS_CUOTA).map(x => Object.assign({ desde: x[0] }, x[1])),
    nominas: limpiarNominas(o.nominas),
    anclas: anclas
  };
}

function limpiarCorrecciones(lista, apartados) {
  return limpiarFechados(lista, ["libre"].concat(apartados), true, MAX_CORRECCIONES).map(x => Object.assign({ fecha: x[0] }, x[1]));
}

function unirCobro(actual, cambios, apartados) {
  const base = cambios.reiniciar === true ? Object.assign({}, actual, { nominas: [], anclas: {}, tramos: [] }) : actual;
  const unido = Object.assign({}, base);
  ["activo", "ultimo", "desde", "previa", "tramos", "nominas"].forEach(k => { if (cambios[k] !== undefined) unido[k] = cambios[k]; });
  if (cambios.anclas && typeof cambios.anclas === "object") unido.anclas = Object.assign({}, base.anclas, cambios.anclas);
  return limpiarCobro(unido, apartados);
}

function instante() {
  return Utilities.formatDate(new Date(), "Europe/Madrid", FORMATO_INSTANTE);
}

function ocultarNumeros(texto) {
  return textoSeguro(String(texto || "").replace(/\d{4,}/g, "••••"), 140);
}

function claveNotificacion(huella) {
  return "notificacion_" + huella;
}

function esNotificacionRepetida(huella) {
  try {
    const previa = parseInt(CacheService.getScriptCache().get(claveNotificacion(huella)), 10);
    return !!previa && Date.now() - previa < SEGUNDOS_DUPLICADO * 1000;
  } catch (err) {
    return false;
  }
}

function marcarNotificacion(huella) {
  try {
    CacheService.getScriptCache().put(claveNotificacion(huella), String(Date.now()), SEGUNDOS_DUPLICADO);
  } catch (err) {
    console.log("No se pudo marcar la notificación como guardada:", err && err.message || err);
  }
}

function registrarRechazo(app, motivo) {
  try {
    const cache = CacheService.getScriptCache();
    const clave = "rechazo_" + huellaTexto(motivo);
    if (cache.get(clave)) return;
    cache.put(clave, "1", SEGUNDOS_RECHAZO);
  } catch (err) {
    return;
  }
  registrarEntrada({ tipo: "rechazo", app: app, titulo: "" }, "descartado", motivo);
}

function registrarEntrada(entrada, resultado, motivo) {
  const fecha = instante();
  try {
    if (entrada.tipo !== "rechazo") {
      const clave = entrada.tipo === "sueno" ? CLAVE_SYNC_SUENO : CLAVE_SYNC_AUTOMATE;
      const previo = leerJSONPropiedad(clave) || {};
      PropertiesService.getScriptProperties().setProperty(clave, JSON.stringify({
        fecha: fecha,
        resultado: resultado,
        guardado: resultado === "guardado" ? fecha : previo.guardado || "",
        fuente: entrada.fuente || FUENTE_DEFECTO
      }));
    }
  } catch (err) {
    console.log("No se pudo guardar el estado de sincronización:", err && err.message || err);
  }
  const lock = LockService.getScriptLock();
  let bloqueado = false;
  try {
    bloqueado = lock.tryLock(10000);
    if (!bloqueado) return;
    const hoja = hojaConfigOculta(HOJA_REGISTRO, COLUMNAS_REGISTRO);
    const fila = [fecha, entrada.tipo, textoSeguro(entrada.app, 40), textoSeguro(entrada.titulo, 140), entrada.importe || "", resultado, textoSeguro(motivo, 140)].map(marcarCelda);
    const ultima = hoja.getLastRow();
    const previas = ultima > 1 ? hoja.getRange(2, 1, ultima - 1, COLUMNAS_REGISTRO.length).getValues() : [];
    const filas = previas.concat([fila]).slice(-MAX_REGISTRO);
    hoja.getRange(2, 1, filas.length, COLUMNAS_REGISTRO.length).setValues(filas);
    SpreadsheetApp.flush();
  } catch (err) {
    console.log("No se pudo anotar en el registro:", err && err.message || err);
  } finally {
    if (bloqueado) lock.releaseLock();
  }
}

function leerRegistro() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_REGISTRO);
  return leerFilas(hoja).slice(-MAX_REGISTRO).reverse().map(f => {
    const v = f.map(x => desmarcarCelda(x).replace(/^'/, ""));
    return { fecha: v[0], tipo: v[1], app: v[2], titulo: v[3], importe: parseFloat(v[4]) || null, resultado: v[5], motivo: v[6] };
  });
}

function conSeguimiento(clave, funcion) {
  const anotar = error => {
    try {
      const previo = leerJSONPropiedad(clave) || {};
      const estadoSync = error ? { ok: previo.ok || "", error: textoSeguro(error, 200), error_fecha: instante() } : { ok: instante(), error: "", error_fecha: "" };
      PropertiesService.getScriptProperties().setProperty(clave, JSON.stringify(estadoSync));
    } catch (err) {
      console.log("No se pudo guardar el estado de sincronización:", err && err.message || err);
    }
  };
  let resultado;
  try {
    resultado = funcion();
  } catch (err) {
    anotar(String(err && err.message || err) || "Error desconocido");
    throw err;
  }
  anotar(resultado && resultado.ok === false ? resultado.error || "Google respondió " + resultado.codigo : "");
  return resultado;
}

function leerActivadores(directo) {
  try {
    const cache = CacheService.getScriptCache();
    const guardado = directo || FRESCO ? null : cache.get(CLAVE_CACHE_ACTIVADORES);
    if (guardado) return JSON.parse(guardado);
    const instalados = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
    const estadoActivadores = {};
    Object.keys(ACTIVADORES).forEach(k => { estadoActivadores[k] = instalados.indexOf(ACTIVADORES[k]) >= 0; });
    cache.put(CLAVE_CACHE_ACTIVADORES, JSON.stringify(estadoActivadores), SEGUNDOS_CACHE_ACTIVADORES);
    return estadoActivadores;
  } catch (err) {
    console.log("No se pudieron leer los activadores:", err && err.message || err);
    return null;
  }
}

function crearActivador(clave) {
  const reloj = ScriptApp.newTrigger(ACTIVADORES[clave]).timeBased();
  if (clave === "correos") reloj.everyMinutes(MINUTOS_ACTIVADOR_CORREOS).create();
  else reloj.everyHours(1).create();
}

function healthConfigurado() {
  return ["HEALTH_CLIENT_ID", "HEALTH_CLIENT_SECRET", "HEALTH_REFRESH_TOKEN"].every(k => !!propiedadScript(k));
}

function instalarActivadores() {
  return conBloqueo(() => {
    PERFIL = null;
    olvidarPerfil();
    const activos = modulosEfectivos(perfilActual());
    const health = healthConfigurado();
    const instalados = ScriptApp.getProjectTriggers();
    const resultado = {};
    Object.keys(ACTIVADORES).forEach(clave => {
      const propios = instalados.filter(t => t.getHandlerFunction() === ACTIVADORES[clave]);
      const encendido = activos[MODULO_ACTIVADOR[clave]] === true && (clave !== "regla" || quiereAvisosRegla(leerRegla("").ajustes) || avisaPareja(leerPareja()));
      const falta = clave === "pasos" && encendido && !health;
      if (encendido && !falta) {
        propios.slice(1).forEach(t => ScriptApp.deleteTrigger(t));
        if (!propios.length) crearActivador(clave);
        resultado[clave] = propios.length ? "ya_estaba" : "instalado";
      } else {
        propios.forEach(t => ScriptApp.deleteTrigger(t));
        resultado[clave] = falta ? "falta_health" : propios.length ? "quitado" : "apagado";
      }
    });
    olvidarActivadores();
    return { ok: true, activadores_instalados: resultado, activadores: leerActivadores(true), version_backend: VERSION_BACKEND };
  });
}

function generarToken() {
  return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
}

function propiedadToken(clave) {
  return String(PropertiesService.getScriptProperties().getProperty(clave) || "").trim();
}

function huellaToken(token) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token, Utilities.Charset.UTF_8));
}

function huellasTokens(clave) {
  const lista = leerJSONPropiedad(clave);
  return Array.isArray(lista) ? lista.filter(h => typeof h === "string" && h) : [];
}

function apuntarHuellaToken(clave, token) {
  const huella = huellaToken(token);
  const lista = [huella].concat(huellasTokens(clave).filter(h => h !== huella)).slice(0, MAX_TOKENS_ANTERIORES);
  PropertiesService.getScriptProperties().setProperty(clave, JSON.stringify(lista));
}

function permisoToken(recibido) {
  if (tokenValido(recibido)) return PERMISO_TOTAL;
  if (typeof recibido !== "string" || !recibido || !propiedadToken(CLAVE_TOKEN)) return "";
  if (recibido === propiedadToken(CLAVE_TOKEN_AVISOS)) return PERMISO_AVISOS;
  return huellasTokens(CLAVE_AVISOS_PREVIOS).indexOf(huellaToken(recibido)) >= 0 ? PERMISO_AVISOS : "";
}

function esAccionAviso(accion) {
  return ACCIONES_AVISO.indexOf(limpiarVarMacro(accion)) >= 0;
}

function rechazoToken(error, recibido, permiso) {
  const cambiado = typeof recibido === "string" && !!recibido && huellasTokens(CLAVE_TOKENS_RETIRADOS).indexOf(huellaToken(recibido)) >= 0;
  const respuesta = { ok: false, error: error };
  if (cambiado) respuesta.token_cambiado = true;
  else if (permiso === PERMISO_AVISOS) respuesta.error = error + ": este solo sirve para enviar avisos";
  return respuesta;
}

function respuestaTokenAvisos() {
  return { ok: true, token_avisos: propiedadToken(CLAVE_TOKEN_AVISOS), previos: huellasTokens(CLAVE_AVISOS_PREVIOS).length, version_backend: VERSION_BACKEND };
}

function renovarTokenAvisos() {
  const propiedades = PropertiesService.getScriptProperties();
  propiedades.setProperty(CLAVE_TOKEN_AVISOS, generarToken());
  propiedades.deleteProperty(CLAVE_AVISOS_PREVIOS);
}

function tokenAvisos(datos) {
  if (datos.renovar !== true && propiedadToken(CLAVE_TOKEN_AVISOS)) return respuestaTokenAvisos();
  return conBloqueo(() => {
    if (!tokenValido(datos.token)) return rechazoToken("Token inválido", datos.token, "");
    if (datos.renovar === true) renovarTokenAvisos();
    else if (!propiedadToken(CLAVE_TOKEN_AVISOS)) PropertiesService.getScriptProperties().setProperty(CLAVE_TOKEN_AVISOS, generarToken());
    return respuestaTokenAvisos();
  });
}

function cambiarToken(datos) {
  const nuevo = datos.nuevo;
  if (typeof nuevo !== "string" || !TOKEN_NUEVO_VALIDO.test(nuevo)) return { ok: false, error: "El token nuevo no es válido" };
  return conBloqueo(() => {
    if (!tokenValido(datos.token)) return rechazoToken("Token inválido", datos.token, "");
    const huella = huellaToken(nuevo);
    const usado = nuevo === datos.token || nuevo === propiedadToken(CLAVE_TOKEN_AVISOS)
      || [CLAVE_AVISOS_PREVIOS, CLAVE_TOKENS_RETIRADOS].some(clave => huellasTokens(clave).indexOf(huella) >= 0);
    if (usado) return { ok: false, error: "El token nuevo ya se ha usado antes" };
    apuntarHuellaToken(CLAVE_TOKENS_RETIRADOS, datos.token);
    if (datos.anular_avisos === true) renovarTokenAvisos();
    else {
      if (!propiedadToken(CLAVE_TOKEN_AVISOS)) PropertiesService.getScriptProperties().setProperty(CLAVE_TOKEN_AVISOS, generarToken());
      apuntarHuellaToken(CLAVE_AVISOS_PREVIOS, datos.token);
    }
    PropertiesService.getScriptProperties().setProperty(CLAVE_TOKEN, nuevo);
    return Object.assign(respuestaTokenAvisos(), { cambiado: true });
  });
}

function prepararHojas(activos) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const antes = {};
  [NOMBRE_HOJA, HOJA_COMPARTIDOS, HOJA_DEVOLUCIONES, HOJA_GYM, HOJA_HABITOS, HOJA_SALUD, HOJA_TRATAMIENTOS, HOJA_CORREOS, HOJA_APRENDIZAJE_CORREOS, HOJA_REGLA, HOJA_REGISTRO].forEach(n => { antes[n] = !!libro.getSheetByName(n); });
  hojaConCabecera(NOMBRE_HOJA, CABECERA_GASTOS);
  hojaConfigOculta(HOJA_REGISTRO, COLUMNAS_REGISTRO);
  if (activos.gastos) {
    hojaCompartidos();
    hojaDevoluciones();
  }
  if (activos.gym) hojaGym();
  if (activos.habitos) hojaHabitos();
  if (activos.salud) hojaSalud();
  if (activos.tratamientos) hojaTratamientos();
  if (activos.regla) hojaRegla();
  if (activos.correos) {
    hojaCorreos();
    hojaAprendizajeCorreos();
  }
  return Object.keys(antes).filter(n => !antes[n] && !!libro.getSheetByName(n));
}

function inicializar(datos) {
  if (String(propiedadScript(CLAVE_TOKEN) || "").trim() && !tokenValido(datos && datos.token)) return { ok: false, error: ERROR_INICIALIZAR };
  return conBloqueo(() => {
    const propiedades = PropertiesService.getScriptProperties();
    const existente = String(propiedades.getProperty(CLAVE_TOKEN) || "").trim();
    const nuevo = !existente;
    if (!nuevo && !tokenValido(datos && datos.token)) return { ok: false, error: ERROR_INICIALIZAR };
    const habiaConfig = !!SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CONFIG);
    PERFIL = null;
    const config = leerConfig(true);
    if (config.error) return { ok: false, error: config.error.mensaje + ". Recupérala en Ajustes → Copia de seguridad", config_error: config.error };
    if (config.perfil_pendiente) escribirConfig(config);
    recordarPerfil(config.perfil);
    const activos = modulosEfectivos(config.perfil);
    const creadas = prepararHojas(activos);
    const token = nuevo ? generarToken() : "";
    if (nuevo) propiedades.setProperty(CLAVE_TOKEN, token);
    const filas = valoresHoja(NOMBRE_HOJA) || [];
    const respuesta = {
      ok: true,
      inicializado: true,
      nuevo: nuevo,
      configurado: (habiaConfig && !!config.perfil.nombre) || filasConDatos(filas).length > 0,
      hojas_creadas: creadas,
      perfil: config.perfil,
      modulos: activos,
      dia_inicio: config.presupuesto && config.presupuesto.dia_inicio || DIA_INICIO_DEFECTO,
      gemini: !!propiedadScript("GEMINI_API_KEY"),
      health: healthConfigurado(),
      version_backend: VERSION_BACKEND
    };
    if (nuevo) respuesta.token = token;
    return respuesta;
  });
}

function olvidarActivadores() {
  try {
    CacheService.getScriptCache().remove(CLAVE_CACHE_ACTIVADORES);
  } catch (err) {}
}

function ultimoGastoAviso(filas) {
  let ultimo = "";
  let fuente = "";
  for (let i = 1; i < filas.length; i++) {
    if (FUENTES_AVISO.indexOf(String(filas[i][6])) < 0) continue;
    const fecha = formatearFechaCelda(filas[i][0]);
    const hora = formatearHoraCelda(filas[i][1]);
    if (!esFechaValida(fecha) || !esHoraValida(hora)) continue;
    const momento = fecha + "T" + hora;
    if (momento <= ultimo) continue;
    ultimo = momento;
    fuente = String(filas[i][6]);
  }
  return ultimo ? { fecha: ultimo, resultado: "guardado", guardado: ultimo, fuente: fuente } : null;
}

function estadoSincronizacion(filas, directo) {
  let automate = leerJSONPropiedad(CLAVE_SYNC_AUTOMATE);
  if (!automate) automate = ultimoGastoAviso(filas);
  return {
    automate: automate,
    sueno: leerJSONPropiedad(CLAVE_SYNC_SUENO),
    pasos: leerJSONPropiedad(CLAVE_SYNC_PASOS),
    correos: leerJSONPropiedad(CLAVE_SYNC_CORREOS),
    activadores: leerActivadores(directo)
  };
}

function consultarSincronizacion() {
  const filas = leerJSONPropiedad(CLAVE_SYNC_AUTOMATE) ? [] : valoresHoja(NOMBRE_HOJA) || [];
  return {
    ok: true,
    sincronizacion: estadoSincronizacion(filas, true),
    registro: leerRegistro()
  };
}

function completarTarea(datos) {
  const listaId = String(datos.lista_id || "").trim();
  const tareaId = String(datos.id_tarea || "").trim();
  const completada = datos.completada !== false;
  if (!listaId || !tareaId) return { ok: false, error: "Falta la tarea o la lista" };
  try {
    const cambio = completada
      ? { status: "completed" }
      : { status: "needsAction", completed: null };
    const tarea = Tasks.Tasks.patch(cambio, listaId, tareaId);
    return { ok: true, tarea_completada: tarea.status === "completed", id_tarea: tareaId };
  } catch (err) {
    return { ok: false, error: "Google Tasks no aceptó el cambio: " + err.message };
  }
}

function leerTareas() {
  try {
    return medir("tasks_red", () => leerTareasRed());
  } catch (err) {
    console.log("Tasks en paralelo no respondió, uso el servicio:", err.message);
    marcarPerf("tasks_respaldo", String(err && err.message || err));
    return leerTareasServicio();
  }
}

function peticionTasks(ruta, parametros, token) {
  const consulta = Object.keys(parametros)
    .filter(k => parametros[k] !== undefined && parametros[k] !== null)
    .map(k => k + "=" + encodeURIComponent(parametros[k]))
    .join("&");
  return {
    url: URL_TASKS + ruta + (consulta ? "?" + consulta : ""),
    headers: { Authorization: "Bearer " + token },
    muteHttpExceptions: true
  };
}

function pedirTasks(peticion) {
  return UrlFetchApp.fetch(peticion.url, { headers: peticion.headers, muteHttpExceptions: true });
}

function respuestaTasks(res) {
  const codigo = res.getResponseCode();
  if (codigo !== 200) throw new Error("Google Tasks respondió " + codigo);
  return JSON.parse(res.getContentText());
}

function leerTareasRed() {
  const token = ScriptApp.getOAuthToken();
  const res = medir("tasks_listas", () => respuestaTasks(pedirTasks(peticionTasks("users/@me/lists", { maxResults: 100 }, token))));
  const listas = res.items || [];
  const tareas = [];
  tareas.hechas_hoy = 0;
  tareas.listas = listas.map(l => ({ id: l.id, nombre: l.title }));
  const hoy = new Date(Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd'T'00:00:00XXX"));
  const peticiones = [];
  listas.forEach(lista => {
    const ruta = "lists/" + encodeURIComponent(lista.id) + "/tasks";
    peticiones.push(peticionTasks(ruta, { showCompleted: true, showHidden: true, completedMin: hoy.toISOString(), maxResults: 100 }, token));
    peticiones.push(peticionTasks(ruta, { showCompleted: false, showHidden: false, maxResults: MAX_TAREAS_LISTA }, token));
  });
  const respuestas = peticiones.length ? medir("tasks_fetchall", () => UrlFetchApp.fetchAll(peticiones)) : [];
  listas.forEach((lista, i) => {
    try {
      const hechas = respuestaTasks(respuestas[i * 2]);
      tareas.hechas_hoy += (hechas.items || []).filter(t => t.status === "completed").length;
    } catch (err) {
      tareas.incompleto = true;
      console.log("No se pudieron contar las tareas hechas hoy:", err.message);
    }
    let pagina;
    try {
      pagina = respuestaTasks(respuestas[i * 2 + 1]);
    } catch (err) {
      tareas.incompleto = true;
      return;
    }
    let leidas = 0;
    while (pagina) {
      (pagina.items || []).forEach(t => {
        if (t.status === "completed" || (!t.title && !t.notes)) return;
        tareas.push({
          id: t.id,
          lista_id: lista.id,
          lista: lista.title,
          titulo: t.title || "",
          notas: String(t.notes || "").substring(0, MAX_NOTAS),
          vencimiento: t.due || null
        });
        leidas++;
      });
      const siguiente = pagina.nextPageToken;
      if (!siguiente || leidas >= MAX_TAREAS_LISTA * 3) break;
      try {
        pagina = medir("tasks_pendientes", () => respuestaTasks(pedirTasks(peticionTasks("lists/" + encodeURIComponent(lista.id) + "/tasks", { showCompleted: false, showHidden: false, maxResults: MAX_TAREAS_LISTA, pageToken: siguiente }, token))));
      } catch (err) {
        tareas.incompleto = true;
        break;
      }
    }
  });
  return tareas;
}

function claveCacheTareas() {
  return CLAVE_CACHE_TAREAS + "_" + Utilities.formatDate(new Date(), "Europe/Madrid", "yyyyMMdd");
}

function leerTareasCache() {
  const cache = CacheService.getScriptCache();
  const clave = claveCacheTareas();
  let version = null;
  try {
    const guardado = medir("cache_leer_tareas", () => cache.getAll([clave, CLAVE_VERSION_TAREAS]));
    version = guardado[CLAVE_VERSION_TAREAS] || null;
    if (!FRESCO && guardado[clave]) {
      const datos = JSON.parse(guardado[clave]);
      if (datos.v === version && Array.isArray(datos.lista)) {
        marcarPerf("cache_tareas", "acierto");
        const tareas = datos.lista;
        tareas.hechas_hoy = datos.hechas_hoy || 0;
        tareas.listas = datos.listas || [];
        return tareas;
      }
    }
  } catch (err) {}
  marcarPerf("cache_tareas", FRESCO ? "fresco" : "fallo");
  const tareas = leerTareas();
  if (tareas.listas && !tareas.incompleto) {
    try {
      cache.put(clave, JSON.stringify({ v: version, lista: tareas, hechas_hoy: tareas.hechas_hoy, listas: tareas.listas }), SEGUNDOS_CACHE_TAREAS);
    } catch (err) {
      console.log("No se pudieron cachear las tareas:", err.message);
    }
  }
  return tareas;
}

function invalidarTareas() {
  try {
    const cache = CacheService.getScriptCache();
    cache.put(CLAVE_VERSION_TAREAS, Utilities.getUuid(), SEGUNDOS_VERSION_TAREAS);
    cache.remove(claveCacheTareas());
  } catch (err) {
    console.log("No se pudo invalidar la caché de tareas:", err.message);
  }
}

function leerTareasServicio() {
  const tareas = [];
  tareas.hechas_hoy = 0;
  let listas = [];
  try {
    const res = medir("tasks_listas", () => Tasks.Tasklists.list({ maxResults: 100 }));
    listas = res.items || [];
  } catch (err) {
    return tareas;
  }
  tareas.listas = listas.map(l => ({ id: l.id, nombre: l.title }));
  const hoy = new Date(Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd'T'00:00:00XXX"));
  listas.forEach(lista => {
    try {
      const hechas = medir("tasks_hechas_hoy", () => Tasks.Tasks.list(lista.id, {
        showCompleted: true,
        showHidden: true,
        completedMin: hoy.toISOString(),
        maxResults: 100
      }));
      tareas.hechas_hoy += (hechas.items || []).filter(t => t.status === "completed").length;
    } catch (err) {
      tareas.incompleto = true;
      console.log("No se pudieron contar las tareas hechas hoy:", err.message);
    }
    let pagina = null;
    let leidas = 0;
    do {
      let res;
      try {
        res = medir("tasks_pendientes", () => Tasks.Tasks.list(lista.id, {
          showCompleted: false,
          showHidden: false,
          maxResults: MAX_TAREAS_LISTA,
          pageToken: pagina || undefined
        }));
      } catch (err) {
        tareas.incompleto = true;
        break;
      }
      (res.items || []).forEach(t => {
        if (t.status === "completed" || (!t.title && !t.notes)) return;
        tareas.push({
          id: t.id,
          lista_id: lista.id,
          lista: lista.title,
          titulo: t.title || "",
          notas: String(t.notes || "").substring(0, MAX_NOTAS),
          vencimiento: t.due || null
        });
        leidas++;
      });
      pagina = res.nextPageToken;
    } while (pagina && leidas < MAX_TAREAS_LISTA * 3);
  });
  return tareas;
}

function procesarImportacionLote(movimientos) {
  if (!Array.isArray(movimientos) || movimientos.length === 0) {
    return responderJSON({ ok: false, error: "Lista de movimientos vacía" });
  }
  if (movimientos.length > MAX_LOTE) {
    return responderJSON({ ok: false, error: `Máximo ${MAX_LOTE} movimientos por lote` });
  }

  const resultado = conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    const filasExistentes = hoja.getDataRange().getValues();
    const clavesExistentes = new Map();
    const aprendidas = categoriasAprendidas(filasExistentes);
    const apartadosPrevios = apartadosAprendidos(filasExistentes);

    for (let i = 1; i < filasExistentes.length; i++) {
      const f = filasExistentes[i];
      const clave = construirClaveDuplicado(formatearFechaCelda(f[0]), Math.abs(parseFloat(f[3]) || 0), f[4]);
      clavesExistentes.set(clave, (clavesExistentes.get(clave) || 0) + 1);
    }

    const nuevasFilas = [];
    const nuevosApartados = [];
    let omitidos = 0;

    movimientos.forEach(mov => {
      const fecha = String((mov && mov.fecha) || "").trim().substring(0, 10);
      const importeNum = Math.round(Math.abs(parseFloat(mov && mov.importe)) * 100) / 100;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !isFinite(importeNum) || importeNum === 0) {
        omitidos++;
        return;
      }

      const concepto = textoSeguro(mov.concepto, 140) || "Movimiento importado";
      const clave = construirClaveDuplicado(fecha, importeNum, concepto);
      const iguales = clavesExistentes.get(clave) || 0;
      const permitidas = Math.max(1, Math.min(parseInt(mov.cuadre, 10) || 1, MAX_REPETIDOS_CUADRE));
      if (iguales >= permitidas) {
        omitidos++;
        return;
      }
      clavesExistentes.set(clave, iguales + 1);

      const horaTexto = String(mov.hora || "").trim().substring(0, 5);
      const hora = /^\d{2}:\d{2}$/.test(horaTexto) ? horaTexto : "00:00";
      const banco = textoSeguro(mov.banco, 40) || "Excel";
      const deducida = nombresCategorias().indexOf(mov.categoria) >= 0 && mov.categoria !== "Otros"
        ? mov.categoria
        : clasificarConHistorial(concepto, normalizarTexto(concepto), aprendidas);
      const categoria = mov.categoria === "Otros" && deducida === "Ingreso" ? "Otros" : deducida;
      const origen = textoSeguro(mov.origen, 20) || "Excel";
      const apartado = !esGastoCategoria(categoria) ? "" : mov.apartado !== undefined ? apartadoValido(mov.apartado) : (apartadosPrevios[claveComercio(concepto)] || "");
      nuevasFilas.push([fecha, hora, banco, importeNum, concepto, categoria, origen, nuevoId()]);
      nuevosApartados.push([apartado]);
    });

    if (nuevasFilas.length > 0) {
      const primera = hoja.getLastRow() + 1;
      hoja.getRange(primera, 1, nuevasFilas.length, COLUMNAS_GASTOS).setValues(nuevasFilas);
      if (nuevosApartados.some(a => a[0])) {
        hoja.getRange(primera, COL_APARTADO, nuevosApartados.length, 1).setValues(nuevosApartados);
        asegurarCabeceraApartado(hoja);
      }
    }

    return { ok: true, importados: nuevasFilas.length, omitidos: omitidos };
  });

  return responderJSON(resultado);
}

function modificarMovimiento(datos) {
  const fila = parseInt(datos.fila, 10);
  const original = datos.original || {};
  if (!fila || fila < 2) {
    return { ok: false, error: "Fila no válida" };
  }

  let nuevaFila = null;
  if (datos.accion === "editar_movimiento") {
    const mov = datos.movimiento || {};
    const fecha = String(mov.fecha || "").trim().substring(0, 10);
    const importe = Math.round(Math.abs(parseFloat(mov.importe)) * 100) / 100;
    const horaTexto = String(mov.hora || "").trim().substring(0, 5);
    const concepto = textoSeguro(mov.concepto, 140);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return { ok: false, error: "Fecha no válida" };
    if (!isFinite(importe) || importe === 0) return { ok: false, error: "Importe no válido" };
    if (!concepto) return { ok: false, error: "El concepto no puede estar vacío" };
    if (nombresCategorias().indexOf(mov.categoria) < 0) return { ok: false, error: "Categoría no válida" };
    nuevaFila = [
      fecha,
      /^\d{2}:\d{2}$/.test(horaTexto) ? horaTexto : "00:00",
      textoSeguro(mov.banco, 40) || "Otro",
      importe,
      concepto,
      mov.categoria
    ];
  }

  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    if (fila > hoja.getLastRow()) {
      return { ok: false, error: "El movimiento ya no existe. Recarga el panel." };
    }

    const actual = hoja.getRange(fila, 1, 1, COLUMNAS_GASTOS).getValues()[0];
    const claveActual = construirClaveDuplicado(formatearFechaCelda(actual[0]), Math.abs(parseFloat(actual[3]) || 0), actual[4]);
    const claveOriginal = construirClaveDuplicado(String(original.fecha || "").substring(0, 10), Math.abs(parseFloat(original.importe) || 0), original.concepto);
    if (claveActual !== claveOriginal) {
      return { ok: false, error: "La hoja ha cambiado desde la última carga. Recarga el panel e inténtalo de nuevo." };
    }

    if (!nuevaFila) {
      hoja.deleteRow(fila);
      limpiarVinculos(String(actual[COL_ID - 1] || ""));
      return { ok: true, eliminado: true };
    }

    hoja.getRange(fila, 1, 1, 6).setValues([nuevaFila]);
    hoja.getRange(fila, COL_REVISADO).setValue(true);
    if (String(actual[5]) !== nuevaFila[5]) hoja.getRange(fila, COL_IA).setValue("");
    if (datos.movimiento.apartado !== undefined) {
      hoja.getRange(fila, COL_APARTADO).setValue(esGastoCategoria(nuevaFila[5]) ? apartadoValido(datos.movimiento.apartado) : "");
      asegurarCabeceraApartado(hoja);
    }
    asegurarCabeceraRevisado(hoja);
    return { ok: true, actualizado: true };
  });
}

function compartirGasto(datos) {
  const idGasto = String(datos.id_gasto || "").trim();
  const partes = Array.isArray(datos.partes) ? datos.partes : [];
  if (!idGasto) return { ok: false, error: "Falta el gasto" };

  const limpias = [];
  const nombres = {};
  for (let i = 0; i < partes.length; i++) {
    const p = partes[i] || {};
    const persona = textoSeguro(p.persona, 40);
    const importe = redondear(p.importe);
    const clave = normalizarTexto(persona);
    if (!persona) return { ok: false, error: "Hay una persona sin nombre" };
    if (!isFinite(importe) || importe === 0) return { ok: false, error: `Importe no válido para ${persona}` };
    if (nombres[clave]) return { ok: false, error: `${persona} está repetido` };
    nombres[clave] = importe;
    limpias.push([idGasto, persona, importe]);
  }

  return conBloqueo(() => {
    const movimientos = leerMovimientosPorId();
    const gasto = movimientos[idGasto];
    if (!gasto) return { ok: false, error: "El gasto ya no existe. Recarga el panel." };
    if (!esGastoCategoria(gasto.categoria)) return { ok: false, error: "Solo se pueden compartir gastos" };
    const total = limpias.reduce((t, f) => t + f[2], 0);
    if (total > gasto.importe + 0.005) return { ok: false, error: "Las partes suman más que el gasto" };

    const devoluciones = leerFilas(hojaDevoluciones());
    const reembolsado = centimosReembolsados(devoluciones, idGasto, "");
    if (aCentimos(total) + reembolsado > aCentimos(gasto.importe)) {
      return { ok: false, error: `El comercio ya te devolvió ${textoCentimos(reembolsado)}: las partes no pueden pasar de ${textoCentimos(Math.max(0, aCentimos(gasto.importe) - reembolsado))}` };
    }
    const devuelto = {};
    devoluciones.forEach(d => {
      if (String(d[1]) !== idGasto || esReembolsoComercio(d)) return;
      const clave = normalizarTexto(d[2]);
      devuelto[clave] = { persona: d[2], importe: (devuelto[clave] ? devuelto[clave].importe : 0) + Math.abs(parseFloat(d[3]) || 0) };
    });
    const claves = Object.keys(devuelto);
    for (let i = 0; i < claves.length; i++) {
      const d = devuelto[claves[i]];
      if (!(claves[i] in nombres)) return { ok: false, error: `${d.persona} ya te ha devuelto dinero. Quita antes esa devolución desde su Bizum.` };
      if (nombres[claves[i]] < d.importe - 0.005) return { ok: false, error: `${d.persona} ya te ha devuelto ${d.importe.toFixed(2)} €; no puede deberte menos` };
    }

    const hoja = hojaCompartidos();
    const filas = leerFilas(hoja);
    const resto = filas.filter(f => String(f[0]) !== idGasto);
    reescribir(hoja, filas.length, resto.concat(limpias), 3);
    return { ok: true, partes: limpias.length };
  });
}

function asignarBizum(datos) {
  const idBizum = String(datos.id_bizum || "").trim();
  const lista = Array.isArray(datos.asignaciones) ? datos.asignaciones : [];
  if (!idBizum) return { ok: false, error: "Falta el Bizum" };

  const limpias = [];
  const vistas = {};
  for (let i = 0; i < lista.length; i++) {
    const a = lista[i] || {};
    const idGasto = String(a.id_gasto || "").trim();
    const persona = textoSeguro(a.persona, 40);
    const importe = redondear(a.importe);
    if (!idGasto || !persona) return { ok: false, error: "Falta el gasto o la persona en una asignación" };
    if (!isFinite(importe) || importe === 0) return { ok: false, error: `Importe no válido para ${persona}` };
    const clave = idGasto + "|" + normalizarTexto(persona);
    if (vistas[clave]) return { ok: false, error: `${persona} aparece dos veces en el mismo gasto` };
    vistas[clave] = true;
    limpias.push({ idGasto, persona, importe, clave });
  }

  return conBloqueo(() => {
    const movimientos = leerMovimientosPorId();
    const bizum = movimientos[idBizum];
    if (!bizum) return { ok: false, error: "El Bizum ya no existe. Recarga el panel." };
    if (normalizarTexto(bizum.categoria) !== "ingreso") return { ok: false, error: "Solo se pueden asignar ingresos" };
    const total = limpias.reduce((t, a) => t + a.importe, 0);
    if (total > bizum.importe + 0.005) return { ok: false, error: "Las asignaciones suman más que el Bizum" };

    const hojaC = hojaCompartidos();
    const filasC = leerFilas(hojaC);
    const hojaD = hojaDevoluciones();
    const filasD = leerFilas(hojaD);
    const enCompras = filasD
      .filter(d => String(d[0]) === idBizum && esReembolsoComercio(d))
      .reduce((t, d) => t + aCentimos(d[3]), 0);
    if (aCentimos(total) + enCompras > aCentimos(bizum.importe)) {
      return { ok: false, error: `De este ingreso ya hay ${textoCentimos(enCompras)} como reembolso de una compra` };
    }
    const deudas = filasC.map(f => [String(f[0]), String(f[1]), Math.abs(parseFloat(f[2]) || 0)]);
    let deudasNuevas = false;
    const nuevasD = [];

    for (let i = 0; i < limpias.length; i++) {
      const a = limpias[i];
      const gasto = movimientos[a.idGasto];
      if (!gasto) return { ok: false, error: "Un gasto ya no existe. Recarga el panel." };
      if (!esGastoCategoria(gasto.categoria)) return { ok: false, error: "Solo se puede asignar a gastos" };
      const deuda = deudas.find(d => d[0] === a.idGasto && normalizarTexto(d[1]) === normalizarTexto(a.persona));
      const devueltoOtros = filasD
        .filter(d => String(d[0]) !== idBizum && String(d[1]) === a.idGasto && normalizarTexto(d[2]) === normalizarTexto(a.persona))
        .reduce((t, d) => t + Math.abs(parseFloat(d[3]) || 0), 0);
      if (deuda) {
        if (a.importe > deuda[2] - devueltoOtros + 0.005) {
          return { ok: false, error: `A ${deuda[1]} solo le quedan ${(deuda[2] - devueltoOtros).toFixed(2)} € por devolver` };
        }
        a.persona = deuda[1];
      } else {
        const repartido = deudas.filter(d => d[0] === a.idGasto).reduce((t, d) => t + d[2], 0);
        const reembolsado = centimosReembolsados(filasD, a.idGasto, "");
        if (aCentimos(repartido) + aCentimos(a.importe) + reembolsado > aCentimos(gasto.importe)) return { ok: false, error: "La asignación supera lo que queda por repartir de ese gasto" };
        deudas.push([a.idGasto, a.persona, a.importe]);
        deudasNuevas = true;
      }
      nuevasD.push([idBizum, a.idGasto, a.persona, a.importe]);
    }

    if (deudasNuevas) reescribir(hojaC, filasC.length, deudas, 3);
    const restoD = filasD.filter(d => String(d[0]) !== idBizum || esReembolsoComercio(d));
    reescribir(hojaD, filasD.length, restoD.concat(nuevasD), 4);
    SpreadsheetApp.flush();
    return { ok: true, asignaciones: nuevasD.length };
  });
}

function aCentimos(valor) {
  return Math.round(Math.abs(parseFloat(valor) || 0) * 100);
}

function textoCentimos(centimos) {
  return (centimos / 100).toFixed(2).replace(".", ",") + " €";
}

function esReembolsoComercio(fila) {
  return String(fila[2] == null ? "" : fila[2]).trim() === "";
}

function centimosReembolsados(filas, idGasto, salvoIngreso) {
  return filas
    .filter(d => esReembolsoComercio(d) && String(d[1]) === idGasto && String(d[0]) !== salvoIngreso)
    .reduce((t, d) => t + aCentimos(d[3]), 0);
}

function reembolsar(datos) {
  const idIngreso = String(datos.id_ingreso || "").trim();
  if (!idIngreso) return { ok: false, error: "Falta el ingreso" };
  if (!Array.isArray(datos.asignaciones)) return { ok: false, error: "Faltan las compras del reembolso" };
  if (datos.asignaciones.length > MAX_REEMBOLSOS) return { ok: false, error: "Demasiadas compras en un mismo reembolso" };

  const limpias = [];
  const vistas = {};
  for (let i = 0; i < datos.asignaciones.length; i++) {
    const a = datos.asignaciones[i] || {};
    const idGasto = String(a.id_gasto || "").trim();
    const centimos = Math.round(parseFloat(a.importe) * 100);
    if (!idGasto) return { ok: false, error: "Falta la compra del reembolso" };
    if (!isFinite(centimos) || centimos <= 0) return { ok: false, error: "Importe de reembolso no válido" };
    if (vistas[idGasto]) return { ok: false, error: "La misma compra aparece dos veces" };
    vistas[idGasto] = true;
    limpias.push({ idGasto: idGasto, centimos: centimos });
  }

  return conBloqueo(() => {
    const movimientos = leerMovimientosPorId();
    const ingreso = movimientos[idIngreso];
    if (!ingreso) return { ok: false, error: "El ingreso ya no existe. Recarga el panel." };
    if (limpias.length && normalizarTexto(ingreso.categoria) !== "ingreso") return { ok: false, error: "Solo se pueden enlazar ingresos" };

    const hoja = hojaDevoluciones();
    const filas = leerFilas(hoja);
    const enDeudas = filas
      .filter(d => String(d[0]) === idIngreso && !esReembolsoComercio(d))
      .reduce((t, d) => t + aCentimos(d[3]), 0);
    const total = limpias.reduce((t, a) => t + a.centimos, 0);
    const libre = aCentimos(ingreso.importe) - enDeudas;
    if (total > libre) return { ok: false, error: `El reembolso suma ${textoCentimos(total)} y solo quedan ${textoCentimos(Math.max(0, libre))} de este ingreso` };

    const deudas = limpias.length ? leerFilas(hojaCompartidos()) : [];
    for (let i = 0; i < limpias.length; i++) {
      const a = limpias[i];
      const gasto = movimientos[a.idGasto];
      if (!gasto) return { ok: false, error: "Una compra ya no existe. Recarga el panel." };
      if (!esGastoCategoria(gasto.categoria)) return { ok: false, error: "Solo se puede reembolsar un gasto" };
      const repartido = deudas.filter(d => String(d[0]) === a.idGasto).reduce((t, d) => t + aCentimos(d[2]), 0);
      const queda = aCentimos(gasto.importe) - repartido - centimosReembolsados(filas, a.idGasto, idIngreso);
      if (a.centimos > queda) return { ok: false, error: `De esa compra solo se pueden devolver ${textoCentimos(Math.max(0, queda))}` };
    }

    const resto = filas.filter(d => String(d[0]) !== idIngreso || !esReembolsoComercio(d));
    reescribir(hoja, filas.length, resto.concat(limpias.map(a => [idIngreso, a.idGasto, "", a.centimos / 100])), 4);
    SpreadsheetApp.flush();
    return { ok: true, reembolsos: limpias.length, sobrante: (libre - total) / 100 };
  });
}

function marcarRevisado(datos) {
  const lista = Array.isArray(datos.ids) ? datos.ids : [datos.id];
  const buscados = {};
  lista.forEach(id => {
    const limpio = String(id || "").trim();
    if (limpio) buscados[limpio] = true;
  });
  if (!Object.keys(buscados).length) return { ok: false, error: "Falta el movimiento" };
  const valor = datos.revisado === false ? "" : true;

  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    asegurarIds(hoja);
    const ultima = hoja.getLastRow();
    if (ultima < 2) return { ok: true, revisados: 0 };
    const ids = hoja.getRange(2, COL_ID, ultima - 1, 1).getValues();
    const rango = hoja.getRange(2, COL_REVISADO, ultima - 1, 1);
    const marcas = rango.getValues();
    let cambiados = 0;
    for (let i = 0; i < ids.length; i++) {
      if (!buscados[String(ids[i][0])]) continue;
      marcas[i][0] = valor;
      cambiados++;
    }
    if (cambiados) {
      rango.setValues(marcas);
      asegurarCabeceraRevisado(hoja);
    }
    return { ok: true, revisados: cambiados };
  });
}

function asegurarCabeceraRevisado(hoja) {
  if (String(hoja.getRange(1, COL_REVISADO).getValue()) === "") hoja.getRange(1, COL_REVISADO).setValue("revisado");
}

function asegurarCabeceraApartado(hoja) {
  if (String(hoja.getRange(1, COL_APARTADO).getValue()) === "") hoja.getRange(1, COL_APARTADO).setValue("apartado");
}

function apartadoValido(valor) {
  const limpio = normalizarTexto(String(valor || "")).trim();
  const opciones = apartadosConocidos(perfilActual()).concat([SIN_APARTADO]);
  for (let i = 0; i < opciones.length; i++) {
    if (normalizarTexto(opciones[i]) === limpio) return opciones[i];
  }
  return "";
}

function apartadosAprendidos(filas) {
  const mapa = Object.create(null);
  const momentos = Object.create(null);
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    if (!esGastoCategoria(String(f[5] || "").trim())) continue;
    const clave = claveComercio(f[4]);
    if (!clave) continue;
    const momento = formatearFechaCelda(f[0]) + " " + formatearHoraCelda(f[1]);
    if (!(clave in mapa) || momento >= momentos[clave]) {
      mapa[clave] = apartadoValido(f[COL_APARTADO - 1]);
      momentos[clave] = momento;
    }
  }
  return mapa;
}

function asegurarCabeceraIA(hoja) {
  if (String(hoja.getRange(1, COL_IA).getValue()) === "") hoja.getRange(1, COL_IA).setValue("ia");
}

function confianzaIA(valor) {
  if (valor === "" || valor === null || valor === undefined) return null;
  const n = parseFloat(String(valor).replace(",", "."));
  return isFinite(n) ? Math.max(0, Math.min(1, n)) : null;
}

function esDudosaIA(fila) {
  const confianza = confianzaIA(fila[COL_IA - 1]);
  return confianza !== null && confianza < UMBRAL_IA && !esVerdadero(fila[COL_REVISADO - 1]);
}

function esComercioNuevo(concepto, aprendidas) {
  if (/^bizum\b/.test(normalizarTexto(concepto))) return false;
  const clave = claveComercio(concepto);
  return Boolean(clave) && !(aprendidas && aprendidas[clave]);
}

function clasificarConIA(concepto, importe) {
  const propiedades = PropertiesService.getScriptProperties();
  const clave = propiedades.getProperty("GEMINI_API_KEY");
  if (!clave) return null;
  const modelo = propiedades.getProperty("GEMINI_MODELO") || MODELO_IA;
  const lista = categoriasGasto();
  const nombres = lista.map(c => c.nombre);
  const guia = lista.map(c => "- " + c.nombre + (c.palabras.length ? " (p. ej.: " + c.palabras.slice(0, EJEMPLOS_IA).join(", ") + ")" : "")).join("\n");
  const instrucciones = "Eres un clasificador de gastos bancarios de un estudiante universitario en España. " + 
    "Elige la categoría que mejor encaje para el comercio del movimiento, usando solo una de esta lista:\n" + guia +
    "\nComida es supermercados, restaurantes, bares de comidas o cenas reales y comida a domicilio. Snacks es picoteo y consumo suelto: cafés de la cafetería de la universidad, máquinas vending, chuches, golosinas y picoteo en los descansos del trabajo. Universidad es solo gasto académico (matrícula, libros, copistería, material). Regalos es lo que se compra para regalar (floristerías, jugueterías, perfumerías, tarjetas regalo). Ocio es cine, conciertos, eventos y entretenimiento, nunca comer o beber fuera." +
    "\nSi no lo reconoces o no encaja claramente, usa \"Otros\". " +
    "Devuelve también \"confianza\" entre 0 y 1: alta solo si conoces el comercio y la categoría es clara.";
  try {
    const respuesta = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(modelo) + ":generateContent", {
      method: "post",
      contentType: "application/json",
      headers: { "x-goog-api-key": clave },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        systemInstruction: { parts: [{ text: instrucciones }] },
        contents: [{ role: "user", parts: [{ text: "Movimiento: " + sinDatosSensibles(concepto) + "\nImporte: " + redondear(importe) + " EUR" }] }],
        generationConfig: {
          temperature: 0,
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              categoria: { type: "STRING", enum: nombres },
              confianza: { type: "NUMBER" }
            },
            required: ["categoria", "confianza"]
          }
        }
      })
    });
    if (respuesta.getResponseCode() !== 200) {
      console.log("IA no disponible:", respuesta.getResponseCode(), textoSeguro(respuesta.getContentText(), 300));
      return null;
    }
    const json = JSON.parse(respuesta.getContentText());
    const candidato = json.candidates && json.candidates[0];
    const partes = candidato && candidato.content && candidato.content.parts;
    if (!partes || !partes.length) return null;
    const resultado = JSON.parse(partes[0].text);
    const confianza = confianzaIA(resultado.confianza);
    if (nombres.indexOf(resultado.categoria) < 0 || confianza === null) return null;
    return { categoria: resultado.categoria, confianza: Math.round(confianza * 100) / 100 };
  } catch (err) {
    console.log("IA falló:", err && err.message || err);
    return null;
  }
}

function limpiarPresupuesto(objeto, apartados) {
  const APARTADOS = apartados;
  const datos = objeto && typeof objeto === "object" ? objeto : {};
  const dia = parseInt(datos.dia_inicio, 10);
  return {
    inicio: esClaveCiclo(datos.inicio) ? String(datos.inicio) : "",
    dia_inicio: dia >= 1 && dia <= 31 ? dia : DIA_INICIO_DEFECTO,
    ajustes: limpiarImportes(datos.ajustes, APARTADOS, true),
    meses: limpiarCiclos(datos.meses, ["base"].concat(APARTADOS), false),
    cierres: ultimosCierres(limpiarCiclos(datos.cierres, APARTADOS, true)),
    correcciones: limpiarCorrecciones(datos.correcciones, APARTADOS),
    cobro: limpiarCobro(datos.cobro, APARTADOS),
    suscripciones_canceladas: limpiarCanceladas(datos.suscripciones_canceladas),
    gym_plan: limpiarPlanGym(datos.gym_plan),
    pequenos: limpiarPequenos(datos.pequenos),
    reembolsos_descartados: limpiarDescartados(datos.reembolsos_descartados),
    periodicos: limpiarPeriodicos(datos.periodicos, APARTADOS),
    periodicos_descartados: limpiarComercios(datos.periodicos_descartados),
    resumenes: limpiarResumenes(datos.resumenes),
    historico_ciclos: limpiarHistoricoCiclos(datos.historico_ciclos),
    cuadre: limpiarCuadre(datos.cuadre)
  };
}

function limpiarCuadre(objeto) {
  const o = objeto && typeof objeto === "object" && !Array.isArray(objeto) ? objeto : {};
  const vistos = {};
  const pendientes = parseInt(o.pendientes, 10);
  return {
    hecho: esDiaValido(o.hecho) ? String(o.hecho) : "",
    hasta: esDiaValido(o.hasta) ? String(o.hasta) : "",
    saldo: numeroEntre(o.saldo, -MAX_OBJETIVO, MAX_OBJETIVO),
    diferencia: numeroEntre(o.diferencia, -MAX_OBJETIVO, MAX_OBJETIVO),
    pendientes: pendientes > 0 ? Math.min(pendientes, 9999) : 0,
    ignorados: (Array.isArray(o.ignorados) ? o.ignorados : []).filter(x => {
      if (!x || !CLAVE_IGNORADO.test(String(x.clave || "")) || !esDiaValido(x.dia) || vistos[x.clave]) return false;
      vistos[x.clave] = true;
      return true;
    }).map(x => ({ clave: String(x.clave), dia: String(x.dia) })).slice(-MAX_IGNORADOS)
  };
}

function cambiarCuadre(actual, cambios) {
  const previo = limpiarCuadre(actual);
  const ultimo = cambios.ultimo && typeof cambios.ultimo === "object" && !Array.isArray(cambios.ultimo) ? cambios.ultimo : null;
  const base = ultimo ? limpiarCuadre(ultimo) : previo;
  if (ultimo && (!base.hecho || !base.hasta)) return { error: "Fecha de cuadre no válida" };
  const marcas = cambios.ignorados && typeof cambios.ignorados === "object" && !Array.isArray(cambios.ignorados) ? cambios.ignorados : {};
  const hoy = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd");
  const limite = Utilities.formatDate(new Date(Date.now() - DIAS_IGNORADO * 86400000), "Europe/Madrid", "yyyy-MM-dd");
  const ignorados = previo.ignorados
    .filter(x => x.dia >= limite && !Object.prototype.hasOwnProperty.call(marcas, x.clave))
    .concat(Object.keys(marcas).filter(clave => marcas[clave] === true).map(clave => ({ clave: clave, dia: hoy })));
  return { cuadre: limpiarCuadre(Object.assign({}, base, { ignorados: ignorados })) };
}

function limpiarResumenes(objeto) {
  const limpio = {};
  if (!objeto || typeof objeto !== "object" || Array.isArray(objeto)) return limpio;
  Object.keys(objeto).filter(esClaveCiclo).sort().forEach(clave => {
    const resumen = limpiarResumen(objeto[clave]);
    if (resumen) limpio[clave] = resumen;
  });
  const recientes = {};
  Object.keys(limpio).slice(-MAX_RESUMENES).forEach(clave => { recientes[clave] = limpio[clave]; });
  return recientes;
}

function limpiarResumen(r) {
  if (!r || typeof r !== "object" || Array.isArray(r)) return null;
  const gasto = numeroEntre(r.gasto, 0, MAX_IMPORTE_RESUMEN);
  if (gasto === null) return null;
  const cat = {};
  if (r.cat && typeof r.cat === "object" && !Array.isArray(r.cat)) {
    Object.keys(r.cat).slice(0, MAX_CATEGORIAS_RESUMEN).forEach(nombre => {
      const clave = String(nombre).trim().substring(0, 40);
      const n = numeroEntre(r.cat[nombre], 0, MAX_IMPORTE_RESUMEN);
      if (clave && n !== null && n > 0.004) cat[clave] = n;
    });
  }
  return {
    gasto: gasto,
    con_ahorro: numeroEntre(r.con_ahorro, 0, MAX_IMPORTE_RESUMEN) || 0,
    ingresos: numeroEntre(r.ingresos, 0, MAX_IMPORTE_RESUMEN) || 0,
    ahorro: numeroEntre(r.ahorro, -MAX_IMPORTE_RESUMEN, MAX_IMPORTE_RESUMEN) || 0,
    intereses: numeroEntre(r.intereses, 0, MAX_IMPORTE_RESUMEN) || 0,
    sobro: r.sobro === null || r.sobro === undefined ? null : numeroEntre(r.sobro, -MAX_IMPORTE_RESUMEN, MAX_IMPORTE_RESUMEN),
    completo: r.completo === true,
    cat: cat
  };
}

function limpiarHistoricoCiclos(h) {
  const o = h && typeof h === "object" && !Array.isArray(h) ? h : {};
  return {
    hecho: esDiaValido(o.hecho) ? String(o.hecho) : "",
    primera: esDiaValido(o.primera) ? String(o.primera) : ""
  };
}

function ultimosCierres(cierres) {
  const recientes = {};
  Object.keys(cierres).sort().slice(-MAX_CIERRES).forEach(clave => { recientes[clave] = cierres[clave]; });
  return recientes;
}

function limpiarBloqueConfig(bloque, objeto, apartados) {
  if (bloque === "perfil") return limpiarPerfil(objeto);
  return bloque === "ahorro" ? limpiarAhorro(objeto) : limpiarPresupuesto(objeto, apartados);
}

function unirConfig(config) {
  if (!config.presupuesto || !config.ahorro) return null;
  return Object.assign({}, config.presupuesto, { ahorro: config.ahorro });
}

function huellaConfig(texto) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, texto, Utilities.Charset.UTF_8)
    .map(b => (b & 0xff).toString(16).padStart(2, "0"))
    .join("");
}

function trocearConfig(texto) {
  const partes = [];
  let desde = 0;
  while (desde < texto.length) {
    let hasta = Math.min(desde + TAMANO_PARTE, texto.length);
    const ultimo = texto.charCodeAt(hasta - 1);
    if (hasta < texto.length && ultimo >= 0xd800 && ultimo <= 0xdbff) hasta--;
    partes.push(texto.substring(desde, hasta));
    desde = hasta;
  }
  return partes;
}

function marcarCelda(valor) {
  return MARCA_CELDA + String(valor);
}

function desmarcarCelda(valor) {
  const texto = String(valor == null ? "" : valor);
  return texto.charAt(0) === MARCA_CELDA ? texto.slice(1) : texto;
}

function celdasBloque(texto) {
  return [texto.length, huellaConfig(texto)].concat(trocearConfig(texto)).map(marcarCelda);
}

function leerCeldasBloque(celdas) {
  const texto = celdas.slice(2).map(desmarcarCelda).join("");
  if (!texto || Number(desmarcarCelda(celdas[0])) !== texto.length || desmarcarCelda(celdas[1]) !== huellaConfig(texto)) return null;
  try {
    const datos = JSON.parse(texto);
    return datos && typeof datos === "object" && !Array.isArray(datos) ? datos : null;
  } catch (err) {
    return null;
  }
}

function igualarFilas(filas, minimo) {
  const ancho = Math.max.apply(null, filas.map(f => f.length).concat([minimo || 0]));
  return filas.map(f => f.concat(new Array(ancho - f.length).fill("")));
}

function errorConfig(motivo, bloques) {
  const mensajes = {
    falta: "No se encuentra la configuración en la pestaña Config",
    danada: "La configuración guardada en la pestaña Config está dañada (" + bloques.join(" y ") + ")",
    propiedades: "La configuración antigua de las propiedades del script no se puede leer (" + bloques.join(" y ") + ")"
  };
  return { motivo: motivo, bloques: bloques, mensaje: mensajes[motivo] };
}

function interpretarConfig(valores) {
  const config = { presupuesto: null, ahorro: null, perfil: null, vacia: true, error: null };
  const filas = (valores || []).slice(1);
  const filaDe = (bloque) => filas.filter(f => desmarcarCelda(f[0]) === bloque)[0];
  const malos = [];
  const filaPerfil = filaDe("perfil");
  const datosPerfil = filaPerfil ? leerCeldasBloque(filaPerfil.slice(2)) : null;
  if (datosPerfil) {
    config.perfil = limpiarPerfil(datosPerfil);
    config.perfil_ampliar = datosPerfil.palabras_ignoradas === undefined;
  }
  const apartados = apartadosConocidos(config.perfil || limpiarPerfil(null));
  BLOQUES_OBLIGATORIOS.forEach(bloque => {
    const fila = filaDe(bloque);
    if (fila) config.vacia = false;
    const datos = fila ? leerCeldasBloque(fila.slice(2)) : null;
    if (datos) config[bloque] = limpiarBloqueConfig(bloque, datos, apartados);
    else malos.push(bloque);
  });
  if (filaPerfil) {
    config.vacia = false;
    if (!datosPerfil) malos.push("perfil");
  }
  if (malos.length) config.error = errorConfig(config.vacia ? "falta" : "danada", malos);
  return config;
}

function leerConfigHoja() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CONFIG);
  return interpretarConfig(hoja ? hoja.getDataRange().getValues() : null);
}

function configMigrada() {
  return PropertiesService.getScriptProperties().getProperty(CLAVE_CONFIG_MIGRADA) === "1";
}

function leerConfig(enBloqueo) {
  if (!enBloqueo) {
    const rapida = interpretarConfig(valoresHoja(HOJA_CONFIG));
    if (!rapida.error) return conPerfil(rapida);
    olvidarInfoLibro();
  }
  const actual = leerConfigHoja();
  if (!actual.vacia || configMigrada()) return conPerfil(actual);
  if (enBloqueo) return migrarConfig();
  try {
    return conBloqueo(() => {
      const otra = leerConfigHoja();
      return !otra.vacia || configMigrada() ? conPerfil(otra) : migrarConfig();
    });
  } catch (err) {
    console.log("No se pudo migrar la configuración:", err && err.message || err);
    return configDePropiedades();
  }
}

function configDePropiedades() {
  const config = { presupuesto: null, ahorro: null, perfil: limpiarPerfil(null), vacia: true, error: null };
  const propiedades = PropertiesService.getScriptProperties();
  const malos = [];
  const apartados = apartadosConocidos(config.perfil);
  [["presupuesto", CLAVE_PRESUPUESTO], ["ahorro", CLAVE_AHORRO]].forEach(par => {
    try {
      config[par[0]] = limpiarBloqueConfig(par[0], JSON.parse(propiedades.getProperty(par[1]) || "null"), apartados);
    } catch (err) {
      malos.push(par[0]);
    }
  });
  if (malos.length) config.error = errorConfig("propiedades", malos);
  return config;
}

function migrarConfig() {
  const config = configDePropiedades();
  if (config.error) return config;
  escribirConfig(config);
  copiaSinFallar(config, "migracion");
  config.vacia = false;
  return config;
}

function textoBloque(bloque, datos) {
  const texto = JSON.stringify(datos);
  if (texto.length > MAX_CONFIG) {
    throw new Error("La configuración de " + bloque + " ocupa " + texto.length + " caracteres y el máximo es " + MAX_CONFIG + ". No se ha guardado nada");
  }
  return texto;
}

function hojaConfigOculta(nombre, cabecera) {
  const existia = !!SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nombre);
  const hoja = hojaConCabecera(nombre, cabecera);
  if (!existia) {
    try {
      hoja.hideSheet();
    } catch (err) {
      console.log("No se pudo ocultar la pestaña " + nombre + ":", err && err.message || err);
    }
  }
  return hoja;
}

function escribirConfig(config) {
  if (!config.perfil) config.perfil = limpiarPerfil(null);
  const ahora = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd HH:mm");
  const filas = BLOQUES_CONFIG.map(bloque => [bloque, marcarCelda(ahora)].concat(celdasBloque(textoBloque(bloque, config[bloque]))));
  const hoja = hojaConfigOculta(HOJA_CONFIG, CABECERA_CONFIG);
  const tabla = igualarFilas([CABECERA_CONFIG].concat(filas), hoja.getLastColumn());
  tabla[0] = tabla[0].map((v, i) => i < CABECERA_CONFIG.length ? v : "parte_" + (i - CABECERA_CONFIG.length + 1));
  hoja.getRange(1, 1, tabla.length, tabla[0].length).setValues(tabla);
  SpreadsheetApp.flush();
  if (LECTURA) delete LECTURA[HOJA_CONFIG];
  if (!configMigrada()) PropertiesService.getScriptProperties().setProperty(CLAVE_CONFIG_MIGRADA, "1");
  recordarPerfil(config.perfil);
}

function metadatosCopias(hoja) {
  const ultima = hoja.getLastRow();
  if (ultima < 2) return [];
  return hoja.getRange(2, 1, ultima - 1, 4).getValues().map((f, i) => ({
    fila: i + 2,
    id: desmarcarCelda(f[0]),
    fecha: desmarcarCelda(f[1]),
    motivo: desmarcarCelda(f[2])
  }));
}

function asegurarFilas(hoja, necesarias) {
  const hay = hoja.getMaxRows();
  if (hay < necesarias) hoja.insertRowsAfter(hay, necesarias - hay + 100);
}

function guardarCopia(config, motivo) {
  const hoja = hojaConfigOculta(HOJA_COPIAS, CABECERA_COPIAS);
  const id = Date.now() + "-" + Utilities.getUuid().replace(/-/g, "").substring(0, 8);
  const fecha = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd HH:mm");
  const filas = igualarFilas(BLOQUES_CONFIG.filter(bloque => config[bloque]).map(bloque =>
    [id, fecha, motivo, bloque].map(marcarCelda).concat(celdasBloque(textoBloque(bloque, config[bloque])))
  ));
  const inicio = hoja.getLastRow() + 1;
  asegurarFilas(hoja, inicio + filas.length - 1);
  hoja.getRange(inicio, 1, filas.length, filas[0].length).setValues(filas);
  rotarCopias(hoja);
  SpreadsheetApp.flush();
  return id;
}

function rotarCopias(hoja) {
  const filas = metadatosCopias(hoja);
  const ids = filas.map(f => f.id).filter((id, i, todos) => todos.indexOf(id) === i);
  const sobran = ids.slice(0, Math.max(0, ids.length - MAX_COPIAS));
  if (!sobran.length) return;
  filas.filter(f => sobran.indexOf(f.id) >= 0).reverse().forEach(f => hoja.deleteRow(f.fila));
}

function copiaSinFallar(config, motivo) {
  try {
    guardarCopia(config, motivo);
  } catch (err) {
    console.log("No se pudo guardar la copia de la configuración:", err && err.message || err);
  }
}

function copiaDiaria(config) {
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_COPIAS);
    const hoy = hoyMadrid();
    if (hoja && metadatosCopias(hoja).some(f => f.fecha.substring(0, 10) === hoy && MOTIVOS_DEL_DIA.indexOf(f.motivo) >= 0)) return;
  } catch (err) {
    console.log("No se pudieron revisar las copias:", err && err.message || err);
    return;
  }
  copiaSinFallar(config, "diaria");
}

function leerCopias() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_COPIAS);
  if (!hoja || hoja.getLastRow() < 2) return [];
  const porId = {};
  const orden = [];
  hoja.getDataRange().getValues().slice(1).forEach(f => {
    const id = desmarcarCelda(f[0]);
    const bloque = desmarcarCelda(f[3]);
    if (!id || BLOQUES_CONFIG.indexOf(bloque) < 0) return;
    if (!porId[id]) {
      porId[id] = { id: id, fecha: desmarcarCelda(f[1]), motivo: desmarcarCelda(f[2]), tamano: 0, crudos: {} };
      orden.push(id);
    }
    const datos = leerCeldasBloque(f.slice(4));
    if (!datos) return;
    porId[id].crudos[bloque] = datos;
    porId[id].tamano += Number(desmarcarCelda(f[4])) || 0;
  });
  return orden.map(id => {
    const c = porId[id];
    const perfil = c.crudos.perfil ? limpiarPerfil(c.crudos.perfil) : null;
    const apartados = apartadosConocidos(perfil || perfilActual());
    return {
      id: c.id,
      fecha: c.fecha,
      motivo: c.motivo,
      tamano: c.tamano,
      presupuesto: c.crudos.presupuesto ? limpiarPresupuesto(c.crudos.presupuesto, apartados) : null,
      ahorro: c.crudos.ahorro ? limpiarAhorro(c.crudos.ahorro) : null,
      perfil: perfil
    };
  }).filter(c => c.presupuesto && c.ahorro).reverse();
}

function resumenConfig(config) {
  const p = config.presupuesto;
  const a = config.ahorro;
  const ultimo = Object.keys(p.meses).sort().pop();
  return {
    dia_inicio: p.dia_inicio,
    base: ultimo ? p.meses[ultimo].base || 0 : 0,
    ciclos: Object.keys(p.meses).length,
    cierres: Object.keys(p.cierres).length,
    resumenes: Object.keys(p.resumenes || {}).length,
    cobro: p.cobro.activo ? 1 : 0,
    nominas: p.cobro.nominas.length,
    pequenos: p.pequenos.sacados.length,
    periodicos: p.periodicos.length,
    saldo: a.saldo,
    metas: a.metas.filter(m => !m.pagada).length,
    pagadas: a.metas.filter(m => m.pagada).length,
    cubiertos: a.cubiertos.length,
    nombres: a.metas.filter(m => !m.pagada).map(m => m.nombre)
  };
}

function listarCopias() {
  return leerCopias().map(c => ({ id: c.id, fecha: c.fecha, motivo: c.motivo, tamano: c.tamano, resumen: resumenConfig(c) }));
}

function bloquesExportables(config) {
  const apartados = apartadosConocidos(config.perfil);
  const salida = {};
  BLOQUES_CONFIG.forEach(bloque => {
    salida[bloque] = limpiarBloqueConfig(bloque, JSON.parse(JSON.stringify(config[bloque] || null)), apartados);
  });
  return salida;
}

function llevaSecreto(texto) {
  const propiedades = PropertiesService.getScriptProperties();
  return CLAVES_SECRETAS.some(clave => {
    const valor = String(propiedades.getProperty(clave) || "").trim();
    return valor.length >= 8 && texto.indexOf(valor) >= 0;
  });
}

function exportarConfig() {
  const config = leerConfig(false);
  if (config.error) return { ok: false, error: config.error.mensaje, config_error: config.error };
  const exportado = Object.assign({
    app: APP_CONFIG,
    formato: FORMATO_CONFIG,
    exportado_en: Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd'T'HH:mm:ssXXX"),
    version_backend: VERSION_BACKEND
  }, bloquesExportables(config));
  if (llevaSecreto(JSON.stringify(exportado))) return { ok: false, error: "La copia contiene una clave secreta del backend y no se ha exportado. Revisa el perfil" };
  return { ok: true, config: exportado };
}

function repartoExcedido(ahorro) {
  return ahorro.metas.reduce((t, m) => t + m.reparto, 0) > 100.004;
}

function validarImportada(objeto) {
  if (!objeto || typeof objeto !== "object" || objeto.app !== APP_CONFIG) return { error: "El archivo no es una copia de GestorTyG" };
  if (objeto.formato !== FORMATO_CONFIG) return { error: "El archivo usa un formato que este backend no conoce (" + String(objeto.formato).substring(0, 20) + ")" };
  const config = {};
  if (objeto.perfil !== undefined && !esObjetoPlano(objeto.perfil)) return { error: "El perfil del archivo no es válido" };
  const perfilArchivo = objeto.perfil ? limpiarPerfil(objeto.perfil) : null;
  const apartados = apartadosConocidos(perfilArchivo || perfilActual());
  for (let i = 0; i < BLOQUES_CONFIG.length; i++) {
    const bloque = BLOQUES_CONFIG[i];
    const original = objeto[bloque];
    if (bloque === "perfil" && original === undefined) continue;
    if (!original || typeof original !== "object" || Array.isArray(original)) return { error: "Al archivo le falta el bloque «" + bloque + "»" };
    const limpio = limpiarBloqueConfig(bloque, original, apartados);
    const completo = bloque === "perfil" ? completarPerfil(original, limpio) : Object.assign({}, original);
    CAMPOS_AMPLIADOS[bloque].forEach(campo => { if (completo[campo] === undefined) completo[campo] = limpio[campo]; });
    const diferencias = compararRespuestas(completo, limpio).diferencias;
    if (diferencias.length) return { error: "El archivo tiene un dato no válido en «" + bloque + diferencias[0].ruta + "»" };
    config[bloque] = limpio;
  }
  if (repartoExcedido(config.ahorro)) return { error: "El reparto de las metas suma más del 100 %" };
  return { config: config };
}

function completarPerfil(original, limpio) {
  const completo = JSON.parse(JSON.stringify(original));
  Object.keys(limpio).forEach(clave => {
    if (completo[clave] === undefined) completo[clave] = limpio[clave];
    else if (CAMPOS_PERFIL_ANIDADOS.indexOf(clave) >= 0 && esObjetoPlano(completo[clave])) {
      Object.keys(limpio[clave]).forEach(k => { if (completo[clave][k] === undefined) completo[clave][k] = limpio[clave][k]; });
    }
  });
  if (Array.isArray(completo.tratamientos)) {
    completo.tratamientos.forEach((t, i) => {
      const l = limpio.tratamientos[i];
      if (esObjetoPlano(t) && l) ["color", "archivado"].forEach(k => { if (t[k] === undefined) t[k] = l[k]; });
    });
  }
  return completo;
}

function sustituirConfig(nueva, motivo) {
  const previa = leerConfig(true);
  if (!nueva.perfil) nueva.perfil = previa.perfil || limpiarPerfil(null);
  BLOQUES_CONFIG.forEach(bloque => textoBloque(bloque, nueva[bloque]));
  if (!previa.error) guardarCopia(previa, motivo);
  const perfilPrevio = previa.perfil;
  escribirConfig(nueva);
  if (perfilPrevio) olvidarCachesPerfil(perfilPrevio, nueva.perfil);
  return { ok: true, presupuesto: unirConfig(nueva), perfil: nueva.perfil, copia_previa: !previa.error, copias: listarCopias() };
}

function importarConfig(datos) {
  const validada = validarImportada(datos && datos.config);
  if (validada.error) return { ok: false, error: validada.error };
  return conBloqueo(() => sustituirConfig(validada.config, "importar"));
}

function restaurarCopia(datos) {
  const id = String(datos && datos.id || "");
  return conBloqueo(() => {
    const copia = leerCopias().filter(c => c.id === id)[0];
    if (!copia) return { ok: false, error: "Esa copia ya no existe" };
    return sustituirConfig({ presupuesto: copia.presupuesto, ahorro: copia.ahorro, perfil: copia.perfil }, "restaurar");
  });
}

function esObjetoPlano(valor) {
  return !!valor && typeof valor === "object" && !Array.isArray(valor);
}

function textoPerfil(valor, maximo) {
  return typeof valor === "string" ? valor.replace(/\s+/g, " ").trim().substring(0, maximo).trim() : "";
}

function textosPerfil(lista, maximo, largo, transformar) {
  const vistos = {};
  const salida = [];
  (Array.isArray(lista) ? lista : []).forEach(v => {
    let t = textoPerfil(v, largo);
    if (t && transformar) t = transformar(t);
    const clave = normalizarTexto(t);
    if (!t || vistos[clave] || salida.length >= maximo) return;
    vistos[clave] = true;
    salida.push(t);
  });
  return salida;
}

function enteroPerfil(valor, minimo, maximo) {
  return typeof valor === "number" && Math.floor(valor) === valor && valor >= minimo && valor <= maximo ? valor : null;
}

function perfilDefecto() {
  const todos = {};
  MODULOS.forEach(m => { todos[m] = MODULOS_APAGADOS.indexOf(m) < 0; });
  return {
    formato: FORMATO_PERFIL,
    nombre: NOMBRE_PERFIL_DEFECTO,
    descripcion: "",
    alias: ALIAS_PROPIOS_DEFECTO.slice(),
    divisa: "EUR",
    idioma: "es",
    modulos: todos,
    bancos: { principal: BANCO_PRINCIPAL_DEFECTO, ahorro: BANCO_AHORRO_DEFECTO, otros: [], traspaso: [], alias: [] },
    importar: [],
    apartados: APARTADOS.slice(),
    apartados_retirados: [],
    categorias: CATEGORIAS_GASTO.map(c => ({ nombre: c.nombre, palabras: c.palabras.slice() })),
    clases: { calendario: "", tipos: [], asignaturas: [] },
    planes: { calendario: "" },
    trabajo: { calendario: CALENDARIO_TRABAJO },
    correos: { etiqueta: "", dominios: [], alias: [] },
    habitos: { lista: [], retirados: [], pasos: { habito: "", objetivo: OBJETIVO_PASOS, pausado: "" } },
    palabras_ignoradas: [],
    tratamientos: []
  };
}

function limpiarModulos(objeto, defecto) {
  const o = esObjetoPlano(objeto) ? objeto : {};
  const limpio = {};
  MODULOS.forEach(m => { limpio[m] = typeof o[m] === "boolean" ? o[m] : defecto[m]; });
  return limpio;
}

function limpiarCategoriasPerfil(lista, defecto) {
  if (!Array.isArray(lista)) return defecto;
  const vistas = {};
  const fijas = CATEGORIAS_FIJAS.map(normalizarTexto);
  const salida = [];
  lista.forEach(c => {
    if (!esObjetoPlano(c) || salida.length >= MAX_CATEGORIAS) return;
    const nombre = textoPerfil(c.nombre, 30);
    const clave = normalizarTexto(nombre);
    if (!nombre || vistas[clave] || fijas.indexOf(clave) >= 0) return;
    vistas[clave] = true;
    salida.push({ nombre: nombre, palabras: textosPerfil(c.palabras, MAX_PALABRAS_CATEGORIA, 40) });
  });
  if (!vistas.otros) salida.push({ nombre: "Otros", palabras: [] });
  return salida;
}

function limpiarTiposClase(lista, defecto) {
  if (!Array.isArray(lista)) return defecto;
  const vistas = {};
  const salida = [];
  lista.forEach(t => {
    if (!esObjetoPlano(t) || salida.length >= MAX_TIPOS_CLASE) return;
    const sigla = textoPerfil(t.sigla, 8);
    const nombre = textoPerfil(t.nombre, 30);
    if (!/^[A-Z0-9]{1,8}$/.test(sigla) || !nombre || vistas[sigla]) return;
    vistas[sigla] = true;
    salida.push({ sigla: sigla, nombre: nombre });
  });
  return salida;
}

function limpiarAsignaturasPerfil(lista) {
  const vistas = {};
  const salida = [];
  (Array.isArray(lista) ? lista : []).forEach(a => {
    if (!esObjetoPlano(a) || salida.length >= MAX_ASIGNATURAS) return;
    const nombre = textoPerfil(a.nombre, 80);
    const otros = textosPerfil(a.otros, MAX_NOMBRES_ASIGNATURA, 60).filter(o => normalizarTexto(o) !== normalizarTexto(nombre));
    const clave = normalizarTexto(nombre);
    if (!nombre || !otros.length || vistas[clave]) return;
    vistas[clave] = true;
    salida.push({ nombre: nombre, otros: otros });
  });
  return salida;
}

function limpiarFases(lista, defecto) {
  if (!Array.isArray(lista)) return defecto;
  const salida = [];
  lista.forEach(f => {
    if (!esObjetoPlano(f) || salida.length >= MAX_FASES) return;
    const nombre = textoPerfil(f.nombre, 30);
    const sesiones = enteroPerfil(f.sesiones, 0, MAX_SESIONES_FASE);
    const dias = enteroPerfil(f.dias, 1, MAX_DIAS_FASE);
    if (!nombre || sesiones === null || dias === null) return;
    salida.push({ nombre: nombre, sesiones: sesiones, dias: dias });
  });
  return salida.length ? salida : defecto;
}

function limpiarTratamientos(lista, defecto) {
  if (!Array.isArray(lista)) return defecto;
  const vistos = {};
  const salida = [];
  lista.forEach(t => {
    if (!esObjetoPlano(t) || salida.length >= MAX_TRATAMIENTOS) return;
    const id = textoPerfil(t.id, 20);
    const nombre = textoPerfil(t.nombre, 40);
    if (!/^[a-z0-9_-]{1,20}$/.test(id) || !nombre || vistos[id]) return;
    vistos[id] = true;
    salida.push({
      id: id,
      nombre: nombre,
      zona: textoPerfil(t.zona, 60),
      fases: limpiarFases(t.fases, FASES_DEFECTO.map(f => ({ nombre: f.nombre, sesiones: f.sesiones, dias: f.dias }))),
      bloqueo: t.bloqueo === "trabajo" ? "trabajo" : "",
      color: COLORES_TRATAMIENTO.indexOf(t.color) >= 0 ? t.color : COLORES_TRATAMIENTO[salida.length % COLORES_TRATAMIENTO.length],
      archivado: t.archivado === true
    });
  });
  return salida;
}

function palabraIgnorada(texto) {
  const t = normalizarTexto(texto).trim();
  return /^[a-z0-9]{2,40}$/.test(t) ? t : "";
}

function descripcionPerfil(valor) {
  return textoPerfil(valor, MAX_DESCRIPCION).replace(/[.,;:\s]+$/, "");
}

function aliasBanco(texto) {
  const t = normalizarTexto(texto).replace(/\s+/g, " ").trim();
  return t.length >= 2 ? t : "";
}

function limpiarAliasBancos(lista) {
  if (!Array.isArray(lista)) return [];
  const vistos = {};
  const salida = [];
  lista.forEach(a => {
    if (!esObjetoPlano(a) || salida.length >= MAX_BANCOS + 4) return;
    const banco = textoPerfil(a.banco, 40);
    const clave = normalizarTexto(banco);
    const textos = textosPerfil(a.textos, MAX_ALIAS_BANCO, 60, aliasBanco);
    if (!banco || vistos[clave] || !textos.length) return;
    vistos[clave] = true;
    salida.push({ banco: banco, textos: textos });
  });
  return salida;
}

function limpiarFormatosImportar(lista) {
  if (!Array.isArray(lista)) return [];
  const vistos = {};
  const salida = [];
  lista.forEach(f => {
    if (!esObjetoPlano(f) || salida.length >= MAX_FORMATOS_IMPORTAR) return;
    const banco = textoPerfil(f.banco, 40);
    const firma = String(f.firma == null ? "" : f.firma).replace(/\s+/g, " ").trim().substring(0, MAX_FIRMA_IMPORTAR);
    const fila = enteroPerfil(f.fila, 0, 39);
    const c = esObjetoPlano(f.columnas) ? f.columnas : {};
    const columnas = {};
    ROLES_IMPORTAR.forEach(r => { columnas[r] = enteroPerfil(c[r], -1, 99) === null ? -1 : c[r]; });
    const usadas = ROLES_IMPORTAR.map(r => columnas[r]).filter(i => i >= 0);
    const tieneImporte = columnas.importe >= 0 || columnas.entrada >= 0 || columnas.salida >= 0;
    if (!banco || !firma || fila === null || vistos[firma] || columnas.fecha < 0 || !tieneImporte || (columnas.concepto < 0 && columnas.movimiento < 0) || usadas.length !== usadas.filter((x, i) => usadas.indexOf(x) === i).length) return;
    vistos[firma] = true;
    salida.push({ banco: banco, firma: firma, fila: fila, columnas: columnas, invertir: f.invertir === true });
  });
  return salida;
}

function aliasCorreo(texto) {
  const t = normalizarTexto(texto).replace(/\s+/g, "");
  const m = t.match(/^\+?([a-z0-9._-]{1,30})@?$/);
  return m ? "+" + m[1] + "@" : "";
}

function dominioCorreo(texto) {
  const t = normalizarTexto(texto).replace(/^@/, "").trim();
  return /^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(t) ? t : "";
}

function aliasPropio(texto) {
  const t = normalizarTexto(texto).replace(/\s+/g, " ").trim();
  return t.length >= 3 ? t : "";
}

function limpiarPerfil(objeto) {
  const o = esObjetoPlano(objeto) ? objeto : {};
  const d = perfilDefecto();
  const parte = (clave) => esObjetoPlano(o[clave]) ? o[clave] : {};
  const tiene = (obj, clave) => Object.prototype.hasOwnProperty.call(obj, clave);
  const bancos = parte("bancos");
  const clases = parte("clases");
  const planes = parte("planes");
  const trabajo = parte("trabajo");
  const correos = parte("correos");
  const habitos = parte("habitos");
  const pasos = esObjetoPlano(habitos.pasos) ? habitos.pasos : {};
  const apartados = tiene(o, "apartados") ? textosPerfil(o.apartados, MAX_APARTADOS, 30).filter(a => normalizarTexto(a) !== normalizarTexto(SIN_APARTADO)) : d.apartados;
  const activos = apartados.map(normalizarTexto);
  const objetivo = enteroPerfil(pasos.objetivo, 0, MAX_PASOS);
  const listaHabitos = tiene(habitos, "lista") ? textosPerfil(habitos.lista, MAX_HABITOS, LARGO_HABITO) : d.habitos.lista;
  const visibles = listaHabitos.map(normalizarTexto);
  const retirados = textosPerfil(habitos.retirados, MAX_HABITOS_RETIRADOS, LARGO_HABITO).filter(h => visibles.indexOf(normalizarTexto(h)) < 0);
  const habitoPasos = tiene(pasos, "habito") ? textoPerfil(pasos.habito, LARGO_HABITO) : d.habitos.pasos.habito;
  const pasosHabito = retirados.some(h => normalizarTexto(h) === normalizarTexto(habitoPasos)) ? "" : habitoPasos;
  const pasosPausado = textoPerfil(pasos.pausado, LARGO_HABITO);
  return {
    formato: FORMATO_PERFIL,
    nombre: tiene(o, "nombre") ? textoPerfil(o.nombre, 30) : d.nombre,
    descripcion: descripcionPerfil(o.descripcion),
    alias: tiene(o, "alias") ? textosPerfil(o.alias, MAX_ALIAS, 60, aliasPropio) : d.alias,
    divisa: typeof o.divisa === "string" && /^[A-Z]{3}$/.test(o.divisa) ? o.divisa : d.divisa,
    idioma: IDIOMAS.indexOf(o.idioma) >= 0 ? o.idioma : d.idioma,
    modulos: limpiarModulos(o.modulos, d.modulos),
    bancos: {
      principal: tiene(bancos, "principal") ? textoPerfil(bancos.principal, 40) : d.bancos.principal,
      ahorro: tiene(bancos, "ahorro") ? textoPerfil(bancos.ahorro, 40) : d.bancos.ahorro,
      otros: tiene(bancos, "otros") ? textosPerfil(bancos.otros, MAX_BANCOS, 40) : d.bancos.otros,
      traspaso: tiene(bancos, "traspaso") ? textosPerfil(bancos.traspaso, MAX_ALIAS, 60, aliasPropio) : d.bancos.traspaso,
      alias: tiene(bancos, "alias") ? limpiarAliasBancos(bancos.alias) : d.bancos.alias
    },
    importar: tiene(o, "importar") ? limpiarFormatosImportar(o.importar) : d.importar,
    apartados: apartados,
    apartados_retirados: textosPerfil(o.apartados_retirados, MAX_APARTADOS * 3, 30).filter(a => activos.indexOf(normalizarTexto(a)) < 0 && normalizarTexto(a) !== normalizarTexto(SIN_APARTADO)),
    categorias: limpiarCategoriasPerfil(o.categorias, d.categorias),
    clases: {
      calendario: tiene(clases, "calendario") ? textoPerfil(clases.calendario, 100) : d.clases.calendario,
      tipos: limpiarTiposClase(clases.tipos, d.clases.tipos),
      asignaturas: limpiarAsignaturasPerfil(clases.asignaturas)
    },
    planes: { calendario: tiene(planes, "calendario") ? textoPerfil(planes.calendario, 100) : d.planes.calendario },
    trabajo: { calendario: tiene(trabajo, "calendario") ? textoPerfil(trabajo.calendario, 100) : d.trabajo.calendario },
    correos: {
      etiqueta: tiene(correos, "etiqueta") ? textoPerfil(correos.etiqueta, 20) : d.correos.etiqueta,
      dominios: tiene(correos, "dominios") ? textosPerfil(correos.dominios, MAX_DOMINIOS, 80, dominioCorreo) : d.correos.dominios,
      alias: tiene(correos, "alias") ? textosPerfil(correos.alias, MAX_DOMINIOS, 40, aliasCorreo) : d.correos.alias
    },
    habitos: {
      lista: listaHabitos,
      retirados: retirados,
      pasos: {
        habito: pasosHabito,
        objetivo: objetivo === null ? d.habitos.pasos.objetivo : objetivo,
        pausado: !pasosHabito && retirados.indexOf(pasosPausado) >= 0 ? pasosPausado : ""
      }
    },
    palabras_ignoradas: tiene(o, "palabras_ignoradas") ? textosPerfil(o.palabras_ignoradas, MAX_PALABRAS_IGNORADAS, 40, palabraIgnorada) : d.palabras_ignoradas,
    tratamientos: limpiarTratamientos(o.tratamientos, d.tratamientos)
  };
}

function moduloEncendido(perfil, modulo) {
  const p = perfil || perfilActual();
  if (!p.modulos[modulo]) return false;
  return (DEPENDENCIAS_MODULOS[modulo] || []).every(m => moduloEncendido(p, m));
}

function modulosEfectivos(perfil) {
  const activos = {};
  MODULOS.forEach(m => { activos[m] = moduloEncendido(perfil, m); });
  return activos;
}

function apartadosConocidos(perfil) {
  return perfil.apartados.concat(perfil.apartados_retirados);
}

function categoriasGasto() {
  return perfilActual().categorias;
}

function nombresCategorias() {
  return categoriasGasto().map(c => c.nombre).concat(CATEGORIAS_FIJAS);
}

function bancosApunte() {
  const b = perfilActual().bancos;
  return textosPerfil([b.principal, b.ahorro].concat(b.otros, BANCOS_FIJOS_APUNTE), MAX_BANCOS + 4, 40);
}

function tratamientosActivos(perfil) {
  return (perfil || perfilActual()).tratamientos.filter(t => !t.archivado);
}

function habitoRetirado(nombre, perfil) {
  const clave = normalizarTexto(nombre);
  return (perfil || perfilActual()).habitos.retirados.some(h => normalizarTexto(h) === clave);
}

function perfilEnCache() {
  if (FRESCO) return null;
  try {
    const texto = CacheService.getScriptCache().get(CLAVE_CACHE_PERFIL);
    if (!texto) return null;
    const datos = JSON.parse(texto);
    return esObjetoPlano(datos) && datos.formato === FORMATO_PERFIL ? limpiarPerfil(datos) : null;
  } catch (err) {
    return null;
  }
}

function recordarPerfil(perfil) {
  PERFIL = perfil;
  try {
    CacheService.getScriptCache().put(CLAVE_CACHE_PERFIL, JSON.stringify(perfil), SEGUNDOS_CACHE_PERFIL);
  } catch (err) {
    console.log("No se pudo cachear el perfil:", err && err.message || err);
  }
}

function olvidarPerfil() {
  PERFIL = null;
  try {
    CacheService.getScriptCache().remove(CLAVE_CACHE_PERFIL);
  } catch (err) {}
}

function nombreUsuario() {
  const p = perfilActual();
  return p && p.nombre ? p.nombre : "la persona que usa el gestor";
}

function presentacionUsuario() {
  const descripcion = descripcionPerfil(perfilActual().descripcion);
  return nombreUsuario() + (descripcion ? " (" + sinDatosSensibles(descripcion) + ")" : "");
}

function textoUniversidad() {
  const etiqueta = perfilActual().correos.etiqueta;
  return etiqueta ? "universidad (" + etiqueta + ")" : "universidad";
}

function perfilActual() {
  if (PERFIL) return PERFIL;
  const guardado = medir("perfil_cache", () => perfilEnCache());
  marcarPerf("cache_perfil", guardado ? "acierto" : "fallo");
  if (guardado) {
    PERFIL = guardado;
    return PERFIL;
  }
  const config = leerConfig(false);
  if (config.perfil && !(config.error && config.error.bloques.indexOf("perfil") >= 0)) {
    recordarPerfil(config.perfil);
    return PERFIL;
  }
  PERFIL = limpiarPerfil(null);
  return PERFIL;
}

function conPerfil(config) {
  if (config.error || config.perfil) return config;
  config.perfil = limpiarPerfil(null);
  config.perfil_pendiente = true;
  return config;
}

function guardarPerfilPendiente() {
  try {
    const previa = leerConfig(false);
    if (previa.perfil_pendiente || previa.perfil_ampliar) {
      conBloqueo(() => {
        const config = leerConfig(true);
        if (config.perfil_pendiente || config.perfil_ampliar) escribirConfig(config);
      });
    }
    if (propiedadScript(CLAVE_PERFIL_ERROR)) PropertiesService.getScriptProperties().deleteProperty(CLAVE_PERFIL_ERROR);
    return { ok: true };
  } catch (err) {
    const mensaje = textoSeguro(String(err && err.message || err), 200) || "Error desconocido";
    console.log("No se pudo guardar el perfil:", mensaje);
    try {
      PropertiesService.getScriptProperties().setProperty(CLAVE_PERFIL_ERROR, mensaje);
    } catch (otro) {}
    return { ok: false, error: mensaje };
  }
}

function unirPerfil(previo, cambios) {
  const unido = JSON.parse(JSON.stringify(previo));
  const desconocidas = Object.keys(cambios).filter(k => !Object.prototype.hasOwnProperty.call(previo, k) || k === "formato" || k === "apartados_retirados");
  if (desconocidas.length) return { error: "El perfil no tiene el campo «" + desconocidas[0].substring(0, 40) + "»" };
  const cambiado = esObjetoPlano(cambios.habitos) ? ["lista", "retirados"].filter(k => cambios.habitos[k] !== undefined && JSON.stringify(cambios.habitos[k]) !== JSON.stringify(previo.habitos[k])) : [];
  if (cambiado.length) return { error: "Los hábitos se cambian desde su editor en Ajustes" };
  Object.keys(cambios).forEach(clave => {
    const valor = cambios[clave];
    if (CAMPOS_PERFIL_ANIDADOS.indexOf(clave) >= 0 && esObjetoPlano(valor)) {
      Object.keys(valor).forEach(k => {
        if (clave === "habitos" && k === "pasos" && esObjetoPlano(valor.pasos)) unido.habitos.pasos = Object.assign({}, unido.habitos.pasos, valor.pasos.habito ? { pausado: "" } : {}, valor.pasos);
        else unido[clave][k] = valor[k];
      });
    } else {
      unido[clave] = valor;
    }
  });
  const nuevos = Array.isArray(unido.apartados) ? unido.apartados.map(a => normalizarTexto(textoPerfil(a, 30))) : [];
  const quitados = previo.apartados.filter(a => nuevos.indexOf(normalizarTexto(a)) < 0);
  unido.apartados_retirados = previo.apartados_retirados.filter(a => nuevos.indexOf(normalizarTexto(a)) < 0).concat(quitados).slice(-MAX_APARTADOS * 3);
  return { perfil: unido };
}

function rutaLegible(ruta) {
  return String(ruta || "").replace(/^\./, "").replace(/\.length$/, "") || "perfil";
}

function guardarPerfil(datos) {
  const cambios = datos && datos.perfil;
  if (!esObjetoPlano(cambios)) return { ok: false, error: "Perfil no válido" };
  return conBloqueo(() => {
    const config = leerConfig(true);
    if (config.error) {
      return { ok: false, error: config.error.mensaje + ". Recupérala en Ajustes → Copia de seguridad", config_error: config.error };
    }
    const previo = config.perfil;
    const unido = unirPerfil(previo, cambios);
    if (unido.error) return { ok: false, error: unido.error };
    const limpio = limpiarPerfil(unido.perfil);
    const diferencias = compararRespuestas(unido.perfil, limpio).diferencias;
    if (diferencias.length) return { ok: false, error: "El perfil tiene un dato no válido en «" + rutaLegible(diferencias[0].ruta) + "»" };
    if (config.perfil_pendiente || config.perfil_ampliar || JSON.stringify(limpio) !== JSON.stringify(previo)) {
      const previa = JSON.parse(JSON.stringify({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: previo }));
      textoBloque("perfil", limpio);
      copiaDiaria(previa);
      escribirConfig({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: limpio });
      olvidarCachesPerfil(previo, limpio);
    }
    return { ok: true, perfil: limpio, modulos: modulosEfectivos(limpio) };
  });
}

function olvidarCachesPerfil(previo, nuevo) {
  const claves = [];
  if (previo.clases.calendario !== nuevo.clases.calendario) claves.push(CLAVE_CACHE_CLASES, CLAVE_CACHE_ASIGNATURAS);
  if (previo.planes.calendario !== nuevo.planes.calendario) claves.push(CLAVE_CACHE_PLANES);
  if (previo.trabajo.calendario !== nuevo.trabajo.calendario) claves.push(CLAVE_CACHE_TRABAJO);
  if (!claves.length) return;
  try {
    CacheService.getScriptCache().removeAll(claves);
  } catch (err) {}
}

function apagado(modulo) {
  return { ok: false, apagado: modulo, error: "El módulo " + NOMBRES_MODULOS[modulo] + " está apagado en tu perfil" };
}

function esDiaValido(valor) {
  return /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(valor || ""));
}

function numeroEntre(valor, minimo, maximo) {
  const n = parseFloat(valor);
  return isFinite(n) && n >= minimo && n <= maximo ? Math.round(n * 100) / 100 : null;
}

function limpiarTramos(lista) {
  if (!Array.isArray(lista)) return TRAMOS_DEFECTO.map(t => ({ desde: t.desde, tae: t.tae }));
  const vistos = {};
  return lista
    .map(t => ({ desde: t && esDiaValido(t.desde) ? String(t.desde) : "", tae: numeroEntre(t && t.tae, 0, MAX_TAE) }))
    .filter(t => {
      if (!t.desde || t.tae === null || vistos[t.desde]) return false;
      vistos[t.desde] = true;
      return true;
    })
    .sort((a, b) => (a.desde < b.desde ? -1 : 1))
    .slice(-MAX_TRAMOS);
}

function esIdMovimiento(valor) {
  return /^[A-Za-z0-9_-]{1,40}$/.test(String(valor || ""));
}

function limpiarImportesMeta(objeto) {
  const limpio = {};
  if (!objeto || typeof objeto !== "object") return limpio;
  Object.keys(objeto).slice(0, MAX_CARGOS).forEach(clave => {
    const n = numeroEntre(objeto[clave], -MAX_OBJETIVO, MAX_OBJETIVO);
    if (/^[A-Za-z0-9_-]{1,16}$/.test(clave) && n !== null && Math.abs(n) > 0.004) limpio[clave] = n;
  });
  return limpio;
}

function limpiarPagada(p) {
  if (!p || typeof p !== "object" || !esDiaValido(p.fecha)) return null;
  return {
    fecha: String(p.fecha),
    precio: numeroEntre(p.precio, 0, MAX_OBJETIVO) || 0,
    gasto: esIdMovimiento(p.gasto) ? String(p.gasto) : "",
    salida: esIdMovimiento(p.salida) ? String(p.salida) : "",
    retirado: numeroEntre(p.retirado, 0, MAX_OBJETIVO) || 0,
    deMeta: numeroEntre(p.deMeta, 0, MAX_OBJETIVO) || 0,
    deLibre: numeroEntre(p.deLibre, 0, MAX_OBJETIVO) || 0,
    reparto: numeroEntre(p.reparto, 0, 100) || 0,
    cargos: limpiarImportesMeta(p.cargos),
    deltas: limpiarImportesMeta(p.deltas)
  };
}

function limpiarMetas(lista) {
  const hoy = hoyMadrid();
  const vistos = {};
  const todas = (Array.isArray(lista) ? lista : [])
    .map(m => {
      const o = m && typeof m === "object" ? m : {};
      let id = String(o.id || "").trim();
      if (!/^[A-Za-z0-9_-]{1,16}$/.test(id) || vistos[id]) id = "m" + Utilities.getUuid().replace(/-/g, "").substring(0, 10);
      vistos[id] = true;
      const pagada = limpiarPagada(o.pagada);
      return {
        id: id,
        nombre: String(o.nombre || "").replace(/\s+/g, " ").trim().substring(0, 40),
        objetivo: numeroEntre(o.objetivo, 0.01, MAX_OBJETIVO),
        reparto: pagada ? 0 : numeroEntre(o.reparto, 0, 100),
        limite: /^\d{4}-(0[1-9]|1[0-2])$/.test(String(o.limite || "")) ? String(o.limite) : "",
        creada: esDiaValido(o.creada) ? String(o.creada) : hoy,
        inicial: numeroEntre(o.inicial, 0, MAX_OBJETIVO) || 0,
        ajuste: numeroEntre(o.ajuste, -MAX_OBJETIVO, MAX_OBJETIVO) || 0,
        pagada: pagada
      };
    })
    .filter(m => m.nombre && m.objetivo !== null && m.reparto !== null);
  const activas = todas.filter(m => !m.pagada).slice(0, MAX_METAS);
  const pagadas = todas.filter(m => m.pagada).slice(-MAX_PAGADAS);
  return activas.concat(pagadas);
}

function limpiarCubiertos(lista) {
  const vistos = {};
  return (Array.isArray(lista) ? lista : [])
    .map(x => {
      const o = x && typeof x === "object" ? x : {};
      return {
        fecha: esDiaValido(o.fecha) ? String(o.fecha) : "",
        gasto: esIdMovimiento(o.gasto) ? String(o.gasto) : "",
        salida: esIdMovimiento(o.salida) ? String(o.salida) : "",
        importe: numeroEntre(o.importe, 0.01, MAX_OBJETIVO),
        retirado: numeroEntre(o.retirado, 0, MAX_OBJETIVO) || 0,
        deLibre: numeroEntre(o.deLibre, 0, MAX_OBJETIVO) || 0,
        cargos: limpiarImportesMeta(o.cargos),
        deltas: limpiarImportesMeta(o.deltas)
      };
    })
    .filter(x => {
      if (!x.fecha || !x.gasto || !x.salida || x.importe === null || vistos[x.gasto]) return false;
      vistos[x.gasto] = true;
      return true;
    })
    .slice(-MAX_CUBIERTOS);
}

function limpiarDescartados(lista) {
  const vistos = {};
  return (Array.isArray(lista) ? lista : [])
    .map(id => String(id == null ? "" : id).trim())
    .filter(id => {
      if (!esIdMovimiento(id) || vistos[id]) return false;
      vistos[id] = true;
      return true;
    })
    .slice(-MAX_DESCARTADOS);
}

function limpiarTraspasos(lista) {
  const vistos = {};
  return (Array.isArray(lista) ? lista : [])
    .map(x => {
      const o = x && typeof x === "object" ? x : {};
      return {
        entrada: esIdMovimiento(o.entrada) ? String(o.entrada) : "",
        ingreso: esIdMovimiento(o.ingreso) ? String(o.ingreso) : "",
        importe: numeroEntre(o.importe, 0, MAX_OBJETIVO)
      };
    })
    .filter(x => {
      if (!x.entrada || x.importe === null || vistos[x.entrada]) return false;
      vistos[x.entrada] = true;
      return true;
    })
    .slice(-MAX_DESCARTADOS);
}

function limpiarAhorro(objeto, previo) {
  const o = objeto && typeof objeto === "object" ? objeto : {};
  const p = previo && typeof previo === "object" ? previo : {};
  const saldo = o.saldo === null || o.saldo === undefined || o.saldo === "" ? null : numeroEntre(o.saldo, 0, MAX_OBJETIVO);
  const aportacion = o.aportacion === null || o.aportacion === undefined || o.aportacion === "" ? null : numeroEntre(o.aportacion, 0, MAX_OBJETIVO);
  const retencion = numeroEntre(o.retencion, 0, MAX_RETENCION);
  const tope = numeroEntre(o.tope, 0, MAX_OBJETIVO);
  return {
    saldo: saldo,
    fecha: saldo !== null && esDiaValido(o.fecha) ? String(o.fecha) : "",
    aportacion: aportacion,
    retencion: retencion === null ? RETENCION_DEFECTO : retencion,
    tope: tope === null ? TOPE_DEFECTO : tope,
    tramos: limpiarTramos(o.tramos),
    metas: limpiarMetas(o.metas),
    cubiertos: limpiarCubiertos(o.cubiertos !== undefined ? o.cubiertos : p.cubiertos),
    descartados: limpiarDescartados(o.descartados !== undefined ? o.descartados : p.descartados),
    traspasos: limpiarTraspasos(o.traspasos !== undefined ? o.traspasos : p.traspasos),
    tin_revisado: limpiarMes(o.tin_revisado !== undefined ? o.tin_revisado : p.tin_revisado)
  };
}

function limpiarMes(valor) {
  return esClaveCiclo(valor) ? String(valor) : "";
}

function textoLimpio(valor, maximo) {
  return String(valor == null ? "" : valor).replace(/\s+/g, " ").trim().substring(0, maximo).trim();
}

function limpiarPeriodico(objeto, apartados) {
  const o = objeto && typeof objeto === "object" ? objeto : {};
  const nombre = textoLimpio(o.nombre, 40);
  const importe = numeroEntre(o.importe, 0.01, MAX_OBJETIVO);
  const cada = Number(o.cada);
  if (!/^[A-Za-z0-9_-]{1,16}$/.test(String(o.id || "")) || !nombre || importe === null || CADAS_PERIODICO.indexOf(cada) < 0 || !esDiaValido(o.fecha)) return null;
  const minimo = Number(String(o.fecha).substring(8));
  const dia = parseInt(o.dia, 10);
  const aviso = parseInt(o.aviso, 10);
  const hecho = esDiaValido(o.hecho) ? String(o.hecho) : "";
  return {
    id: String(o.id),
    nombre: nombre,
    comercio: textoLimpio(o.comercio, 60),
    importe: importe,
    cada: cada,
    fecha: String(o.fecha),
    dia: dia >= minimo && dia <= 31 ? dia : minimo,
    aviso: aviso >= 0 && aviso <= MAX_AVISO_PERIODICO ? aviso : AVISO_PERIODICO,
    apartado: apartados.indexOf(o.apartado) >= 0 ? o.apartado : "",
    hecho: hecho,
    como: hecho && COMO_PERIODICO.indexOf(o.como) >= 0 ? o.como : "",
    gasto: hecho && esIdMovimiento(o.gasto) ? String(o.gasto) : "",
    visto: esIdMovimiento(o.visto) ? String(o.visto) : "",
    no: limpiarDescartados(o.no).slice(-MAX_NO_CARGO)
  };
}

function limpiarPeriodicos(lista, apartados) {
  const vistos = {};
  return (Array.isArray(lista) ? lista : [])
    .map(p => limpiarPeriodico(p, apartados))
    .filter(p => {
      if (!p || vistos[p.id]) return false;
      vistos[p.id] = true;
      return true;
    })
    .slice(0, MAX_PERIODICOS);
}

function limpiarComercios(lista) {
  const vistos = {};
  return (Array.isArray(lista) ? lista : [])
    .map(c => textoLimpio(c, 60))
    .filter(c => {
      if (!c || vistos[c]) return false;
      vistos[c] = true;
      return true;
    })
    .slice(-MAX_PERIODICOS_NO);
}

function cambiarPeriodicos(actuales, cambios, apartados) {
  let lista = (actuales || []).slice();
  const ids = Object.keys(cambios);
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    if (cambios[id] === null) {
      lista = lista.filter(p => p.id !== id);
      continue;
    }
    const nuevo = limpiarPeriodico(Object.assign({}, cambios[id], { id: id }), apartados);
    if (!nuevo) return { error: "Hay un pago periódico con datos no válidos" };
    const indice = lista.findIndex(p => p.id === id);
    if (indice >= 0) lista[indice] = nuevo;
    else lista.push(nuevo);
  }
  if (lista.length > MAX_PERIODICOS && lista.length > (actuales || []).length) return { error: "Caben " + MAX_PERIODICOS + " pagos periódicos como máximo" };
  return { lista: lista };
}

function limpiarPequenos(objeto) {
  const o = objeto && typeof objeto === "object" ? objeto : {};
  const desde = /^\d{4}-\d{2}-\d{2}$/.test(String(o.desde || "")) ? String(o.desde) : PEQUENOS_DESDE;
  const vistos = {};
  const sacados = (Array.isArray(o.sacados) ? o.sacados : [])
    .map(id => String(id == null ? "" : id).trim())
    .filter(id => {
      if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || vistos[id]) return false;
      vistos[id] = true;
      return true;
    })
    .slice(-MAX_PEQUENOS);
  return { desde: desde, sacados: sacados };
}

function limpiarPlanGym(plan) {
  const o = plan && typeof plan === "object" ? plan : {};
  const vistas = {};
  const rutinas = (Array.isArray(o.rutinas) ? o.rutinas : [])
    .map(r => String(r || "").replace(/\s+/g, " ").trim().substring(0, 40))
    .filter(r => {
      const k = r.toLowerCase();
      if (!r || vistas[k]) return false;
      vistas[k] = true;
      return true;
    })
    .slice(0, MAX_RUTINAS_PLAN);
  const descanso = Array.isArray(o.descanso)
    ? o.descanso.map(d => parseInt(d, 10)).filter((d, i, a) => d >= 0 && d <= 6 && a.indexOf(d) === i).sort()
    : DESCANSO_DEFECTO.slice();
  return { rutinas: rutinas, descanso: descanso };
}

function limpiarCanceladas(objeto) {
  const limpio = {};
  if (!objeto || typeof objeto !== "object") return limpio;
  Object.keys(objeto).forEach(clave => {
    const nombre = String(clave).trim().substring(0, 60);
    const fecha = String(objeto[clave] || "");
    if (nombre && /^\d{4}-\d{2}-\d{2}$/.test(fecha)) limpio[nombre] = fecha;
  });
  return limpio;
}

function esClaveCiclo(valor) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(String(valor || ""));
}

function limpiarImportes(objeto, campos, negativos) {
  const limpio = {};
  if (!objeto || typeof objeto !== "object") return limpio;
  campos.forEach(campo => {
    const valor = parseFloat(objeto[campo]);
    if (isFinite(valor) && (negativos || valor >= 0)) limpio[campo] = Math.round(valor * 100) / 100;
  });
  return limpio;
}

function limpiarCiclos(objeto, campos, negativos) {
  const limpio = {};
  if (!objeto || typeof objeto !== "object") return limpio;
  Object.keys(objeto).filter(esClaveCiclo).sort().forEach(clave => {
    limpio[clave] = limpiarImportes(objeto[clave], campos, negativos);
  });
  return limpio;
}

function guardarPresupuesto(datos) {
  const cambios = datos && datos.presupuesto;
  if (!cambios || typeof cambios !== "object") return { ok: false, error: "Presupuesto no válido" };
  if (Object.keys(cambios).some(c => CAMPOS_SIN_GASTOS.indexOf(c) < 0) && !moduloEncendido(null, "gastos")) return apagado("gastos");
  if (cambios.ahorro !== undefined && !moduloEncendido(null, "ahorro")) return apagado("ahorro");
  return conBloqueo(() => {
    const config = leerConfig(true);
    if (config.error) {
      return { ok: false, error: config.error.mensaje + ". Recupérala en Ajustes → Copia de seguridad", config_error: config.error };
    }
    const previa = JSON.parse(JSON.stringify({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: config.perfil }));
    const actual = config.presupuesto;
    const APARTADOS = apartadosConocidos(config.perfil);
    if (cambios.dia_inicio !== undefined) {
      const dia = parseInt(cambios.dia_inicio, 10);
      if (!(dia >= 1 && dia <= 31)) return { ok: false, error: "El día de inicio debe estar entre 1 y 31" };
      if (dia !== actual.dia_inicio) {
        actual.dia_inicio = dia;
        olvidarDerivadosCiclo(actual);
      }
    }
    if (cambios.inicio !== undefined) {
      if (!esClaveCiclo(cambios.inicio)) return { ok: false, error: "Ciclo de inicio no válido" };
      actual.inicio = String(cambios.inicio);
    }
    if (cambios.ajustes !== undefined) actual.ajustes = limpiarImportes(cambios.ajustes, APARTADOS, true);
    const meses = limpiarCiclos(cambios.meses, ["base"].concat(APARTADOS), false);
    Object.keys(meses).forEach(clave => { actual.meses[clave] = meses[clave]; });
    const cierres = limpiarCiclos(cambios.cierres, APARTADOS, true);
    Object.keys(cierres).forEach(clave => { actual.cierres[clave] = cierres[clave]; });
    actual.cierres = ultimosCierres(actual.cierres);
    if (cambios.resumenes !== undefined) {
      if (!cambios.resumenes || typeof cambios.resumenes !== "object" || Array.isArray(cambios.resumenes)) return { ok: false, error: "Resúmenes de ciclo no válidos" };
      const resumenes = limpiarResumenes(cambios.resumenes);
      Object.keys(resumenes).forEach(clave => { actual.resumenes[clave] = resumenes[clave]; });
      actual.resumenes = limpiarResumenes(actual.resumenes);
    }
    if (cambios.historico_ciclos !== undefined) {
      if (!cambios.historico_ciclos || typeof cambios.historico_ciclos !== "object" || Array.isArray(cambios.historico_ciclos)) return { ok: false, error: "Marca del histórico no válida" };
      actual.historico_ciclos = limpiarHistoricoCiclos(cambios.historico_ciclos);
    }
    if (cambios.correcciones !== undefined) {
      if (!Array.isArray(cambios.correcciones)) return { ok: false, error: "Correcciones de saldo no válidas" };
      actual.correcciones = limpiarCorrecciones(cambios.correcciones, APARTADOS);
    }
    if (cambios.cobro !== undefined) {
      if (!cambios.cobro || typeof cambios.cobro !== "object" || Array.isArray(cambios.cobro)) return { ok: false, error: "Modo de las cuotas no válido" };
      actual.cobro = unirCobro(actual.cobro, cambios.cobro, APARTADOS);
      if (cambios.cobro.activo === true && !actual.cobro.activo) return { ok: false, error: "Faltan datos para sumar las cuotas al cobrar" };
    }
    const canceladas = cambios.suscripciones_canceladas;
    if (canceladas && typeof canceladas === "object") {
      Object.keys(canceladas).forEach(clave => {
        const nombre = String(clave).trim().substring(0, 60);
        if (!nombre) return;
        if (canceladas[clave] === null) delete actual.suscripciones_canceladas[nombre];
        else if (/^\d{4}-\d{2}-\d{2}$/.test(String(canceladas[clave]))) actual.suscripciones_canceladas[nombre] = String(canceladas[clave]);
      });
      const ultimas = {};
      Object.keys(actual.suscripciones_canceladas)
        .sort((a, b) => actual.suscripciones_canceladas[a] < actual.suscripciones_canceladas[b] ? -1 : 1)
        .slice(-MAX_CANCELADAS)
        .forEach(clave => { ultimas[clave] = actual.suscripciones_canceladas[clave]; });
      actual.suscripciones_canceladas = ultimas;
    }
    if (cambios.gym_plan !== undefined) actual.gym_plan = limpiarPlanGym(cambios.gym_plan);
    if (cambios.pequenos !== undefined) actual.pequenos = limpiarPequenos(cambios.pequenos);
    const noReembolsos = cambios.reembolsos_descartados;
    if (noReembolsos && typeof noReembolsos === "object" && !Array.isArray(noReembolsos)) {
      const quedan = (actual.reembolsos_descartados || []).filter(id => !Object.prototype.hasOwnProperty.call(noReembolsos, id));
      actual.reembolsos_descartados = limpiarDescartados(quedan.concat(Object.keys(noReembolsos).filter(id => noReembolsos[id] === true)));
    }
    if (cambios.periodicos && typeof cambios.periodicos === "object" && !Array.isArray(cambios.periodicos)) {
      const resultado = cambiarPeriodicos(actual.periodicos, cambios.periodicos, APARTADOS);
      if (resultado.error) return { ok: false, error: resultado.error };
      actual.periodicos = resultado.lista;
    }
    const noPeriodicos = cambios.periodicos_descartados;
    if (noPeriodicos && typeof noPeriodicos === "object" && !Array.isArray(noPeriodicos)) {
      const quedan = (actual.periodicos_descartados || []).filter(c => !Object.prototype.hasOwnProperty.call(noPeriodicos, c));
      actual.periodicos_descartados = limpiarComercios(quedan.concat(Object.keys(noPeriodicos).filter(c => noPeriodicos[c] === true)));
    }
    if (cambios.cuadre !== undefined) {
      if (!cambios.cuadre || typeof cambios.cuadre !== "object" || Array.isArray(cambios.cuadre)) return { ok: false, error: "Cuadre no válido" };
      const resultado = cambiarCuadre(actual.cuadre, cambios.cuadre);
      if (resultado.error) return { ok: false, error: resultado.error };
      actual.cuadre = resultado.cuadre;
    }
    let ahorro = config.ahorro;
    if (cambios.ahorro !== undefined) {
      ahorro = limpiarAhorro(cambios.ahorro, ahorro);
      if (repartoExcedido(ahorro)) return { ok: false, error: "El reparto de las metas suma más del 100 %" };
    }
    const nueva = { presupuesto: actual, ahorro: ahorro, perfil: config.perfil };
    if (JSON.stringify(nueva) !== JSON.stringify(previa)) {
      BLOQUES_CONFIG.forEach(bloque => textoBloque(bloque, nueva[bloque]));
      copiaDiaria(previa);
      escribirConfig(nueva);
    }
    return { ok: true, presupuesto: unirConfig(nueva) };
  });
}

function olvidarDerivadosCiclo(p) {
  const ventana = inicioVentana(0).substring(0, 7);
  const cierres = {};
  Object.keys(p.cierres).filter(c => c < ventana).forEach(c => { cierres[c] = p.cierres[c]; });
  p.cierres = cierres;
  p.resumenes = {};
  p.historico_ciclos = limpiarHistoricoCiclos(null);
}

function esVerdadero(valor) {
  return valor === true || String(valor).trim().toLowerCase() === "true";
}

function limpiarVinculos(id) {
  if (!id) return;
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  const hojaC = libro.getSheetByName(HOJA_COMPARTIDOS);
  if (hojaC) {
    const filas = leerFilas(hojaC);
    const quedan = filas.filter(f => String(f[0]) !== id);
    if (quedan.length !== filas.length) reescribir(hojaC, filas.length, quedan, 3);
  }
  const hojaD = libro.getSheetByName(HOJA_DEVOLUCIONES);
  if (hojaD) {
    const filas = leerFilas(hojaD);
    const quedan = filas.filter(f => String(f[0]) !== id && String(f[1]) !== id);
    if (quedan.length !== filas.length) reescribir(hojaD, filas.length, quedan, 4);
  }
}

function leerFilas(hoja) {
  if (!hoja || hoja.getLastRow() < 2) return [];
  return hoja.getDataRange().getValues().slice(1).filter(f => String(f[0]) !== "");
}

function reescribir(hoja, filasPrevias, nuevas, columnas) {
  if (filasPrevias > 0) hoja.getRange(2, 1, filasPrevias, columnas).clearContent();
  if (nuevas.length > 0) hoja.getRange(2, 1, nuevas.length, columnas).setValues(nuevas.map(f => protegerFila(f.slice(0, columnas))));
}

function protegerFila(fila) {
  return fila.map(v => typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v);
}

function hojaConCabecera(nombre, cabecera) {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(nombre);
  if (!hoja) {
    hoja = libro.insertSheet(nombre);
    olvidarInfoLibro();
    hoja.getRange(1, 1, 1, cabecera.length).setValues([cabecera]);
    hoja.setFrozenRows(1);
  }
  return hoja;
}

function hojaCompartidos() {
  return hojaConCabecera(HOJA_COMPARTIDOS, ["id_gasto", "persona", "importe"]);
}

function hojaDevoluciones() {
  return hojaConCabecera(HOJA_DEVOLUCIONES, ["id_bizum", "id_gasto", "persona", "importe"]);
}

function necesitaMigrar() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_COMPARTIDOS);
  return !!hoja && hoja.getLastColumn() >= 4 && String(hoja.getRange(1, 4).getValue()) === "id_bizum";
}

function migrarCompartidos() {
  if (!necesitaMigrar()) return;
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_COMPARTIDOS);
  const movimientos = leerMovimientosPorId();
  const filas = hoja.getDataRange().getValues();
  const nuevas = [];
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    const idBizum = String(f[3] || "");
    if (!idBizum || String(f[0]) === "" || String(f[1]).trim() === "") continue;
    const deuda = Math.abs(parseFloat(f[2]) || 0);
    const bizum = movimientos[idBizum];
    nuevas.push([idBizum, String(f[0]), f[1], bizum ? Math.min(deuda, bizum.importe) : deuda]);
  }
  hoja.getRange(1, 4, filas.length, 1).clearContent();
  const hojaD = hojaDevoluciones();
  const previas = leerFilas(hojaD);
  reescribir(hojaD, previas.length, previas.concat(nuevas), 4);
}

function leerMovimientosPorId() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
  asegurarIds(hoja);
  const filas = hoja.getDataRange().getValues();
  const mapa = {};
  for (let i = 1; i < filas.length; i++) {
    const id = String(filas[i][COL_ID - 1] || "");
    if (id) mapa[id] = { importe: Math.abs(parseFloat(filas[i][3]) || 0), categoria: filas[i][5] };
  }
  return mapa;
}

function faltanIds(filas) {
  for (let i = 1; i < filas.length; i++) {
    if (filas[i].length < COL_ID || String(filas[i][COL_ID - 1]) === "") return true;
  }
  return false;
}

function asegurarIds(hoja) {
  const ultima = hoja.getLastRow();
  if (ultima < 2) return;
  const rango = hoja.getRange(2, COL_ID, ultima - 1, 1);
  const ids = rango.getValues();
  let faltan = false;
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === "") {
      ids[i][0] = nuevoId();
      faltan = true;
    }
  }
  if (!faltan) return;
  rango.setValues(ids);
  if (String(hoja.getRange(1, COL_ID).getValue()) === "") hoja.getRange(1, COL_ID).setValue("id");
}

function tokenValido(recibido) {
  const esperado = propiedadToken(CLAVE_TOKEN);
  return esperado.length > 0 && typeof recibido === "string" && recibido === esperado;
}

function doGet(e) {
  if (!e || !e.parameter || !tokenValido(e.parameter.token)) {
    const recibido = e && e.parameter && e.parameter.token;
    return responderJSON(recibido ? rechazoToken("Acceso denegado", recibido, permisoToken(recibido)) : { ok: false, error: "Acceso denegado" });
  }
  try {
    return responderLectura(e);
  } catch (err) {
    const mensaje = textoSeguro(String(err && err.message || err), 200) || "Error desconocido";
    console.log("Error en doGet:", err && err.stack || mensaje);
    return responderJSON({ ok: false, error: "El backend falló: " + mensaje, version_backend: VERSION_BACKEND });
  }
}

function responderLectura(e) {
  PERF = e.parameter.perf === "1" ? { inicio: Date.now(), bloques: {}, marcas: {} } : null;
  FRESCO = e.parameter.fresco === "1";
  PERFIL = null;
  if (PERF && e.parameter.frio === "1") {
    medir("cache_vaciar", () => CacheService.getScriptCache().removeAll([CLAVE_CACHE_PERFIL, CLAVE_CACHE_CLASES, CLAVE_CACHE_ASIGNATURAS, CLAVE_CACHE_TRABAJO, CLAVE_CACHE_PLANES, CLAVE_CACHE_NO_LEIDOS, CLAVE_CACHE_LIBRO, CLAVE_CACHE_ACTIVADORES, claveCacheTareas()]));
  }
  const respuesta = construirRespuesta(e.parameter.lote !== "0");
  if (PERF && e.parameter.comparar === "1") {
    const medida = PERF;
    PERF = null;
    const clasica = construirRespuesta(false);
    PERF = medida;
    PERF.comparar = compararRespuestas(respuesta, clasica);
  }
  if (e.parameter.huellas !== undefined) medir("huellas", () => aplicarHuellas(respuesta, e.parameter.huellas));
  if (!PERF) return responderJSON(respuesta);
  return responderPerf(respuesta);
}

function huellaTexto(texto) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, texto, Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(bytes).substring(0, 16);
}

function aplicarHuellas(respuesta, texto) {
  let previas = null;
  try {
    previas = JSON.parse(texto || "{}");
  } catch (err) {
    previas = null;
  }
  if (!previas || typeof previas !== "object" || Array.isArray(previas)) previas = {};
  const huellas = {};
  const sinCambios = [];
  const activos = respuesta.perfil ? modulosEfectivos(respuesta.perfil) : null;
  BLOQUES_HUELLA.forEach(bloque => {
    if (!Object.prototype.hasOwnProperty.call(respuesta, bloque) || respuesta[bloque] === undefined) return;
    if (activos && MODULO_BLOQUE[bloque] && !activos[MODULO_BLOQUE[bloque]]) return;
    const json = JSON.stringify(respuesta[bloque]);
    const huella = huellaTexto(json);
    huellas[bloque] = huella;
    if (json.length >= MIN_CARACTERES_OMITIR && previas[bloque] === huella) {
      delete respuesta[bloque];
      sinCambios.push(bloque);
    }
  });
  respuesta.huellas = huellas;
  respuesta.sin_cambios = sinCambios;
}

function construirRespuesta(usarLote) {
  const libro = medir("libro_abrir", () => SpreadsheetApp.getActiveSpreadsheet());
  LECTURA = {};
  PROPIEDADES = null;
  const previo = PERFIL || medir("perfil_cache", () => perfilEnCache());
  if (usarLote) {
    try {
      PROPIEDADES = medir("propiedades", () => PropertiesService.getScriptProperties().getProperties());
    } catch (err) {
      PROPIEDADES = null;
    }
    try {
      LECTURA = medir("hojas_lote", () => leerHojasLote(libro, previo ? modulosEfectivos(previo) : null));
    } catch (err) {
      marcarPerf("hojas_lote_error", String(err && err.message || err));
      olvidarInfoLibro();
      LECTURA = {};
    }
  }
  const config = medir("hoja_config", () => leerConfig(false));
  const perfil = PERFIL || config.perfil || limpiarPerfil(null);
  PERFIL = perfil;
  if (config.perfil && (!previo || JSON.stringify(previo) !== JSON.stringify(config.perfil))) recordarPerfil(config.perfil);
  const activos = modulosEfectivos(perfil);
  marcarPerf("modulos_apagados", MODULOS.filter(m => !activos[m]).join(",") || "ninguno");
  let filas = activos.gastos ? medir("hoja_gastos", () => valoresHoja(NOMBRE_HOJA)) || [CABECERA_GASTOS.slice()] : [[]];
  if (activos.gastos && medir("ids_y_migracion", () => faltanIds(filas) || compartidosSinMigrar())) {
    marcarPerf("ids_y_migracion_escribe", true);
    filas = medir("ids_y_migracion_escritura", () => conBloqueo(() => {
      const hoja = libro.getSheetByName(NOMBRE_HOJA);
      asegurarIds(hoja);
      migrarCompartidos();
      LECTURA = {};
      return hoja.getDataRange().getValues();
    }));
  }

  const compartidos = (activos.gastos ? medir("hoja_compartidos", () => filasConDatos(valoresHoja(HOJA_COMPARTIDOS))) : []).map(f => ({
    id_gasto: String(f[0]),
    persona: String(f[1]),
    importe: Math.abs(parseFloat(f[2]) || 0)
  }));
  const devoluciones = (activos.gastos ? medir("hoja_devoluciones", () => filasConDatos(valoresHoja(HOJA_DEVOLUCIONES))) : []).map(f => ({
    id_bizum: String(f[0]),
    id_gasto: String(f[1]),
    persona: String(f[2]),
    importe: Math.abs(parseFloat(f[3]) || 0)
  }));

  const vinculados = {};
  compartidos.forEach(c => { vinculados[c.id_gasto] = true; });
  devoluciones.forEach(d => { vinculados[d.id_bizum] = true; vinculados[d.id_gasto] = true; });

  const desde = inicioVentana(0);

  const inicioGastos = Date.now();
  const gastos = [];
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    const id = String(f[COL_ID - 1] || "");
    const fecha = formatearFechaCelda(f[0]);
    if (/^\d{4}-\d{2}-\d{2}$/.test(fecha) && fecha < desde && !vinculados[id]) continue;
    gastos.push(filaGasto(f, i, fecha));
  }
  if (PERF) {
    sumarPerf("gastos_procesar", Date.now() - inicioGastos);
    marcarPerf("filas_gastos", filas.length - 1);
    marcarPerf("gastos_enviados", gastos.length);
  }

  const tareas = activos.tareas ? medir("tareas", () => leerTareasCache()) : tareasVacias();
  let clases;
  try {
    clases = activos.clases ? medir("calendario_clases", () => leerClasesCache()) : calendarioApagado(perfil.clases.calendario);
  } catch (err) {
    clases = { calendario: perfil.clases.calendario, encontrado: false, eventos: [], error: String(err && err.message || err) };
  }
  let trabajo;
  try {
    trabajo = activos.trabajo ? medir("calendario_trabajo", () => leerTrabajoCache()) : calendarioApagado(perfil.trabajo.calendario);
  } catch (err) {
    trabajo = { calendario: perfil.trabajo.calendario, encontrado: false, eventos: [], error: String(err && err.message || err) };
  }
  let planes;
  try {
    planes = activos.planes ? medir("calendario_planes", () => leerPlanesCache()) : calendarioApagado(perfil.planes.calendario || CALENDARIO_PLANES);
  } catch (err) {
    planes = { calendario: perfil.planes.calendario || CALENDARIO_PLANES, encontrado: false, eventos: [], error: String(err && err.message || err) };
  }

  const correos = activos.correos ? medir("correos", () => leerCorreos()) : { lista: [], info: medir("propiedades_correos", () => infoCorreos(false)) };

  const tratamientos = activos.tratamientos ? medir("hoja_tratamientos", () => leerTratamientos()) : [];

  const respuesta = {
    ok: true,
    version_backend: VERSION_BACKEND,
    despliegue: DESPLIEGUE,
    categorias: perfil.categorias,
    gastos: gastos.reverse(),
    compartidos: compartidos,
    devoluciones: devoluciones,
    tareas: tareas,
    tareas_hechas_hoy: tareas.hechas_hoy || 0,
    correos: correos.lista,
    correos_info: correos.info,
    listas_tareas: tareas.listas || [],
    clases: clases,
    presupuesto: unirConfig(config),
    config_error: config.error,
    gym: activos.gym ? medir("hoja_gym", () => leerGym()) : [],
    habitos: activos.habitos ? medir("hoja_habitos", () => leerHabitos()) : { lista: [], dias: {} },
    salud: activos.salud ? medir("hoja_salud", () => leerSalud()) : [],
    trabajo: trabajo,
    planes: planes,
    tratamientos: tratamientos,
    regla: activos.regla ? medir("hoja_regla", () => Object.assign(leerRegla(diaAntes(DIAS_REGLA)), { pareja: parejaPropia(leerPareja()) })) : null,
    sincronizacion: medir("sincronizacion", () => estadoSincronizacion(filas, false)),
    perfil: perfil,
    perfil_pendiente: config.perfil_pendiente === true,
    perfil_error: config.perfil_pendiente ? propiedadScript(CLAVE_PERFIL_ERROR) || "" : "",
    modulos: activos,
    desde: desde
  };
  LECTURA = null;
  PROPIEDADES = null;
  return respuesta;
}

function tareasVacias() {
  const tareas = [];
  tareas.hechas_hoy = 0;
  tareas.listas = [];
  return tareas;
}

function calendarioApagado(nombre) {
  return { calendario: nombre, encontrado: false, apagado: true, eventos: [] };
}

function inicioVentana(mesesAntes) {
  const inicio = new Date();
  inicio.setDate(1);
  inicio.setMonth(inicio.getMonth() - (MESES_HISTORICO - 1) - mesesAntes);
  return Utilities.formatDate(inicio, "Europe/Madrid", "yyyy-MM-01");
}

function filaGasto(f, i, fecha) {
  return {
    fila: i + 1,
    id: String(f[COL_ID - 1] || ""),
    fecha: fecha,
    hora: formatearHoraCelda(f[1]),
    banco: f[2],
    importe: f[3],
    concepto: f[4],
    categoria: f[5],
    revisado: esVerdadero(f[COL_REVISADO - 1]),
    ia: confianzaIA(f[COL_IA - 1]),
    apartado: apartadoValido(f[COL_APARTADO - 1])
  };
}

function historicoGastos(datos) {
  const pedido = String(datos && datos.desde || "");
  if (!esDiaValido(pedido)) return { ok: false, error: "Fecha de inicio no válida" };
  const hasta = inicioVentana(0);
  const minimo = inicioVentana(MESES_HISTORICO_EXTRA);
  const desde = pedido < minimo ? minimo : pedido;
  const filas = valoresHoja(NOMBRE_HOJA) || [];
  const gastos = [];
  const ids = {};
  let primera = "";
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    const fecha = formatearFechaCelda(f[0]);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) continue;
    if (!primera || fecha < primera) primera = fecha;
    if (fecha < desde || fecha >= hasta) continue;
    const gasto = filaGasto(f, i, fecha);
    if (gasto.id) ids[gasto.id] = true;
    gastos.push(gasto);
  }
  const compartidos = filasConDatos(valoresHoja(HOJA_COMPARTIDOS))
    .filter(f => ids[String(f[0])])
    .map(f => ({ id_gasto: String(f[0]), persona: String(f[1]), importe: Math.abs(parseFloat(f[2]) || 0) }));
  const devoluciones = filasConDatos(valoresHoja(HOJA_DEVOLUCIONES))
    .filter(f => ids[String(f[0])] || ids[String(f[1])])
    .map(f => ({ id_bizum: String(f[0]), id_gasto: String(f[1]), persona: String(f[2]), importe: Math.abs(parseFloat(f[3]) || 0) }));
  return {
    ok: true,
    desde: desde,
    hasta: hasta,
    recortado: desde !== pedido,
    primera: primera,
    gastos: gastos.reverse(),
    compartidos: compartidos,
    devoluciones: devoluciones
  };
}

function propiedadScript(clave) {
  if (PROPIEDADES) return Object.prototype.hasOwnProperty.call(PROPIEDADES, clave) ? PROPIEDADES[clave] : null;
  return PropertiesService.getScriptProperties().getProperty(clave);
}

function valoresHoja(nombre) {
  if (LECTURA && Object.prototype.hasOwnProperty.call(LECTURA, nombre)) return LECTURA[nombre];
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nombre);
  const valores = hoja ? hoja.getDataRange().getValues() : null;
  if (LECTURA) LECTURA[nombre] = valores;
  return valores;
}

function filasConDatos(valores) {
  if (!valores || valores.length < 2) return [];
  return valores.slice(1).filter(f => String(f[0]) !== "");
}

function compartidosSinMigrar() {
  const valores = valoresHoja(HOJA_COMPARTIDOS);
  return !!valores && valores.length > 0 && valores[0].length >= 4 && String(valores[0][3]) === "id_bizum";
}

function hojasLeidasDeGolpe(activos) {
  const fechas = {};
  fechas[NOMBRE_HOJA] = { 0: "fecha", 1: "hora" };
  fechas[HOJA_COMPARTIDOS] = {};
  fechas[HOJA_DEVOLUCIONES] = {};
  fechas[HOJA_GYM] = { 1: "fecha" };
  fechas[HOJA_HABITOS] = { 0: "fecha" };
  fechas[HOJA_SALUD] = { 0: "fecha", 3: "hora", 4: "hora" };
  if (!tratamientosMigrados()) fechas[HOJA_LASER] = { 1: "fecha" };
  fechas[HOJA_TRATAMIENTOS] = { 1: "fecha" };
  fechas[HOJA_REGLA] = { 0: "fecha" };
  fechas[HOJA_CONFIG] = {};
  fechas[HOJA_CORREOS] = { 2: "fechahora", 12: "fecha" };
  if (activos) Object.keys(MODULO_HOJA).forEach(nombre => { if (!activos[MODULO_HOJA[nombre]]) delete fechas[nombre]; });
  return fechas;
}

function infoLibro(libro) {
  const cache = CacheService.getScriptCache();
  try {
    const guardado = cache.get(CLAVE_CACHE_LIBRO);
    if (guardado) {
      marcarPerf("cache_libro", "acierto");
      return JSON.parse(guardado);
    }
  } catch (err) {}
  marcarPerf("cache_libro", "fallo");
  const id = libro.getId();
  const meta = medir("sheets_meta", () => Sheets.Spreadsheets.get(id, { fields: "properties.timeZone,sheets.properties.title" }));
  const info = {
    id: id,
    zona: meta.properties.timeZone,
    hojas: (meta.sheets || []).map(h => h.properties.title)
  };
  try {
    cache.put(CLAVE_CACHE_LIBRO, JSON.stringify(info), SEGUNDOS_CACHE_LIBRO);
  } catch (err) {}
  return info;
}

function olvidarInfoLibro() {
  try {
    CacheService.getScriptCache().remove(CLAVE_CACHE_LIBRO);
  } catch (err) {}
}

function leerHojasLote(libro, activos) {
  const info = infoLibro(libro);
  if (info.zona !== ZONA_LIBRO) throw new Error("El libro usa la zona " + info.zona);
  const fechas = hojasLeidasDeGolpe(activos);
  const lectura = {};
  const nombres = [];
  Object.keys(fechas).forEach(nombre => {
    if (info.hojas.indexOf(nombre) >= 0) nombres.push(nombre);
    else lectura[nombre] = null;
  });
  if (!nombres.length) return lectura;
  const res = medir("sheets_batchget", () => Sheets.Spreadsheets.Values.batchGet(info.id, {
    ranges: nombres.map(n => "'" + n.replace(/'/g, "''") + "'"),
    valueRenderOption: "UNFORMATTED_VALUE",
    dateTimeRenderOption: "SERIAL_NUMBER",
    majorDimension: "ROWS"
  }));
  const rangos = res.valueRanges || [];
  if (rangos.length !== nombres.length) throw new Error("La lectura conjunta devolvió " + rangos.length + " de " + nombres.length + " hojas");
  medir("sheets_convertir", () => nombres.forEach((nombre, i) => {
    lectura[nombre] = tablaComoGetValues(rangos[i].values || [], fechas[nombre]);
  }));
  return lectura;
}

function tablaComoGetValues(filas, columnasFecha) {
  let ancho = 0;
  filas.forEach(f => { if (f && f.length > ancho) ancho = f.length; });
  if (!filas.length || !ancho) return [[""]];
  return filas.map(f => {
    const fila = new Array(ancho);
    for (let c = 0; c < ancho; c++) {
      let v = f && c < f.length ? f[c] : "";
      if (v === null || v === undefined) v = "";
      else if (columnasFecha[c] && typeof v === "number" && isFinite(v)) v = textoDeSerie(v, columnasFecha[c]);
      fila[c] = v;
    }
    return fila;
  });
}

function textoDeSerie(serie, tipo) {
  const reloj = new Date(Date.UTC(1899, 11, 30) + Math.round(serie * 86400000)).toISOString();
  if (tipo === "hora") return reloj.substring(11, 16);
  if (tipo === "fechahora") return reloj.substring(0, 16);
  return reloj.substring(0, 10);
}

function compararRespuestas(nueva, clasica) {
  const diferencias = [];
  const corto = v => {
    const t = v === undefined ? "undefined" : JSON.stringify(v);
    return t.length > 80 ? t.substring(0, 80) + "…" : t;
  };
  const recorrer = (a, b, ruta) => {
    if (diferencias.length >= 20) return;
    const ta = Array.isArray(a) ? "array" : a === null ? "null" : typeof a;
    const tb = Array.isArray(b) ? "array" : b === null ? "null" : typeof b;
    if (ta !== tb) {
      diferencias.push({ ruta: ruta, nueva: corto(a), clasica: corto(b) });
      return;
    }
    if (ta === "array") {
      if (a.length !== b.length) diferencias.push({ ruta: ruta + ".length", nueva: a.length, clasica: b.length });
      for (let i = 0; i < Math.min(a.length, b.length); i++) recorrer(a[i], b[i], ruta + "[" + i + "]");
      return;
    }
    if (ta === "object") {
      const claves = {};
      Object.keys(a).concat(Object.keys(b)).forEach(k => { claves[k] = true; });
      Object.keys(claves).forEach(k => recorrer(a[k], b[k], ruta + "." + k));
      return;
    }
    if (JSON.stringify(a) !== JSON.stringify(b)) diferencias.push({ ruta: ruta, nueva: corto(a), clasica: corto(b) });
  };
  recorrer(JSON.parse(JSON.stringify(nueva)), JSON.parse(JSON.stringify(clasica)), "");
  return { igual: diferencias.length === 0 && JSON.stringify(nueva) === JSON.stringify(clasica), diferencias: diferencias };
}

function medir(nombre, funcion) {
  if (!PERF) return funcion();
  const inicio = Date.now();
  try {
    return funcion();
  } finally {
    sumarPerf(nombre, Date.now() - inicio);
  }
}

function sumarPerf(nombre, ms) {
  if (!PERF) return;
  const bloque = PERF.bloques[nombre] || (PERF.bloques[nombre] = { ms: 0, n: 0 });
  bloque.ms += ms;
  bloque.n++;
}

function marcarPerf(nombre, valor) {
  if (PERF) PERF.marcas[nombre] = valor;
}

function responderPerf(respuesta) {
  const antesSerializar = Date.now();
  const texto = JSON.stringify(respuesta);
  const serializar = Date.now() - antesSerializar;
  const medida = PERF;
  PERF = null;
  const tamanos = {};
  Object.keys(respuesta).forEach(k => {
    tamanos[k] = JSON.stringify(respuesta[k] === undefined ? null : respuesta[k]).length;
  });
  respuesta.perf = {
    version: VERSION_PERF,
    script_ms: Date.now() - medida.inicio,
    antes_serializar_ms: antesSerializar - medida.inicio,
    serializar_ms: serializar,
    bytes: Utilities.newBlob(texto).getBytes().length,
    caracteres_por_campo: tamanos,
    bloques: medida.bloques,
    marcas: medida.marcas,
    comparar: medida.comparar || null
  };
  return responderJSON(respuesta);
}

function leerClasesCache() {
  return leerCalendarioCache(CLAVE_CACHE_CLASES, SEGUNDOS_CACHE_CLASES, leerClases);
}

function leerTrabajoCache() {
  return leerCalendarioCache(CLAVE_CACHE_TRABAJO, SEGUNDOS_CACHE_TRABAJO, leerTrabajo);
}

function leerPlanesCache() {
  return leerCalendarioCache(CLAVE_CACHE_PLANES, SEGUNDOS_CACHE_PLANES, leerPlanes);
}

function invalidarPlanes() {
  try {
    CacheService.getScriptCache().remove(CLAVE_CACHE_PLANES);
  } catch (err) {}
}

function leerCalendarioCache(clave, segundos, lector) {
  const cache = CacheService.getScriptCache();
  const guardado = FRESCO ? null : medir("cache_leer_" + clave, () => cache.get(clave));
  marcarPerf("cache_" + clave, FRESCO ? "fresco" : guardado ? "acierto" : "fallo");
  if (guardado) {
    try {
      return JSON.parse(guardado);
    } catch (err) {
      cache.remove(clave);
    }
  }
  const datos = medir("calendar_" + clave, () => lector());
  if (datos.encontrado) {
    try {
      cache.put(clave, JSON.stringify(datos), segundos);
    } catch (err) {
      console.log("No se pudo cachear el calendario " + clave + ":", err.message);
    }
  }
  return datos;
}

function fechaLimite(dias) {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  return Utilities.formatDate(d, "Europe/Madrid", "yyyy-MM-dd");
}

function esFechaValida(valor) {
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) && !isNaN(new Date(valor + "T12:00:00").getTime());
}

function hojaGym() {
  const hoja = hojaConCabecera(HOJA_GYM, ["id", "fecha", "rutina", "minutos", "musculos"]);
  if (String(hoja.getRange(1, 5).getValue() || "").trim() === "") hoja.getRange(1, 5).setValue("musculos");
  return hoja;
}

function hojaHabitos() {
  return hojaConCabecera(HOJA_HABITOS, ["fecha"].concat(perfilActual().habitos.lista));
}

function leerGym(dias) {
  const limite = fechaLimite(dias || DIAS_GYM);
  return filasConDatos(valoresHoja(HOJA_GYM))
    .map(f => ({
      id: String(f[0]),
      fecha: formatearFechaCelda(f[1]),
      rutina: String(f[2] || "").trim(),
      minutos: Math.max(0, Math.round(parseFloat(f[3]) || 0)),
      musculos: limpiarMusculos(f[4])
    }))
    .filter(s => esFechaValida(s.fecha) && s.fecha >= limite)
    .sort((a, b) => a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0);
}

function apuntarGym(datos) {
  const fecha = String(datos.fecha || "").trim();
  const rutina = textoSeguro(datos.rutina, 60);
  const minutos = Math.round(parseFloat(datos.minutos) || 0);
  if (!esFechaValida(fecha)) return { ok: false, error: "Fecha no válida" };
  if (!rutina) return { ok: false, error: "Falta la rutina" };
  if (minutos <= 0 || minutos > MAX_MINUTOS_GYM) return { ok: false, error: "Duración no válida" };
  return conBloqueo(() => {
    const sesion = guardarSesionGym(hojaGym(), fecha, rutina, minutos, "");
    return { ok: true, gym_apuntado: true, sesion: sesion };
  });
}

function guardarSesionGym(hoja, fecha, rutina, minutos, musculos) {
  const sesion = { id: nuevoId(), fecha: fecha, rutina: rutina, minutos: minutos, musculos: musculos };
  hoja.appendRow([sesion.id, fecha, rutina, minutos, musculos]);
  hoja.getRange(hoja.getLastRow(), 2).setNumberFormat("yyyy-mm-dd");
  return sesion;
}

function textoMusculos(series) {
  return GRUPOS_MUSCULARES
    .filter(g => series[g] > 0)
    .sort((a, b) => series[b] - series[a] || GRUPOS_MUSCULARES.indexOf(a) - GRUPOS_MUSCULARES.indexOf(b))
    .map(g => g + ":" + series[g])
    .join(", ");
}

function limpiarMusculos(valor) {
  const series = {};
  String(valor == null ? "" : valor).split(",").forEach(par => {
    const m = normalizarTexto(par).match(/^\s*([a-z]+)\s*:\s*(\d+)\s*$/);
    const grupo = m ? (GRUPOS_MUSCULARES.indexOf(m[1]) >= 0 ? m[1] : (GRUPOS_MUSCULARES.indexOf(m[1] + "s") >= 0 ? m[1] + "s" : "")) : "";
    if (grupo) series[grupo] = (series[grupo] || 0) + parseInt(m[2], 10);
  });
  return textoMusculos(series);
}

function hoyMadrid() {
  return Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd");
}

function analizarTextoGym(texto) {
  const plano = normalizarTexto(texto);
  const corte = plano.search(/\b(?:lunes|martes|miercoles|jueves|viernes|sabado|domingo)\s*,/);
  const cabecera = corte > 0 ? texto.substring(0, corte) : texto.split("\n")[0];
  const rutina = cabecera.replace(/\s+/g, " ").trim();
  let fecha = "";
  const f = plano.match(/(\d{1,2})\s+de\s+([a-z]{3})[a-z]*\.?\s+(?:de\s+)?(\d{4})/);
  if (f && MESES_TEXTO.indexOf(f[2]) >= 0) {
    const iso = f[3] + "-" + ("0" + (MESES_TEXTO.indexOf(f[2]) + 1)).slice(-2) + "-" + ("0" + f[1]).slice(-2);
    if (esFechaValida(iso)) fecha = iso;
  }
  const trozos = plano.split(/serie\s+\d+\s*:/).slice(1);
  const series = trozos.filter(t => !/^[^\n]*\[\s*(?:calentamiento|warm)/.test(t)).length;
  return { rutina: rutina.length <= 60 ? rutina : "", fecha: fecha, series: series };
}

function extraerGymConIA(texto) {
  const propiedades = PropertiesService.getScriptProperties();
  const clave = propiedades.getProperty("GEMINI_API_KEY");
  if (!clave) return null;
  const modelo = propiedades.getProperty("GEMINI_MODELO") || MODELO_IA;
  const instrucciones = "Analizas el texto de un entrenamiento de gimnasio compartido desde la app Hevy (en español). " +
    "Devuelve \"rutina\" con el título del entreno tal cual, \"fecha\" en formato AAAA-MM-DD (vacía si no aparece), " +
    "\"minutos\" solo si el texto indica la duración total (si no, 0) y \"ejercicios\" con cada ejercicio, su grupo muscular principal y su número de series efectivas. " +
    "No cuentes las series marcadas como [Calentamiento]. Usa solo estos grupos: " + GRUPOS_MUSCULARES.join(", ") + ". " +
    "Guía: press de banca, press de pecho, aperturas y pec deck son pecho; press militar y elevaciones laterales, frontales o posteriores son hombros; " +
    "jalón o extensión de tríceps, press francés y fondos son triceps; curls de bíceps y martillo son biceps; remos, jalones al pecho, dominadas y pull-over son espalda; " +
    "crunch, plancha y elevaciones de piernas son abdomen; sentadilla, prensa, zancadas y extensión de cuádriceps son cuadriceps; " +
    "curl femoral y peso muerto rumano son isquios; hip thrust, patada y abducción son gluteos; elevación de talones es gemelos.";
  try {
    const respuesta = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(modelo) + ":generateContent", {
      method: "post",
      contentType: "application/json",
      headers: { "x-goog-api-key": clave },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        systemInstruction: { parts: [{ text: instrucciones }] },
        contents: [{ role: "user", parts: [{ text: sinDatosSensibles(texto) }] }],
        generationConfig: {
          temperature: 0,
          maxOutputTokens: 2048,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              rutina: { type: "STRING" },
              fecha: { type: "STRING" },
              minutos: { type: "INTEGER" },
              ejercicios: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    nombre: { type: "STRING" },
                    grupo: { type: "STRING", enum: GRUPOS_MUSCULARES },
                    series: { type: "INTEGER" }
                  },
                  required: ["nombre", "grupo", "series"]
                }
              }
            },
            required: ["rutina", "ejercicios"]
          }
        }
      })
    });
    if (respuesta.getResponseCode() !== 200) {
      console.log("IA gym no disponible:", respuesta.getResponseCode(), textoSeguro(respuesta.getContentText(), 300));
      return null;
    }
    const json = JSON.parse(respuesta.getContentText());
    const candidato = json.candidates && json.candidates[0];
    const partes = candidato && candidato.content && candidato.content.parts;
    if (!partes || !partes.length) return null;
    const resultado = JSON.parse(partes[0].text);
    const series = {};
    let total = 0;
    (Array.isArray(resultado.ejercicios) ? resultado.ejercicios : []).forEach(ej => {
      const grupo = normalizarTexto(ej && ej.grupo).trim();
      const n = Math.max(0, Math.min(MAX_SERIES_EJERCICIO, Math.round(parseFloat(ej && ej.series) || 0)));
      if (GRUPOS_MUSCULARES.indexOf(grupo) < 0 || !n) return;
      series[grupo] = (series[grupo] || 0) + n;
      total += n;
    });
    const fecha = String(resultado.fecha || "").trim();
    const minutos = Math.round(parseFloat(resultado.minutos) || 0);
    return {
      rutina: String(resultado.rutina || "").replace(/\s+/g, " ").trim(),
      fecha: esFechaValida(fecha) ? fecha : "",
      minutos: minutos > 0 && minutos <= MAX_MINUTOS_GYM ? minutos : 0,
      musculos: textoMusculos(series),
      series: total
    };
  } catch (err) {
    console.log("IA gym falló:", err && err.message || err);
    return null;
  }
}

function apuntarGymTexto(datos) {
  const texto = String(datos.texto == null ? "" : datos.texto).replace(/\r/g, "").trim().substring(0, MAX_TEXTO_GYM);
  if (!texto) return { ok: false, error: "Falta el texto" };
  const base = analizarTextoGym(texto);
  const ia = extraerGymConIA(texto);
  const hoy = hoyMadrid();
  const pedida = String(datos.fecha || "").trim();
  let fecha = esFechaValida(pedida) ? pedida : (base.fecha || (ia && ia.fecha) || hoy);
  if (fecha > hoy) fecha = hoy;
  const rutina = textoSeguro((ia && ia.rutina) || base.rutina || "Gym", 60);
  const series = base.series || (ia ? ia.series : 0);
  const manual = Math.round(parseFloat(String(datos.minutos == null ? "" : datos.minutos).replace(",", ".")) || 0);
  const estimados = series ? Math.max(5, Math.round(series * MINUTOS_POR_SERIE / 5) * 5) : MINUTOS_GYM_SIN_SERIES;
  const minutos = Math.min(MAX_MINUTOS_GYM, manual > 0 && manual <= MAX_MINUTOS_GYM ? manual : ((ia && ia.minutos) || estimados));
  const musculos = ia ? ia.musculos : "";
  return conBloqueo(() => {
    const hoja = hojaGym();
    const clave = normalizarTexto(rutina).replace(/\s+/g, " ").trim();
    const filas = hoja.getLastRow() < 2 ? [] : hoja.getRange(2, 1, hoja.getLastRow() - 1, 5).getValues();
    for (let i = filas.length - 1; i >= 0; i--) {
      const f = filas[i];
      if (String(f[0]) === "" || formatearFechaCelda(f[1]) !== fecha || normalizarTexto(f[2]).replace(/\s+/g, " ").trim() !== clave) continue;
      let previos = limpiarMusculos(f[4]);
      if (!previos && musculos) {
        hoja.getRange(i + 2, 5).setValue(musculos);
        previos = musculos;
      }
      const existente = { id: String(f[0]), fecha: fecha, rutina: String(f[2] || "").trim(), minutos: Math.max(0, Math.round(parseFloat(f[3]) || 0)), musculos: previos };
      return { ok: true, gym_apuntado: true, duplicado: true, ia: Boolean(ia), sesion: existente };
    }
    const sesion = guardarSesionGym(hoja, fecha, rutina, minutos, musculos);
    return { ok: true, gym_apuntado: true, duplicado: false, ia: Boolean(ia), sesion: sesion };
  });
}

function eliminarGym(datos) {
  const id = String(datos.id || "").trim();
  if (!id) return { ok: false, error: "Falta la sesión" };
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_GYM);
    if (!hoja || hoja.getLastRow() < 2) return { ok: false, error: "No existe la sesión" };
    const ids = hoja.getRange(2, 1, hoja.getLastRow() - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        hoja.deleteRow(i + 2);
        return { ok: true, gym_eliminado: true, id: id };
      }
    }
    return { ok: false, error: "No existe la sesión" };
  });
}

function leerHabitos(desde) {
  const valores = valoresHoja(HOJA_HABITOS);
  const perfil = perfilActual();
  if (!valores || !valores.length || valores[0].length < 2) return { lista: perfil.habitos.lista.slice(), dias: {} };
  const cabecera = cabeceraHabitos(valores[0]);
  const lista = habitosVisibles(cabecera, perfil);
  const limite = fechaLimite(desde || DIAS_HABITOS);
  const dias = {};
  for (let i = 1; i < valores.length; i++) {
    const fecha = formatearFechaCelda(valores[i][0]);
    if (!esFechaValida(fecha) || fecha < limite) continue;
    const hechos = [];
    for (let c = 1; c < cabecera.length; c++) {
      if (lista.indexOf(cabecera[c]) >= 0 && esHabitoHecho(valores[i][c])) hechos.push(cabecera[c]);
    }
    if (hechos.length) dias[fecha] = (dias[fecha] || []).concat(hechos);
  }
  return { lista: lista, dias: dias };
}

function cabeceraHabitos(fila) {
  return fila.map((v, i) => i ? String(v == null ? "" : v).trim() : "");
}

function habitosVisibles(cabecera, perfil) {
  const hay = cabecera.filter((h, i) => h && cabecera.indexOf(h) === i && !habitoRetirado(h, perfil));
  const orden = perfil.habitos.lista.filter(h => hay.indexOf(h) >= 0);
  return orden.concat(hay.filter(h => orden.indexOf(h) < 0));
}

function errorHabito(nombre) {
  if (!nombre) return "Un hábito no tiene nombre";
  if (nombre.length > LARGO_HABITO) return "«" + nombre.substring(0, LARGO_HABITO) + "…» es demasiado largo (máximo " + LARGO_HABITO + " letras)";
  if (/^[=+\-@'~]/.test(nombre)) return "El nombre de un hábito no puede empezar por «" + nombre.charAt(0) + "»";
  if (HABITOS_RESERVADOS.indexOf(normalizarTexto(nombre)) >= 0) return "«" + nombre + "» es un nombre reservado de la hoja";
  return "";
}

function planEditarHabitos(pedidos, cabecera, perfil) {
  const visibles = habitosVisibles(cabecera, perfil);
  const nueva = cabecera.slice();
  const usados = {};
  const renombrados = {};
  const lista = [];
  const altas = [];
  for (let i = 0; i < pedidos.length; i++) {
    const p = esObjetoPlano(pedidos[i]) ? pedidos[i] : {};
    const nombre = typeof p.nombre === "string" ? p.nombre.replace(/\s+/g, " ").trim() : "";
    const antes = typeof p.antes === "string" ? p.antes.trim() : "";
    const error = errorHabito(nombre);
    if (error) return { error: error };
    if (lista.some(h => normalizarTexto(h) === normalizarTexto(nombre))) return { error: "«" + nombre + "» está repetido" };
    lista.push(nombre);
    if (!antes) {
      altas.push(nombre);
      continue;
    }
    const columna = cabecera.indexOf(antes);
    if (columna < 1) return { error: "El hábito «" + antes.substring(0, LARGO_HABITO) + "» ya no está en la hoja: se cambió en otro dispositivo. Actualiza y vuelve a intentarlo" };
    if (usados[columna]) return { error: "«" + antes + "» está repetido" };
    usados[columna] = true;
    nueva[columna] = nombre;
    if (nombre !== antes) renombrados[antes] = nombre;
  }
  altas.forEach(h => nueva.push(h));
  for (let i = 0; i < lista.length; i++) {
    const clave = normalizarTexto(lista[i]);
    if (nueva.filter(h => normalizarTexto(h) === clave).length > 1) {
      return { error: habitoRetirado(lista[i], perfil) ? "«" + lista[i] + "» ya existe y está archivado: reactívalo en vez de crearlo otra vez" : "Ya existe un hábito «" + lista[i] + "»" };
    }
  }
  const archivados = visibles.filter(h => !usados[cabecera.indexOf(h)]);
  const retirados = perfil.habitos.retirados.filter(h => !usados[cabecera.indexOf(h)]).concat(archivados);
  if (retirados.length > MAX_HABITOS_RETIRADOS) return { error: "No caben más hábitos archivados (máximo " + MAX_HABITOS_RETIRADOS + ")" };
  return { cabecera: nueva, lista: lista, retirados: retirados, archivados: archivados, renombrados: renombrados };
}

function editarHabitos(datos) {
  const pedidos = Array.isArray(datos.habitos) ? datos.habitos : null;
  if (!pedidos) return { ok: false, error: "Lista de hábitos no válida" };
  if (pedidos.length > MAX_HABITOS) return { ok: false, error: "Como mucho " + MAX_HABITOS + " hábitos a la vez" };
  return conBloqueo(() => {
    const config = leerConfig(true);
    if (config.error) return { ok: false, error: config.error.mensaje + ". Recupérala en Ajustes → Copia de seguridad", config_error: config.error };
    const previo = config.perfil;
    PERFIL = previo;
    const existente = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_HABITOS);
    const ancho = existente ? Math.max(1, existente.getLastColumn()) : 1;
    const cruda = existente ? existente.getRange(1, 1, 1, ancho).getValues()[0] : ["fecha"];
    if (!cabeceraHabitos(cruda).some(Boolean)) cruda.splice.apply(cruda, [1, cruda.length].concat(previo.habitos.lista));
    const plan = planEditarHabitos(pedidos, cabeceraHabitos(cruda), previo);
    if (plan.error) return { ok: false, error: plan.error };
    const pasos = previo.habitos.pasos;
    const pausado = plan.archivados.indexOf(pasos.habito) >= 0 ? pasos.habito : "";
    const vuelve = !pasos.habito && pasos.pausado && plan.retirados.indexOf(pasos.pausado) < 0 ? plan.renombrados[pasos.pausado] || pasos.pausado : "";
    const enlazado = pausado ? "" : plan.renombrados[pasos.habito] || pasos.habito || vuelve;
    const nuevo = JSON.parse(JSON.stringify(previo));
    nuevo.habitos = {
      lista: plan.lista,
      retirados: plan.retirados,
      pasos: { habito: enlazado, objetivo: pasos.objetivo, pausado: pausado || (enlazado ? "" : pasos.pausado) }
    };
    const limpio = limpiarPerfil(nuevo);
    if (JSON.stringify(limpio) !== JSON.stringify(nuevo)) return { ok: false, error: "La lista de hábitos tiene un dato no válido" };
    textoBloque("perfil", limpio);
    const hoja = existente || hojaConCabecera(HOJA_HABITOS, ["fecha"]);
    const cabecera = [String(cruda[0] || "") || "fecha"].concat(plan.cabecera.slice(1));
    const faltan = cabecera.length - hoja.getMaxColumns();
    if (faltan > 0) hoja.insertColumnsAfter(hoja.getMaxColumns(), faltan);
    const anterior = cruda.concat(new Array(cabecera.length - cruda.length).fill(""));
    copiaDiaria({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: previo });
    hoja.getRange(1, 1, 1, cabecera.length).setValues([protegerFila(cabecera)]);
    try {
      escribirConfig({ presupuesto: config.presupuesto, ahorro: config.ahorro, perfil: limpio });
    } catch (err) {
      hoja.getRange(1, 1, 1, cabecera.length).setValues([protegerFila(anterior)]);
      SpreadsheetApp.flush();
      olvidarPerfil();
      throw err;
    }
    return { ok: true, habitos_editados: true, perfil: limpio, habitos: leerHabitos(), pasos_pausado: pausado };
  });
}

function esHabitoHecho(valor) {
  return esVerdadero(valor) || /^(x|si|sí|1|verdadero)$/i.test(String(valor).trim());
}

function marcarHabito(datos) {
  const fecha = String(datos.fecha || "").trim();
  const habito = String(datos.habito || "").trim();
  const hecho = datos.hecho !== false;
  if (!esFechaValida(fecha)) return { ok: false, error: "Fecha no válida" };
  if (!habito) return { ok: false, error: "Falta el hábito" };
  return conBloqueo(() => escribirHabito(fecha, habito, hecho));
}

function escribirHabito(fecha, habito, hecho) {
  const hoja = hojaHabitos();
  const cabecera = cabeceraHabitos(hoja.getRange(1, 1, 1, Math.max(1, hoja.getLastColumn())).getValues()[0]);
  const columna = cabecera.indexOf(habito, 1) + 1;
  if (columna < 2) return { ok: false, error: "No existe el hábito «" + habito + "»: puede que lo renombraras en otro dispositivo" };
  if (habitoRetirado(habito)) return { ok: false, error: "El hábito «" + habito + "» está archivado: reactívalo en Ajustes para marcarlo" };
  const ultima = hoja.getLastRow();
  let fila = 0;
  if (ultima >= 2) {
    const fechas = hoja.getRange(2, 1, ultima - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      if (formatearFechaCelda(fechas[i][0]) === fecha) { fila = i + 2; break; }
    }
  }
  if (!fila) {
    if (!hecho) return { ok: true, habito_marcado: true, fecha: fecha, habito: habito, hecho: false };
    fila = ultima + 1;
    hoja.getRange(fila, 1).setNumberFormat("yyyy-mm-dd").setValue(fecha);
  }
  const celda = hoja.getRange(fila, columna);
  if (esHabitoHecho(celda.getValue()) !== hecho) celda.setValue(hecho ? true : "");
  return { ok: true, habito_marcado: true, fecha: fecha, habito: habito, hecho: hecho };
}

function hojaSalud() {
  return hojaConCabecera(HOJA_SALUD, COLUMNAS_SALUD);
}

function esHoraValida(valor) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(valor);
}

function normalizarHora(valor) {
  const m = String(valor || "").trim().match(/^(\d{1,2})[:.h](\d{2})$/);
  return m ? ("0" + m[1]).slice(-2) + ":" + m[2] : "";
}

function minutosDeHora(hora) {
  return parseInt(hora.substring(0, 2), 10) * 60 + parseInt(hora.substring(3, 5), 10);
}

function numeroOVacio(valor) {
  if (valor === "" || valor == null) return null;
  const n = Math.round(parseFloat(valor));
  return isNaN(n) ? null : n;
}

function leerSalud(dias) {
  const limite = fechaLimite(dias || DIAS_SALUD);
  return filasConDatos(valoresHoja(HOJA_SALUD))
    .map(f => ({
      fecha: formatearFechaCelda(f[0]),
      pasos: numeroOVacio(f[1]),
      sueno_min: numeroOVacio(f[2]),
      dormir: formatearHoraCelda(f[3]),
      despertar: formatearHoraCelda(f[4])
    }))
    .filter(d => esFechaValida(d.fecha) && d.fecha >= limite)
    .sort((a, b) => a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0);
}

function filaSalud(hoja, fecha) {
  const ultima = hoja.getLastRow();
  if (ultima >= 2) {
    const fechas = hoja.getRange(2, 1, ultima - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      if (formatearFechaCelda(fechas[i][0]) === fecha) return i + 2;
    }
  }
  const fila = ultima + 1;
  hoja.getRange(fila, 1).setNumberFormat("yyyy-mm-dd").setValue(fecha);
  return fila;
}

function apuntarSueno(datos) {
  const fecha = String(datos.fecha || "").trim() || hoyMadrid();
  const dormir = normalizarHora(datos.dormir);
  const despertar = normalizarHora(datos.despertar);
  if (!esFechaValida(fecha)) return { ok: false, error: "Fecha no válida" };
  if (!esHoraValida(dormir) || !esHoraValida(despertar)) return { ok: false, error: "Hora no válida (HH:mm)" };
  const minutos = (minutosDeHora(despertar) - minutosDeHora(dormir) + 1440) % 1440;
  if (minutos <= 0 || minutos > MAX_SUENO_MIN) return { ok: false, error: "Duración de sueño no válida" };
  return conBloqueo(() => {
    const hoja = hojaSalud();
    const fila = filaSalud(hoja, fecha);
    hoja.getRange(fila, 3).setValue(minutos);
    hoja.getRange(fila, 4, 1, 2).setNumberFormat("@").setValues([[dormir, despertar]]);
    return { ok: true, sueno_apuntado: true, fecha: fecha, sueno_min: minutos, dormir: dormir, despertar: despertar };
  });
}

function fechaCivil(d) {
  const partes = Utilities.formatDate(d, "Europe/Madrid", "yyyy-MM-dd").split("-");
  return { date: { year: parseInt(partes[0], 10), month: parseInt(partes[1], 10), day: parseInt(partes[2], 10) } };
}

function textoFechaCivil(c) {
  const d = c && c.date;
  if (!d) return "";
  return d.year + "-" + ("0" + d.month).slice(-2) + "-" + ("0" + d.day).slice(-2);
}

function tokenGoogleHealth() {
  const cache = CacheService.getScriptCache();
  const guardado = cache.get(CLAVE_CACHE_TOKEN_SALUD);
  if (guardado) return guardado;
  const propiedades = PropertiesService.getScriptProperties();
  const clienteId = propiedades.getProperty("HEALTH_CLIENT_ID");
  const secreto = propiedades.getProperty("HEALTH_CLIENT_SECRET");
  const refresco = propiedades.getProperty("HEALTH_REFRESH_TOKEN");
  if (!clienteId || !secreto || !refresco) throw new Error("Faltan HEALTH_CLIENT_ID, HEALTH_CLIENT_SECRET o HEALTH_REFRESH_TOKEN en las propiedades del script");
  const respuesta = UrlFetchApp.fetch(URL_TOKEN_GOOGLE, {
    method: "post",
    payload: { client_id: clienteId, client_secret: secreto, refresh_token: refresco, grant_type: "refresh_token" },
    muteHttpExceptions: true
  });
  const datos = JSON.parse(respuesta.getContentText() || "{}");
  if (respuesta.getResponseCode() !== 200 || !datos.access_token) throw new Error("No se pudo renovar el token de Google Health: " + respuesta.getContentText().substring(0, 300));
  cache.put(CLAVE_CACHE_TOKEN_SALUD, datos.access_token, Math.max(60, Math.min(3000, (datos.expires_in || 3600) - 300)));
  return datos.access_token;
}

function sincronizarPasos() {
  PERFIL = null;
  if (!moduloEncendido(null, "salud")) return { ok: true, apagado: "salud" };
  try {
    return conSeguimiento(CLAVE_SYNC_PASOS, descargarPasos);
  } finally {
    guardarPerfilPendiente();
  }
}

function descargarPasos() {
  const ahora = new Date();
  const inicio = new Date(ahora.getTime() - (DIAS_SYNC_PASOS - 1) * 86400000);
  const fin = new Date(ahora.getTime() + 86400000);
  const respuesta = UrlFetchApp.fetch(URL_PASOS_GOOGLE_HEALTH, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + tokenGoogleHealth() },
    payload: JSON.stringify({ range: { start: fechaCivil(inicio), end: fechaCivil(fin) }, windowSizeDays: 1 }),
    muteHttpExceptions: true
  });
  const codigo = respuesta.getResponseCode();
  if (codigo !== 200) {
    console.log("Google Health respondió " + codigo + ": " + respuesta.getContentText().substring(0, 500));
    return { ok: false, codigo: codigo };
  }
  const puntos = (JSON.parse(respuesta.getContentText()).rollupDataPoints || [])
    .map(p => ({ fecha: textoFechaCivil(p.civilStartTime), pasos: Math.round(parseFloat(p.steps && p.steps.countSum) || 0) }))
    .filter(p => esFechaValida(p.fecha) && p.pasos >= 0 && p.pasos <= MAX_PASOS);
  return conBloqueo(() => {
    const hoja = hojaSalud();
    puntos.forEach(p => {
      const fila = filaSalud(hoja, p.fecha);
      if (p.pasos > 0 || String(hoja.getRange(fila, 2).getValue()) === "") hoja.getRange(fila, 2).setValue(p.pasos);
    });
    olvidarPerfil();
    const meta = perfilActual().habitos.pasos;
    if (meta.habito && meta.objetivo > 0 && moduloEncendido(null, "habitos")) puntos.filter(p => p.pasos >= meta.objetivo).forEach(p => escribirHabito(p.fecha, meta.habito, true));
    console.log("Pasos sincronizados: " + JSON.stringify(puntos));
    return { ok: true, dias: puntos.length };
  });
}

function instalarActivadorPasos() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === ACTIVADORES.pasos)
    .forEach(t => ScriptApp.deleteTrigger(t));
  crearActivador("pasos");
  olvidarActivadores();
  return sincronizarPasos();
}

function leerClases() {
  const datos = leerCalendario(perfilActual().clases.calendario, DIAS_CLASES);
  if (datos.encontrado) {
    try {
      datos.asignaturas = leerAsignaturasCache();
    } catch (err) {
      console.log("No se pudieron leer las asignaturas:", err && err.message || err);
    }
  }
  return datos;
}

function leerAsignaturasCache() {
  const cache = CacheService.getScriptCache();
  const guardado = FRESCO ? null : cache.get(CLAVE_CACHE_ASIGNATURAS);
  if (guardado) {
    try {
      return JSON.parse(guardado);
    } catch (err) {
      cache.remove(CLAVE_CACHE_ASIGNATURAS);
    }
  }
  const lista = medir("calendar_asignaturas", () => leerAsignaturas());
  try {
    cache.put(CLAVE_CACHE_ASIGNATURAS, JSON.stringify(lista), SEGUNDOS_CACHE_ASIGNATURAS);
  } catch (err) {}
  return lista;
}

function nombreAsignaturaClase(titulo) {
  return String(titulo || "")
    .replace(/^\s*(?:pr[aá]cticas?|problemas|laboratorio|seminario)\s*[:\-–]\s*/i, "")
    .replace(/\s*\((?:teor[ií]a|pr[aá]cticas?|problemas|laboratorio|seminario)\)\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function siglaAsignaturaClase(descripcion) {
  const m = String(descripcion || "").match(/\(\s*([A-Za-zÀ-ÿ]{1,5}\d?)(?:\s[^)]*)?\)/);
  return m ? m[1] : "";
}

function leerAsignaturas() {
  const nombre = perfilActual().clases.calendario;
  const calendario = nombre ? CalendarApp.getCalendarsByName(nombre)[0] : null;
  if (!calendario) return [];
  const desde = new Date();
  desde.setDate(desde.getDate() - DIAS_ASIGNATURAS);
  const hasta = new Date();
  hasta.setDate(hasta.getDate() + DIAS_ASIGNATURAS);
  const vistas = {};
  const lista = [];
  calendario.getEvents(desde, hasta).forEach(ev => {
    if (ev.isAllDayEvent()) return;
    const nombre = nombreAsignaturaClase(ev.getTitle()).substring(0, 80);
    if (!nombre) return;
    const clave = normalizarTexto(nombre);
    const sigla = siglaAsignaturaClase(ev.getDescription());
    if (vistas[clave]) {
      if (!vistas[clave].sigla && sigla) vistas[clave].sigla = sigla;
      return;
    }
    vistas[clave] = { nombre: nombre, sigla: sigla };
    lista.push(vistas[clave]);
  });
  return lista.sort((a, b) => a.nombre.localeCompare(b.nombre)).slice(0, MAX_ASIGNATURAS);
}

function leerTrabajo() {
  return leerCalendario(perfilActual().trabajo.calendario, DIAS_TRABAJO);
}

function leerPlanes() {
  const nombre = perfilActual().planes.calendario;
  const calendario = nombre ? CalendarApp.getCalendarsByName(nombre)[0] : CalendarApp.getDefaultCalendar();
  return leerEventosCalendario(calendario, nombre || CALENDARIO_PLANES, DIAS_PLANES, ev => {
    try {
      if (ev.getMyStatus() === CalendarApp.GuestStatus.NO) return false;
    } catch (err) {}
    return true;
  });
}

function leerCalendario(nombre, dias) {
  const calendario = nombre ? CalendarApp.getCalendarsByName(nombre)[0] : null;
  if (!calendario) return { calendario: nombre, encontrado: false, eventos: [] };
  return leerEventosCalendario(calendario, nombre, dias, null);
}

function leerEventosCalendario(calendario, nombre, dias, filtro) {
  if (!calendario) return { calendario: nombre, encontrado: false, eventos: [] };
  const inicio = new Date();
  inicio.setHours(0, 0, 0, 0);
  inicio.setDate(inicio.getDate() - ((inicio.getDay() + 6) % 7));
  const fin = new Date(inicio.getTime());
  fin.setDate(fin.getDate() + dias);
  const formato = (d) => Utilities.formatDate(d, "Europe/Madrid", "yyyy-MM-dd'T'HH:mm");
  const eventos = calendario.getEvents(inicio, fin).filter(ev => !filtro || filtro(ev)).map(ev => {
    const todoElDia = ev.isAllDayEvent();
    const finEvento = todoElDia ? new Date(ev.getAllDayEndDate().getTime() - 1) : ev.getEndTime();
    return {
      id: ev.getId() + "|" + formato(ev.getStartTime()),
      titulo: String(ev.getTitle() || "").trim().substring(0, 120),
      ubicacion: String(ev.getLocation() || "").trim().substring(0, 120),
      inicio: formato(todoElDia ? ev.getAllDayStartDate() : ev.getStartTime()),
      fin: formato(finEvento),
      todo_el_dia: todoElDia
    };
  });
  return { calendario: nombre, encontrado: true, eventos: eventos };
}

function tratamientosMigrados() {
  return propiedadScript(CLAVE_TRATAMIENTOS_MIGRADOS) === "1";
}

function migrarLaser() {
  const propiedades = PropertiesService.getScriptProperties();
  if (propiedades.getProperty(CLAVE_TRATAMIENTOS_MIGRADOS) === "1") return;
  const antigua = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_LASER);
  const hoja = hojaConCabecera(HOJA_TRATAMIENTOS, COLUMNAS_TRATAMIENTOS);
  const conocidas = {};
  leerFilas(hoja).forEach(f => { conocidas[String(f[0])] = true; });
  const nuevas = leerFilas(antigua)
    .map(f => [String(f[0]), formatearFechaCelda(f[1]), ID_LASER])
    .filter(f => esFechaValida(f[1]) && !conocidas[f[0]]);
  if (nuevas.length) {
    const inicio = hoja.getLastRow() + 1;
    asegurarFilas(hoja, inicio + nuevas.length - 1);
    hoja.getRange(inicio, 1, nuevas.length, COLUMNAS_TRATAMIENTOS.length).setValues(nuevas);
    hoja.getRange(inicio, 2, nuevas.length, 1).setNumberFormat("yyyy-mm-dd");
  }
  SpreadsheetApp.flush();
  if (antigua) {
    try {
      antigua.hideSheet();
    } catch (err) {
      console.log("No se pudo ocultar la pestaña " + HOJA_LASER + ":", err && err.message || err);
    }
  }
  propiedades.setProperty(CLAVE_TRATAMIENTOS_MIGRADOS, "1");
  if (PROPIEDADES) PROPIEDADES[CLAVE_TRATAMIENTOS_MIGRADOS] = "1";
}

function hojaTratamientos() {
  migrarLaser();
  return hojaConCabecera(HOJA_TRATAMIENTOS, COLUMNAS_TRATAMIENTOS);
}

function filasTratamientos() {
  if (!tratamientosMigrados() && valoresHoja(HOJA_LASER)) {
    try {
      conBloqueo(migrarLaser);
      if (LECTURA) delete LECTURA[HOJA_TRATAMIENTOS];
    } catch (err) {
      console.log("No se pudieron migrar las sesiones de láser:", err && err.message || err);
      const propias = filasConDatos(valoresHoja(HOJA_TRATAMIENTOS));
      const ids = propias.map(f => String(f[0]));
      return propias.concat(filasConDatos(valoresHoja(HOJA_LASER)).filter(f => ids.indexOf(String(f[0])) < 0).map(f => [f[0], f[1], ID_LASER]));
    }
  }
  if (LECTURA && LECTURA[HOJA_TRATAMIENTOS] === null && tratamientosMigrados()) {
    delete LECTURA[HOJA_TRATAMIENTOS];
    olvidarInfoLibro();
  }
  return filasConDatos(valoresHoja(HOJA_TRATAMIENTOS));
}

function leerTratamientos() {
  const activos = tratamientosActivos();
  if (!activos.length && tratamientosMigrados()) return [];
  const sesiones = {};
  filasTratamientos().forEach(f => {
    const fecha = formatearFechaCelda(f[1]);
    if (!esFechaValida(fecha)) return;
    const id = String(f[2] || "").trim();
    (sesiones[id] = sesiones[id] || []).push({ id: String(f[0]), fecha: fecha });
  });
  return activos.map(t => ({
    id: t.id,
    nombre: t.nombre,
    zona: t.zona,
    color: t.color,
    fases: t.fases,
    bloqueo: t.bloqueo,
    sesiones: (sesiones[t.id] || []).sort((a, b) => a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0)
  }));
}

function apuntarTratamiento(datos) {
  if (!moduloEncendido(null, "tratamientos")) return apagado("tratamientos");
  const id = String(datos.tratamiento || "").trim();
  if (!tratamientosActivos().some(t => t.id === id)) return { ok: false, error: "Ese tratamiento no existe o está archivado" };
  const fecha = String(datos.fecha || "").trim();
  if (!esFechaValida(fecha)) return { ok: false, error: "Fecha no válida" };
  if (fecha > hoyMadrid()) return { ok: false, error: "La fecha no puede ser futura" };
  return conBloqueo(() => {
    const hoja = hojaTratamientos();
    const repetida = leerFilas(hoja).filter(f => String(f[2]) === id && formatearFechaCelda(f[1]) === fecha)[0];
    if (repetida) return { ok: true, tratamiento_apuntado: true, tratamiento: id, repetida: true, sesion: { id: String(repetida[0]), fecha: fecha } };
    const sesion = { id: nuevoId(), fecha: fecha };
    hoja.appendRow([sesion.id, fecha, id]);
    hoja.getRange(hoja.getLastRow(), 2).setNumberFormat("yyyy-mm-dd");
    return { ok: true, tratamiento_apuntado: true, tratamiento: id, repetida: false, sesion: sesion };
  });
}

function eliminarTratamiento(datos) {
  const id = String(datos.id || "").trim();
  if (!id) return { ok: false, error: "Falta la sesión" };
  return conBloqueo(() => {
    const hoja = hojaTratamientos();
    if (hoja.getLastRow() < 2) return { ok: false, error: "No existe la sesión" };
    const ids = hoja.getRange(2, 1, hoja.getLastRow() - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        hoja.deleteRow(i + 2);
        return { ok: true, tratamiento_eliminado: true, id: id };
      }
    }
    return { ok: false, error: "No existe la sesión" };
  });
}

function hojaRegla() {
  return hojaConCabecera(HOJA_REGLA, COLUMNAS_REGLA);
}

function diaAntes(dias) {
  return Utilities.formatDate(new Date(Date.now() - dias * 86400000), "Europe/Madrid", "yyyy-MM-dd");
}

function etiquetasRegla(valor) {
  const vistas = {};
  const salida = [];
  (Array.isArray(valor) ? valor : String(valor || "").split(",")).forEach(v => {
    const m = String(v || "").trim().match(/^([a-z][a-z0-9_]{1,23})(?::([1-3]))?$/);
    if (!m || vistas[m[1]] || salida.length >= MAX_ETIQUETAS_REGLA) return;
    vistas[m[1]] = true;
    salida.push(m[1] + (m[2] ? ":" + m[2] : ""));
  });
  return salida;
}

function temperaturaRegla(valor) {
  const n = parseFloat(String(valor == null ? "" : valor).replace(",", "."));
  return isFinite(n) && n >= 34 && n <= 42 ? Math.round(n * 100) / 100 : null;
}

function limpiarDiaRegla(o) {
  const fecha = formatearFechaCelda(o.fecha);
  if (!esDiaValido(fecha) || !esFechaValida(fecha)) return null;
  const sangrado = String(o.sangrado || "").trim().toLowerCase();
  const dia = {
    fecha: fecha,
    sangrado: SANGRADOS_REGLA.indexOf(sangrado) >= 0 ? sangrado : "",
    registro: etiquetasRegla(o.registro),
    temperatura: temperaturaRegla(o.temperatura),
    notas: String(o.notas == null ? "" : o.notas).trim().substring(0, MAX_NOTA_REGLA)
  };
  const origen = String(o.origen || "").trim();
  if (/^[a-z]{2,12}$/.test(origen)) dia.origen = origen;
  return dia;
}

function diaReglaVacio(dia) {
  return !dia.sangrado && !dia.registro.length && dia.temperatura === null && !dia.notas;
}

function limpiarAjustesRegla(valor) {
  const o = esObjetoPlano(valor) ? valor : {};
  const vistas = {};
  const propias = [];
  (Array.isArray(o.propias) ? o.propias : []).forEach(p => {
    if (!esObjetoPlano(p) || propias.length >= MAX_PROPIAS_REGLA) return;
    const id = String(p.id || "");
    const nombre = textoPerfil(p.nombre, 30);
    if (!/^p_[a-z0-9]{2,16}$/.test(id) || !nombre || vistas[id]) return;
    vistas[id] = true;
    propias.push({ id: id, nombre: nombre, retirada: p.retirada === true });
  });
  const pausas = [];
  (Array.isArray(o.pausas) ? o.pausas : []).forEach(p => {
    if (!esObjetoPlano(p) || PAUSAS_REGLA.indexOf(p.tipo) < 0 || !esDiaValido(p.desde)) return;
    const hasta = esDiaValido(p.hasta) && p.hasta >= p.desde ? p.hasta : "";
    pausas.push({ tipo: p.tipo, desde: p.desde, hasta: hasta });
  });
  return {
    duracion: enteroPerfil(o.duracion, 15, 90) || 0,
    sangrado: enteroPerfil(o.sangrado, 1, 12) || 0,
    metodo: METODOS_REGLA.indexOf(o.metodo) >= 0 ? o.metodo : "",
    toma: esHoraValida(o.toma) ? o.toma : "",
    objetivo: OBJETIVOS_REGLA.indexOf(o.objetivo) >= 0 ? o.objetivo : "",
    objetivo_desde: OBJETIVOS_REGLA.indexOf(o.objetivo) >= 0 && esDiaValido(o.objetivo_desde) ? o.objetivo_desde : "",
    correo: AVISOS_REGLA.filter(k => Array.isArray(o.correo) && o.correo.indexOf(k) >= 0),
    programa: (Array.isArray(o.programa) ? o.programa : []).filter((f, i, l) => esDiaValido(f) && l.indexOf(f) === i).sort().slice(0, MAX_AVISOS_REGLA),
    fertilidad: o.fertilidad !== false,
    consejos: o.consejos !== false,
    panel: o.panel === true,
    ocultos: etiquetasRegla(Array.isArray(o.ocultos) ? o.ocultos.slice(0, MAX_GRUPOS_REGLA) : []),
    propias: propias,
    pausas: pausas.sort((a, b) => a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0).slice(-MAX_PAUSAS_REGLA)
  };
}

function separarRegla(filas) {
  let ajustes = null;
  const dias = {};
  const otras = [];
  filas.forEach(f => {
    if (String(f[0]).trim() === FILA_AJUSTES_REGLA) {
      try {
        ajustes = JSON.parse(String(f[4] || ""));
      } catch (err) {
        ajustes = null;
      }
      return;
    }
    const dia = limpiarDiaRegla({ fecha: f[0], sangrado: f[1], registro: f[2], temperatura: f[3], notas: f[4], origen: f[5] });
    if (dia && !diaReglaVacio(dia)) dias[dia.fecha] = dia;
    else if (!dia) otras.push(COLUMNAS_REGLA.map((c, i) => f[i] === undefined ? "" : f[i]));
  });
  return { ajustes: limpiarAjustesRegla(ajustes), dias: dias, otras: otras };
}

function leerRegla(desde) {
  const regla = separarRegla(filasConDatos(valoresHoja(HOJA_REGLA)));
  return {
    ajustes: regla.ajustes,
    dias: Object.keys(regla.dias).filter(k => k >= desde).sort().map(k => regla.dias[k])
  };
}

function escribirRegla(hoja, previas, regla) {
  const texto = v => v ? "'" + v : "";
  const filas = [[FILA_AJUSTES_REGLA, "", "", "", texto(JSON.stringify(regla.ajustes)), ""]].concat(Object.keys(regla.dias).sort().map(k => {
    const d = regla.dias[k];
    return [k, d.sangrado, d.registro.join(", "), d.temperatura === null ? "" : d.temperatura, texto(d.notas), d.origen || ""];
  }), regla.otras.map(protegerFila));
  asegurarFilas(hoja, filas.length + 1);
  hoja.getRange(2, 1, filas.length, COLUMNAS_REGLA.length).setValues(filas);
  const fechas = Object.keys(regla.dias).length;
  if (fechas) hoja.getRange(3, 1, fechas, 1).setNumberFormat("yyyy-mm-dd");
  const sobran = previas - filas.length;
  if (sobran > 0) hoja.getRange(filas.length + 2, 1, sobran, COLUMNAS_REGLA.length).clearContent();
}

function cambiarRegla(cambio) {
  return conBloqueo(() => {
    const hoja = hojaRegla();
    const previas = Math.max(0, hoja.getLastRow() - 1);
    const regla = separarRegla(leerFilas(hoja));
    const resultado = cambio(regla);
    if (resultado && resultado.ok) escribirRegla(hoja, previas, regla);
    return resultado;
  });
}

function guardarRegla(datos) {
  const lista = Array.isArray(datos.dias) ? datos.dias : [];
  if (!lista.length) return { ok: false, error: "No hay ningún día que guardar" };
  if (lista.length > MAX_DIAS_REGLA) return { ok: false, error: "Son demasiados días de una vez" };
  const hoy = hoyMadrid();
  const limpios = lista.map(d => esObjetoPlano(d) ? limpiarDiaRegla(d) : null);
  if (limpios.some(d => !d)) return { ok: false, error: "Hay una fecha no válida" };
  if (limpios.some(d => d.fecha > hoy)) return { ok: false, error: "La fecha no puede ser futura" };
  return cambiarRegla(regla => {
    limpios.forEach(d => {
      if (diaReglaVacio(d)) delete regla.dias[d.fecha];
      else regla.dias[d.fecha] = d;
    });
    return { ok: true, regla_guardada: true, dias: limpios.length };
  });
}

function ajustarRegla(datos) {
  if (!esObjetoPlano(datos.ajustes)) return { ok: false, error: "Ajustes no válidos" };
  return cambiarRegla(regla => {
    regla.ajustes = limpiarAjustesRegla(Object.assign({}, regla.ajustes, datos.ajustes));
    if (datos.ajustes.correo !== undefined) ajustarActivadorRegla(quiereAvisosRegla(regla.ajustes) || avisaPareja(leerPareja()));
    return { ok: true, regla_ajustada: true, ajustes: regla.ajustes };
  });
}

function quiereAvisosRegla(ajustes) {
  return ajustes.correo.length > 0;
}

function ajustarActivadorRegla(encendido) {
  const propios = ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === ACTIVADORES.regla);
  propios.slice(encendido ? 1 : 0).forEach(t => ScriptApp.deleteTrigger(t));
  if (encendido && !propios.length) crearActivador("regla");
  olvidarActivadores();
}

function enviarAvisoRegla() {
  const correo = String(CalendarApp.getDefaultCalendar().getId() || "");
  if (!/^[^@\s]+@[^@\s]+$/.test(correo)) throw new Error("No se encontró tu dirección de Gmail");
  GmailApp.sendEmail(correo, ASUNTO_AVISO_REGLA, TEXTO_AVISO_REGLA);
}

function avisarRegla() {
  conBloqueo(() => {
    PERFIL = null;
    if (!moduloEncendido(null, "regla")) return;
    const hora = parseInt(Utilities.formatDate(new Date(), "Europe/Madrid", "HH"), 10);
    if (hora < HORA_AVISO_REGLA || hora >= HORA_FIN_AVISO_REGLA) return;
    const hoy = hoyMadrid();
    avisarPareja(hoy);
    if (propiedadScript(CLAVE_AVISO_REGLA) === hoy) return;
    const ajustes = leerRegla("").ajustes;
    if (!quiereAvisosRegla(ajustes) || ajustes.programa.indexOf(hoy) < 0) return;
    enviarAvisoRegla();
    PropertiesService.getScriptProperties().setProperty(CLAVE_AVISO_REGLA, hoy);
  });
}

function contextoRegla() {
  const activos = modulosEfectivos(perfilActual());
  return {
    ok: true,
    contexto_regla: {
      salud: activos.salud ? leerSalud(DIAS_CONTEXTO_REGLA).map(d => ({ fecha: d.fecha, pasos: d.pasos, sueno_min: d.sueno_min })) : [],
      gym: activos.gym ? leerGym(DIAS_CONTEXTO_REGLA).map(s => s.fecha) : [],
      habitos: activos.habitos ? leerHabitos(DIAS_CONTEXTO_REGLA) : { lista: [], dias: {} }
    }
  };
}

function borrarRegla(datos) {
  if (datos.confirmar !== true) return { ok: false, error: "Falta confirmar el borrado" };
  return conBloqueo(() => {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA_REGLA);
    if (hoja) libro.deleteSheet(hoja);
    olvidarInfoLibro();
    ajustarActivadorRegla(false);
    PropertiesService.getScriptProperties().deleteProperty(CLAVE_AVISO_REGLA);
    borrarPareja();
    return { ok: true, regla_borrada: true };
  });
}

function huellaCodigo(codigo) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, codigo, Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(bytes);
}

function leerPareja() {
  try {
    const p = JSON.parse(propiedadScript(CLAVE_PAREJA) || "null");
    return esObjetoPlano(p) && p.codigo ? p : null;
  } catch (err) {
    return null;
  }
}

function escribirPareja(p) {
  PropertiesService.getScriptProperties().setProperty(CLAVE_PAREJA, JSON.stringify(p));
}

function borrarPareja() {
  const propiedades = PropertiesService.getScriptProperties();
  [CLAVE_PAREJA, CLAVE_PAREJA_VISTO, CLAVE_PAREJA_AVISO].forEach(k => propiedades.deleteProperty(k));
}

function limpiarOpcionesPareja(valor) {
  const o = esObjetoPlano(valor) ? valor : {};
  const salida = {};
  Object.keys(OPCIONES_PAREJA).forEach(k => { salida[k] = o[k] === true; });
  return salida;
}

function limpiarResumenPareja(valor, opciones) {
  const o = esObjetoPlano(valor) ? valor : {};
  const lista = v => (Array.isArray(v) ? v : []).filter(esObjetoPlano);
  const conFechas = (x, claves) => {
    if (claves.some(k => !esDiaValido(x[k]))) return null;
    const salida = {};
    claves.forEach(k => { salida[k] = x[k]; });
    return salida;
  };
  const previstas = lista(o.previstas).slice(0, MAX_PREVISTAS_PAREJA).map(p => {
    const limpia = conFechas(p, ["inicio", "fin", "esperada", "desde", "hasta"]);
    return limpia && opciones.fertil ? Object.assign(limpia, conFechas(p, ["ovulacion", "fertil_desde", "fertil_hasta"]) || {}) : limpia;
  }).filter(Boolean);
  const fases = [];
  lista(o.fases).slice(0, MAX_FASES_PAREJA).forEach(f => {
    const limpia = conFechas(f, ["desde", "hasta"]);
    if (!limpia || FASES_PAREJA.indexOf(f.fase) < 0) return;
    const fase = f.fase === "ovulatoria" && !opciones.fertil ? "folicular" : f.fase;
    const previa = fases[fases.length - 1];
    if (previa && previa.fase === fase && Date.parse(limpia.desde) - Date.parse(previa.hasta) === 86400000) previa.hasta = limpia.hasta;
    else fases.push(Object.assign({ fase: fase }, limpia));
  });
  const permitidas = [].concat.apply([], Object.keys(OPCIONES_PAREJA).filter(k => opciones[k]).map(k => OPCIONES_PAREJA[k]));
  const dia = esObjetoPlano(o.dia) && esDiaValido(o.dia.fecha) ? { fecha: o.dia.fecha, registro: etiquetasRegla(o.dia.registro).filter(e => permitidas.indexOf(e.split(":")[0]) >= 0) } : null;
  return {
    regla: esObjetoPlano(o.regla) ? conFechas(o.regla, ["inicio", "fin"]) : null,
    previstas: previstas,
    fases: fases,
    dia: dia && dia.registro.length ? dia : null
  };
}

function correoPareja(valor) {
  const correo = textoPerfil(valor, 120);
  return /^[^@\s,;<>"]+@[^@\s,;<>"]+\.[^@\s,;<>"]{2,}$/.test(correo) ? correo : "";
}

function parejaPropia(p) {
  if (!p) return null;
  return { creado: p.creado, pausada: p.pausada, opciones: p.opciones, nombre: p.nombre, nota: p.nota, correo: p.correo, resumen: p.resumen, visto: propiedadScript(CLAVE_PAREJA_VISTO) || "" };
}

function mezclarPareja(p, datos) {
  if (datos.opciones !== undefined) p.opciones = limpiarOpcionesPareja(datos.opciones);
  if (datos.nombre !== undefined) p.nombre = textoPerfil(datos.nombre, 30);
  if (datos.nota !== undefined) p.nota = textoPerfil(datos.nota, MAX_NOTA_PAREJA);
  if (datos.correo !== undefined) p.correo = correoPareja(datos.correo);
  if (datos.pausada !== undefined) p.pausada = datos.pausada === true;
  p.resumen = limpiarResumenPareja(datos.resumen !== undefined ? datos.resumen : p.resumen, p.opciones);
  return p;
}

function compartirRegla(datos) {
  return conBloqueo(() => {
    const codigo = generarToken();
    const p = mezclarPareja({ codigo: huellaCodigo(codigo), creado: hoyMadrid(), pausada: false, opciones: limpiarOpcionesPareja(null), nombre: "", nota: "", correo: "", resumen: null }, datos);
    borrarPareja();
    escribirPareja(p);
    ajustarActivadorRegla(quiereAvisosRegla(leerRegla("").ajustes) || avisaPareja(p));
    return { ok: true, regla_compartida: true, codigo: codigo, pareja: parejaPropia(p) };
  });
}

function cambiarPareja(datos) {
  if (datos.correo !== undefined && datos.correo && !correoPareja(datos.correo)) return { ok: false, error: "Ese correo no es válido" };
  return conBloqueo(() => {
    const p = leerPareja();
    if (!p) return { ok: false, error: "Ya no compartes la regla", sin_pareja: true };
    const avisaba = avisaPareja(p);
    escribirPareja(mezclarPareja(p, datos));
    if (avisaPareja(p) !== avisaba) ajustarActivadorRegla(quiereAvisosRegla(leerRegla("").ajustes) || avisaPareja(p));
    return { ok: true, pareja_cambiada: true, pareja: parejaPropia(p) };
  });
}

function dejarPareja() {
  return conBloqueo(() => {
    const avisaba = avisaPareja(leerPareja());
    borrarPareja();
    if (avisaba) ajustarActivadorRegla(quiereAvisosRegla(leerRegla("").ajustes));
    return { ok: true, pareja_quitada: true };
  });
}

function verPareja(datos) {
  const codigo = typeof datos.codigo === "string" ? datos.codigo : "";
  const p = /^[0-9a-f]{64}$/.test(codigo) ? leerPareja() : null;
  if (!p || huellaCodigo(codigo) !== p.codigo || !moduloEncendido(null, "regla")) return { ok: false, error: "Este enlace ya no funciona", enlace: false };
  const hoy = hoyMadrid();
  if (propiedadScript(CLAVE_PAREJA_VISTO) !== hoy) PropertiesService.getScriptProperties().setProperty(CLAVE_PAREJA_VISTO, hoy);
  const r = p.pausada ? limpiarResumenPareja(null, p.opciones) : limpiarResumenPareja(p.resumen, p.opciones);
  if (r.dia && r.dia.fecha !== hoy) r.dia = null;
  return { ok: true, pareja: Object.assign({ nombre: p.nombre, nota: p.pausada ? "" : p.nota, fertil: p.opciones.fertil && !p.pausada }, r) };
}

function avisaPareja(p) {
  return !!p && !!p.correo && !p.pausada;
}

function avisarPareja(hoy) {
  const p = leerPareja();
  if (!avisaPareja(p) || propiedadScript(CLAVE_PAREJA_AVISO) === hoy) return;
  const dia = Utilities.formatDate(new Date(Date.now() + DIAS_ANTES_PAREJA * 86400000), "Europe/Madrid", "yyyy-MM-dd");
  if (!limpiarResumenPareja(p.resumen, p.opciones).previstas.some(x => x.esperada === dia)) return;
  GmailApp.sendEmail(p.correo, ASUNTO_AVISO_REGLA, TEXTO_AVISO_PAREJA);
  PropertiesService.getScriptProperties().setProperty(CLAVE_PAREJA_AVISO, hoy);
}

function apuntarLaser(datos) {
  const r = apuntarTratamiento({ tratamiento: ID_LASER, fecha: datos.fecha });
  return r.ok ? Object.assign({ laser_apuntado: true }, r) : r;
}

function eliminarLaser(datos) {
  const r = eliminarTratamiento(datos);
  return r.ok ? Object.assign({ laser_eliminado: true }, r) : r;
}

function esMovimientoInterno(banco, textoNormalizado) {
  const ahorro = normalizarTexto(perfilActual().bancos.ahorro).trim();
  return !!ahorro && normalizarTexto(banco).indexOf(ahorro) >= 0 && (ORDEN_INVERSION.test(textoNormalizado) || INTERESES.test(textoNormalizado));
}

function esGastoCategoria(categoria) {
  return ["ingreso", "traspaso"].indexOf(normalizarTexto(categoria)) < 0;
}

function redondear(valor) {
  return Math.round(Math.abs(parseFloat(valor)) * 100) / 100;
}

function claveComercio(texto) {
  let s = normalizarTexto(texto).replace(/\s+/g, " ").trim();
  if (!s || GENERICO_COMERCIO.test(s) || /^bizum (?:de |recibido$)/.test(s)) return "";
  const m = s.match(PREFIJO_COMERCIO);
  if (m) s = s.slice(m.index + m[0].length);
  const trozos = s
    .replace(/\b(?:con (?:tu |la )?tarjeta|amb la (?:teva )?targeta|terminada en|acabada en)\b.*$/, " ")
    .replace(/\d{1,2}[\/.\-]\d{1,2}(?:[\/.\-]\d{2,4})?/g, " ")
    .replace(/\d{1,2}:\d{2}(?::\d{2})?/g, " ")
    .replace(/[+\-]?\d[\d.,]*\s*(?:euros|eur|€)?/g, " ")
    .replace(/[^a-z0-9ñ]+/g, " ")
    .split(" ")
    .filter(p => p.length > 1 && !/\d/.test(p) && RELLENO_COMERCIO.indexOf(p) < 0);
  const clave = trozos.slice(0, MAX_PALABRAS_COMERCIO).join(" ");
  return clave.length >= 3 ? clave : "";
}

function categoriasAprendidas(filas) {
  const mapa = Object.create(null);
  const momentos = Object.create(null);
  const CATEGORIAS = nombresCategorias();
  for (let i = 1; i < filas.length; i++) {
    const f = filas[i];
    const categoria = String(f[5] || "").trim();
    if (!categoria || categoria === "Otros" || CATEGORIAS.indexOf(categoria) < 0 || esDudosaIA(f)) continue;
    const clave = claveComercio(f[4]);
    if (!clave) continue;
    const momento = formatearFechaCelda(f[0]) + " " + formatearHoraCelda(f[1]);
    const previa = mapa[clave];
    if (previa && previa !== "Ingreso" && categoria === "Ingreso") continue;
    if (!previa || (previa === "Ingreso" && categoria !== "Ingreso") || momento >= momentos[clave]) {
      mapa[clave] = categoria;
      momentos[clave] = momento;
    }
  }
  return mapa;
}

function clasificarConHistorial(concepto, textoNormalizado, aprendidas) {
  if (NOMINA.test(textoNormalizado) || ORDEN_INVERSION.test(textoNormalizado)) return "Traspaso";
  const porReglas = clasificarMovimiento(textoNormalizado);
  if (porReglas === "Ingreso" && esReembolsoClaro(textoNormalizado)) return porReglas;
  const clave = claveComercio(concepto);
  const aprendida = clave && aprendidas ? aprendidas[clave] : "";
  if (aprendida && (aprendida !== "Ingreso" || porReglas === "Ingreso")) return aprendida;
  return porReglas;
}

function esReembolsoClaro(texto) {
  return !COMISION.test(texto) && !DINERO_ENVIADO.test(texto) && REEMBOLSO.test(texto);
}

function esDineroQueEntra(texto) {
  if (DINERO_RECIBIDO.test(texto) || esReembolsoClaro(texto)) return true;
  if (COMISION.test(texto) || DINERO_ENVIADO.test(texto)) return false;
  if (/ingreso|ingres/.test(texto)) return true;
  return /abono/.test(texto) && !ABONO_GASTO.test(texto);
}

function clasificarMovimiento(texto) {
  const perfil = perfilActual();
  if (
    perfil.alias.some(a => texto.includes(a)) ||
    perfil.bancos.traspaso.some(a => texto.includes(a)) ||
    texto.includes("traspaso") ||
    texto.includes("traspas") ||
    texto.includes("transferencia enviada") ||
    texto.includes("transferencia realizada") ||
    texto.includes("recarga") ||
    /\b(?:top-?up|topped up|has anadido (?:dinero|saldo|\d+)|money added)\b/.test(texto) ||
    NOMINA.test(texto)
  ) {
    return "Traspaso";
  }
  if (esDineroQueEntra(texto)) return "Ingreso";
  const palabras = " " + texto.replace(/[^a-z0-9ñ]+/g, " ").trim() + " ";
  const lista = categoriasGasto();
  for (let i = 0; i < lista.length; i++) {
    const c = lista[i];
    if (c.palabras.some(p => palabras.indexOf(" " + normalizarTexto(p).trim() + " ") >= 0)) return c.nombre;
  }
  return "Otros";
}

function nuevoId() {
  return Utilities.getUuid().replace(/-/g, "").substring(0, 12);
}

function limpiarVarMacro(valor) {
  const texto = String(valor == null ? "" : valor).trim();
  return /^\[not_.*\]$/i.test(texto) ? "" : texto;
}

function conBloqueo(funcion) {
  if (BLOQUEOS > 0) return funcion();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  BLOQUEOS++;
  try {
    return funcion();
  } finally {
    BLOQUEOS--;
    lock.releaseLock();
  }
}

function textoSeguro(valor, maximo) {
  const texto = String(valor == null ? "" : valor).replace(/[\r\n\t]+/g, " ").trim().substring(0, maximo);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

const MOTIVO_SEGURIDAD = "Notificación de seguridad";
const MOTIVO_REPETIDA = "Repetida en menos de 2 minutos";
const PAGO_TARJETA = /\b(?:tarjeta|targeta|apple pay)\b/;
const PATRON_SEGURIDAD = /\b(?:codigos?|claves?|contrasenas?|otp|verificacion(?:es)?|verificar|autoriza(?:r|cion(?:es)?)?|inici(?:ar|o de) sesion|codis?|claus?|contraseny(?:a|es)|verificacio(?:ns)?|autoritza(?:r|cio(?:ns)?)?|inici(?:ar| de) sessio|nuevo dispositivo|nou dispositiu|confirma (?:la|el|tu|esta|este) (?:compra|pago|operacion|transferencia)|confirma (?:la|el|aquesta|aquest) (?:compra|pagament|operacio)|firma (?:la|esta|tu) operacion|(?:tu|el|codigo) pin|verification code|security code|one-time|passcode|password|sign[ -]?in|log[ -]?in|logged in|new device|confirm (?:the|your|this) (?:payment|purchase|transfer)|approve (?:the|your|this) (?:payment|purchase))\b/;
const PATRON_MOVIMIENTO = /\b(?:has pagado|pagaste|has pagat|pago (?:de|en|con|aceptado|realizado|recibido)|pagament (?:de|a|acceptat)|compra (?:de|en|con|aceptada|realizada|online)|cargo (?:de|en|por|recibido)|carrec|recibo (?:de|cargado|pagado)|rebut (?:de|carregat)|has recibido|has rebut|te han (?:enviado|ingresado|hecho|transferido|devuelto|pagado|abonado)|t['’ ]?han (?:enviat|ingressat|fet|retornat)|transferencia (?:recibida|enviada|realizada|de|a|emitida)|transferencia:|bizum (?:recibido|enviado|de|a)|has enviado|has transferido|has retirado|retirada|reintegro|ingreso (?:de|recibido|en)|abono (?:de|en)|nominas?|devolucion|reembolso|has anadido|you (?:paid|spent|received|sent)|paid|spent|received|payment (?:of|to|at|from)|refund|top-?up)\b/;
const PATRON_PROMOCION_FUERTE = /\b(?:sorteos?|participa(?:r)? en|invita(?:r)? a|trae a (?:un|tus) amig\w*|black friday|cyber monday|refer a friend|invite (?:a )?friends?|gana(?:r)? hasta|te regalamos|consigue hasta)\b/;
const PATRON_PROMOCION = /\b(?:promocion(?:es)?|promo|ofertas?|concurso|gana(?:r)? (?:un|una|\d+)|consigue|descubre|recomienda|premios?|regalamos|aprovecha|prueba gratis|gratis durante|sin comisiones durante|win|earn up to)\b/;
const PATRON_AVISO_FUTURO = /\b(?:se (?:va a )?(?:cargara|cobrara|realizara)|vamos a (?:cargar|cobrar)|te (?:cargaremos|cobraremos)|proximo (?:cargo|recibo|pago)|recibo pendiente|vas a recibir|recuerda que|recordatorio|will be charged|upcoming (?:payment|charge))\b/;
const PATRON_AVISO = /\b(?:tu saldo|saldo (?:actual|bajo|inferior|disponible es|de tu cuenta)|resumen (?:semanal|mensual|diario|de tu)|tarjeta (?:bloqueada|desbloqueada|activada|enviada|caducada|congelada)|limite (?:de|diario)|weekly summary|monthly summary|your balance)\b/;

function motivoDescarte(texto) {
  const comercio = formatearConceptoTarjeta(texto);
  let t = normalizarTexto(texto);
  if (comercio) t = t.split(normalizarTexto(comercio)).join(" ");
  if (/\b(?:bizum|transferencia|transferencias|transfer)\b/.test(t)) t = t.replace(/\s(?:por|per|concepto:?|concepte:?|for)\s.*$/, " ");
  if (PATRON_SEGURIDAD.test(t)) return MOTIVO_SEGURIDAD;
  if (PATRON_PROMOCION_FUERTE.test(t)) return "Promoción";
  if (PATRON_AVISO_FUTURO.test(t)) return "Aviso sin movimiento";
  if (PATRON_MOVIMIENTO.test(t)) return "";
  if (PATRON_PROMOCION.test(t)) return "Promoción";
  if (PATRON_AVISO.test(t)) return "Aviso sin movimiento";
  return "";
}

function numeroTexto(valor) {
  let t = String(valor == null ? "" : valor).replace(/[\s\u00a0\u202f]/g, "").replace(/[−–]/g, "-");
  const negativo = /^-/.test(t);
  t = t.replace(/^[+-]/, "");
  if (!/^\d[\d.,]*$/.test(t) || /[.,]$/.test(t)) return NaN;
  const coma = t.lastIndexOf(",");
  const punto = t.lastIndexOf(".");
  if (coma >= 0 && punto >= 0) t = coma > punto ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
  else if (coma >= 0) t = /^\d+,\d{1,2}$/.test(t) ? t.replace(",", ".") : t.replace(/,/g, "");
  else if (punto >= 0 && /^\d{1,3}(?:\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = parseFloat(t);
  return isFinite(n) ? (negativo ? -n : n) : NaN;
}

function importeNotificacion(texto) {
  const t = String(texto || "");
  const patron = /(€|\beur)?\s?([+\-−]?\d(?:[\d.,]*\d)?)\s?(€|eur(?:os)?\b)?/gi;
  const candidatos = [];
  let m;
  while ((m = patron.exec(t))) {
    if (!m[1] && !m[3]) continue;
    const n = numeroTexto(m[2].trim());
    if (!isFinite(n) || n === 0) continue;
    const antes = normalizarTexto(t.substring(Math.max(0, m.index - 30), m.index));
    candidatos.push({ valor: Math.round(Math.abs(n) * 100) / 100, saldo: SALDO_CERCA.test(antes) });
  }
  const movimiento = candidatos.filter(c => !c.saldo)[0];
  if (movimiento) return movimiento.valor;
  const suelto = t.match(/(-?(?:\d{1,3}(?:[.,]\d{3})+|\d+)[.,]\d{2})(?![\d])/);
  if (suelto && !SALDO_CERCA.test(normalizarTexto(t.substring(Math.max(0, suelto.index - 30), suelto.index)))) {
    const n = numeroTexto(suelto[1]);
    if (isFinite(n) && n !== 0) return Math.round(Math.abs(n) * 100) / 100;
  }
  return null;
}

function palabraEn(texto, palabra) {
  const limpio = (x) => " " + normalizarTexto(x).replace(/[^a-z0-9.]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  const p = limpio(palabra).trim();
  return !!p && limpio(texto).indexOf(" " + p + " ") >= 0;
}

function bancosPropios(perfil) {
  const b = perfil.bancos;
  return textosPerfil([b.principal, b.ahorro].concat(b.otros), MAX_BANCOS + 2, 40);
}

function bancoConocido(texto) {
  const t = normalizarTexto(texto).trim();
  if (!t) return null;
  return BANCOS_CONOCIDOS.filter(b => b.paquetes.indexOf(t) >= 0 || palabraEn(t, b.nombre) || b.alias.some(a => palabraEn(t, a)))[0] || null;
}

function propioDeConocido(conocido, propios) {
  const grupo = conocido.grupo || conocido.nombre;
  const familia = [conocido].concat(BANCOS_CONOCIDOS.filter(b => b !== conocido && (b.grupo || b.nombre) === grupo));
  return familia.map(b => propios.filter(p => [b.nombre].concat(b.alias).some(n => palabraEn(p, n) || palabraEn(n, p)))[0]).filter(Boolean)[0] || grupo;
}

function reconocerBanco(app, titulo) {
  const perfil = perfilActual();
  const propios = bancosPropios(perfil);
  const crudo = textoSeguro(app, 40);
  const texto = String(app || "").trim() ? String(app) : String(titulo || "");
  if (crudo && propios.some(p => palabraEn(texto, p))) return crudo;
  const normal = normalizarTexto(texto).trim();
  const alias = (perfil.bancos.alias || []).filter(a => a.textos.some(x => normal === x || palabraEn(texto, x)))[0];
  if (alias) return alias.banco;
  const conocido = bancoConocido(texto);
  if (conocido) return propioDeConocido(conocido, propios);
  return crudo || "Desconocido";
}

function formatearConceptoTarjeta(texto) {
  const limpio = String(texto || "").replace(/\s+/g, " ").trim();
  const n = normalizarTexto(limpio);
  if (/\b(?:transferencias?|traspas\w*|bizum|has enviado|has recibido|has rebut|recibid[oa]s?|received|sent|interes|intereses|interest|orden|operacion ejecutada|nominas?|devolucion|reembolso|refund|recarga|top-?up|has anadido|retirada|reintegro|abono)\b/.test(n)) return "";
  if (!/\b(?:has pagado|pagaste|has pagat|pago|pagament|compra|cargo|paid|spent|payment)\b/.test(n)) return "";
  const m = limpio.match(/\s(?:en|at|a|to)\s+(?!(?:tu|su|your|the)\s|(?:la|el)\s+(?:cuenta|tarjeta|compte|targeta|app|teva|teu|dia|d[ií]a|cajero|caixer|banco|banc|comercio|comer[cç]|establecimiento|establiment)\b)(.+?)(?=\s+(?:con|amb|with|por|per|el d[ií]a|on|using|terminada|acabada|ending)\b|[.(;]|\s*,|\s*$)/i);
  if (!m) return "";
  const comercio = m[1]
    .replace(/[*•xX]{2,}\s?\d{2,4}/g, " ")
    .replace(/[+\-−]?\d[\d.,]*\s*(?:€|eur(?:os)?)?(?![a-z])/gi, " ")
    .replace(/€/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return comercio.length >= 2 && comercio.length <= 60 ? comercio : "";
}

function sinDatosSensibles(texto) {
  return String(texto == null ? "" : texto)
    .replace(/\b[A-Za-z]{2}\d{2}(?:[ -]?[A-Za-z0-9]{4}){3,7}(?:[ -]?[A-Za-z0-9]{1,3})?\b/g, "[IBAN]")
    .replace(/\b\d(?:[ -]?\d){12,18}\b/g, "[tarjeta]")
    .replace(/[*•xX]{2,}[ -]?\d{4}\b/g, "[tarjeta]")
    .replace(/\b((?:terminada|acabada|que acaba|finalizada) en|ending(?: in)?)\s+\d{4}\b/gi, "$1 ••••");
}

function normalizarTexto(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function formatearFechaCelda(valor) {
  if (valor instanceof Date) {
    return Utilities.formatDate(valor, "Europe/Madrid", "yyyy-MM-dd");
  }
  return String(valor || "").trim().substring(0, 10);
}

function formatearHoraCelda(valor) {
  if (valor instanceof Date) {
    return Utilities.formatDate(valor, "Europe/Madrid", "HH:mm");
  }
  return String(valor || "").trim().substring(0, 5);
}

function construirClaveDuplicado(fecha, importe, concepto) {
  const conceptoLimpio = normalizarTexto(concepto).replace(/^'/, "").replace(/\s+/g, " ").trim().substring(0, 40);
  return `${fecha}|${Number(importe).toFixed(2)}|${conceptoLimpio}`;
}

function responderJSON(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatearConceptoBizum(texto) {
  const limpio = String(texto || "").replace(/\s+/g, " ").trim();
  const conAsunto = limpio.match(/has (?:rebut|recibido) un bizum de [\d.,]+\s*(?:€|eur) de (.+?) (?:por|per) (.+?)\.?$/i);
  if (conAsunto) {
    return `Bizum de ${capitalizarNombre(conAsunto[1])}: ${conAsunto[2].trim()}.`;
  }
  const sinAsunto = limpio.match(/has (?:rebut|recibido) un bizum de [\d.,]+\s*(?:€|eur) de (.+?)\.?$/i);
  if (sinAsunto) {
    return `Bizum de ${capitalizarNombre(sinAsunto[1])}.`;
  }
  if (/has (?:rebut|recibido) un bizum(?: de)? [\d.,]+\s*(?:€|eur(?:os)?)[^a-zà-ÿ0-9]*$/i.test(limpio)) return "Bizum recibido";
  return "";
}

function formatearConceptoPago(texto) {
  const limpio = String(texto || "").replace(/\s+/g, " ").trim();
  const m = limpio.match(/(?:pagament acceptat|pago aceptado) de [\d.,]+\s*(?:€|eur) (?:a|en) (.+?)(?: (?:amb la teva targeta|con tu tarjeta) (?:acabada|terminada) en (\d+))?\.?$/i);
  if (!m) return "";
  return m[2] ? `${m[1].trim()} (${m[2]})` : m[1].trim();
}

function capitalizarNombre(nombre) {
  return String(nombre || "").trim().toLowerCase().replace(/(^|[\s'-])([a-zà-ÿñ])/g, (m, a, b) => a + b.toUpperCase());
}

function corregirNombresBizum() {
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    const ultima = hoja.getLastRow();
    if (ultima < 2) return 0;
    const rango = hoja.getRange(2, 5, ultima - 1, 1);
    const valores = rango.getValues();
    let cambios = 0;
    const nuevos = valores.map(([texto]) => {
      const original = String(texto || "");
      const m = original.match(/^Bizum de (.+?)(: .*|\.)$/);
      if (!m) return [texto];
      const corregido = `Bizum de ${capitalizarNombre(m[1])}${m[2]}`;
      if (corregido === original) return [texto];
      cambios++;
      return [corregido];
    });
    if (cambios) rango.setValues(nuevos.map(protegerFila));
    console.log("Conceptos de Bizum corregidos:", cambios);
    return cambios;
  });
}

function hojaCorreos() {
  const existia = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CORREOS);
  const hoja = hojaConCabecera(HOJA_CORREOS, COLUMNAS_CORREOS);
  if (!existia) hoja.getRange("A:C").setNumberFormat("@");
  if (hoja.getLastColumn() < COLUMNAS_CORREOS.length) hoja.getRange(1, 1, 1, COLUMNAS_CORREOS.length).setValues([COLUMNAS_CORREOS]);
  return hoja;
}

function hojaAprendizajeCorreos() {
  return hojaConCabecera(HOJA_APRENDIZAJE_CORREOS, COLUMNAS_APRENDIZAJE_CORREOS);
}

function filaCorreoCompleta(fila) {
  const f = fila.slice(0, COLUMNAS_CORREOS.length);
  while (f.length < COLUMNAS_CORREOS.length) f.push("");
  return f;
}

function correoDeFila(f) {
  const prioridad = parseInt(f[8], 10);
  const fecha = f[2] instanceof Date ? Utilities.formatDate(f[2], "Europe/Madrid", "yyyy-MM-dd'T'HH:mm") : String(f[2] || "");
  return {
    id: String(f[0]),
    fecha: fecha,
    remitente: String(f[3] || "").replace(/^'/, ""),
    asunto: String(f[4] || "").replace(/^'/, ""),
    origen: origenCorreoValido(f[5]),
    mensajes: parseInt(f[6], 10) || 1,
    categoria: CATEGORIAS_CORREO.indexOf(String(f[7])) >= 0 ? String(f[7]) : "",
    prioridad: prioridad >= 1 && prioridad <= 3 ? prioridad : 2,
    interes: f[9] === "si" || f[9] === "no" ? f[9] : "",
    resumen: String(f[10] || "").replace(/^'/, ""),
    tarea: String(f[11] || "").replace(/^'/, ""),
    tarea_fecha: esFechaValida(formatearFechaCelda(f[12])) ? formatearFechaCelda(f[12]) : "",
    tarea_estado: f[13] === "creada" || f[13] === "descartada" ? f[13] : "",
    ia: esVerdadero(f[14])
  };
}

function leerJSONPropiedad(clave) {
  try {
    return JSON.parse(propiedadScript(clave) || "null");
  } catch (err) {
    return null;
  }
}

function infoCorreos(activo) {
  const resumen = leerJSONPropiedad(CLAVE_RESUMEN_CORREO);
  const estadoCorreos = leerJSONPropiedad(CLAVE_ESTADO_CORREO) || {};
  return {
    activo: activo,
    categorias: CATEGORIAS_CORREO_LISTA,
    resumen: resumen && resumen.texto ? resumen : null,
    intereses: propiedadScript(CLAVE_INTERESES_CORREO) || "",
    archivar_promos: archivarPromos(),
    actualizado: estadoCorreos.actualizado || "",
    error: estadoCorreos.error || ""
  };
}

function leerCorreos() {
  const valores = medir("hoja_correos", () => valoresHoja(HOJA_CORREOS));
  if (!valores) return { lista: medir("gmail_directo", () => correosEnDirecto()), info: medir("propiedades_correos", () => infoCorreos(false)) };
  const noLeidos = idsNoLeidosCache();
  const lista = filasConDatos(valores)
    .filter(f => !noLeidos || noLeidos[String(f[0])])
    .map(correoDeFila);
  return { lista: lista, info: medir("propiedades_correos", () => infoCorreos(true)) };
}

function idsNoLeidosCache() {
  const cache = CacheService.getScriptCache();
  if (!FRESCO) {
    try {
      const guardado = medir("cache_leer_no_leidos", () => cache.get(CLAVE_CACHE_NO_LEIDOS));
      marcarPerf("cache_no_leidos", guardado ? "acierto" : "fallo");
      if (guardado) return JSON.parse(guardado);
    } catch (err) {}
  }
  try {
    const ids = {};
    medir("gmail_no_leidos", () => GmailApp.search(BUSQUEDA_CORREOS, 0, MAX_CORREOS)).forEach(h => { ids[h.getId()] = true; });
    cache.put(CLAVE_CACHE_NO_LEIDOS, JSON.stringify(ids), SEGUNDOS_CACHE_NO_LEIDOS);
    return ids;
  } catch (err) {
    return null;
  }
}

function archivarPromos() {
  return propiedadScript(CLAVE_ARCHIVAR_PROMOS) === "true";
}

function etiquetasGmailCorreo() {
  const mapa = {};
  const existentes = {};
  GmailApp.getUserLabels().forEach(l => { existentes[l.getName()] = l; });
  if (!existentes[PREFIJO_ETIQUETA_CORREO]) existentes[PREFIJO_ETIQUETA_CORREO] = GmailApp.createLabel(PREFIJO_ETIQUETA_CORREO);
  CATEGORIAS_CORREO.forEach(c => {
    const nombre = PREFIJO_ETIQUETA_CORREO + "/" + c;
    mapa[c] = existentes[nombre] || GmailApp.createLabel(nombre);
  });
  return mapa;
}

function categoriasEtiquetadas(hilo) {
  const prefijo = PREFIJO_ETIQUETA_CORREO + "/";
  return hilo.getLabels()
    .map(l => l.getName())
    .filter(n => n.indexOf(prefijo) === 0)
    .map(n => n.substring(prefijo.length))
    .filter(c => CATEGORIAS_CORREO.indexOf(c) >= 0);
}

function etiquetarHilo(hilo, categoria, mapa, actuales) {
  if (CATEGORIAS_CORREO.indexOf(categoria) < 0) return;
  const puestas = actuales || categoriasEtiquetadas(hilo);
  puestas.filter(c => c !== categoria).forEach(c => hilo.removeLabel(mapa[c]));
  if (puestas.indexOf(categoria) < 0) hilo.addLabel(mapa[categoria]);
}

function correosEnDirecto() {
  try {
    const hilos = GmailApp.search(BUSQUEDA_CORREOS + " -category:promotions -category:social", 0, 5);
    return GmailApp.getMessagesForThreads(hilos).map((mensajes, i) => {
      const msg = mensajes[mensajes.length - 1];
      return {
        id: hilos[i].getId(),
        fecha: Utilities.formatDate(msg.getDate(), "Europe/Madrid", "yyyy-MM-dd'T'HH:mm"),
        remitente: msg.getFrom(),
        asunto: msg.getSubject(),
        origen: origenCorreo(msg),
        mensajes: mensajes.length,
        categoria: "",
        prioridad: 2,
        interes: "",
        resumen: "",
        tarea: "",
        tarea_fecha: "",
        tarea_estado: "",
        ia: false
      };
    });
  } catch (err) {
    console.log("No se pudieron leer los correos:", err && err.message || err);
    return [];
  }
}

function origenCorreoValido(valor) {
  return String(valor || "").trim() ? ORIGEN_UNI : "";
}

function origenCorreo(msg) {
  const destinos = normalizarTexto([msg.getTo(), msg.getCc()].join(" "));
  const remitente = normalizarTexto(msg.getFrom());
  const reglas = perfilActual().correos;
  if (reglas.dominios.some(d => destinos.indexOf("@" + d) >= 0 || remitente.indexOf("@" + d) >= 0 || remitente.indexOf("." + d) >= 0)) return ORIGEN_UNI;
  if (reglas.alias.some(a => destinos.indexOf(a) >= 0)) return ORIGEN_UNI;
  if (!reglas.alias.length) return "";
  try {
    const entrega = normalizarTexto(msg.getHeader("Delivered-To"));
    if (reglas.alias.some(a => entrega.indexOf(a) >= 0)) return ORIGEN_UNI;
  } catch (err) {}
  return "";
}

function fragmentoCorreo(msg) {
  let texto = "";
  try {
    texto = msg.getPlainBody() || "";
  } catch (err) {
    texto = "";
  }
  return texto
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/^>.*$/gm, " ")
    .replace(/\s+/g, " ")
    .trim()
    .substring(0, MAX_FRAGMENTO_CORREO);
}

function prioridadPorCategoria(categoria, interes) {
  if (categoria === "Urgente") return 1;
  if (categoria === "Promociones" || categoria === "Info" || categoria === "Ofertas") return 3;
  if (categoria === "Eventos") return interes === "no" ? 3 : 2;
  return 2;
}

function refrescarCachesLectura() {
  const anterior = FRESCO;
  FRESCO = true;
  try {
    const activos = modulosEfectivos(perfilActual());
    try { if (activos.clases) leerClasesCache(); } catch (err) { console.log("No se pudo refrescar el horario de clases:", err && err.message || err); }
    try { if (activos.trabajo) leerTrabajoCache(); } catch (err) { console.log("No se pudo refrescar el calendario de trabajo:", err && err.message || err); }
    try { if (activos.planes) leerPlanesCache(); } catch (err) { console.log("No se pudo refrescar el calendario de planes:", err && err.message || err); }
    try {
      olvidarInfoLibro();
      infoLibro(SpreadsheetApp.getActiveSpreadsheet());
    } catch (err) {
      console.log("No se pudo refrescar la lista de hojas:", err && err.message || err);
    }
  } finally {
    FRESCO = anterior;
  }
}

function clasificarCorreos() {
  PERFIL = null;
  try {
    return conSeguimiento(CLAVE_SYNC_CORREOS, clasificarCorreosNuevos);
  } finally {
    guardarPerfilPendiente();
  }
}

function clasificarCorreosNuevos() {
  refrescarCachesLectura();
  if (!moduloEncendido(null, "correos")) return { ok: true, apagado: "correos" };
  const hilos = GmailApp.search(BUSQUEDA_CORREOS, 0, MAX_CORREOS);
  const hoja = hojaCorreos();
  const previas = {};
  leerFilas(hoja).forEach(f => { previas[String(f[0])] = filaCorreoCompleta(f); });
  const mensajes = hilos.length ? GmailApp.getMessagesForThreads(hilos) : [];
  const filas = [];
  const nuevas = [];
  const conocidos = {};
  const porId = {};
  const etiquetasPuestas = {};
  const corregidasGmail = [];
  let mapaEtiquetas = null;
  try {
    mapaEtiquetas = etiquetasGmailCorreo();
  } catch (err) {
    console.log("No se pudieron preparar las etiquetas de Gmail:", err && err.message || err);
  }
  hilos.forEach((hilo, i) => {
    const lista = mensajes[i] || [];
    const ultimo = lista[lista.length - 1];
    if (!ultimo) return;
    const id = hilo.getId();
    const idMensaje = ultimo.getId();
    const previa = previas[id];
    porId[id] = hilo;
    if (mapaEtiquetas) {
      try { etiquetasPuestas[id] = categoriasEtiquetadas(hilo); } catch (err) {}
    }
    if (previa) conocidos[id] = true;
    if (previa && String(previa[1]) === idMensaje && esVerdadero(previa[14])) {
      const enGmail = etiquetasPuestas[id] || [];
      if (enGmail.length === 1 && previa[7] && enGmail[0] !== String(previa[7])) {
        corregidasGmail.push({ id: id, antes: String(previa[7]), ahora: enGmail[0], correo: correoDeFila(previa) });
        previa[7] = enGmail[0];
        previa[9] = enGmail[0] === "Eventos" ? (previa[9] || "si") : "";
        previa[8] = prioridadPorCategoria(previa[7], previa[9]);
      }
      filas.push(previa);
      return;
    }
    const fila = [
      id,
      idMensaje,
      Utilities.formatDate(ultimo.getDate(), "Europe/Madrid", "yyyy-MM-dd'T'HH:mm"),
      textoSeguro(ultimo.getFrom(), 120),
      textoSeguro(ultimo.getSubject() || hilo.getFirstMessageSubject() || "", 200),
      origenCorreo(ultimo),
      lista.length,
      "", 2, "", "", "", "", "", false,
      textoSeguro(fragmentoCorreo(ultimo), MAX_FRAGMENTO_CORREO)
    ];
    filas.push(fila);
    nuevas.push(fila);
  });
  let errorIA = "";
  if (nuevas.length) {
    const promo = {};
    ["category:promotions", "category:social"].forEach(c => {
      try {
        GmailApp.search(BUSQUEDA_CORREOS + " " + c, 0, MAX_CORREOS).forEach(h => { promo[h.getId()] = true; });
      } catch (err) {}
    });
    const contexto = contextoIACorreos();
    for (let i = 0; i < nuevas.length; i += LOTE_CORREOS_IA) {
      const lote = nuevas.slice(i, i + LOTE_CORREOS_IA);
      const resultado = errorIA ? null : clasificarCorreosConIA(lote, promo, contexto);
      if (!resultado) errorIA = errorIA || "La IA no respondió; se reintentará en la próxima pasada";
      lote.forEach((fila, j) => {
        const r = resultado && resultado[j];
        if (r) {
          fila[7] = r.categoria;
          fila[8] = r.prioridad;
          fila[9] = r.interes;
          fila[10] = textoSeguro(r.resumen, MAX_RESUMEN_CORREO);
          fila[11] = textoSeguro(r.tarea, 120);
          fila[12] = r.tarea_fecha;
          fila[14] = true;
        } else {
          fila[7] = promo[fila[0]] ? "Promociones" : "";
          fila[8] = promo[fila[0]] ? 3 : 2;
        }
      });
    }
  }
  const corregidos = {};
  corregidasGmail.forEach(c => { corregidos[c.id] = true; });
  const finales = [];
  conBloqueo(() => {
    const actuales = {};
    leerFilas(hoja).forEach(f => { actuales[String(f[0])] = filaCorreoCompleta(f); });
    filas.forEach(f => {
      const actual = actuales[f[0]];
      if (conocidos[f[0]] && !actual) return;
      if (actual && String(actual[1]) === String(f[1]) && (esVerdadero(actual[14]) || actual[13])) {
        if (corregidos[f[0]]) {
          actual[7] = f[7];
          actual[8] = f[8];
          actual[9] = f[9];
        }
        finales.push(actual);
        return;
      }
      finales.push(f);
    });
    const previas2 = Math.max(0, hoja.getLastRow() - 1);
    reescribir(hoja, previas2, finales, COLUMNAS_CORREOS.length);
    corregidasGmail.forEach(c => apuntarAprendizajeCorreo(c.correo, "categoria", c.antes, c.ahora));
  });
  CacheService.getScriptCache().remove(CLAVE_CACHE_NO_LEIDOS);
  if (mapaEtiquetas) {
    const archivar = archivarPromos();
    finales.forEach(f => {
      const hilo = porId[f[0]];
      const categoria = String(f[7]);
      if (!hilo || !categoria) return;
      try {
        etiquetarHilo(hilo, categoria, mapaEtiquetas, etiquetasPuestas[f[0]]);
        if (archivar && categoria === "Promociones") hilo.moveToArchive();
      } catch (err) {
        console.log("No se pudo etiquetar el correo:", err && err.message || err);
      }
    });
  }
  PropertiesService.getScriptProperties().setProperty(CLAVE_ESTADO_CORREO, JSON.stringify({
    actualizado: Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd'T'HH:mm"),
    error: errorIA
  }));
  generarResumenCorreos();
  return { ok: true, correos: filas.length, nuevos: nuevas.length, corregidos_gmail: corregidasGmail.length, error: errorIA };
}

function contextoIACorreos() {
  const intereses = PropertiesService.getScriptProperties().getProperty(CLAVE_INTERESES_CORREO) || "";
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_APRENDIZAJE_CORREOS);
  const ejemplos = leerFilas(hoja).slice(-MAX_EJEMPLOS_CORREO).map(f => {
    const campo = String(f[4]);
    const nombre = campo === "interes" ? "interés" : campo === "tarea" ? "tarea" : "categoría";
    return "- De " + textoSeguro(f[1], 60) + " · «" + textoSeguro(f[2], 90) + "»" +
      (f[3] ? " (" + textoSeguro(f[3], 110) + ")" : "") + ": " + nombre + " «" + textoSeguro(f[5], 60) + "» → «" + textoSeguro(f[6], 60) + "»";
  });
  return { intereses: intereses, ejemplos: ejemplos };
}

function llamarGeminiJSON(instrucciones, texto, esquema, tokens) {
  const propiedades = PropertiesService.getScriptProperties();
  const clave = propiedades.getProperty("GEMINI_API_KEY");
  if (!clave) return null;
  const modelo = propiedades.getProperty("GEMINI_MODELO") || MODELO_IA;
  try {
    const respuesta = UrlFetchApp.fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(modelo) + ":generateContent", {
      method: "post",
      contentType: "application/json",
      headers: { "x-goog-api-key": clave },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        systemInstruction: { parts: [{ text: instrucciones }] },
        contents: [{ role: "user", parts: [{ text: sinDatosSensibles(texto) }] }],
        generationConfig: {
          temperature: 0,
          maxOutputTokens: tokens,
          responseMimeType: "application/json",
          responseSchema: esquema
        }
      })
    });
    if (respuesta.getResponseCode() !== 200) {
      console.log("IA correos no disponible:", respuesta.getResponseCode(), textoSeguro(respuesta.getContentText(), 300));
      return null;
    }
    const json = JSON.parse(respuesta.getContentText());
    const candidato = json.candidates && json.candidates[0];
    const partes = candidato && candidato.content && candidato.content.parts;
    if (!partes || !partes.length) return null;
    return JSON.parse(partes[0].text);
  } catch (err) {
    console.log("IA correos falló:", err && err.message || err);
    return null;
  }
}

function clasificarCorreosConIA(lote, promo, contexto) {
  const hoy = Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd");
  const diaSemana = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][new Date(hoy + "T12:00:00").getDay()];
  const instrucciones = "Ordenas el correo de " + presentacionUsuario() + ". Hoy es " + diaSemana + " " + hoy + ". " +
    "Para cada correo devuelve:\n" +
    "- categoria: Urgente (le exige actuar o responder en 48 h, o hay un plazo inminente que le afecta directamente), " +
    "Uni (asignaturas, Campus Virtual o Moodle, profesores, entregas, notas, archivos o tareas subidos, trámites y avisos académicos de su " + textoUniversidad() + " que le afectan), " +
    "Trabajo (su empleo, turnos, nóminas, empresas, ofertas de empleo, prácticas y entrevistas), " +
    "Eventos (charlas, cursillos, talleres, jornadas, conferencias, ferias, becas o actividades opcionales), " +
    "Ofertas (descuentos y rebajas de tiendas o servicios que " + nombreUsuario() + " podría aprovechar de verdad: tecnología, libros, cine, conciertos, viajes o estudiantes), " +
    "Personal (personas reales que le escriben, trabajo, citas, envíos, bancos y cuentas propias importantes), " +
    "Info (boletines, avisos generales y notificaciones automáticas sin nada que hacer), " +
    "Promociones (publicidad genérica, newsletters comerciales y redes sociales sin un descuento claro).\n" +
    "- prioridad: 1 si conviene leerlo hoy, 2 normal, 3 baja.\n" +
    "- interes: solo en Eventos, \"si\" si encaja con sus intereses y \"no\" si no; en el resto, \"na\".\n" +
    "- resumen: una frase en español de 110 caracteres como máximo, concreta (qué pasa, cuándo y qué tiene que hacer), sin repetir el remitente.\n" +
    "- tarea: si el correo le pide hacer algo concreto (entregar, rellenar, inscribirse con plazo, pagar, responder, preparar), un título corto en infinitivo; si no, vacío.\n" +
    "- tarea_fecha: la fecha límite de esa tarea en formato AAAA-MM-DD si aparece; si no, vacía.\n" +
    "Un mismo remitente (por ejemplo, la coordinación de la escuela) envía cosas muy distintas: decide siempre por el contenido. " +
    "Un correo de una asignatura con entrega no es Urgente salvo que el plazo sea de 48 h o menos.\n" +
    "Sus intereses: " + (contexto.intereses || "sin indicar todavía; en Eventos marca \"si\" solo lo claramente útil para esa persona") + "\n" +
    (contexto.ejemplos.length ? "Correcciones que ha hecho " + nombreUsuario() + "; son su criterio y debes aplicarlo igual a correos parecidos:\n" + contexto.ejemplos.join("\n") : "");
  const texto = lote.map((f, i) =>
    "#" + i + "\nDe: " + String(f[3]).replace(/^'/, "") + "\nCuenta: " + (origenCorreoValido(f[5]) === ORIGEN_UNI ? textoUniversidad() : "personal") +
    (promo[f[0]] ? "\nPestaña de Gmail: " + "Promociones o Social" : "") +
    "\nAsunto: " + String(f[4]).replace(/^'/, "") + "\nTexto: " + String(f[15]).replace(/^'/, "")
  ).join("\n\n");
  const esquema = {
    type: "OBJECT",
    properties: {
      correos: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            n: { type: "INTEGER" },
            categoria: { type: "STRING", enum: CATEGORIAS_CORREO },
            prioridad: { type: "INTEGER" },
            interes: { type: "STRING", enum: ["si", "no", "na"] },
            resumen: { type: "STRING" },
            tarea: { type: "STRING" },
            tarea_fecha: { type: "STRING" }
          },
          required: ["n", "categoria", "prioridad", "interes", "resumen", "tarea", "tarea_fecha"]
        }
      }
    },
    required: ["correos"]
  };
  const resultado = llamarGeminiJSON(instrucciones, texto, esquema, 4096);
  if (!resultado || !Array.isArray(resultado.correos)) return null;
  const salida = [];
  resultado.correos.forEach(r => {
    const n = parseInt(r && r.n, 10);
    if (!(n >= 0 && n < lote.length) || CATEGORIAS_CORREO.indexOf(r.categoria) < 0) return;
    const interes = r.categoria === "Eventos" && (r.interes === "si" || r.interes === "no") ? r.interes : "";
    const prioridad = parseInt(r.prioridad, 10);
    const fecha = String(r.tarea_fecha || "").trim();
    salida[n] = {
      categoria: r.categoria,
      prioridad: prioridad >= 1 && prioridad <= 3 ? prioridad : prioridadPorCategoria(r.categoria, interes),
      interes: interes,
      resumen: String(r.resumen || "").replace(/\s+/g, " ").trim(),
      tarea: String(r.tarea || "").replace(/\s+/g, " ").trim(),
      tarea_fecha: esFechaValida(fecha) ? fecha : ""
    };
  });
  return salida.length ? salida : null;
}

function generarResumenCorreos() {
  const ahora = new Date();
  const hoy = Utilities.formatDate(ahora, "Europe/Madrid", "yyyy-MM-dd");
  const hora = parseInt(Utilities.formatDate(ahora, "Europe/Madrid", "H"), 10);
  if (hora < HORA_RESUMEN_CORREO) return null;
  const previo = leerJSONPropiedad(CLAVE_RESUMEN_CORREO);
  if (previo && previo.fecha === hoy) return previo;
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CORREOS);
  const importantes = leerFilas(hoja).map(correoDeFila)
    .filter(c => c.categoria !== "Promociones" && c.categoria !== "Info" && !(c.categoria === "Eventos" && c.interes === "no"))
    .sort((a, b) => a.prioridad - b.prioridad || (a.fecha < b.fecha ? 1 : -1))
    .slice(0, 15);
  let texto = "";
  if (!importantes.length) {
    texto = "Nada importante en el correo esta mañana.";
  } else {
    const instrucciones = "Escribes el resumen matinal del correo de " + presentacionUsuario() + ". " +
      "En 2 o 3 frases cortas (260 caracteres como máximo en total), en español y tuteándole, di lo prioritario de hoy: primero lo urgente y los plazos, luego lo de la universidad y al final, si cabe, algún evento que le interese. " +
      "No enumeres todos los correos ni uses viñetas.";
    const lista = importantes.map(c => "- [" + (c.categoria || "Sin clasificar") + ", prioridad " + c.prioridad + "] " +
      nombreRemitenteCorreo(c.remitente) + ": " + c.asunto + (c.resumen ? " — " + c.resumen : "") + (c.tarea_fecha ? " (plazo " + c.tarea_fecha + ")" : "")).join("\n");
    const r = llamarGeminiJSON(instrucciones, "Hoy es " + hoy + ".\n" + lista, { type: "OBJECT", properties: { resumen: { type: "STRING" } }, required: ["resumen"] }, 1024);
    texto = r && r.resumen ? String(r.resumen).replace(/\s+/g, " ").trim().substring(0, 320) : "";
  }
  if (!texto) return null;
  const resumen = { fecha: hoy, hora: Utilities.formatDate(ahora, "Europe/Madrid", "HH:mm"), texto: texto };
  PropertiesService.getScriptProperties().setProperty(CLAVE_RESUMEN_CORREO, JSON.stringify(resumen));
  return resumen;
}

function nombreRemitenteCorreo(remitente) {
  const s = String(remitente || "").replace(/^'/, "").trim();
  const m = s.match(/^"?([^"<]*?)"?\s*<([^>]+)>/);
  return m ? (m[1].trim() || m[2].trim()) : s;
}

function instalarActivadorCorreos() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === ACTIVADORES.correos)
    .forEach(t => ScriptApp.deleteTrigger(t));
  crearActivador("correos");
  olvidarActivadores();
  hojaAprendizajeCorreos();
  return clasificarCorreos();
}

function buscarFilaCorreo(hoja, id) {
  if (!hoja || hoja.getLastRow() < 2) return 0;
  const ids = hoja.getRange(2, 1, hoja.getLastRow() - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) return i + 2;
  }
  return 0;
}

function apuntarAprendizajeCorreo(correo, campo, antes, ahora) {
  const hoja = hojaAprendizajeCorreos();
  hoja.appendRow([
    Utilities.formatDate(new Date(), "Europe/Madrid", "yyyy-MM-dd"),
    textoSeguro(nombreRemitenteCorreo(correo.remitente), 80),
    textoSeguro(correo.asunto, 140),
    textoSeguro(correo.resumen, MAX_RESUMEN_CORREO),
    campo,
    textoSeguro(antes || "(nada)", 80),
    textoSeguro(ahora, 80)
  ]);
  const sobran = hoja.getLastRow() - 1 - MAX_APRENDIZAJE_CORREO;
  if (sobran > 0) hoja.deleteRows(2, sobran);
}

function leerCorreo(datos) {
  const lista = Array.isArray(datos.ids_hilo) ? datos.ids_hilo : [datos.id_hilo];
  const ids = lista.map(x => String(x || "").trim()).filter(Boolean).slice(0, 100);
  if (!ids.length) return { ok: false, error: "Falta el correo" };
  const hilos = [];
  const leidos = [];
  ids.forEach(id => {
    try {
      const hilo = GmailApp.getThreadById(id);
      if (hilo) { hilos.push(hilo); leidos.push(id); }
    } catch (err) {}
  });
  if (!hilos.length) return { ok: false, error: "Gmail no encontró los correos" };
  try {
    GmailApp.markThreadsRead(hilos);
  } catch (err) {
    return { ok: false, error: "Gmail no pudo marcarlos como leídos: " + err.message };
  }
  conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CORREOS);
    if (!hoja || hoja.getLastRow() < 2) return;
    const quitar = {};
    leidos.forEach(id => { quitar[id] = true; });
    const filas = hoja.getRange(2, 1, hoja.getLastRow() - 1, COLUMNAS_CORREOS.length).getValues();
    const quedan = filas.filter(f => String(f[0]) !== "" && !quitar[String(f[0])]);
    if (quedan.length !== filas.filter(f => String(f[0]) !== "").length) reescribir(hoja, filas.length, quedan, COLUMNAS_CORREOS.length);
  });
  CacheService.getScriptCache().remove(CLAVE_CACHE_NO_LEIDOS);
  return { ok: true, leido: leidos.length === 1 ? leidos[0] : "", leidos: leidos };
}

function corregirCorreo(datos) {
  const id = String(datos.id_hilo || "").trim();
  const campo = String(datos.campo || "");
  const valor = String(datos.valor == null ? "" : datos.valor);
  if (campo === "categoria" && CATEGORIAS_CORREO.indexOf(valor) < 0) return { ok: false, error: "Categoría no válida" };
  if (campo === "interes" && valor !== "si" && valor !== "no") return { ok: false, error: "Interés no válido" };
  if (campo !== "categoria" && campo !== "interes") return { ok: false, error: "Cambio no válido" };
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CORREOS);
    const fila = buscarFilaCorreo(hoja, id);
    if (!fila) return { ok: false, error: "El correo ya no está entre los no leídos" };
    const rango = hoja.getRange(fila, 1, 1, COLUMNAS_CORREOS.length);
    const valores = filaCorreoCompleta(rango.getValues()[0]);
    const correo = correoDeFila(valores);
    const antes = campo === "categoria" ? correo.categoria : correo.interes;
    if (antes === valor) return { ok: true, correo: correo };
    if (campo === "categoria") {
      valores[7] = valor;
      valores[9] = valor === "Eventos" ? (correo.interes || "si") : "";
    } else {
      valores[7] = "Eventos";
      valores[9] = valor;
    }
    valores[8] = prioridadPorCategoria(valores[7], valores[9]);
    valores[14] = true;
    rango.setValues([protegerFila(valores)]);
    try {
      etiquetarHilo(GmailApp.getThreadById(id), valores[7], etiquetasGmailCorreo());
    } catch (err) {
      console.log("No se pudo cambiar la etiqueta en Gmail:", err && err.message || err);
    }
    apuntarAprendizajeCorreo(correo, campo, campo === "interes" ? (antes === "si" ? "le interesa" : antes === "no" ? "no le interesa" : "") : antes, campo === "interes" ? (valor === "si" ? "le interesa" : "no le interesa") : valor);
    return { ok: true, correo: correoDeFila(valores) };
  });
}

function tareaCorreo(datos) {
  const id = String(datos.id_hilo || "").trim();
  const crear = datos.crear === true || datos.crear === "true";
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_CORREOS);
  const filaInicial = buscarFilaCorreo(hoja, id);
  if (!filaInicial) return { ok: false, error: "El correo ya no está entre los no leídos" };
  const correo = correoDeFila(filaCorreoCompleta(hoja.getRange(filaInicial, 1, 1, COLUMNAS_CORREOS.length).getValues()[0]));
  let tarea = null;
  if (crear) {
    const listaId = String(datos.lista_id || "").trim();
    const titulo = String(datos.titulo || correo.tarea || correo.asunto).replace(/\s+/g, " ").trim().substring(0, 200);
    const asignatura = String(datos.asignatura || "").replace(/\s+/g, " ").trim().substring(0, 80);
    const fecha = String(datos.fecha || "").trim();
    if (!listaId) return { ok: false, error: "Elige una lista de tareas" };
    if (!titulo) return { ok: false, error: "La tarea necesita un título" };
    const nueva = {
      title: asignatura || titulo,
      notes: ((asignatura ? titulo + "\n" : "") + "Correo de " + nombreRemitenteCorreo(correo.remitente) + ": " + correo.asunto + "\nhttps://mail.google.com/mail/#all/" + id).substring(0, MAX_NOTAS)
    };
    if (esFechaValida(fecha)) nueva.due = fecha + "T00:00:00.000Z";
    try {
      const t = Tasks.Tasks.insert(nueva, listaId);
      let nombreLista = "";
      try { nombreLista = Tasks.Tasklists.get(listaId).title; } catch (err) {}
      tarea = { id: t.id, lista_id: listaId, lista: nombreLista, titulo: t.title || "", notas: String(t.notes || ""), vencimiento: t.due || null };
    } catch (err) {
      return { ok: false, error: "Google Tasks no aceptó la tarea: " + err.message };
    }
  }
  return conBloqueo(() => {
    const fila = buscarFilaCorreo(hoja, id);
    if (fila) hoja.getRange(fila, 14).setValue(crear ? "creada" : "descartada");
    if (!crear && correo.tarea) apuntarAprendizajeCorreo(correo, "tarea", correo.tarea, "no era una tarea");
    correo.tarea_estado = crear ? "creada" : "descartada";
    return { ok: true, correo: correo, tarea: tarea };
  });
}

function guardarInteresesCorreo(datos) {
  const propiedades = PropertiesService.getScriptProperties();
  const respuesta = { ok: true };
  if (datos.intereses !== undefined) {
    const texto = String(datos.intereses == null ? "" : datos.intereses).replace(/\r/g, "").replace(/[ \t]+/g, " ").trim().substring(0, MAX_INTERESES_CORREO);
    propiedades.setProperty(CLAVE_INTERESES_CORREO, texto);
  }
  if (datos.archivar_promos !== undefined) {
    propiedades.setProperty(CLAVE_ARCHIVAR_PROMOS, datos.archivar_promos === true || datos.archivar_promos === "true" ? "true" : "false");
  }
  respuesta.intereses = propiedades.getProperty(CLAVE_INTERESES_CORREO) || "";
  respuesta.archivar_promos = archivarPromos();
  return respuesta;
}

function listaTextos(valor, maximo, largo) {
  return (Array.isArray(valor) ? valor : [])
    .map(v => String(v == null ? "" : v).replace(/\s+/g, " ").trim().substring(0, largo))
    .filter(Boolean)
    .slice(0, maximo);
}

function sumarDiasFecha(fecha, dias) {
  const d = new Date(fecha + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().substring(0, 10);
}

function coincidenciaExacta(valor, opciones) {
  const clave = normalizarTexto(valor).replace(/\s+/g, " ").trim();
  if (!clave) return "";
  return opciones.filter(o => normalizarTexto(o).replace(/\s+/g, " ").trim() === clave)[0] || "";
}

function limpiarApunte(el, hoy) {
  if (!el || typeof el !== "object") return null;
  const tipo = String(el.tipo || "").trim();
  if (TIPOS_APUNTE.indexOf(tipo) < 0) return null;
  const limpio = { tipo: tipo, texto: String(el.texto == null ? "" : el.texto).replace(/\s+/g, " ").trim().substring(0, tipo === "tarea" ? 200 : 140) };
  const fecha = String(el.fecha || "").trim().substring(0, 10);
  limpio.fecha = esFechaValida(fecha) ? fecha : "";
  const hevy = tipo === "gym" ? String(el.hevy == null ? "" : el.hevy).replace(/\r/g, "").trim().substring(0, MAX_TEXTO_GYM) : "";
  if (tipo !== "tarea" && tipo !== "plan" && !hevy && (!limpio.fecha || limpio.fecha > hoy)) limpio.fecha = hoy;
  if (tipo === "plan") {
    if (!limpio.fecha) limpio.fecha = hoy;
    const hora = normalizarHora(el.hora);
    const horaFin = normalizarHora(el.hora_fin);
    limpio.hora = esHoraValida(hora) ? hora : "";
    limpio.hora_fin = limpio.hora && esHoraValida(horaFin) ? horaFin : "";
    limpio.lugar = String(el.lugar == null ? "" : el.lugar).replace(/\s+/g, " ").trim().substring(0, 120);
  }
  if (hevy && limpio.fecha > hoy) limpio.fecha = hoy;
  if (tipo === "gasto" || tipo === "ingreso") {
    const importe = Math.round(Math.abs(parseFloat(String(el.importe == null ? "" : el.importe).replace(",", "."))) * 100) / 100;
    limpio.importe = isFinite(importe) && importe > 0 && importe <= MAX_IMPORTE_APUNTE ? importe : 0;
    const categoria = String(el.categoria || "").trim();
    limpio.categoria = tipo === "ingreso" ? "Ingreso" : (categoriasGasto().some(c => c.nombre === categoria) ? categoria : "");
    limpio.banco = coincidenciaExacta(el.banco, bancosApunte());
    const horaRegistro = normalizarHora(el.hora_registro);
    limpio.hora_registro = esHoraValida(horaRegistro) ? horaRegistro : "";
  }
  if (tipo === "tarea") {
    limpio.lista = String(el.lista || "").replace(/\s+/g, " ").trim().substring(0, 60);
    limpio.lista_id = String(el.lista_id || "").trim().substring(0, 200);
    limpio.asignatura = String(el.asignatura || "").replace(/\s+/g, " ").trim().substring(0, 80);
  }
  if (tipo === "gym") {
    const minutos = Math.round(parseFloat(el.minutos) || 0);
    limpio.minutos = minutos > 0 && minutos <= MAX_MINUTOS_GYM ? minutos : 0;
    if (hevy) limpio.hevy = hevy;
  }
  if (tipo === "tratamiento") limpio.tratamiento = String(el.tratamiento || "").trim().substring(0, 20);
  if (tipo === "habito") limpio.habito = String(el.habito || "").replace(/\s+/g, " ").trim().substring(0, 40);
  if (tipo === "sueno") {
    const dormir = normalizarHora(el.dormir);
    const despertar = normalizarHora(el.despertar);
    limpio.dormir = esHoraValida(dormir) ? dormir : "";
    limpio.despertar = esHoraValida(despertar) ? despertar : "";
  }
  return limpio;
}

function listaAsignaturasApunte(valor) {
  const vistas = {};
  return (Array.isArray(valor) ? valor : []).map(a => {
    const o = a && typeof a === "object" ? a : { nombre: a };
    return {
      nombre: String(o.nombre == null ? "" : o.nombre).replace(/\s+/g, " ").trim().substring(0, 80),
      sigla: String(o.sigla == null ? "" : o.sigla).replace(/\s+/g, "").substring(0, 8),
      otros: listaTextos(o.otros, MAX_NOMBRES_ASIGNATURA, 60)
    };
  }).filter(a => {
    const clave = normalizarTexto(a.nombre);
    if (!clave || vistas[clave]) return false;
    vistas[clave] = true;
    return true;
  }).slice(0, MAX_ASIGNATURAS);
}

function asignaturaApunte(valor, asignaturas) {
  const clave = normalizarTexto(valor).replace(/\s+/g, " ").trim();
  if (!clave) return "";
  const exacta = coincidenciaExacta(valor, asignaturas.map(a => a.nombre));
  if (exacta) return exacta;
  const porSigla = asignaturas.filter(a => a.sigla && normalizarTexto(a.sigla) === clave)[0];
  return porSigla ? porSigla.nombre : "";
}

function instruccionesApunte(hoy, habitos, listas, rutinas, asignaturas, tratamientos) {
  const nombres = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const dias = [];
  for (let i = -2; i <= 8; i++) {
    const f = sumarDiasFecha(hoy, i);
    const etiqueta = i === 0 ? " (hoy)" : i === 1 ? " (mañana)" : i === -1 ? " (ayer)" : i === 2 ? " (pasado mañana)" : i === -2 ? " (anteayer)" : "";
    dias.push(nombres[new Date(f + "T12:00:00Z").getUTCDay()] + " " + f + etiqueta);
  }
  const categorias = categoriasGasto().map(c => c.nombre);
  return "Repartes lo que " + presentacionUsuario() + " apunta en su gestor personal escribiendo rápido en español (a veces en catalán o con faltas). " +
    "Calendario: " + dias.join(", ") + ". Un día de la semana sin más («el viernes») es el próximo que llega, nunca uno pasado.\n" +
    "Separa el texto en elementos, uno por cada cosa distinta, y da a cada uno su tipo:\n" +
    "- gasto: dinero que ha pagado o gastado. texto = concepto corto con el comercio o lo comprado y mayúscula inicial (por ejemplo «Cena», «Mercadona», «Billete de tren»). importe en euros como número (en España la coma es decimal: «14,50» es 14.5). categoria: la que mejor encaje de " + categorias.join(", ") + ". banco solo si lo dice: " + bancosApunte().join(", ") + " (pagar «en efectivo» o «en metálico» es Efectivo).\n" +
    "- ingreso: dinero que ha recibido (bizum que le mandan, le devuelven, cobra, nómina). texto = concepto («Bizum de Marc», «Nómina»). importe como en gasto.\n" +
    "- tarea: algo que tiene que hacer o no olvidar. texto en infinitivo, conciso y con mayúscula inicial, sin la fecha («Entregar práctica de Redes»). fecha = fecha límite si la indica; si no, vacía. lista solo si nombra o encaja claramente con una de sus listas: " + (listas.length ? listas.join(", ") : "ninguna") + ". " +
    (asignaturas.length
      ? "Sus asignaturas de este curso son: " + asignaturas.map(a => a.nombre + (a.sigla || a.otros.length ? " (" + [a.sigla].concat(a.otros).filter(Boolean).join("; ") + ")" : "")).join(", ") + ". Si la tarea es de una de ellas (la nombra entera, por su sigla, abreviada o con faltas: «estructura», «EC», «bases de datos», «estadistica», «P3»), asignatura = su nombre exacto de esa lista y texto = solo lo que tiene que hacer, sin la asignatura ni palabras como «de la asignatura» («hacer nivel alto de la asignatura estructura de los computadores» → asignatura «Estructura de los Computadores», texto «Hacer nivel alto»). Si no es de ninguna, asignatura vacía.\n"
      : "asignatura siempre vacía.\n") +
    "- plan: un plan o evento personal con día concreto al que va a ir (fiesta, discoteca, cine, concierto, cena o comida con alguien, quedada, partido, viaje, cumpleaños, médico). texto = nombre corto del plan con mayúscula inicial, sin la fecha ni la hora («Fiesta en Wolf», «Cine: Avengers», «Cena con Marc»). fecha = el día del plan (puede ser futuro). hora = hora de inicio HH:mm de 24 h si la dice («a las 6 de la tarde» es 18:00; «por la noche» sin hora concreta es 23:00; «a mediodía» es 14:00); si no hay ninguna pista, vacía. hora_fin solo si dice cuándo acaba. lugar = el sitio si lo nombra («Wolf Barcelona», «Cines Verdi»). Si es algo que tiene que hacer o entregar y no un plan al que va, es tarea.\n" +
    "- gym: entrenamiento hecho. texto = la rutina o los músculos con mayúscula («Pierna», «Pecho y tríceps», «Full Body A»). minutos si dice la duración (1 h = 60)." + (rutinas.length ? " Rutinas que suele hacer: " + rutinas.join(", ") + "; si encaja con una, usa ese nombre exacto." : "") + "\n" +
    (tratamientos
      ? (tratamientos.length ? "- tratamiento: sesión hecha de uno de sus tratamientos. tratamiento = uno de estos, escrito igual: " + tratamientos.map(t => t.nombre + (t.zona ? " (zona: " + t.zona + ")" : "")).join(", ") + ". Pon solo el nombre, sin la zona. texto = el mismo nombre.\n" : "")
      : "- laser: sesión de láser o depilación IPL hecha. texto = «Sesión de láser».\n") +
    "- habito: hábito diario cumplido. habito = uno de estos, escrito igual: " + (habitos.length ? habitos.join(", ") : "ninguno") + ". texto = el mismo nombre.\n" +
    "- sueno: lo que ha dormido. dormir y despertar en formato HH:mm de 24 h (acostarse a la 1 y media es 01:30; levantarse a las 8 menos cuarto es 07:45). texto = «Sueño».\n" +
    "En gasto, ingreso, gym, " + (tratamientos ? "tratamiento" : "laser") + ", habito y sueno, fecha = el día en que pasó: hoy si no dice nada, y nunca una fecha futura. " +
    "No inventes importes, minutos ni fechas que no estén en el texto (deja 0 o vacío). Si algo no encaja en ningún tipo, conviértelo en tarea.";
}

function idTratamientoPorNombre(valor, tratamientos) {
  const nombre = coincidenciaExacta(valor, (tratamientos || []).map(t => t.nombre));
  const t = nombre ? tratamientos.filter(x => x.nombre === nombre)[0] : null;
  return t ? t.id : "";
}

function interpretarApunte(datos) {
  const frase = String(datos.frase == null ? "" : datos.frase).replace(/\r/g, "").trim().substring(0, MAX_TEXTO_APUNTE);
  if (!frase) return { ok: false, error: "Escribe qué quieres apuntar" };
  const contexto = datos.contexto && typeof datos.contexto === "object" ? datos.contexto : {};
  const habitos = listaTextos(contexto.habitos, 20, 40);
  const listas = listaTextos(contexto.listas, 20, 60);
  const rutinas = listaTextos(contexto.rutinas, 10, 60);
  const asignaturas = listaAsignaturasApunte(contexto.asignaturas);
  const tratamientos = contexto.tratamientos ? (moduloEncendido(null, "tratamientos") ? tratamientosActivos() : []) : null;
  const fuera = tratamientos ? ["laser"].concat(tratamientos.length ? [] : ["tratamiento"]) : ["tratamiento"];
  const hoy = hoyMadrid();
  const esquema = {
    type: "OBJECT",
    properties: {
      elementos: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            tipo: { type: "STRING", enum: TIPOS_APUNTE.filter(t => fuera.indexOf(t) < 0) },
            texto: { type: "STRING" },
            importe: { type: "NUMBER" },
            categoria: { type: "STRING" },
            banco: { type: "STRING" },
            fecha: { type: "STRING" },
            minutos: { type: "INTEGER" },
            habito: { type: "STRING" },
            tratamiento: { type: "STRING" },
            lista: { type: "STRING" },
            asignatura: { type: "STRING" },
            dormir: { type: "STRING" },
            despertar: { type: "STRING" },
            hora: { type: "STRING" },
            hora_fin: { type: "STRING" },
            lugar: { type: "STRING" }
          },
          required: ["tipo", "texto"]
        }
      }
    },
    required: ["elementos"]
  };
  const respuesta = llamarGeminiJSON(instruccionesApunte(hoy, habitos, listas, rutinas, asignaturas, tratamientos), frase, esquema, 2048);
  if (!respuesta || !Array.isArray(respuesta.elementos)) return { ok: true, apunte_interpretado: true, ia: false, hoy: hoy, elementos: [] };
  const elementos = respuesta.elementos
    .map(el => {
      if (el && el.tipo === "tratamiento") el.tratamiento = idTratamientoPorNombre(el.tratamiento, tratamientos) || idTratamientoPorNombre(el.texto, tratamientos);
      return limpiarApunte(el, hoy);
    })
    .filter(Boolean)
    .map(el => {
      if (el.tipo === "habito") {
        el.habito = coincidenciaExacta(el.habito, habitos) || coincidenciaExacta(el.texto, habitos);
        if (el.habito) el.texto = el.habito;
      }
      if (el.tipo === "tarea") {
        el.lista = coincidenciaExacta(el.lista, listas);
        el.asignatura = asignaturaApunte(el.asignatura, asignaturas);
      }
      return el;
    })
    .slice(0, MAX_APUNTES);
  return { ok: true, apunte_interpretado: true, ia: true, hoy: hoy, elementos: elementos };
}

function fechaRegistro(valor, hoy) {
  const fecha = String(valor == null ? "" : valor).trim().substring(0, 10);
  if (!esFechaValida(fecha) || fecha > hoy) return hoy;
  const limite = Utilities.formatDate(new Date(new Date(hoy + "T12:00:00").getTime() - DIAS_MAX_REGISTRO * 86400000), "Europe/Madrid", "yyyy-MM-dd");
  return fecha < limite ? hoy : fecha;
}

function ejecutarAccionEnvio(datos) {
  if (datos.accion === "guardar_apunte") {
    const resultado = guardarApunte(datos);
    invalidarTareas();
    invalidarPlanes();
    return resultado;
  }
  if (datos.accion === "completar_tarea") {
    const resultado = completarTarea(datos);
    invalidarTareas();
    return resultado;
  }
  if (datos.accion === "marcar_habito") return marcarHabito(datos);
  if (datos.accion === "marcar_revisado") return marcarRevisado(datos);
  if (datos.accion === "confirmar_nomina") return confirmarNomina(datos);
  if (datos.accion === "guardar_regla") return guardarRegla(datos);
  return leerCorreo(datos);
}

function idEnvioValido(valor) {
  const id = typeof valor === "string" ? valor.trim() : "";
  return /^[A-Za-z0-9_-]{8,24}$/.test(id) ? id : "";
}

function leerEnvios() {
  try {
    const lista = JSON.parse(PropertiesService.getScriptProperties().getProperty(CLAVE_ENVIOS) || "[]");
    return Array.isArray(lista) ? lista.filter(e => Array.isArray(e) && typeof e[0] === "string") : [];
  } catch (err) {
    return [];
  }
}

function envioHecho(id) {
  return leerEnvios().some(e => e[0] === id);
}

function registrarEnvio(id) {
  const lista = leerEnvios().filter(e => e[0] !== id);
  lista.push([id, Date.now()]);
  PropertiesService.getScriptProperties().setProperty(CLAVE_ENVIOS, JSON.stringify(lista.slice(-MAX_ENVIOS)));
}

function conEnvio(datos) {
  const id = idEnvioValido(datos.id_envio);
  if (!id) return { ok: false, error: "Identificador de envío no válido", version_backend: VERSION_BACKEND };
  const cache = CacheService.getScriptCache();
  const claveCurso = "envio_curso_" + id;
  const claveResultado = "envio_res_" + id;
  const estadoPrevio = conBloqueo(() => {
    if (envioHecho(id)) return "hecho";
    if (cache.get(claveCurso)) return "curso";
    cache.put(claveCurso, "1", SEGUNDOS_ENVIO_CURSO);
    return "";
  });
  if (estadoPrevio === "hecho") {
    let guardado = null;
    try { guardado = JSON.parse(cache.get(claveResultado) || "null"); } catch (err) {}
    return Object.assign({}, guardado && guardado.ok ? guardado : { ok: true }, { envio_repetido: true, id_envio: id, version_backend: VERSION_BACKEND });
  }
  if (estadoPrevio === "curso") return { ok: false, reintentar: true, error: "Ese envío aún se está procesando", id_envio: id, version_backend: VERSION_BACKEND };
  let resultado;
  try {
    resultado = ejecutarAccionEnvio(datos);
  } catch (err) {
    cache.remove(claveCurso);
    throw err;
  }
  if (resultado && resultado.ok) {
    conBloqueo(() => registrarEnvio(id));
    try { cache.put(claveResultado, JSON.stringify(resultado), SEGUNDOS_ENVIO_RESULTADO); } catch (err) {}
  }
  cache.remove(claveCurso);
  return Object.assign({}, resultado, { id_envio: id, version_backend: VERSION_BACKEND });
}

function guardarApunte(datos) {
  const hoy = hoyMadrid();
  const registro = fechaRegistro(datos.fecha_registro, hoy);
  const horaFiable = datos.fecha_registro === undefined || datos.fecha_registro === registro;
  const lista = (Array.isArray(datos.elementos) ? datos.elementos : []).slice(0, MAX_APUNTES);
  if (!lista.length) return { ok: false, error: "No hay nada que apuntar" };
  const resultados = lista.map(bruto => {
    const el = limpiarApunte(bruto, registro);
    if (!el) return { ok: false, error: "Elemento no válido" };
    const modulo = MODULO_APUNTE[el.tipo];
    if (modulo && !moduloEncendido(null, modulo)) return Object.assign(apagado(modulo), { tipo: el.tipo });
    try {
      if (el.tipo === "gasto" || el.tipo === "ingreso") return apuntarMovimientoRapido(el, hoy, horaFiable ? registro : "");
      if (el.tipo === "tarea") return crearTareaApunte(el);
      if (el.tipo === "plan") return crearPlanApunte(el);
      if (el.tipo === "gym") return apuntarGymApunte(el);
      if (el.tipo === "laser" || el.tipo === "tratamiento") return apuntarTratamientoApunte(el);
      if (el.tipo === "habito") return apuntarHabitoApunte(el);
      return apuntarSuenoApunte(el);
    } catch (err) {
      return { ok: false, tipo: el.tipo, error: String(err && err.message || err) };
    }
  });
  return { ok: true, apunte_guardado: true, resultados: resultados };
}

function apuntarMovimientoRapido(el, hoy, registro) {
  const concepto = textoSeguro(el.texto, 140);
  if (!concepto) return { ok: false, tipo: el.tipo, error: "Falta el concepto" };
  if (!el.importe) return { ok: false, tipo: el.tipo, error: "Falta el importe" };
  const hora = el.hora_registro && registro && el.fecha === registro
    ? el.hora_registro
    : (el.fecha === hoy ? Utilities.formatDate(new Date(), "Europe/Madrid", "HH:mm") : "00:00");
  const banco = el.banco || "Otro";
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    const filas = hoja.getDataRange().getValues();
    const clave = construirClaveDuplicado(el.fecha, el.importe, concepto);
    for (let i = filas.length - 1; i >= 1; i--) {
      if (construirClaveDuplicado(formatearFechaCelda(filas[i][0]), Math.abs(parseFloat(filas[i][3]) || 0), filas[i][4]) === clave) {
        return { ok: false, tipo: el.tipo, error: "Ya estaba apuntado ese mismo día" };
      }
    }
    let categoria = el.tipo === "ingreso" ? "Ingreso" : el.categoria;
    if (!categoria) {
      categoria = clasificarConHistorial(concepto, normalizarTexto(concepto), categoriasAprendidas(filas));
      if (!esGastoCategoria(categoria)) categoria = "Otros";
    }
    const apartado = esGastoCategoria(categoria) ? (apartadosAprendidos(filas)[claveComercio(concepto)] || "") : "";
    const id = nuevoId();
    hoja.appendRow([el.fecha, hora, banco, el.importe, concepto, categoria, ORIGEN_APUNTE, id]);
    const fila = hoja.getLastRow();
    if (apartado) {
      hoja.getRange(fila, COL_APARTADO).setValue(apartado);
      asegurarCabeceraApartado(hoja);
    }
    return {
      ok: true,
      tipo: el.tipo,
      ref: { tipo: "movimiento", id: id },
      dato: { fila: fila, id: id, fecha: el.fecha, hora: hora, banco: banco, importe: el.importe, concepto: concepto, categoria: categoria, revisado: false, ia: null, apartado: apartado }
    };
  });
}

function crearTareaApunte(el) {
  if (!el.texto) return { ok: false, tipo: "tarea", error: "La tarea necesita un título" };
  const titulo = el.asignatura || el.texto;
  const notas = el.asignatura ? el.texto : "";
  let listaId = el.lista_id;
  let nombreLista = el.lista;
  if (!listaId) {
    const res = Tasks.Tasklists.list({ maxResults: 1 });
    const primera = res.items && res.items[0];
    listaId = primera ? primera.id : "@default";
    nombreLista = primera ? primera.title : "";
  }
  const nueva = { title: titulo };
  if (notas) nueva.notes = notas;
  if (el.fecha) nueva.due = el.fecha + "T00:00:00.000Z";
  let t;
  try {
    t = Tasks.Tasks.insert(nueva, listaId);
  } catch (err) {
    return { ok: false, tipo: "tarea", error: "Google Tasks no aceptó la tarea: " + err.message };
  }
  if (!nombreLista) {
    try { nombreLista = Tasks.Tasklists.get(listaId).title; } catch (err) {}
  }
  return {
    ok: true,
    tipo: "tarea",
    ref: { tipo: "tarea", id: t.id, lista_id: listaId },
    dato: { id: t.id, lista_id: listaId, lista: nombreLista || "", titulo: t.title || titulo, notas: String(t.notes || notas), vencimiento: t.due || null }
  };
}

function crearPlanApunte(el) {
  const titulo = textoSeguro(el.texto, 140);
  if (!titulo) return { ok: false, tipo: "plan", error: "El plan necesita un nombre" };
  if (!esFechaValida(el.fecha)) return { ok: false, tipo: "plan", error: "Fecha no válida" };
  const calendario = CalendarApp.getDefaultCalendar();
  const opciones = el.lugar ? { location: el.lugar } : {};
  let ev;
  if (el.hora) {
    const inicio = fechaHoraMadrid(el.fecha, el.hora);
    let fin = el.hora_fin ? fechaHoraMadrid(el.fecha, el.hora_fin) : new Date(inicio.getTime() + HORAS_PLAN_DEFECTO * 3600000);
    if (fin <= inicio) fin = new Date(fin.getTime() + 86400000);
    ev = calendario.createEvent(titulo, inicio, fin, opciones);
  } else {
    ev = calendario.createAllDayEvent(titulo, fechaHoraMadrid(el.fecha, "12:00"), opciones);
  }
  const formato = (d) => Utilities.formatDate(d, "Europe/Madrid", "yyyy-MM-dd'T'HH:mm");
  const todoElDia = ev.isAllDayEvent();
  const finEvento = todoElDia ? new Date(ev.getAllDayEndDate().getTime() - 1) : ev.getEndTime();
  const inicioEvento = todoElDia ? ev.getAllDayStartDate() : ev.getStartTime();
  return {
    ok: true,
    tipo: "plan",
    ref: { tipo: "plan", id: ev.getId() },
    dato: {
      id: ev.getId() + "|" + formato(ev.getStartTime()),
      titulo: titulo,
      ubicacion: el.lugar || "",
      inicio: formato(inicioEvento),
      fin: formato(finEvento),
      todo_el_dia: todoElDia
    }
  };
}

function fechaHoraMadrid(fecha, hora) {
  return Utilities.parseDate(fecha + " " + hora, "Europe/Madrid", "yyyy-MM-dd HH:mm");
}

function apuntarGymApunte(el) {
  const r = el.hevy
    ? apuntarGymTexto({ texto: el.hevy, fecha: el.fecha, minutos: el.minutos || "" })
    : apuntarGym({ fecha: el.fecha, rutina: el.texto || "Gym", minutos: el.minutos || MINUTOS_GYM_SIN_SERIES });
  if (!r.ok) return { ok: false, tipo: "gym", error: r.error };
  return { ok: true, tipo: "gym", duplicado: r.duplicado === true, ref: r.duplicado ? null : { tipo: "gym", id: r.sesion.id }, dato: r.sesion };
}

function apuntarTratamientoApunte(el) {
  const tratamiento = el.tipo === "laser" ? ID_LASER : el.tratamiento;
  if (!tratamiento) return { ok: false, tipo: el.tipo, error: "Elige el tratamiento" };
  const r = apuntarTratamiento({ tratamiento: tratamiento, fecha: el.fecha });
  if (!r.ok) return { ok: false, tipo: el.tipo, error: r.error };
  return {
    ok: true,
    tipo: el.tipo,
    duplicado: r.repetida,
    ref: r.repetida ? null : { tipo: el.tipo, id: r.sesion.id, tratamiento: tratamiento },
    dato: Object.assign({ tratamiento: tratamiento }, r.sesion)
  };
}

function apuntarHabitoApunte(el) {
  if (!el.habito) return { ok: false, tipo: "habito", error: "Elige el hábito" };
  const dias = leerHabitos().dias;
  const previo = (dias[el.fecha] || []).indexOf(el.habito) >= 0;
  const r = marcarHabito({ fecha: el.fecha, habito: el.habito, hecho: true });
  if (!r.ok) return { ok: false, tipo: "habito", error: r.error };
  return { ok: true, tipo: "habito", duplicado: previo, ref: previo ? null : { tipo: "habito", fecha: el.fecha, habito: el.habito }, dato: { fecha: el.fecha, habito: el.habito } };
}

function apuntarSuenoApunte(el) {
  if (!el.dormir || !el.despertar) return { ok: false, tipo: "sueno", error: "Indica a qué hora te acostaste y te levantaste" };
  const previo = leerSalud().filter(d => d.fecha === el.fecha)[0] || null;
  const r = apuntarSueno({ fecha: el.fecha, dormir: el.dormir, despertar: el.despertar });
  if (!r.ok) return { ok: false, tipo: "sueno", error: r.error };
  const antes = previo && esHoraValida(previo.dormir) && esHoraValida(previo.despertar) ? { dormir: previo.dormir, despertar: previo.despertar } : null;
  return {
    ok: true,
    tipo: "sueno",
    ref: { tipo: "sueno", fecha: el.fecha, previo: antes },
    dato: { fecha: el.fecha, sueno_min: r.sueno_min, dormir: r.dormir, despertar: r.despertar }
  };
}

function deshacerApunte(datos) {
  const refs = (Array.isArray(datos.refs) ? datos.refs : []).slice(0, MAX_APUNTES);
  if (!refs.length) return { ok: false, error: "No hay nada que deshacer" };
  const resultados = refs.map(ref => {
    try {
      return deshacerRefApunte(ref && typeof ref === "object" ? ref : {});
    } catch (err) {
      return { ok: false, error: String(err && err.message || err) };
    }
  });
  return { ok: true, apunte_deshecho: true, resultados: resultados };
}

function deshacerRefApunte(ref) {
  const tipo = String(ref.tipo || "");
  const id = String(ref.id || "").trim();
  if (tipo === "movimiento") return eliminarMovimientoPorId(id);
  if (tipo === "tarea") {
    const listaId = String(ref.lista_id || "").trim();
    if (!id || !listaId) return { ok: false, error: "Falta la tarea" };
    Tasks.Tasks.remove(listaId, id);
    return { ok: true };
  }
  if (tipo === "plan") {
    if (!id) return { ok: false, error: "Falta el plan" };
    const ev = CalendarApp.getDefaultCalendar().getEventById(id);
    if (ev) ev.deleteEvent();
    return { ok: true };
  }
  if (tipo === "gym") return eliminarGym({ id: id });
  if (tipo === "laser" || tipo === "tratamiento") return eliminarTratamiento({ id: id });
  if (tipo === "habito") return marcarHabito({ fecha: ref.fecha, habito: ref.habito, hecho: false });
  if (tipo === "sueno") return deshacerSuenoApunte(ref);
  return { ok: false, error: "No se puede deshacer" };
}

function eliminarMovimientoPorId(id) {
  if (!id) return { ok: false, error: "Falta el movimiento" };
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NOMBRE_HOJA);
    const ultima = hoja.getLastRow();
    if (ultima < 2) return { ok: false, error: "El movimiento ya no existe" };
    const ids = hoja.getRange(2, COL_ID, ultima - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        hoja.deleteRow(i + 2);
        limpiarVinculos(id);
        return { ok: true };
      }
    }
    return { ok: false, error: "El movimiento ya no existe" };
  });
}

function deshacerSuenoApunte(ref) {
  const fecha = String(ref.fecha || "").trim();
  if (!esFechaValida(fecha)) return { ok: false, error: "Fecha no válida" };
  const previo = ref.previo && typeof ref.previo === "object" ? ref.previo : null;
  if (previo && esHoraValida(previo.dormir) && esHoraValida(previo.despertar)) {
    return apuntarSueno({ fecha: fecha, dormir: previo.dormir, despertar: previo.despertar });
  }
  return conBloqueo(() => {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_SALUD);
    if (!hoja || hoja.getLastRow() < 2) return { ok: true };
    const fechas = hoja.getRange(2, 1, hoja.getLastRow() - 1, 1).getValues();
    for (let i = fechas.length - 1; i >= 0; i--) {
      if (formatearFechaCelda(fechas[i][0]) === fecha) {
        hoja.getRange(i + 2, 3, 1, 3).setValues([["", "", ""]]);
        break;
      }
    }
    return { ok: true };
  });
}
