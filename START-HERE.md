# 🚀 CLAUDE CODE - PASOS PARA EMPEZAR AHORA

## ⚡ TL;DR (Si solo quieres empezar ya)

```bash
# 1. Copiar proyecto
cp -r /home/claude/ibex-orchestrator ~/mi-proyecto
cd ~/mi-proyecto

# 2. Instalar dependencias
npm install

# 3. Configurar API key
echo "ANTHROPIC_API_KEY=sk-ant-TU-API-KEY-AQUI" > .env

# 4. Instalar Claude Code (si no lo tienes)
npm install -g @anthropic-ai/claude-code

# 5. ¡INICIA CLAUDE CODE!
claude-code
```

**¡Eso es todo!** Claude Code te dirá "Hola" y podrás empezar a trabajar.

---

## 📋 PASOS DETALLADOS

### PASO 1: Preparar el Proyecto (5 minutos)

#### Opción A: Si quieres trabajar en tu home
```bash
# Copiar el proyecto
cp -r /home/claude/ibex-orchestrator ~/ibex-orchestrator
cd ~/ibex-orchestrator

# Verificar estructura
ls -la
```

#### Opción B: Si quieres trabajar en otro lugar
```bash
# Copiar a tu ubicación preferida
cp -r /home/claude/ibex-orchestrator ~/Proyectos/ibex
cd ~/Proyectos/ibex

# Verificar
pwd  # Debería mostrar la ruta correcta
ls   # Debería ver: src/, package.json, README.md, etc.
```

### PASO 2: Instalar Dependencias (3 minutos)

```bash
# Asegúrate de estar en el directorio del proyecto
cd ~/ibex-orchestrator  # o tu ruta

# Instalar todas las dependencias
npm install

# Esto debería tomar 1-2 minutos
# Verás: "added XXX packages"
```

### PASO 3: Configurar API Key (2 minutos)

#### Opción A: Variable de entorno (Rápido)
```bash
# En tu terminal actual
export ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
```

#### Opción B: Archivo .env (Persistente)
```bash
# Crear archivo .env
cat > .env << 'EOF'
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
LOG_LEVEL=info
NODE_ENV=development
EOF

# Verificar que se creó
cat .env
```

#### Opción C: Desde .env.example
```bash
# Copiar el ejemplo
cp .env.example .env

# Editar con tu editor favorito
nano .env
# Cambiar ANTHROPIC_API_KEY por tu clave real
# Guardar (Ctrl+O, Enter, Ctrl+X)
```

### PASO 4: Verificar Instalación (2 minutos)

```bash
# Verificar Node.js
node --version  # Debería ser 18+

# Verificar npm
npm --version   # Debería ser 8+

# Verificar proyecto
npm run build   # Debería compilar sin errores

# Verificar demo
npm run demo    # Debería ver demostraciones de cada motor
```

### PASO 5: Instalar Claude Code (1 minuto)

```bash
# Instalar globalmente
npm install -g @anthropic-ai/claude-code

# Verificar instalación
claude-code --version

# Debería mostrar: claude-code version X.X.X
```

### PASO 6: ¡INICIA CLAUDE CODE! (2 segundos)

```bash
# Asegúrate de estar en el directorio del proyecto
cd ~/ibex-orchestrator

# ¡COMIENZA!
claude-code

# Verás algo como:
# ====================================
# 🤖 Claude Code v1.0.0
# ====================================
# 
# Hola Armando, ¿qué quieres hacer hoy?
# 
# 💡 Puedes:
#   • Preguntar sobre el código
#   • Pedir mejoras
#   • Crear nuevas features
#   • Ver la estructura del proyecto
# 
# ¿Qué tarea tienes en mente?
```

---

## 💬 TUS PRIMEROS 5 COMANDOS

Una vez que Claude Code esté corriendo:

### Comando 1: Explorar el proyecto
```
Claude: "Muéstrame la estructura del proyecto"

Claude Code responde:
  📁 IBEX AI Business Orchestrator
  ├── 🔥 src/engines/leadPrioritization.ts
  ├── 📝 src/engines/contentGeneration.ts
  ├── 📊 src/engines/businessIntelligence.ts
  ├── 🎯 src/engines/opportunityDetection.ts
  ├── 🎛 src/core/orchestrator.ts
  └── ... (más archivos)
```

### Comando 2: Entender un motor
```
Claude: "Explícame cómo funciona el Lead Prioritization Engine"

Claude Code responde:
  El Lead Prioritization Engine:
  1. Recibe una lista de leads
  2. Calcula scoring basado en 5 factores
  3. Clasifica: Hot, Warm, Cold
  4. Retorna: LeadScore[] ordenado
  
  Factores de scoring:
  - Recencia: 30%
  - Frecuencia: 25%
  - Engagement: 25%
  - Diversidad: 10%
  - Tiempo a conversión: 10%
```

