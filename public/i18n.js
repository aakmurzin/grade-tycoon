/** Texts are written in English in the code; other languages are looked up here by that English text. */
const TEXTS = {
  es: {
    "Hire a team, close deals, grow the office.": "Contrata un equipo, cierra tratos, haz crecer la oficina.",
    "4 quarters — then a real Grade-style P&L and the leaderboard.": "4 trimestres, y al final un P&L real al estilo Grade y la tabla de líderes.",
    "Email": "Correo",
    "Your name": "Tu nombre",
    "Company name": "Nombre de la empresa",
    "(optional)": "(opcional)",
    "We may follow up about Grade — never spam.": "Podemos escribirte sobre Grade. Nunca spam.",
    "e.g. Alex": "p. ej. Alex",
    "e.g. Northwind Studio": "p. ej. Estudio Norte",
    "you@company.com": "tu@empresa.com",
    "START GAME": "EMPEZAR",
    "TOP 10 LEADERBOARD": "LOS 10 MEJORES",
    "CEO": "CEO",
    "Company": "Empresa",
    "Score": "Puntos",
    "Name": "Nombre",
    "Survive 4 quarters · Score = Net Profit + 15% revenue": "Sobrevive 4 trimestres · Puntos = utilidad neta + 15% de los ingresos",
    "DESIGN AGENCY": "AGENCIA DE DISEÑO",
    "IT OUTSOURCING": "OUTSOURCING IT",
    "PRODUCT STUDIO": "ESTUDIO DE PRODUCTO",
    "Creative work and deadlines. Start: $15,000": "Trabajo creativo y plazos. Inicio: $15,000",
    "Long-term contracts. Start: $20,000": "Contratos a largo plazo. Inicio: $20,000",
    "Risky but high margin. Start: $12,000": "Riesgo, pero buen margen. Inicio: $12,000",
    "COMPANY": "EMPRESA",
    "BUDGET": "PRESUPUESTO",
    "CASH": "CAJA",
    "QUARTER": "TRIMESTRE",
    "QTR": "TRIM.",
    "TIME": "TIEMPO",
    "REVENUE (Q)": "INGRESOS (T)",
    "REV": "INGR.",
    "RECRUIT": "CONTRATAR",
    "SALES": "VENTAS",
    "TASKS": "PROYECTOS",
    "BUILD": "ESCRITORIO",
    "MAX": "MÁX.",
    "Tap a tired employee for a $300 morale bonus": "Toca a alguien cansado para darle un bono de $300",
    "GARAGE": "GARAJE",
    "OFFICE": "OFICINA",
    "GRADE HQ": "SEDE GRADE",
    "Sales": "Ventas",
    "Developer": "Desarrollo",
    "HR": "RR. HH.",
    "Closes leads in the SALES tab": "Cierra leads en la pestaña VENTAS",
    "Completes projects in the TASKS tab": "Termina proyectos en la pestaña PROYECTOS",
    "Slows down burnout for the whole team": "Todo el equipo se agota más despacio",
    "Hire people. Everyone eats a salary every quarter — don't hire more than you can afford.": "Contrata gente. Cada persona cobra un sueldo cada trimestre: no contrates más de lo que puedes pagar.",
    "Leads appear on their own. Assign a free Sales rep — otherwise the deal won't close.": "Los leads llegan solos. Asígnalos a alguien libre de Ventas o el trato no se cerrará.",
    "Closed deals become projects. Assign a Developer to get paid.": "Los tratos cerrados se vuelven proyectos. Asígnalos a Desarrollo para cobrar.",
    "HOW TO PLAY": "CÓMO JUGAR",
    "GOT IT, START": "ENTENDIDO, EMPEZAR",
    "Hire in <b>RECRUIT</b>: Sales closes deals, Developer ships projects, HR slows burnout.": "Contrata en <b>CONTRATAR</b>: Ventas cierra tratos, Desarrollo entrega proyectos y RR. HH. frena el agotamiento.",
    "Leads appear in <b>SALES</b> — assign a free Sales rep.": "Los leads aparecen en <b>VENTAS</b>: asígnalos a alguien libre.",
    "Closed deals become projects in <b>TASKS</b> — assign a Developer to get paid.": "Los tratos cerrados pasan a <b>PROYECTOS</b>: asígnalos a Desarrollo para cobrar.",
    "Morale drops with work: 3 jobs to yellow, 2 more to red, 1 more and they quit. With HR: 5, 4 and 1. Tap a tired person for a $300 bonus: it raises morale one level.": "El trabajo baja la moral: 3 tareas y se pone amarilla, 2 más y roja, 1 más y la persona renuncia. Con RR. HH.: 5, 4 y 1. Toca a alguien cansado para darle un bono de $300: sube la moral un nivel.",
    "Survive <b>4 quarters</b>. Revenue moves you into a bigger office (up to 12 desks). After each quarter a Grade-style P&amp;L fills another column.": "Sobrevive <b>4 trimestres</b>. Con más ingresos te mudas a una oficina mayor (hasta 12 escritorios). Tras cada trimestre se llena otra columna del P&amp;L al estilo Grade.",
    "Hire a Sales rep in RECRUIT — without one, no one can close leads": "Contrata a alguien de Ventas en CONTRATAR: sin Ventas nadie cierra leads",
    "New lead! Open SALES and assign it to a Sales rep": "¡Nuevo lead! Abre VENTAS y asígnalo",
    "Hire a Developer in RECRUIT to complete projects": "Contrata a alguien de Desarrollo para terminar proyectos",
    "A project is waiting! Open TASKS and assign a Developer": "¡Un proyecto espera! Abre PROYECTOS y asígnalo",
    "Tip: hire HR — yellow after 5 jobs (not 3), red after +4 more": "Consejo: contrata RR. HH. y el equipo aguantará 5 tareas en vez de 3 antes de cansarse",
    "RED morale — one more job and they quit unless you tap them for a $300 bonus": "Moral ROJA: una tarea más y renuncia. Toca a la persona para darle un bono de $300",
    "Yellow = slower work. Bonus raises one level (yellow→green)": "Amarillo = trabajo más lento. Un bono sube la moral a verde",
    "Someone needs a bonus — tap them ($300) to raise morale one level": "Alguien necesita un bono ($300): toca a la persona para subir su moral",
    "Everything's under control. Watch budget and team morale": "Todo bajo control. Vigila el presupuesto y la moral del equipo",
    "REFRESH CANDIDATES": "VER OTROS CANDIDATOS",
    "NO DESKS": "SIN ESCRITORIO",
    "HIRE": "CONTRATAR",
    "now and every quarter": "ahora y cada trimestre",
    "Lead": "Lead",
    "Project": "Proyecto",
    "No leads yet — hang tight.": "Aún no hay leads. Espera un momento.",
    "No projects yet — close a deal in Sales.": "Aún no hay proyectos. Cierra un trato en Ventas.",
    "ASSIGN SALES": "ASIGNAR A VENTAS",
    "ASSIGN DEV": "ASIGNAR A DESARROLLO",
    "NO SALES": "NADIE LIBRE",
    "NO DEV": "NADIE LIBRE",
    "WORKING...": "EN CURSO...",
    "OK": "bien",
    "tired, $300 bonus": "con cansancio, bono de $300",
    "about to quit, $300 bonus": "a punto de renunciar, bono de $300",
    "Total revenue: ${rev} · next office at ${need} ({desks} desks)": "Ingresos: ${rev} · próxima oficina con ${need} ({desks} escritorios)",
    "Total revenue: ${rev} · up to {desks} desks": "Ingresos: ${rev} · hasta {desks} escritorios",
    "Q": "T",
    "Total, $": "Total, $",
    "Item": "Concepto",
    "Gross Profit": "Utilidad bruta",
    "Gross Profit Margin, %": "Margen bruto, %",
    "Total Overheads": "Gastos generales",
    "Total Expenses": "Gastos totales",
    "EBITDA, %": "EBITDA, %",
    "Investments": "Inversiones",
    "Corporate Tax": "Impuesto sobre la renta",
    "Credits, loans, investments": "Créditos, préstamos e inversiones",
    "Net Profit": "Utilidad neta",
    "Net Profit, %": "Utilidad neta, %",
    "Unassigned Lines": "Partidas sin asignar",
    "EBITDA / Net": "EBITDA / Neta",
    "Profit and Loss Statement": "Estado de resultados (P&L)",
    "Quarter": "Trimestre",
    "Budget went negative — the company is bankrupt.": "El presupuesto quedó en negativo: la empresa quebró.",
    "Columns fill one quarter at a time — empty quarters stay as “-”.": "Las columnas se llenan trimestre a trimestre; los vacíos quedan como “-”.",
    "FINAL REPORT": "INFORME FINAL",
    "NEXT QUARTER": "SIGUIENTE TRIMESTRE",
    "BANKRUPTCY": "BANCARROTA",
    "Annual Report · 4 quarters": "Informe anual · 4 trimestres",
    "PLAY AGAIN": "JUGAR OTRA VEZ",
    "In a real company, moments like this show up before it’s too late.": "En una empresa real, con Grade ves estos momentos antes de que sea tarde.",
    "You just closed the year. In Grade, this P&L updates live — by project, person, and margin.": "Acabas de cerrar el año. En Grade este P&L se actualiza en vivo: por proyecto, persona y margen.",
    "Grade is the real dashboard for agencies &amp; IT companies — CRM, projects, HR, and live P&amp;L.": "Grade es el panel real para agencias y empresas IT: CRM, proyectos, RR. HH. y P&amp;L en vivo.",
    "See Grade on grade.app →": "Ver Grade en grade.app →",
    "grade.app — real P&amp;L for your company": "grade.app: el P&amp;L real de tu empresa",
    "Liked running a company? Keep going": "¿Te gustó dirigir una empresa? Sigue jugando",
    "Try the trainer": "Prueba el simulador",
    "4 quarters, deeper decisions and a report on you as a manager": "4 trimestres, decisiones más profundas y un informe sobre ti como gerente",
    "Free play": "Juego libre",
    "Grow your own IT company in real time, with no deadline": "Haz crecer tu propia empresa IT en tiempo real y sin límite",
    "Share your P&amp;L": "Comparte tu P&amp;L",
    "Your post will include a picture with the result.": "Tu publicación llevará una imagen con el resultado.",
    "SHARE": "COMPARTIR",
    "Download image": "Descargar imagen",
    "Copy share link": "Copiar enlace",
    "I ran {name} in Grade Tycoon.\nNet profit: {net}\nFull P&L card: {link}\nPlay → {game}\nReal dashboards → {grade}": "Dirigí {name} en Grade Tycoon.\nUtilidad neta: {net}\nMi P&L completo: {link}\nJuega → {game}\nPaneles reales → {grade}",
    "Annual Profit & Loss": "P&L anual",
    "Net profit (year)": "Utilidad neta (año)",
    "Play the game:": "Juega aquí:",
    "Net profit {net}. Play Grade Tycoon, then run live P&L on grade.app.": "Utilidad neta {net}. Juega a Grade Tycoon y lleva tu P&L en vivo en grade.app.",
    "Uploading result card…": "Subiendo la imagen…",
    "Card ready — preview image will show in the post.": "Lista: la imagen aparecerá en la publicación.",
    "Preparing card…": "Preparando la imagen…",
    "Shared with image.": "Compartido con imagen.",
    "Shared.": "Compartido.",
    "Image saved. Share link:": "Imagen guardada. Enlace:",
    "Image downloaded — attach it in your post.": "Imagen descargada: adjúntala a tu publicación.",
    "Could not share — try Download image.": "No se pudo compartir. Prueba con Descargar imagen.",
    "Rendering…": "Creando la imagen…",
    "Saved grade-tycoon-pnl.png": "Guardado: grade-tycoon-pnl.png",
    "Download failed.": "No se pudo descargar.",
    "Opened share dialog — the card image comes from the link preview.": "Ventana abierta: la imagen sale de la vista previa del enlace.",
    "Upload failed. Downloading the image instead…": "No se pudo subir. Descargando la imagen…",
    "Image downloaded — attach it manually in the post.": "Imagen descargada: adjúntala a tu publicación.",
    "Share failed.": "No se pudo compartir.",
    "Copied:": "Copiado:",
    "Copied text (image link unavailable without API).": "Texto copiado, sin enlace a la imagen.",
    "Leaderboard": "Tabla de líderes",
    "No scores yet — be the first.": "Aún no hay puntuaciones. ¡Sé la primera persona!",
    "Saving your score…": "Guardando tu puntuación…",
    "Couldn't save your score.": "No se pudo guardar tu puntuación.",
    "RETRY": "REINTENTAR",
    "Saved — you're": "Guardado. Tu lugar:",
    "score": "puntos",
    "not in the top 10 yet": "aún fuera de los 10 mejores",
    "Score saved.": "Puntuación guardada.",
    "Loading…": "Cargando…",
    "Auto-saved from your name &amp; company · Score = Net Profit + 15% revenue": "Se guarda con tu nombre y empresa · Puntos = utilidad neta + 15% de los ingresos",
  },
};

