# IBEX AI Business Orchestrator

Sistema de automatización empresarial con IA construido sobre Claude de Anthropic. Coordina cuatro motores especializados para priorizar leads, generar contenido, producir reportes de inteligencia de negocios y detectar oportunidades de venta.

---

## Propósito

Las empresas manejan cientos de leads, crean contenido manualmente y toman decisiones comerciales con información incompleta. IBEX resuelve los tres problemas en un solo pipeline:

1. **Elimina el ruido** — clasifica tus leads por temperatura real (hot/warm/cold) con un modelo de scoring de 5 factores, sin depender de intuición.
2. **Genera contenido personalizado** — produce emails, posts, pitches y follow-ups adaptados al perfil de cada lead usando Claude.
3. **Convierte datos en decisiones** — analiza métricas del período y genera recomendaciones accionables con IA.
4. **Encuentra dinero dejado sobre la mesa** — detecta oportunidades de upsell, cross-sell, reactivación y referidos que se escapan en el día a día.

---

## Motores

| Motor | Descripción | Requiere API |
|---|---|---|
| `LeadPrioritizationEngine` | Scoring 0–100 con pesos por recencia, frecuencia, engagement, diversidad y velocidad de conversión | No |
| `ContentGenerationEngine` | Genera email, social post, blog article, sales pitch o follow-up con tono configurable | Sí |
| `BusinessIntelligenceEngine` | Calcula métricas del período y genera reporte con insights y recomendaciones | Sí |
| `OpportunityDetectionEngine` | Detecta upsell, cross-sell, reactivación, referidos y expansión; enriquecimiento opcional con IA | Sí (enrich) |

---

## Requisitos

- Node.js 18+
- npm 8+
- API Key de Anthropic ([obtener aquí](https://console.anthropic.com/))

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/atapia9/ibex-orchestrator.git
cd ibex-orchestrator

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env y agregar tu ANTHROPIC_API_KEY

# 4. Compilar
npm run build
```

---

## Uso rápido

### Demo interactivo

```bash
npm run demo
```

Ejecuta los 4 motores con datos de ejemplo. El motor de leads funciona sin API key; los demás requieren `ANTHROPIC_API_KEY` en `.env`.

### Pipeline completo

```typescript
import { IBEXOrchestrator } from './src';

const orchestrator = new IBEXOrchestrator({
  anthropicApiKey: process.env.ANTHROPIC_API_KEY!,
});

const result = await orchestrator.runFullPipeline(leads, 'Junio 2026');

console.log(result.leadScores);      // leads ordenados por score
console.log(result.opportunities);   // oportunidades detectadas
console.log(result.businessReport);  // reporte con insights y recomendaciones
```

### Solo scoring de leads (sin API)

```typescript
const scores = orchestrator.scoreLeads(leads);
// Retorna LeadScore[] ordenado de mayor a menor score
```

### Generar contenido

```typescript
const content = await orchestrator.generateContent([
  {
    type: 'email',
    tone: 'professional',
    targetAudience: 'Directores de tecnología en empresas medianas',
    keyPoints: ['ROI del 40% en 3 meses', 'Implementación en 2 semanas'],
    leadContext: leads[0],
  },
]);
```

### Detectar oportunidades

```typescript
// Sin enriquecimiento IA (rápido)
const opps = await orchestrator.detectOpportunities(leads);

// Con enriquecimiento IA (acciones más específicas)
const oppsEnriched = await orchestrator.detectOpportunities(leads, true);
```

---

## Estructura del proyecto

```
ibex-orchestrator/
├── src/
│   ├── types/
│   │   └── index.ts                 — Tipos TypeScript de todo el sistema
│   ├── utils/
│   │   ├── logger.ts                — Logger con colores, niveles y contexto
│   │   └── helpers.ts               — Utilidades (uuid, fechas, formato)
│   ├── engines/
│   │   ├── leadPrioritization.ts    — Scoring de leads (sin API)
│   │   ├── contentGeneration.ts     — Generación de contenido con Claude
│   │   ├── businessIntelligence.ts  — Métricas y reportes con IA
│   │   └── opportunityDetection.ts  — Detección de oportunidades
│   ├── core/
│   │   └── orchestrator.ts          — Coordinador central (IBEXOrchestrator)
│   ├── demo.ts                      — Demo interactivo con datos de ejemplo
│   └── index.ts                     — Entry point y exports públicos
├── .env.example                     — Plantilla de variables de entorno
├── tsconfig.json
└── package.json
```

---

## Scripts disponibles

```bash
npm run build          # Compila TypeScript a dist/
npm run dev            # Ejecuta src/index.ts directamente con ts-node
npm run demo           # Demo interactivo con los 4 motores
npm test               # Ejecuta suite de tests con Jest
npm run test:coverage  # Tests con reporte de cobertura
npm run build:watch    # Compilación en modo watch
```

---

## Tests

```bash
npm test
# 22 tests · 2 suites · LeadPrioritization + OpportunityDetection
```

Los tests del motor de leads y oportunidades corren sin API key. Para agregar tests a los motores de contenido e inteligencia de negocios se recomienda mockear el cliente de Anthropic.

---

## Variables de entorno

| Variable | Descripción | Default |
|---|---|---|
| `ANTHROPIC_API_KEY` | API key de Anthropic (requerida para motores IA) | — |
| `LOG_LEVEL` | Nivel de logging: `debug`, `info`, `warn`, `error` | `info` |
| `NODE_ENV` | Entorno de ejecución | `development` |

---

## Modelo de scoring de leads

El `LeadPrioritizationEngine` calcula un score de 0–100 con estos factores:

| Factor | Peso | Descripción |
|---|---|---|
| Recencia | 30% | Días desde el último contacto (0 días = 100, 90 días = 0) |
| Frecuencia | 25% | Contactos en los últimos 90 días (10+ = 100) |
| Engagement | 25% | Score de engagement del lead (campo directo 0–100) |
| Diversidad | 10% | Número de productos de interés (5+ = 100) |
| Velocidad de conversión | 10% | Días históricos hasta cierre (0 días = 100, 180 días = 0) |

**Clasificación:**
- 🔥 **Hot** — score ≥ 70: contacto prioritario en 24 horas
- 🌤️ **Warm** — score 40–69: nutrir y mejorar el factor más débil
- ❄️ **Cold** — score < 40: campaña de drip y reevaluar en 30 días

---

## Roadmap

- [ ] REST API con Express
- [ ] Autenticación JWT
- [ ] Persistencia con PostgreSQL + Prisma
- [ ] Dashboard React con gráficos
- [ ] Rate limiting y caché de resultados
- [ ] Documentación Swagger
- [ ] Deploy en producción

---

## Licencia

MIT