### Comando 3: Crear tests
```
Claude: "Crea tests unitarios para el Lead Prioritization Engine"

Claude Code responde:
  Entendido. Voy a:
  1. Crear src/tests/leadPrioritization.test.ts
  2. Escribir 10+ casos de prueba
  3. Verificar coverage
  4. Ejecutar tests
  
  ✓ Tests creados
  ✓ 12 tests pasando
  ✓ Coverage: 95%
```

### Comando 4: Mejorar código
```
Claude: "Mejora el sistema de logging con más niveles de detalle"

Claude Code responde:
  Voy a mejorar src/utils/logger.ts:
  1. Agregar niveles: trace, debug, info, warn, error, fatal
  2. Agregar contexto automático (timestamp, file, line)
  3. Agregar colores para consola
  4. Agregar filtros por nivel
  
  ✓ Logger mejorado
  ✓ Tests actualizados
  ✓ Documentación agregada
```

### Comando 5: Nueva feature
```
Claude: "Añade soporte para exportar reportes a PDF"

Claude Code responde:
  Voy a implementar:
  1. Nueva librería pdfkit
  2. Nuevo archivo src/utils/pdfGenerator.ts
  3. Método exportToPDF en BusinessIntelligenceEngine
  4. Tests para la nueva funcionalidad
  
  ✓ Implementado
  ✓ Tests pasando
  ✓ Documentación actualizada
```

---

## 🎯 TAREAS RECOMENDADAS EN ORDEN

### Sesión 1: Entendimiento (30 minutos)
```
1. "Explícame la arquitectura del proyecto"
2. "¿Cuáles son los tipos TypeScript principales?"
3. "Muéstrame cómo funciona el orquestador"
4. "¿Cuáles son los casos de uso del proyecto?"
```

### Sesión 2: Testing (45 minutos)
```
1. "Crea tests unitarios para cada engine"
2. "Crea tests de integración para el orchestrator"
3. "¿Cuál es el coverage actual?"
4. "Mejora el coverage a 90%+"
```

### Sesión 3: Mejoras (1 hora)
```
1. "Mejora el sistema de logging"
2. "Añade validación de entrada con Joi"
3. "Implementa caché para resultados"
4. "Optimiza las llamadas a Claude API"
```

### Sesión 4: Nuevas Features (2 horas)
```
1. "Crea una REST API con Express"
2. "Añade autenticación con JWT"
3. "Implementa rate limiting"
4. "Crea documentación Swagger"
```

### Sesión 5: Persistencia (2-3 horas)
```
1. "Implementa PostgreSQL con Prisma"
2. "Crea migrations para leads y contenido"
3. "Persiste resultados automáticamente"
4. "Implementa búsqueda y filtrado"
```

### Sesión 6: Frontend (3-4 horas)
```
1. "Crea un dashboard React"
2. "Implementa tabla de leads con filtros"
3. "Crea galería de contenido"
4. "Implementa gráficos para reportes"
```

---

## ⚡ ATAJOS Y TIPS

### Durante la sesión de Claude Code

```bash
# En cualquier momento puedes:

# Ver archivos creados
ls -la

# Compilar el proyecto
npm run build

# Ejecutar tests
npm test

# Ejecutar demo
npm run demo

# Ver cambios en git
git diff

# Salir de Claude Code
exit
# O presiona Ctrl+C
```

### Después de la sesión

```bash
# Guardar cambios
git add .
git commit -m "Cambios realizados con Claude Code: descripción"

# Crear rama para features
git checkout -b feature/nombre-del-feature

# Ver diferencias
git log --oneline

# Revertir si necesitas
git revert HEAD
```

---

## 🐛 SI ALGO SALE MAL

### Error: "API Key not found"
```bash
# Solución 1: Variable de entorno
export ANTHROPIC_API_KEY=sk-ant-your-key

# Solución 2: Archivo .env
echo "ANTHROPIC_API_KEY=sk-ant-your-key" > .env

# Solución 3: Verificar
echo $ANTHROPIC_API_KEY
cat .env
```

### Error: "Cannot find module"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "TypeScript compilation error"
```bash
# Compilar para ver detalles
npm run build

# Verificar tsconfig.json
cat tsconfig.json

# Regenerar tipos
npm run build -- --forceExit
```

### Claude Code no responde
```bash
# Salir
Ctrl+C

# Reiniciar
cd ~/ibex-orchestrator
claude-code
```

---

## 📊 FLUJO TÍPICO DE UNA SESIÓN

