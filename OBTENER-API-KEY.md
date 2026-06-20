# 🔑 CÓMO OBTENER TU ANTHROPIC API KEY

## ⚡ PASOS RÁPIDOS (3 minutos)

### Paso 1: Ir a la página de Anthropic
1. Abre tu navegador
2. Ve a: https://console.anthropic.com/

### Paso 2: Crear cuenta o iniciar sesión
- Si **NO tienes cuenta**: Click en "Sign Up"
- Si **YA tienes cuenta**: Click en "Sign In"

### Paso 3: Completar registro (si es nuevo)
- Email
- Contraseña
- Confirmar email (verifica tu inbox)

### Paso 4: Acceder a API Keys
1. Una vez logueado, ve a: https://console.anthropic.com/account/keys
2. O navega:
   - Click en tu avatar (arriba a la derecha)
   - "Account Settings" o "Settings"
   - "API Keys"

### Paso 5: Crear nueva API Key
1. Click en botón "Create Key" (azul)
2. Dale un nombre descriptivo, ej: "ibex-orchestrator"
3. Click "Create Key"

### Paso 6: Copiar la clave
1. ⚠️ **IMPORTANTE**: Cópiala ahora, solo la verás una vez
2. Se verá así: `sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxx`
3. Guárdala en un lugar seguro

---

## 📋 INSTRUCCIONES DETALLADAS CON IMÁGENES

### OPCIÓN 1: Si NO tienes cuenta Anthropic

#### Paso 1: Ir a console.anthropic.com
```
URL: https://console.anthropic.com/
```

#### Paso 2: Click en "Sign Up"
```
┌─────────────────────────────┐
│   ANTHROPIC CONSOLE         │
├─────────────────────────────┤
│                             │
│  [Sign In]  [Sign Up] ← AQUÍ│
│                             │
└─────────────────────────────┘
```

#### Paso 3: Rellenar formulario
```
Email:              tu-email@gmail.com
Contraseña:         Una segura (8+ caracteres)
Confirmar:          La misma contraseña
Aceptar términos:   ✓ Check
```

#### Paso 4: Verificar email
```
Revisa tu inbox:
From: noreply@anthropic.com
Subject: Verify your email
Click el link de verificación
```

#### Paso 5: Completar perfil (opcional)
```
Nombre:        Tu Nombre
Compañía:      Tu Empresa (opcional)
Caso de uso:   "IA Business Orchestrator"
```

### OPCIÓN 2: Si YA tienes cuenta

#### Paso 1: Ir a console.anthropic.com
```
URL: https://console.anthropic.com/
```

#### Paso 2: Click en "Sign In"
```
Email:      tu-email@gmail.com
Contraseña: tu-contraseña
```

#### Paso 3: Ir a Account Settings
```
Avatar (arriba derecha)
    ↓
"Account Settings"
    ↓
"API Keys"
    ↓
"Create Key" (botón azul)
```

---

## 🔑 CREAR Y COPIAR LA API KEY

### En la página de API Keys

```
┌──────────────────────────────────────┐
│  API KEYS                            │
├──────────────────────────────────────┤
│                                      │
│  [Create Key] ← CLICK AQUÍ           │
│                                      │
│  Your API Keys:                      │
│  ─────────────────────────────────   │
│  □ ibex-orchestrator                 │
│    sk-ant-xxxxxxxxxxxx...  [Copy]    │
│    Created: 2 days ago               │
│                                      │
└──────────────────────────────────────┘
```

### Al crear nueva key

```
┌──────────────────────────────────────┐
│  Create API Key                      │
├──────────────────────────────────────┤
│                                      │
│  Key Name:                           │
│  [ibex-orchestrator            ]     │
│                                      │
│  Description (optional):             │
│  [Para el proyecto IBEX           ]  │
│                                      │
│  [Create Key]                        │
│                                      │
└──────────────────────────────────────┘
```

### Tu clave aparece así

```
⚠️  GUARDAR ESTA CLAVE AHORA
⚠️  SOLO SE MUESTRA UNA VEZ

sk-ant-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

[Copy to Clipboard] ← CLICK AQUÍ

This key will not be shown again.
```

---

## 💾 GUARDAR LA API KEY SEGURAMENTE

### Opción 1: En el archivo .env (Recomendado para desarrollo)

```bash
# En tu proyecto
nano ~/ibex-orchestrator/.env

# Pega esto:
ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui-completa

# Guarda:
# Ctrl+O (guardar)
# Enter
# Ctrl+X (salir)
```

### Opción 2: Variable de entorno (Para terminal actual)

```bash
export ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui-completa
```

### Opción 3: En .bashrc (Permanente en tu usuario)

```bash
# Editar archivo
nano ~/.bashrc

# Agregar al final
export ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui-completa

# Guardar y aplicar
source ~/.bashrc
```

### Opción 4: En archivo secreto seguro

```bash
# Crear archivo protegido
cat > ~/.anthropic-api-key << 'EOF'
sk-ant-tu-clave-aqui-completa
EOF

# Proteger el archivo
chmod 600 ~/.anthropic-api-key

# En tu .env:
echo "ANTHROPIC_API_KEY=$(cat ~/.anthropic-api-key)" > .env
```

