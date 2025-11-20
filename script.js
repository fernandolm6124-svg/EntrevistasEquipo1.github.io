// ===== AUTH =====
const authScreen = document.getElementById("auth-screen");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");
const authTitle = document.getElementById("auth-title");

const userInfoBox = document.getElementById("user-info");
const userNameSpan = document.getElementById("user-name");
const logoutBtn = document.getElementById("logout-btn");
const restartBtn = document.getElementById("restart-btn");

// welcome
const welcomeBox = document.getElementById("welcome-box");
const welcomeUser = document.getElementById("welcome-user");
const goToTypeBtn = document.getElementById("go-to-type-btn");

// theme
const themeToggle = document.getElementById("theme-toggle");

// ===== STORAGE HELPERS =====
function getUsers() { return JSON.parse(localStorage.getItem("sim_users") || "{}"); }
function saveUsers(obj) { localStorage.setItem("sim_users", JSON.stringify(obj)); }
function setCurrentUser(username) { localStorage.setItem("sim_currentUser", username); }
function getCurrentUser() { return localStorage.getItem("sim_currentUser"); }
function clearCurrentUser() { localStorage.removeItem("sim_currentUser"); }

// ===== SWITCH LOGIN / REGISTER =====
showRegister?.addEventListener("click",(e)=>{e.preventDefault();loginForm.classList.add("hidden");registerForm.classList.remove("hidden");authTitle.textContent="Crear cuenta";});
showLogin?.addEventListener("click",(e)=>{e.preventDefault();loginForm.classList.remove("hidden");registerForm.classList.add("hidden");authTitle.textContent="Iniciar sesión";});

// ===== REGISTER =====
registerForm?.addEventListener("submit",(e)=>{e.preventDefault();const u=document.getElementById("reg-username").value.trim();const p=document.getElementById("reg-pass").value;if(!u||!p)return alert("Completa todos los campos");const users=getUsers();if(users[u])return alert("Ese usuario ya existe");users[u]={pass:p};saveUsers(users);alert("Usuario creado. Ahora inicia sesión.");loginForm.classList.remove("hidden");registerForm.classList.add("hidden");authTitle.textContent="Iniciar sesión";});

// ===== LOGIN =====
loginForm?.addEventListener("submit",(e)=>{e.preventDefault();const u=document.getElementById("login-username").value.trim();const p=document.getElementById("login-pass").value;if(!u||!p)return alert("Completa todos los campos");const users=getUsers();if(!users[u]||users[u].pass!==p)return alert("Usuario o contraseña incorrectos");setCurrentUser(u);initAfterLogin();});

// ===== LOGOUT =====
logoutBtn?.addEventListener("click",()=>{clearCurrentUser();location.reload();});
restartBtn?.addEventListener("click",()=>{location.reload();});

