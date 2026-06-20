# 🔑 API KEY - GUÍA VISUAL RÁPIDA

## 📱 VER EN TU NAVEGADOR AHORA MISMO

### PASO 1: Abre este link en tu navegador

```
https://console.anthropic.com/
```

**O copiar exactamente:**
```
console.anthropic.com
```

---

### PASO 2: Verás esta pantalla

```
┌────────────────────────────────────────────┐
│                                            │
│        ANTHROPIC CONSOLE                   │
│                                            │
│  Welcome to Claude                         │
│                                            │
│  [Sign Up]        [Sign In]                │
│                                            │
└────────────────────────────────────────────┘
```

**Si ya tienes cuenta:** Click [Sign In]  
**Si es nuevo:** Click [Sign Up]

---

### PASO 3A: SI HACES SIGN UP (Nueva cuenta)

```
┌────────────────────────────────┐
│  Create Account                │
├────────────────────────────────┤
│                                │
│  Email                         │
│  [tu-email@gmail.com      ]    │
│                                │
│  Password                      │
│  [••••••••••••••          ]    │
│                                │
│  Confirm Password              │
│  [••••••••••••••          ]    │
│                                │
│  ☑ I agree to terms            │
│                                │
│          [Sign Up]             │
│                                │
└────────────────────────────────┘
```

Espera verificación de email (2-3 minutos)

---

### PASO 3B: SI HACES SIGN IN (Ya tienes cuenta)

```
┌────────────────────────────────┐
│  Sign In                       │
├────────────────────────────────┤
│                                │
│  Email                         │
│  [tu-email@gmail.com      ]    │
│                                │
│  Password                      │
│  [••••••••••••••          ]    │
│                                │
│          [Sign In]             │
│                                │
└────────────────────────────────┘
```

---

### PASO 4: Ir a API Keys

Después de iniciar sesión, verás algo así:

```
┌────────────────────────────────┐
│ 👤 Nombre de Usuario     ▼     │ ← Click aquí
└────────────────────────────────┘

Se abre un menú:
├─ Account Settings
├─ Billing
├─ API Keys         ← CLICK AQUÍ
└─ Logout
```

**O abre directamente:**
```
https://console.anthropic.com/account/keys
```

---

### PASO 5: Crear API Key

Verás una pantalla así:

```
┌──────────────────────────────────┐
│  API KEYS                        │
├──────────────────────────────────┤
│                                  │
│           [+ Create Key]  ← AQUÍ │
│                                  │
│  Your API Keys:                  │
│  ──────────────────────────────  │
│  (No keys yet - if new)          │
│                                  │
└──────────────────────────────────┘
```

Click el botón **[+ Create Key]** (azul)

---

### PASO 6: Ponerle nombre

```
┌──────────────────────────────────┐
│  Create API Key                  │
├──────────────────────────────────┤
│                                  │
│  Key Name:                       │
│  [ibex-orchestrator         ]    │
│                                  │
│  Description (optional):         │
│  [Para el proyecto IBEX       ]  │
│                                  │
│           [Create Key]           │
│                                  │
└──────────────────────────────────┘
```

Nombre: `ibex-orchestrator`

Click **[Create Key]**

---

### PASO 7: ⚠️ COPIAR INMEDIATAMENTE

Se muestra tu clave **SOLO UNA VEZ**:

```
┌──────────────────────────────────────┐
│  ✅ API Key Created Successfully     │
├──────────────────────────────────────┤
│                                      │
│  ⚠️  Keep this safe - shown once    │
│                                      │
│  sk-ant-                            │
│  xxxxxxxxxxxxxxxxxxx...             │
│  (unmasked full key)                │
│                                      │
│  [Copy to Clipboard]     [Done]     │
│                                      │
│  ⚠️  This key won't be shown again. │
│      If lost, create a new one.     │
│                                      │
└──────────────────────────────────────┘
```

**⚠️ IMPORTANTE:**
1. Click **[Copy to Clipboard]**
2. La clave se copió al portapapeles
3. **PÉGALA INMEDIATAMENTE** en .env

---

## 📋 PEGAR LA CLAVE EN .env

### Abre terminal y ejecuta:

```bash
# Navega a tu proyecto
cd ~/ibex-orchestrator

# Abre el archivo .env
nano .env
```

### Verás algo así:

```
ANTHROPIC_API_KEY=sk-ant-YOUR-API-KEY-HERE
LOG_LEVEL=info
NODE_ENV=development
```

### Reemplaza la primera línea:

```
ANTES:
ANTHROPIC_API_KEY=sk-ant-YOUR-API-KEY-HERE

DESPUÉS (pega tu clave):
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Guarda el archivo:

```
Ctrl+O          (presiona)
Enter           (presiona)
Ctrl+X          (presiona)
```

---

## ✅ VERIFICAR QUE FUNCIONA

### En la terminal ejecuta:

```bash
# Ver que la clave está guardada
cat .env | grep ANTHROPIC_API_KEY

# Debería mostrar:
# ANTHROPIC_API_KEY=sk-ant-...

# Luego ejecuta:
npm run demo

# Debería ver:
# ✓ Lead Prioritization
# ✓ Content Generation  
# ✓ Business Intelligence
# ✓ Opportunity Detection
```

---

## 🎯 CHECKLIST VISUAL

```
¿Abriste https://console.anthropic.com/?
[ ] No        [ ] Sí ✓

¿Te registraste o iniciaste sesión?
[ ] No        [ ] Sí ✓

¿Fuiste a API Keys?
[ ] No        [ ] Sí ✓

¿Creaste una nueva Key?
[ ] No        [ ] Sí ✓

¿Copiaste la clave?
[ ] No        [ ] Sí ✓

¿La pegaste en .env?
[ ] No        [ ] Sí ✓

¿Ejecutaste npm run demo?
[ ] No        [ ] Sí ✓
```

---

## 🚨 SOLUCIÓN RÁPIDA DE PROBLEMAS

### "No veo la clave"
→ Recrea una nueva

### "La clave no funciona"
→ Verifica que esté completa (sin espacios)

### "npm run demo falla"
→ Verifica que .env tiene la clave

### "Error de permisos"
→ Asegúrate de estar en ~/ibex-orchestrator

---

## ⚡ LÍNEA FINAL

**Después de hacer esto:**

```bash
# 1. Tienes .env con tu API key
# 2. Ejecutas:
npm run demo

# 3. ¡Debería funcionar!
# Si funciona: LISTO
# Si no: Revisa que la clave está correcta en .env
```

---

## 🎬 SIGUIENTE PASO

Una vez funcione npm run demo:

```bash
# Inicia Claude Code
claude-code

# O si no lo instalaste:
npm install -g @anthropic-ai/claude-code
claude-code
```

---

**¿Está claro?** Abre la consola ahora:
👉 https://console.anthropic.com/

¡**Vamos!** 🚀
