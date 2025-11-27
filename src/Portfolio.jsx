import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Linkedin, Mail, 
  Terminal, Bot, Layout, CheckCircle2, 
  GraduationCap, Sun, Moon, Code, User, Briefcase
} from 'lucide-react';

 Componente del Robot Interactivo (SIMPLIFICADO solo escala con el mouse)
const InteractiveRobot = ({ theme, mousePos }) = {
    const robotRef = useRef(null);
    const [scale, setScale] = useState(1);  Usaremos escala en lugar de rotación 3D

     EFECTO DE ESCALA SIMPLE
    useEffect(() = {
        if (!robotRef.current) return;

        const rect = robotRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width  2;
        const centerY = rect.top + rect.height  2;

        const dx = mousePos.x - centerX;
        const dy = mousePos.y - centerY;
        const distance = Math.sqrt(dx  dx + dy  dy);

         Escala inversa se agranda si el mouse está cerca (limitado de 1 a 1.1)
        const newScale = 1 + Math.max(0, 1 - distance  250)  0.1; 
        setScale(newScale);
    }, [mousePos]);
    
     Colores basados en el tema
    const primaryColor = theme === 'dark'  '#6366f1'  '#3b82f6';  IndigoBlue
    const secondaryColor = theme === 'dark'  '#c4b5fd'  '#10b981';  Light IndigoEmerald

    return (
        div 
            ref={robotRef}
            className=p-8 rounded-full border-4 shadow-2xl transition-all duration-100 ease-out
            style={{
                borderColor primaryColor,
                backgroundColor theme === 'dark'  'rgba(15, 23, 42, 0.8)'  'rgba(255, 255, 255, 0.9)',
                 Aplicar la escala simple y transformaciones de hardware para rendimiento
                transform `scale(${scale})`, 
                willChange 'transform',
            }}
        
            { Ícono de Robot (Estilizado) }
            svg 
                xmlns=httpwww.w3.org2000svg 
                viewBox=0 0 24 24 
                fill=none 
                stroke={primaryColor}
                strokeWidth=1.5
                strokeLinecap=round
                strokeLinejoin=round
                className=w-32 h-32 text-indigo-500
            
                { Cabeza del robot (similar a Bot o un CPU) }
                rect x=5 y=2 width=14 height=14 rx=2 ry=2 fill={secondaryColor} stroke={primaryColor} 
                { AntenasOjos }
                line x1=8 y=6 x2=8 y=10 stroke={theme === 'dark'  '#0f172a'  '#ffffff'} strokeWidth=2 
                line x1=16 y=6 x2=16 y=10 stroke={theme === 'dark'  '#0f172a'  '#ffffff'} strokeWidth=2 
                { CuerpoBase }
                path d=M12 16v6M8 22h8 stroke={primaryColor} strokeWidth=2.5 
            svg
        div
    );
};

 Se cambia a exportación nombrada para ser importado en index.js