// ===== INTERVIEW DATA =====
let currentInterview="",currentQuestion=0,score=0;
const interviews={
  laboral:[
    {question:"¿Por qué quieres trabajar en nuestra empresa?", options:[{text:"Por interés en crecer profesionalmente",score:2},{text:"Por el salario únicamente",score:0},{text:"No sé, solo buscaba trabajo",score:0}]},
    {question:"¿Cuál es tu mayor fortaleza?", options:[{text:"Responsabilidad y compromiso",score:2},{text:"Nada en especial",score:0},{text:"Sigo las órdenes solamente",score:1}]},
    {question:"¿Cómo manejas el estrés en el trabajo?", options:[{text:"Organizo tareas y priorizo",score:2},{text:"Me estreso mucho y dejo de trabajar",score:0},{text:"Evito responsabilidades",score:0}]},
    {question:"Cuéntame sobre un conflicto que hayas tenido y cómo lo resolviste.", options:[{text:"Busqué solución y diálogo",score:2},{text:"Ignoré el conflicto",score:0},{text:"Lo comenté con otros, pero no actué",score:1}]},
    {question:"¿Dónde te ves en cinco años?", options:[{text:"Avanzando profesionalmente aquí",score:2},{text:"No tengo planes",score:0},{text:"En otra empresa",score:1}]},
    {question:"¿Por qué dejaste tu trabajo anterior?", options:[{text:"Buscaba nuevos retos",score:2},{text:"No me gustaba trabajar",score:0},{text:"No sé",score:0}]},
    {question:"¿Trabajas mejor en equipo o individual?", options:[{text:"En equipo e individual según lo que se necesite",score:2},{text:"Solo en equipo",score:1},{text:"Solo individual",score:0}]},
    {question:"¿Qué te motiva a dar lo mejor en tu trabajo?", options:[{text:"Lograr resultados y aprender",score:2},{text:"Evitar problemas",score:0},{text:"El dinero nada más",score:1}]},
    {question:"¿Cómo reaccionas ante críticas?", options:[{text:"Escucho, reflexiono y mejoro",score:2},{text:"Me enojo y ignoro",score:0},{text:"No me importan",score:0}]},
    {question:"¿Por qué deberíamos contratarte?", options:[{text:"Porque cumplo los requisitos y tengo actitud",score:2},{text:"No sé",score:0},{text:"Por necesidad",score:0}]}
  ],

  tecnica:[
    {question:"¿Cuál es tu lenguaje de programación favorito?", options:[{text:"Depende del proyecto",score:2},{text:"No tengo",score:0},{text:"Solo uno sin razón",score:1}]},
    {question:"¿Qué es la POO?", options:[{text:"Programación orientada a objetos",score:2},{text:"Un tipo de software",score:0},{text:"No sé",score:0}]},
    {question:"Explica qué es una base de datos relacional.", options:[{text:"Organiza información en tablas relacionadas",score:2},{text:"Es un archivo de texto",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es Git?", options:[{text:"Sistema de control de versiones",score:2},{text:"Lenguaje de programación",score:0},{text:"No sé",score:0}]},
    {question:"¿Para qué sirve una API?", options:[{text:"Permite comunicación entre sistemas",score:2},{text:"Es un programa de edición",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es un algoritmo?", options:[{text:"Conjunto de pasos para resolver un problema",score:2},{text:"Una base de datos",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es un bug?", options:[{text:"Error en el código",score:2},{text:"Un programador novato",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es la complejidad de un algoritmo?", options:[{text:"Mide recursos usados por el algoritmo",score:2},{text:"Tiempo de descanso del programador",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es HTML?", options:[{text:"Lenguaje de marcado para páginas web",score:2},{text:"Un lenguaje de programación",score:0},{text:"No sé",score:0}]},
    {question:"¿Qué es CSS?", options:[{text:"Lenguaje de estilos para páginas web",score:2},{text:"Una base de datos",score:0},{text:"No sé",score:0}]}
  ],

  escolar:[
    {question:"¿Cuál es tu materia favorita?", options:[{text:"La que me ayuda a aprender más",score:2},{text:"No tengo favorita",score:0},{text:"Solo la que me gusta menos",score:1}]},
    {question:"¿Cómo te organizas para estudiar?", options:[{text:"Hago horarios y repaso",score:2},{text:"Estudio solo cuando hay examen",score:0},{text:"No estudio",score:0}]},
    {question:"¿Participas en actividades extracurriculares?", options:[{text:"Sí, me ayudan a aprender y convivir",score:2},{text:"No me interesan",score:0},{text:"A veces",score:1}]},
    {question:"¿Qué haces si no entiendes una lección?", options:[{text:"Pregunto o busco información",score:2},{text:"Me rindo",score:0},{text:"Ignoro y paso",score:0}]},
    {question:"¿Cómo manejas los trabajos en grupo?", options:[{text:"Colaboro y escucho a todos",score:2},{text:"Hago todo yo",score:0},{text:"No participo",score:0}]},
    {question:"¿Cuál ha sido tu mayor logro escolar?", options:[{text:"Un proyecto o examen destacado",score:2},{text:"Nada especial",score:0},{text:"Solo pasar las clases",score:1}]},
    {question:"¿Cómo te preparas para los exámenes?", options:[{text:"Repaso y hago ejercicios",score:2},{text:"Estudio el día antes",score:0},{text:"No estudio",score:0}]},
    {question:"¿Qué haces si tienes dificultades con un compañero?", options:[{text:"Busco resolver con diálogo",score:2},{text:"Evito problemas",score:0},{text:"Me quejo sin actuar",score:0}]},
    {question:"¿Qué habilidades has aprendido este año?", options:[{text:"Nuevos conocimientos y competencias",score:2},{text:"Nada especial",score:0},{text:"Solo lo básico",score:1}]},
    {question:"¿Por qué eliges tu escuela actual?", options:[{text:"Por su calidad educativa",score:2},{text:"No sé",score:0},{text:"Por amigos nada más",score:1}]}
  ],

  profesional:[
    {question:"¿Cuál es tu meta profesional principal?", options:[{text:"Crecer y especializarme en mi área",score:2},{text:"Solo ganar dinero",score:0},{text:"No sé",score:0}]},
    {question:"¿Cómo manejas la presión en el trabajo?", options:[{text:"Organizo y priorizo tareas",score:2},{text:"Me estreso y no rindo",score:0},{text:"Evito responsabilidades",score:0}]},
    {question:"¿Qué cualidades aportas al equipo?", options:[{text:"Responsabilidad, compromiso y colaboración",score:2},{text:"Solo hago lo que me piden",score:0},{text:"No me interesa",score:0}]},
    {question:"¿Qué logros profesionales destacas?", options:[{text:"Proyectos exitosos y reconocimientos",score:2},{text:"Nada especial",score:0},{text:"Solo trabajos normales",score:1}]},
    {question:"¿Cómo te mantienes actualizado en tu área?", options:[{text:"Cursos, lectura y práctica constante",score:2},{text:"No me actualizo",score:0},{text:"Solo veo videos sin aprender",score:1}]},
    {question:"¿Cómo resuelves conflictos laborales?", options:[{text:"Dialogo y busco soluciones",score:2},{text:"Ignoro el conflicto",score:0},{text:"Que alguien más lo resuelva",score:1}]},
    {question:"¿Prefieres trabajar en equipo o solo?", options:[{text:"Según el proyecto, puedo adaptarme",score:2},{text:"Solo equipo",score:1},{text:"Solo individual",score:0}]},
    {question:"¿Qué esperas de tu jefe o líderes?", options:[{text:"Guía, apoyo y retroalimentación",score:2},{text:"Nada",score:0},{text:"Solo que no me molesten",score:0}]},
    {question:"¿Cómo manejas errores en el trabajo?", options:[{text:"Analizo, aprendo y corrijo",score:2},{text:"Los oculto o ignoro",score:0},{text:"Me quejo sin actuar",score:0}]},
    {question:"¿Por qué deberíamos confiar en ti profesionalmente?", options:[{text:"Porque soy responsable, proactivo y capacitado",score:2},{text:"No sé",score:0},{text:"Solo porque necesito el trabajo",score:0}]}
  ]
};


// ===== DOM ELEMENTS =====
const typeButtons = document.querySelectorAll(".type-btn");
const typeBox = document.getElementById("type-box");
const interviewBox = document.getElementById("interview-box");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");
const progressText = document.getElementById("progress-text");
const motivationBox = document.getElementById("motivation");

// circular
const circularBar = document.getElementById("circular-bar");
const circularPerc = document.getElementById("circular-perc");

// ===== MOTIVATIONAL =====
const motivational = ["¡Bien hecho!","Buena elección — sigue así.","¡Excelente! Vamos por la siguiente.","Vas muy bien, sigue así.","Perfecto, continúa."];

// ===== WEB AUDIO CLICK =====
let audioCtx=null;
function playClick(){try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator();const g=audioCtx.createGain();o.type="sine";o.frequency.value=880;g.gain.value=0.0001;o.connect(g);g.connect(audioCtx.destination);o.start();const now=audioCtx.currentTime;g.gain.exponentialRampToValueAtTime(0.2,now+0.005);g.gain.exponentialRampToValueAtTime(0.0001,now+0.08);o.stop(now+0.09);}catch(err){}}

// ===== HELPER: UPDATE CIRCULAR =====
function updateCircular(percent){const p=Math.max(0,Math.min(100,Math.round(percent)));if(circularBar)circularBar.style.strokeDashoffset=String(100-p);if(circularPerc)circularPerc.textContent=`${p}%`;const cp=document.querySelector(".circular-progress");if(cp)cp.setAttribute("aria-valuenow",String(p));}

// ===== LOAD QUESTION =====
function loadQuestion(){const data=interviews[currentInterview][currentQuestion];questionText.classList.add("question-animate");setTimeout(()=>questionText.classList.remove("question-animate"),420);questionText.textContent=data.question;optionsContainer.innerHTML="";nextBtn.classList.add("hidden");motivationBox.classList.add("hidden");const total=interviews[currentInterview].length;const percentBefore=Math.round((currentQuestion/total)*100);updateCircular(percentBefore);progressText.textContent=`Pregunta ${currentQuestion+1} / ${total}`;data.options.forEach((option)=>{const btn=document.createElement("button");btn.className="option-btn";btn.textContent=option.text;btn.onclick=()=>{playClick();document.querySelectorAll(".option-btn").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");score+=option.score;document.querySelectorAll(".option-btn").forEach(b=>b.disabled=true);btn.disabled=false;const msg=motivational[Math.floor(Math.random()*motivational.length)];motivationBox.textContent=msg;motivationBox.classList.remove("hidden");nextBtn.classList.remove("hidden");};optionsContainer.appendChild(btn);});}

// ===== NEXT QUESTION =====
nextBtn.addEventListener("click",()=>{currentQuestion++;nextBtn.classList.add("hidden");const total=interviews[currentInterview].length;const percentAfter=Math.round((currentQuestion/total)*100);updateCircular(percentAfter);if(currentQuestion>=interviews[currentInterview].length){finishInterview();}else{loadQuestion();}});

// ===== FINISH =====
function finishInterview(){interviewBox.classList.add("hidden");resultBox.classList.remove("hidden");const total=interviews[currentInterview].length*3;let message="";if(score>total*0.75)message="Excelente desempeño. Eres una persona muy preparada.";else if(score>total*0.5)message="Buen desempeño. Tienes cosas por mejorar pero vas bien.";else message="Desempeño bajo. Necesitas trabajar más en tus habilidades.";const user=getCurrentUser()||"Usuario";resultText.innerHTML=`<strong>${user}</strong><br>${message}<br><small>Puntaje: ${score} / ${total}</small>`;updateCircular(100);progressText.textContent=`Finalizado (${interviews[currentInterview].length} preguntas)`;}
const printPdfBtn = document.getElementById("print-pdf-btn");

printPdfBtn.addEventListener("click", () => {
  if(!currentInterview) return;

  // Crear documento
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Título
  doc.setFontSize(16);
  doc.text(`Entrevista: ${currentInterview}`, 20, 20);

  // Usuario
  const user = getCurrentUser() || "Usuario";
  doc.setFontSize(12);
  doc.text(`Nombre: ${user}`, 20, 30);

  // Preguntas y respuestas
  let y = 40;
  interviews[currentInterview].forEach((q, index) => {
    doc.setFont(undefined, 'bold');
    doc.text(`P${index+1}: ${q.question}`, 20, y);
    y += 8;

    // Buscar la opción seleccionada
    const selectedBtn = Array.from(optionsContainer.children).find(btn => btn.classList.contains("selected"));
    let answer = selectedBtn ? selectedBtn.textContent : "No respondida";
    doc.setFont(undefined, 'normal');
    doc.text(`Respuesta: ${answer}`, 25, y);
    y += 10;

    if(y > 270){ // nueva página si se pasa de límite
      doc.addPage();
      y = 20;
    }
  });

  // Puntaje final
  doc.setFont(undefined, 'bold');
  doc.text(`\nPuntaje final: ${score} / ${interviews[currentInterview].length * 2}`, 20, y+10);

  // Descargar
  doc.save(`Entrevista_${user}.pdf`);
});

// ===== INIT AFTER LOGIN =====
function initAfterLogin(){
  authScreen.classList.add("hidden");
  const user = getCurrentUser();
  if(user){userInfoBox.classList.remove("hidden");userNameSpan.textContent=user;welcomeUser.textContent=user;}
  welcomeBox.classList.remove("hidden");
  typeBox.classList.add("hidden");
}

// ===== GO TO TYPE SELECTION =====
goToTypeBtn.addEventListener("click",()=>{
  welcomeBox.classList.add("hidden");
  typeBox.classList.remove("hidden");
});

// ===== SELECT INTERVIEW TYPE =====
typeButtons.forEach((btn)=>{
  btn.addEventListener("click",()=>{
    currentInterview=btn.getAttribute("data-type");
    typeBox.classList.add("hidden");
    interviewBox.classList.remove("hidden");
    startBtn.classList.remove("hidden");
    currentQuestion=0; score=0;
    updateCircular(0);
    progressText.textContent=`Pregunta 0 / ${interviews[currentInterview].length}`;
  });
});

// ===== START INTERVIEW =====
startBtn.addEventListener("click",()=>{
  startBtn.classList.add("hidden");
  loadQuestion();
});

// ===== AUTO-LOGIN =====
window.addEventListener("load",()=>{if(getCurrentUser()){initAfterLogin();}else{authScreen.classList.remove("hidden");}});

// ===== THEME =====
function applySavedTheme(){const t=localStorage.getItem("sim_theme")||"dark";if(t==="light"){document.body.classList.add("light");themeToggle.checked=true;}else{document.body.classList.remove("light");themeToggle.checked=false;}}
themeToggle.addEventListener("change",(e)=>{if(e.target.checked){document.body.classList.add("light");localStorage.setItem("sim_theme","light");}else{document.body.classList.remove("light");localStorage.setItem("sim_theme","dark");}});
applySavedTheme();
