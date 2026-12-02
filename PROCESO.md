# PROCESO — cómo se cambia el sitio

> Léelo completo antes de tocar nada. Si una instrucción de otro documento contradice este archivo, gana este.

## Entornos

| Entorno | Rama | URL | Para qué |
|---|---|---|---|
| Producción | `main` | https://citlallihg.com | Solo lo aprobado |
| Staging | `staging` | https://staging.citlallihg.pages.dev | Todo lo que hay que revisar |

Cada push publica automáticamente en su entorno. Hugo construye `public/` y eso es lo único que se despliega.

## Reglas inviolables

1. **Producción no se toca** hasta que la revisión en staging esté aprobada de forma explícita.
2. **Sin push directo a `main`.** Todo nace en una rama (`feat/*`, `fix/*`, `docs/*`) que sale de `staging`.
3. **Un bloque de trabajo = un PR.** Se fusiona a `staging`, se revisa en la URL y solo después a `main`.
4. **Español e inglés siempre juntos.** Si cambia un texto en `index.html`, cambia también en `en/index.html`.
5. **Nada de secretos** ni artefactos de build en git. `public/` es salida generada por Hugo: no se edita ni se versiona.
6. **Accesibilidad WCAG 2.2 AA**: controles reales (`a`, `button`, `input`), foco visible, texto alternativo, sin depender del color.
7. **Si tocas `assets/css/main.css`**, el `integrity` se recalcula al construir. Nunca lo edites a mano.
8. **Staging no es producción.** Un preview puede quedar roto sin drama; el dominio público, nunca.
9. **Toda pieza se publica en español e inglés.** Se emparejan por `translationKey` y el par pasa `node scripts/check-traduccion.mjs` antes de llegar a producción.

## Flujo por bloque

| Fase | Dónde vive | Qué se produce | Criterio para avanzar |
|---|---|---|---|
| 0 · Brief | `docs/brief.md` | Qué cambia, para quién y por qué | Citlalli lo valida |
| 1 · Concepto | `docs/concepto.md` | Propuesta, referencias, riesgos, qué se descarta | Citlalli elige dirección |
| 2 · Implementación | rama `feat/*` | Cambios en `content/`, `layouts/` o `assets/` | Se ve en staging |
| 3 · Revisión | URL de staging | Comentarios y ajustes | Checklist en verde y aprobación |
| 4 · Producción | `main` | Sitio publicado | Deploy en verde y verificación en vivo |

## Checklist de revisión en staging

- [ ] Se ve bien en móvil (375 px) y escritorio
- [ ] Español e inglés dicen lo mismo y no hay texto sin traducir
- [ ] No aparece el correo personal; el contacto sigue siendo `hola@citlallihg.com`
- [ ] La página 404 sigue funcionando
- [ ] Los enlaces y el botón "Copiar correo" funcionan
- [ ] El CSS carga y el `integrity` es válido (lo genera Hugo)
- [ ] Nada se rompe sin JavaScript
- [ ] Los cambios están en `content/`, `layouts/`, `assets/` o `i18n/`, y en los documentos de proceso
- [ ] El par ES/EN pasa `node scripts/check-traduccion.mjs`
- [ ] Revisado contra `docs/diseno/reglas-visuales.md` (escala, pesos, espaciado, un solo acento)

## Cómo se revisa

1. Se publica en `https://staging.citlallihg.pages.dev`.
2. Citlalli abre la URL y deja comentarios en el chat o en el PR: qué cambiar, qué sobra, qué falta.
3. Cada ronda se implementa en la misma rama; el preview se actualiza solo.
4. Cuando el checklist está en verde y Citlalli lo aprueba, se fusiona a `main`.

## Comandos

```powershell
# construir y revisar en local
hugo server

# preparar una rama de trabajo desde staging
git switch staging
git pull
git switch -c feat/mi-cambio

# publicar a mano (opcional; Actions ya lo hace)
hugo --minify --gc
npx wrangler@latest pages deploy public --project-name citlallihg --branch staging

# pasar a producción tras la aprobación
git switch main
git merge --no-ff staging
git push origin main
```