```
1. INICIAR
   └─ claude-code

2. EXPLICAR TAREA
   └─ "Quiero [hacer algo específico] porque [razón]"

3. CLAUDE PROPONE SOLUCIÓN
   └─ Lee la propuesta

4. CONFIRMAR
   └─ "Sí, implementa eso"
   └─ O: "No, mejor así..."

5. IMPLEMENTACIÓN
   └─ Claude Code hace los cambios

6. REVISAR
   └─ Ver qué cambió: git diff
   └─ Leer el código nuevo

7. PROBAR
   └─ npm test
   └─ npm run demo

8. ITERAR
   └─ "Mejora esto..."
   └─ O: "Ahora, añade..."

9. GUARDAR
   └─ git add .
   └─ git commit -m "descripción"

10. SIGUIENTES PASOS
    └─ Siguiente tarea
```

---

## 🎓 EJEMPLOS REALES

### Ejemplo: Crear Tests en 5 minutos

```bash
$ cd ~/ibex-orchestrator
$ claude-code

> "Crea tests unitarios para el Lead Prioritization Engine"

Claude Code:
  ✓ Analizando leadPrioritization.ts...
  ✓ Creando src/__tests__/leadPrioritization.test.ts...
  ✓ Escribiendo 15 test cases...
  ✓ Ejecutando tests...
  
  ✓ 15 tests pasando
  ✓ Coverage: 92%
  
  Archivos creados:
  - src/__tests__/leadPrioritization.test.ts
  
  Quieres que continue con otros engines?
  
> "Sí, haz lo mismo para contentGeneration"

Claude Code:
  ✓ 12 tests para contentGeneration
  ✓ 10 tests para businessIntelligence
  ✓ 8 tests para opportunityDetection
  
  Total: 45 tests
  Coverage total: 88%
```

### Ejemplo: Mejorar Código en 10 minutos

```bash
$ claude-code

> "El logger debería tener más información de contexto"

Claude Code:
  Mejorando src/utils/logger.ts...
  
  Cambios:
  - Añadido: timestamp, file, line number
  - Añadido: colores para consola
  - Añadido: niveles trace y fatal
  - Mejorado: formato JSON para logs
  
  ✓ Tests actualizados
  ✓ Documentación mejorada
  ✓ 0 breaking changes
  
  ¿Quieres que añada filtros por nivel?

> "Sí, también quiero guardar logs en archivo"

Claude Code:
  ✓ Implementado filtrado
  ✓ Implementado archivo de logs
  ✓ Log rotation automático
  ✓ Tests pasando
```

---

## ✅ CHECKLIST PARA HOY

- [ ] Copié el proyecto a ~/ibex-orchestrator
- [ ] Instalé dependencias (npm install)
- [ ] Configuré ANTHROPIC_API_KEY en .env
- [ ] Instalé Claude Code globalmente
- [ ] Ejecuté npm run demo (funciona)
- [ ] Inicié claude-code
- [ ] Exploré la estructura del proyecto
- [ ] Ejecuté al menos 1 comando en Claude Code
- [ ] Creé/mejoré algo
- [ ] Guardé los cambios con git commit

---

## 🚀 PRÓXIMAS SESIONES

### Mañana:
- Crear tests unitarios
- Mejorar logging
- Documentación

### Esta semana:
- API REST con Express
- Autenticación JWT
- Base de datos PostgreSQL

### Próximas 2 semanas:
- Dashboard React
- Gráficos y tablas
- MCPs integration

### Próximo mes:
- Production deployment
- Performance optimization
- Advanced features

---

## 📞 PREGUNTAS FRECUENTES

**P: ¿Puedo usar Claude Code en Windows?**
A: Sí, igual que en Mac/Linux. Solo usa PowerShell o WSL.

**P: ¿Necesito tener Git instalado?**
A: Recomendado, pero no obligatorio.

**P: ¿Puedo volver atrás si Claude Code hace algo mal?**
A: Sí: `git revert HEAD` o `git reset --hard`

**P: ¿Cuánto tarda una sesión típica?**
A: 30 min a 2 horas dependiendo de la complejidad.

**P: ¿Puedo trabajar en paralelo con mis cambios manuales?**
A: Sí, pero mejor hacer commits entre cambios.

---

## 🎉 ¡AHORA MISMO!

**Abre tu terminal y corre estos comandos:**

```bash
# 1. Navega al proyecto
cd ~/ibex-orchestrator

# 2. Verifica dependencias
npm install

# 3. Configura API key
export ANTHROPIC_API_KEY=sk-ant-YOUR-KEY-HERE

# 4. ¡Inicia Claude Code!
claude-code

# 5. En Claude Code, escribe:
# "Muéstrame la estructura del proyecto"
```

**¡Eso es! Ahora estás trabajando con Claude Code.** 🚀

---

**Última actualización:** Junio 2024
**Versión:** 1.0
**Estado:** Ready to go! 🎯