/** `?lang=es` wins, then the saved choice, then the browser's language. */
let LANG = (() => {
  let saved = null;
  try { saved = localStorage.getItem('grade-tycoon.lang'); } catch { /* private mode */ }
  const asked = new URLSearchParams(location.search).get('lang');
  return [asked, saved, navigator.language.slice(0, 2).toLowerCase()].find((l) => l === 'en' || TEXTS[l]) || 'en';
})();

function t(text, params) {
  const out = TEXTS[LANG]?.[text] ?? text;
  return params ? out.replace(/\{(\w+)\}/g, (_, k) => params[k]) : out;
}

/** Fills everything marked `data-t`, and the input placeholders. */
function translatePage() {
  document.documentElement.lang = LANG;
  document.getElementById('langSelect').value = LANG;
  for (const el of document.querySelectorAll('[data-t]')) {
    el.dataset.t ||= el.textContent;
    el.textContent = t(el.dataset.t);
  }
  for (const el of document.querySelectorAll('input[placeholder]')) {
    el.dataset.ph ||= el.placeholder;
    el.placeholder = t(el.dataset.ph);
  }
}

document.getElementById('langSelect').addEventListener('change', (ev) => {
  LANG = ev.target.value;
  try { localStorage.setItem('grade-tycoon.lang', LANG); } catch { /* private mode */ }
  translatePage();
  loadStartLeaderboard();
});