export function Portfolio() { 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState('dark'); 
  
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x 0, y 0 });
  
   --- Estado y Manejadores del Formulario de Contacto ---
  const [formData, setFormData] = useState({
    name '',
    email '',
    phone '',
    message ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const toggleTheme = () = {
    setTheme(theme === 'dark'  'light'  'dark');
  };

  const handleFormChange = (e) = {
    setFormData({
      ...formData,
      [e.target.name] e.target.value,
    });
  };

  const handleSubmit = (e) = {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

     --- Lógica de envío de formulario (Mockup) ---
    console.log('Form Submitted', formData);
    
     Simulación de envío exitoso
    setTimeout(() = {
      setIsSubmitting(false);
      setSubmitMessage('¡Mensaje enviado con éxito! Daniel se pondrá en contacto contigo pronto.');
      setFormData({ name '', email '', phone '', message '' }); 
    }, 2000);
  };
   --------------------------------------------------

   --- EFECTO DE FONDO INTERACTIVO (PARTÍCULASRED NEURONAL) ---
  useEffect(() = {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () = {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

     Definición de colores basada en el tema actual DENTRO del useEffect
    const particleColor = theme === 'dark'  'rgba(99, 102, 241, 0.5)'  'rgba(30, 64, 175, 0.7)';
    const lineColor = theme === 'dark'  'rgba(99, 102, 241, 0.1)'  'rgba(107, 114, 128, 0.1)'; 
    const mouseLineColor = theme === 'dark'  'rgba(56, 189, 248, 0.1)'  'rgba(239, 68, 68, 0.3)'; 

    class Particle {
      constructor() {
        this.x = Math.random()  canvas.width;
        this.y = Math.random()  canvas.height;
        this.vx = (Math.random() - 0.5)  0.3; 
        this.vy = (Math.random() - 0.5)  0.3;
        this.size = Math.random()  1.5 + 1; 
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

         Rebotar en bordes
        if (this.x  0  this.x  canvas.width) this.vx = -1;
        if (this.y  0  this.y  canvas.height) this.vy = -1;
      }

      draw() {
        ctx.fillStyle = particleColor; 
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI  2);
        ctx.fill();
      }
    }

    const init = () = {
      particles = [];
      const numberOfParticles = Math.min(window.innerWidth  30, 60); 
      for (let i = 0; i  numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () = {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle = {
        particle.update();
        particle.draw();
      });

      connectParticles();
      
      animationFrameId = requestAnimationFrame(animate);
    };

    const connectParticles = () = {
      for (let i = 0; i  particles.length; i++) {
        for (let j = i; j  particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx  dx + dy  dy);

          if (distance  100) { 
            ctx.beginPath();
            ctx.strokeStyle = lineColor.replace('0.1', `${0.1 - distance100  0.1}`); 
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        
         Conectar con el mouse (Interacción)
        const dxMouse = particles[i].x - mousePos.x;
        const dyMouse = particles[i].y - mousePos.y;
        const distMouse = Math.sqrt(dxMouse  dxMouse + dyMouse  dyMouse);
        
        if (distMouse  150) { 
          ctx.beginPath();
          ctx.strokeStyle = mouseLineColor.replace('0.1', `${0.1 - distMouse150  0.1}`); 
          ctx.lineWidth = 1.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mousePos.x, mousePos.y);
          ctx.stroke();
        }
      }
    };

    window.addEventListener('resize', () = {
      resizeCanvas();
      init();
    });

    resizeCanvas();
    init();
    animate();

    return () = {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]); 

   Manejador de movimiento del mouse para el efecto
  const handleMouseMove = (e) = {
    const rect = canvasRef.current.getBoundingClientRect();
    if(rect) {
        setMousePos({
            x e.clientX - rect.left,
            y e.clientY - rect.top
        });
    } else {
         setMousePos({
            x e.clientX,
            y e.clientY
        });
    }
  };

   Navegación suave
  const scrollToSection = (id) = {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior 'smooth' });
    }
  };

   Detectar sección activa
  useEffect(() = {
    const handleScroll = () = {
      const sections = ['home', 'about', 'services', 'experience', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop = scrollPosition && (element.offsetTop + element.offsetHeight)  scrollPosition) {
          setActiveSection(section);
          break;  Salir tan pronto como se encuentre una sección
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () = window.removeEventListener('scroll', handleScroll);
  }, []);

  const themeClasses = {
    dark {
      bg 'bg-slate-950 text-slate-200 selectionbg-indigo-500',
      navBg 'bg-slate-95080 border-slate-80050',
      sectionBg1 'bg-slate-90080 border-slate-800',
      sectionBg2 'bg-slate-95080',
      cardBg 'bg-slate-90090 border-slate-800 hoverborder-blue-50050',
      timelineBg 'border-slate-800',
      text 'text-slate-300',
      textMuted 'text-slate-500',
      inputBg 'bg-slate-800 border-slate-700 text-white placeholder-slate-500',
    },
    light {
      bg 'bg-slate-50 text-slate-800 selectionbg-indigo-600',
      navBg 'bg-white80 border-slate-20050',
      sectionBg1 'bg-slate-10090 border-slate-200',
      sectionBg2 'bg-slate-5090',
      cardBg 'bg-white90 border-slate-200 hoverborder-indigo-50050',
      timelineBg 'border-slate-300',
      text 'text-slate-600',
      textMuted 'text-slate-500',
      inputBg 'bg-white border-slate-300 text-slate-800 placeholder-slate-400',
    }
  };

  const tc = themeClasses[theme];  Atajos para las clases del tema

  return (
    div 
      className={`min-h-screen font-sans relative ${tc.bg}`}
      onMouseMove={handleMouseMove}
    
      { CANVAS FONDO INTERACTIVO }
      canvas 
        ref={canvasRef}
        className=fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-60
      
      
      { --- NAVIGATION --- }
      nav className={`fixed top-0 w-full z-50 backdrop-blur-md border-b ${tc.navBg}`}
        div className=max-w-6xl mx-auto px-4 smpx-6 lgpx-8
          div className=flex items-center justify-between h-16
            div className=flex-shrink-0 cursor-pointer onClick={() = scrollToSection('home')}
              span className=text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600
                DS.
              span
            div
            
            div className=flex items-center
              { Desktop Menu }
              div className=hidden mdblock
                div className=ml-10 flex items-baseline space-x-8
                  {['Inicio', 'Sobre Mí', 'Servicios', 'Trayectoria', 'Portafolio', 'Contacto'].map((item, index) = {
                    const id = ['home', 'about', 'services', 'experience', 'portfolio', 'contact'][index];
                    return (
                      button
                        key={item}
                        onClick={() = scrollToSection(id)}
                        className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hovertext-indigo-500 ${
                          activeSection === id  'text-indigo-500 scale-105'  (theme === 'dark'  'text-slate-400'  'text-slate-600')
                        }`}
                      
                        {item}
                      button
                    );
                  })}
                div
              div
              
              { Theme Switch }
              button
                onClick={toggleTheme}
                className={`ml-4 p-2 rounded-full transition-colors ${theme === 'dark'  'text-yellow-400 hoverbg-slate-800'  'text-indigo-600 hoverbg-slate-100'}`}
                aria-label=Toggle theme
              
                {theme === 'dark'  Sun size={20}   Moon size={20} }
              button

              { Mobile Menu Button }
              div className=mdhidden ml-2
                button
                  onClick={() = setIsMenuOpen(!isMenuOpen)}
                  className={`inline-flex items-center justify-center p-2 rounded-md ${theme === 'dark'  'text-slate-400 hovertext-white hoverbg-slate-800'  'text-slate-600 hovertext-slate-900 hoverbg-slate-200'} focusoutline-none`}
                
                  {isMenuOpen  X size={24}   Menu size={24} }
                button
              div
            div
          div
        div

        { Mobile Menu Panel }
        {isMenuOpen && (
          div className={`mdhidden ${theme === 'dark'  'bg-slate-900 border-slate-800'  'bg-white border-slate-200'} border-b`}
            div className=px-2 pt-2 pb-3 space-y-1 smpx-3
              {['Inicio', 'Sobre Mí', 'Servicios', 'Trayectoria', 'Portafolio', 'Contacto'].map((item, index) = {
                const id = ['home', 'about', 'services', 'experience', 'portfolio', 'contact'][index];
                return (
                  button
                    key={item}
                    onClick={() = scrollToSection(id)}
                    className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${theme === 'dark'  'text-slate-300 hovertext-white hoverbg-slate-800'  'text-slate-700 hovertext-slate-900 hoverbg-slate-200'}`}
                  
                    {item}
                  button
                );
              })}
            div
          div
        )}
      nav

      { --- HERO SECTION --- }
      section id=home className=relative z-10 pt-32 pb-20 mdpt-40 mdpb-32 px-4 smpx-6 lgpx-8 max-w-7xl mx-auto
        div className=flex flex-col mdflex-row items-center gap-12
          div className=flex-1 text-center mdtext-left
            div className={`inline-flex items-center px-3 py-1 rounded-full border border-blue-50030 ${theme === 'dark'  'bg-blue-50010 text-blue-400'  'bg-blue-50020 text-blue-700'} text-sm font-medium mb-6 backdrop-blur-sm`}
              span className=flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulsespan
              Disponible para proyectos
            div
            h1 className=text-4xl mdtext-6xl font-extrabold tracking-tight mb-6 text-white drop-shadow-lg
              J Daniel span className=bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500Silvestrespan
            h1
            p className={`text-xl mdtext-2xl ${tc.text} mb-8 max-w-2xl mx-auto mdmx-0 font-light drop-shadow-md`}
              QA Engineer & Consultor de Negocios. br
              span className=text-indigo-400 font-normalFusiono la Administración de Empresas con la Inteligencia Artificialspan para escalar PYMES.
            p
            div className=flex flex-col smflex-row gap-4 justify-center mdjustify-start
              button 
                onClick={() = scrollToSection('contact')}
                className=px-8 py-3 rounded-lg bg-blue-600 hoverbg-blue-700 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hovershadow-[0_0_30px_rgba(37,99,235,0.5)] z-20
              
                Hablemos de tu Proyecto
              button
              button 
                onClick={() = scrollToSection('services')}
                className={`px-8 py-3 rounded-lg border ${theme === 'dark'  'border-slate-700 bg-slate-90050 hoverbg-slate-800 hoverborder-slate-500 text-slate-300 hovertext-white'  'border-slate-300 bg-white50 hoverbg-slate-100 hoverborder-slate-400 text-slate-700 hovertext-slate-900'} font-medium transition-all backdrop-blur-sm z-20`}
              
                Ver Servicios
              button
            div
          div
          
          { PLACEHOLDER SVG GRANDE PARA PERFIL }
          div className=flex-1 relative group z-10 hidden mdflex justify-center
            div className={`p-8 rounded-full border-4 ${theme === 'dark'  'border-indigo-600 bg-slate-900'  'border-indigo-300 bg-white'} shadow-2xl`}
                User size={128} className=text-indigo-500 
            div
          div

        div
      section

      { --- ABOUT SECTION --- }
      section id=about className={`relative z-10 py-20 backdrop-blur-sm ${tc.sectionBg1}`}
        div className=max-w-6xl mx-auto px-4 smpx-6 lgpx-8
          div className=grid mdgrid-cols-2 gap-16 items-center
            div
              h2 className={`text-3xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-6 flex items-center gap-3`}
                Terminal className=text-blue-500 
                El puente entre Negocio y Código
              h2
              div className={`space-y-4 leading-relaxed ${tc.text}`}
                p
                  No soy solo un técnico, soy un Administrador con visión de negocio. Mi formación como strong className=text-indigo-500Licenciado en Administración de Empresasstrong me permite entender tus dolores operativos, mientras que mi experiencia como strong className=text-blue-500QA Engineerstrong me da las herramientas para solucionarlos.
                p
                p
                  Uso esa doble visión para ayudar a empresas a modernizarse mediante 
                  strong className={`${theme === 'dark'  'text-white'  'text-slate-900'}`} Automatización e Inteligencia Artificialstrong. Mi misión es simple eliminar el trabajo repetitivo de tu negocio para que tú te dediques a crecer.
                p
              div
              
              div className=mt-8 grid grid-cols-2 gap-4
                div className={`p-4 rounded-lg ${theme === 'dark'  'bg-slate-95080 border-slate-800'  'bg-white80 border-slate-200'} border`}
                  div className=text-3xl font-bold text-blue-500 mb-12017div
                  div className={`text-sm ${tc.textMuted}`}Inicio como Fundador de Negociodiv
                div
                div className={`p-4 rounded-lg ${theme === 'dark'  'bg-slate-95080 border-slate-800'  'bg-white80 border-slate-200'} border`}
                  div className=text-3xl font-bold text-indigo-500 mb-12025div
                  div className={`text-sm ${tc.textMuted}`}Transición a Consultoría Techdiv
                div
              div
            div

            div
              h3 className={`text-xl font-semibold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-6`}Mi Stack Tecnológicoh3
              div className=grid grid-cols-2 gap-3
                {[
                  { name 'Python', icon '🐍', level 'Backend & Scripts' },
                  { name 'Selenium', icon '🤖', level 'Automatización' },
                  { name 'SQL', icon '🗄️', level 'Bases de Datos' },
                  { name 'JIRA', icon '📋', level 'Gestión Ágil' },
                  { name 'Postman', icon '🚀', level 'API Testing' },
                  { name 'IA Agents', icon '🧠', level 'Consultoría IA' },
                  { name 'SPSS', icon '📊', level 'Análisis de Datos' },
                  { name 'React', icon '⚛️', level 'Desarrollo Web' },
                ].map((tech) = (
                  div key={tech.name} className={`flex items-center gap-3 p-3 rounded-lg border ${theme === 'dark'  'bg-slate-95080 border-slate-800 hoverborder-blue-50050'  'bg-white80 border-slate-200 hoverborder-indigo-50050'} transition-colors`}
                    span className=text-2xl{tech.icon}span
                    div
                      div className={`${theme === 'dark'  'text-slate-200'  'text-slate-800'} font-medium`}{tech.name}div
                      div className=text-xs text-slate-500{tech.level}div
                    div
                  div
                ))}
              div
            div
          div
        div
      section

      { --- SERVICES SECTION --- }
      section id=services className=relative z-10 py-20 overflow-hidden
        div className=max-w-6xl mx-auto px-4 smpx-6 lgpx-8 relative z-10
          div className=text-center mb-16
            h2 className={`text-3xl mdtext-4xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-4`}Soluciones para la Era Digitalh2
            p className={`max-w-2xl mx-auto ${tc.text}`}
              Especializado en modernizar PYMES mediante estrategias que combinan marketing, calidad de software y automatización inteligente.
            p
          div

          div className=grid mdgrid-cols-3 gap-8
            { Servicio 1 Consultoría IA }
            div className={`p-8 rounded-2xl border ${tc.cardBg} transition-all duration-300 group hover-translate-y-2 shadow-lg`}
              div className=w-14 h-14 bg-purple-50010 rounded-xl flex items-center justify-center mb-6 group-hoverbg-purple-50020 transition-colors
                Bot className=w-8 h-8 text-purple-400 
              div
              h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-3`}Consultoría IA & Automatizaciónh3
              p className={`text-sm mb-6 leading-relaxed ${tc.text}`}
                Implementación de agentes de IA y automatización de flujos de trabajo para ahorrar tiempo y dinero. Enfocado en reducir el trabajo operativo.
              p
              ul className=text-sm text-slate-500 space-y-2
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-purple-500 Chatbots Inteligentesli
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-purple-500 Automatización de Procesos (RPA)li
              ul
            div

            { Servicio 2 QA Testing }
            div className={`p-8 rounded-2xl border ${tc.cardBg} transition-all duration-300 group hover-translate-y-2 relative shadow-lg`}
              div className=absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lgCore Skilldiv
              div className=w-14 h-14 bg-blue-50010 rounded-xl flex items-center justify-center mb-6 group-hoverbg-blue-50020 transition-colors
                CheckCircle2 className=w-8 h-8 text-blue-400 
              div
              h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-3`}QA & Testing de Softwareh3
              p className={`text-sm mb-6 leading-relaxed ${tc.text}`}
                Aseguramiento de calidad. Uso mi experiencia para asegurar que tu web o app funcione perfectamente y sea escalable antes de impactar el negocio.
              p
              ul className=text-sm text-slate-500 space-y-2
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-blue-500 Pruebas Automatizadas (SeleniumPython)li
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-blue-500 Testing de API (Postman)li
              ul
            div

            { Servicio 3 Desarrollo Web }
            div className={`p-8 rounded-2xl border ${tc.cardBg} transition-all duration-300 group hover-translate-y-2 shadow-lg`}
              div className=w-14 h-14 bg-emerald-50010 rounded-xl flex items-center justify-center mb-6 group-hoverbg-emerald-50020 transition-colors
                Layout className=w-8 h-8 text-emerald-400 
              div
              h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-3`}Desarrollo Web & Marketing Techh3
              p className={`text-sm mb-6 leading-relaxed ${tc.text}`}
                Creación de sitios web modernos (React) y estrategias de marketing digital. Todo centrado en el usuario y respaldado por análisis de datos.
              p
              ul className=text-sm text-slate-500 space-y-2
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-emerald-500 Sitios Web y Landing Pagesli
                li className=flex items-center gap-2CheckCircle2 size={14} className=text-emerald-500 Análisis de Datos (Data-Driven)li
              ul
            div
          div
        div
      section

      { --- EXPERIENCE  TIMELINE --- }
      section id=experience className={`relative z-10 py-20 backdrop-blur-sm ${tc.sectionBg1}`}
        div className=max-w-4xl mx-auto px-4 smpx-6 lgpx-8
          h2 className={`text-3xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-12 text-center`}Trayectoria Profesionalh2
          
          div className={`relative border-l-2 ${tc.timelineBg} ml-4 mdml-6 space-y-12`}
            
            { Item 1 QA Engineer & Consultor IA (2025 - Actualidad) }
            div className=relative pl-8 mdpl-12
              div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ${theme === 'dark'  'ring-slate-900'  'ring-slate-100'}`}div
              div className=flex flex-col smflex-row smitems-center smjustify-between mb-2
                h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'}`}QA Engineer & Consultor IAh3
                span className=text-sm text-blue-500 font-mono bg-blue-50010 px-2 py-1 rounded2025 - Actualidadspan
              div
              p className={`mb-2 ${tc.text}`}Freelance  Proyectos Propiosp
              p className={`text-sm ${tc.textMuted}`}Desarrollo de soluciones automatizadas, pruebas de software y consultoría estratégica para PYMES. Enfoque en Python y IA.p
            div

            { Item 2 Administrador General (2024) }
            div className=relative pl-8 mdpl-12
              div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-700 ring-4 ${theme === 'dark'  'ring-slate-900'  'ring-slate-100'}`}div
              div className=flex flex-col smflex-row smitems-center smjustify-between mb-2
                h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'}`}Administrador Generalh3
                span className=text-sm text-slate-500 font-mono2024span
              div
              p className={`mb-2 ${tc.text}`}Gimnasio Privadop
              p className={`text-sm ${tc.textMuted}`}Gestión operativa y contable. Optimización de procesos administrativos y manejo de personal.p
            div

            { Item 3 Fundador & Gerente (2017 - 2023) }
            div className=relative pl-8 mdpl-12
              div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-700 ring-4 ${theme === 'dark'  'ring-slate-900'  'ring-slate-100'}`}div
              div className=flex flex-col smflex-row smitems-center smjustify-between mb-2
                h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'}`}Fundador & Gerente (Lotería San Luis)h3
                span className=text-sm text-slate-500 font-mono2017 - 2023span
              div
              p className={`mb-2 ${tc.text}`}Lotería San Luisp
              p className={`text-sm ${tc.textMuted}`}Liderazgo en equipo, coordinación operativa y mejora de procesos internos (la raíz de mi interés en la eficiencia).p
            div

            { Item 4 Soporte Técnico B2B (2021 - 2023) }
            div className=relative pl-8 mdpl-12
              div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-700 ring-4 ${theme === 'dark'  'ring-slate-900'  'ring-slate-100'}`}div
              div className=flex flex-col smflex-row smitems-center smjustify-between mb-2
                h3 className={`text-xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'}`}Soporte Técnico B2Bh3
                span className=text-sm text-slate-500 font-mono2021 - 2023span
              div
              p className={`mb-2 ${tc.text}`}Telmex  Contactump
              p className={`text-sm ${tc.textMuted}`}Resolución de +200 incidencias técnicas mensuales para clientes empresariales. Comunicación efectiva con equipos técnicos.p
            div
            
            { Education Block }
             div className=relative pl-8 mdpl-12 pt-8
               div className={`p-4 rounded-lg border ${theme === 'dark'  'bg-slate-95080 border-slate-700'  'bg-white80 border-slate-300'}`}
                  h4 className={`flex items-center gap-2 ${theme === 'dark'  'text-white'  'text-slate-900'} font-semibold mb-3`}
                    GraduationCap className=text-indigo-500 size={20} Formación Destacada
                  h4
                  ul className={`space-y-2 text-sm ${tc.text}`}
                    li• strongLic. Administración de Empresasstrong - Universidad Tangamangali
                    li• strongQA Engineering Bootcampstrong - Triple Tenli
                  ul
               div
            div
          div
        div
      section

      { --- PORTFOLIO SECTION (NEW) --- }
      section id=portfolio className=relative z-10 py-20 overflow-hidden
        div className=max-w-6xl mx-auto px-4 smpx-6 lgpx-8 relative z-10
          div className=text-center mb-16
            h2 className={`text-3xl mdtext-4xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-4 flex justify-center items-center gap-3`}
                Briefcase className=text-emerald-500
                Portafolio de Clientes y Proyectos
            h2
            p className={`max-w-2xl mx-auto ${tc.text}`}
              Casos de éxito en automatización, testing de calidad y desarrollo de soluciones eficientes.
            p
          div

          { ESPACIO RESERVADO PARA FUTUROS PROYECTOS }
          div className={`p-12 rounded-xl border-2 border-dashed ${theme === 'dark'  'border-slate-700 bg-slate-90050'  'border-slate-300 bg-slate-10050'} text-center`}
            svg className=w-16 h-16 text-slate-500 mx-auto mb-4 fill=none stroke=currentColor viewBox=0 0 24 24 xmlns=httpwww.w3.org2000svg
                path strokeLinecap=round strokeLinejoin=round strokeWidth=2 d=M9 12h6m-3-3v6M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2zpath
            svg
            p className=text-2xl font-semibold text-indigo-500¡Próximamente!p
            p className={`mt-2 ${tc.textMuted}`}Esta sección contendrá mis casos de éxito en consultoría IA y resultados de QAAutomatización.p
          div
        div
      section

      { --- CONTACT SECTION (FORM) --- }
      section id=contact className={`relative z-10 py-20 ${tc.sectionBg2}`}
        div className=max-w-4xl mx-auto px-4 smpx-6 lgpx-8 text-center
          h2 className={`text-3xl mdtext-4xl font-bold ${theme === 'dark'  'text-white'  'text-slate-900'} mb-6`}¿Listo para optimizar tu negocioh2
          p className={`mb-10 max-w-xl mx-auto ${tc.text}`}
            Completa este breve formulario y me pondré en contacto contigo para discutir cómo puedo ayudarte a escalar tu PYME con IA y calidad de software.
          p

          form onSubmit={handleSubmit} className={`p-8 rounded-xl border max-w-lg mx-auto text-left shadow-2xl ${theme === 'dark'  'bg-slate-90090 border-slate-800'  'bg-white90 border-slate-200'}`}
            
            { Mensaje de estado de envío }
            {submitMessage && (
              div className={`p-4 mb-4 text-sm rounded-lg ${submitMessage.includes('éxito')  'bg-green-60020 text-green-400'  'bg-red-60020 text-red-400'}`}
                {submitMessage}
              div
            )}

            { Nombre }
            div className=mb-4
              label htmlFor=name className={`block text-sm font-medium mb-1 ${theme === 'dark'  'text-slate-300'  'text-slate-700'}`}Nombre Completolabel
              input 
                type=text 
                id=name 
                name=name 
                value={formData.name}
                onChange={handleFormChange}
                required
                className={`w-full p-3 rounded-lg focusring-blue-500 focusborder-blue-500 ${tc.inputBg}`} 
                placeholder=Tu nombre o el de tu empresa
              
            div

            { Correo }
            div className=mb-4
              label htmlFor=email className={`block text-sm font-medium mb-1 ${theme === 'dark'  'text-slate-300'  'text-slate-700'}`}Correo Electrónicolabel
              input 
                type=email 
                id=email 
                name=email 
                value={formData.email}
                onChange={handleFormChange}
                required
                className={`w-full p-3 rounded-lg focusring-blue-500 focusborder-blue-500 ${tc.inputBg}`} 
                placeholder=ejemplo@negocio.com
              
            div

            { Teléfono (Ahora Opcional) }
            div className=mb-6
              label htmlFor=phone className={`block text-sm font-medium mb-1 ${theme === 'dark'  'text-slate-300'  'text-slate-700'}`}Teléfono (Opcional)label
              input 
                type=tel 
                id=phone 
                name=phone 
                value={formData.phone}
                onChange={handleFormChange}
                className={`w-full p-3 rounded-lg focusring-blue-500 focusborder-blue-500 ${tc.inputBg}`} 
                placeholder=55 1234 5678 (Para acelerar el contacto)
              
            div
            
            { MensajeProyecto }
            div className=mb-6
              label htmlFor=message className={`block text-sm font-medium mb-1 ${theme === 'dark'  'text-slate-300'  'text-slate-700'}`}Describe tu proyecto o necesidadlabel
              textarea
                id=message 
                name=message 
                rows=4
                value={formData.message}
                onChange={handleFormChange}
                required
                className={`w-full p-3 rounded-lg focusring-blue-500 focusborder-blue-500 resize-none ${tc.inputBg}`} 
                placeholder=Quiero automatizar mi atención al cliente con IA o necesito un QA para mi nueva app...
              
            div


            button 
              type=submit 
              disabled={isSubmitting}
              className=w-full px-8 py-3 rounded-lg bg-indigo-600 hoverbg-indigo-700 text-white font-semibold transition-all shadow-lg shadow-indigo-50030 disabledbg-indigo-400 disabledcursor-not-allowed
            
              {isSubmitting  'Enviando...'  'Daniel, ¡Contáctame!'}
            button
          form

          { Iconos Sociales (LinkedIn y GitHub) }
          div className=mt-10 flex justify-center gap-6
            { LinkedIn }
            a href=httpswww.linkedin.comindansilver9 target=_blank rel=noopener noreferrer 
               className={`transition-colors transform hoverscale-110 ${theme === 'dark'  'text-slate-400 hovertext-blue-400'  'text-slate-600 hovertext-blue-600'}`}
              Linkedin size={28} 
            a
            { GitHub (Usando Code icon como placeholder de GitHub) }
            a href=httpsgithub.comDansilverdj target=_blank rel=noopener noreferrer 
               className={`transition-colors transform hoverscale-110 ${theme === 'dark'  'text-slate-400 hovertext-purple-400'  'text-slate-600 hovertext-purple-600'}`}
              Code size={28} 
            a
          div

          div className={`mt-16 pt-8 border-t ${theme === 'dark'  'border-slate-800 text-slate-600'  'border-slate-200 text-slate-500'} text-sm`}
            p&copy; 2025 J Daniel Silvestre. Desarrollado con React y Tailwind CSS.p
          div
        div
      section
    div
  );
}