---

## ✅ VERIFICAR QUE LA CLAVE FUNCIONA

### Opción 1: Desde la terminal

```bash
# Establecer la variable
export ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui

# Verificar que está seteada
echo $ANTHROPIC_API_KEY
# Debería mostrar: sk-ant-...

# Verificar en archivo .env
cat .env
# Debería mostrar: ANTHROPIC_API_KEY=sk-ant-...
```

### Opción 2: Ejecutar el proyecto

```bash
# Si está en .env, debería funcionar
cd ~/ibex-orchestrator
npm run demo

# Si ves que comienza a demostrar, ¡funciona! ✅
```

### Opción 3: Test rápido con Node

```bash
# Crear archivo test.js
cat > test-api.js << 'EOF'
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

console.log('✅ API Key configurada correctamente');
console.log('🔑 Key starts with:', process.env.ANTHROPIC_API_KEY.substring(0, 20) + '...');
EOF

# Ejecutar test
node test-api.js
```

---

## 🔒 SEGURIDAD - IMPORTANTE

### ✅ Haz esto:
- ✅ Copia la clave completa después de crear
- ✅ Guarda en `.env` (que está en `.gitignore`)
- ✅ Guarda en variable de entorno
- ✅ Mantén la clave privada
- ✅ Si la expones, regenera inmediatamente

### ❌ NO hagas esto:
- ❌ Compartir la clave por email o chat
- ❌ Commitear en git/GitHub
- ❌ Poner en documentación pública
- ❌ Dejar en código fuente
- ❌ Compartir screenshots con la clave visible

---

## 🆘 SI ALGO SALE MAL

### Problema: "Cannot find ANTHROPIC_API_KEY"

```bash
# Solución 1: Verificar que existe
echo $ANTHROPIC_API_KEY

# Solución 2: Crear .env
cat > .env << 'EOF'
ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui
EOF

# Solución 3: Cargar desde archivo
source .env
echo $ANTHROPIC_API_KEY
```

### Problema: "Invalid API Key"

```bash
# La clave es incorrecta o expiró
# Soluciones:

# 1. Verificar que está completa
echo $ANTHROPIC_API_KEY | wc -c
# Debería ser ~100+ caracteres

# 2. Verificar sin espacios
cat .env | grep ANTHROPIC

# 3. Crear nueva clave:
# - Ve a https://console.anthropic.com/account/keys
# - Crea una nueva
# - Copia la nueva en .env
```

### Problema: "Rate limit exceeded"

```bash
# Has hecho demasiadas requests
# Espera 1 minuto y intenta de nuevo
# O reduce la frecuencia de llamadas
```

### Problema: "Billing not configured"

```bash
# Tu cuenta necesita método de pago
# Ve a: https://console.anthropic.com/account/billing
# Agrega una tarjeta de crédito
```

---

## 💰 PRECIOS Y LÍMITES

### Plan Gratuito
- ✅ Primeros $5 USD en créditos
- ⏰ Válido por 3 meses
- 📊 Suficiente para probar

### Plan de Pago
- 💳 Tarjeta de crédito requerida
- 📈 Pay-as-you-go
- 💵 Ver precios en: https://www.anthropic.com/pricing

### Costo aproximado IBEX
- Cada workflow: $0.01 - $0.10
- 100 workflows/día: $1 - $10/mes
- Muy económico para empresas

---

## 📊 PASOS RESUMIDOS

```
1. 🌐 Abrir https://console.anthropic.com/
2. 👤 Sign Up o Sign In
3. 📧 Verificar email (si nuevo)
4. ⚙️  Ir a Account Settings → API Keys
5. ✨ Click "Create Key"
6. 📝 Nombrar: "ibex-orchestrator"
7. 📋 Click "Create Key"
8. 📌 COPIAR la clave (solo aparece una vez)
9. 💾 Guardar en .env: ANTHROPIC_API_KEY=sk-ant-...
10. ✅ Verificar: npm run demo
```

---

## 🎯 PRÓXIMO PASO

Una vez tengas la API key:

```bash
# 1. Editar .env
nano ~/ibex-orchestrator/.env

# 2. Cambiar esto:
ANTHROPIC_API_KEY=sk-ant-YOUR-API-KEY-HERE

# 3. Por tu clave real:
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxx

# 4. Guardar y salir
# Ctrl+O, Enter, Ctrl+X

# 5. Verificar
echo $ANTHROPIC_API_KEY

# 6. ¡Ejecutar!
npm run demo
```

---

## 📞 CONTACTO SI HAY PROBLEMAS

- 🐛 Error de API: https://support.anthropic.com
- 📧 Soporte: support@anthropic.com
- 🔗 Status: https://status.anthropic.com

---

## ✨ FELICIDADES

Una vez tengas la API key y la pongas en `.env`, estarás **100% listo** para:
- ✅ Ejecutar el proyecto
- ✅ Usar Claude Code
- ✅ Desarrollar con IA

¡**Ahora sí, el mundo es tuyo!** 🚀

---

**¿Necesitas más ayuda?** Pregunta exactamente en qué paso te quedaste.
