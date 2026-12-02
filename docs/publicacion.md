# Publicación del sitio nuevo a producción

Guía para un agente que retome el proceso. **Publicado el 2 de diciembre de 2026.** El sitio nuevo está en https://citlallihg.com y staging sigue disponible para revisión. Esta guía se conserva para futuras publicaciones y para el rollback.

## Contexto

| Dato | Valor |
| --- | --- |
| Repositorio | `citlalli-hg/citlallihg-site` (público) |
| Sitio nuevo | `staging` → https://staging.citlallihg.pages.dev |
| Producción | `main` → https://citlallihg.com (sitio nuevo, publicado el 2 de diciembre de 2026) |
| Despliegue | Cloudflare Pages, proyecto `citlallihg`, cuenta `b2c8ce1106f1b5c3b35488e97bbcabb1` |
| Hugo | 0.170.1 (lo instala el workflow) |
| Checks obligatorios | `check` (traducciones) y `revisar` (build + vista previa) |
| Sistema de diseño | `docs/diseno/DESIGN.md`, versión 3.0.0 |

`main` está protegida: exige pull request y los dos checks en verde, y bloquea force push y borrado. El despliegue solo publica commits que vienen de un PR fusionado; un push directo falla la comprobación y no publica.

## Requisitos

- `gh` autenticado como `citlalli-hg` con permiso de escritura en el repositorio.
- Secretos ya configurados en GitHub: `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`.
- No hace falta token de Cloudflare local: el workflow despliega.

Comprobación rápida:

```powershell
gh auth status
gh secret list -R citlalli-hg/citlallihg-site
```

## Antes de publicar

1. Confirmar que `staging` está limpio y sincronizado:

```powershell
cd C:\dev\citlallihg-site
git fetch origin
git status
git log --oneline origin/main..origin/staging
```

2. Confirmar que no hay PR abierto hacia `main`:

```powershell
gh pr list -R citlalli-hg/citlallihg-site --base main --state open
```

3. Revisar staging una última vez:

- https://staging.citlallihg.pages.dev
- https://staging.citlallihg.pages.dev/escritos/
- https://staging.citlallihg.pages.dev/casos/
- Un artículo con imágenes: comprobar el visor a pantalla completa.

## Procedimiento

### 1. Abrir el PR de release

```powershell
gh pr create -R citlalli-hg/citlallihg-site --base main --head staging `
  --title "release: publicar el sitio nuevo" `
  --body "Publica en citlallihg.com el sitio reconstruido: dos idiomas, casos, sistema de diseño, marca oficial y visor de imágenes."
```

Anotar el número de PR.

### 2. Esperar los checks

```powershell
gh pr checks <N> -R citlalli-hg/citlallihg-site --watch
```

Deben pasar `check` y `revisar`. `revisar` publica una vista previa en `https://pr-<N>.citlallihg.pages.dev` y comenta la URL en el PR.

No fusionar si alguno falla. Si falla:

```powershell
gh run list -R citlalli-hg/citlallihg-site --limit 5
gh run view <RUN_ID> -R citlalli-hg/citlallihg-site --log
```

### 3. Fusionar el PR

```powershell
gh pr merge <N> -R citlalli-hg/citlallihg-site --merge
```

No uses `--delete-branch`: `staging` debe seguir existiendo.

El merge dispara **Publicar el sitio** sobre `main`. Ese workflow:

1. Verifica que el commit venga de un PR fusionado.
2. Ejecuta `node scripts/check-traduccion.mjs`.
3. Construye con `hugo --environment production`.
4. Ejecuta `node scripts/check-build.mjs --index`: falla si alguna página sale con `noindex` o con una URL local.
5. Despliega a producción.

### 4. Seguir el despliegue

```powershell
$id = gh run list -R citlalli-hg/citlallihg-site --branch main --limit 1 --json databaseId --jq '.[0].databaseId'
gh run watch $id -R citlalli-hg/citlallihg-site --interval 5
gh run view $id -R citlalli-hg/citlallihg-site --log |
  Select-String "PRs fusionados|Build en orden|Deployment complete"
```

Salida esperada:

```text
PRs fusionados asociados al commit: 1
  Build en orden.
✨ Deployment complete! ... https://citlallihg.com
```

Si el run falla antes de publicar, producción sigue con el sitio anterior. Corrige en una rama, abre PR a `staging`, mergea y repite.

## Verificación posterior

Ejecutar en este orden y anotar el resultado:

```powershell
# 1. Respuesta y tipografía
curl.exe -sSL https://citlallihg.com/ | Select-String "Instrument Sans|Bricolage"

# 2. Robots e indexación
curl.exe -sSL https://citlallihg.com/robots.txt
curl.exe -sSL https://citlallihg.com/sitemap.xml
curl.exe -sSL https://citlallihg.com/ | Select-String "name=robots"

# 3. Rutas clave
foreach ($p in "/", "/en/", "/escritos/", "/casos/", "/sobre-mi/", "/contacto/",
                 "/en/writing/", "/en/work/", "/en/about/", "/en/contact/") {
  "{0,-18} {1}" -f $p, (curl.exe -sS -o NUL -w "%{http_code}" "https://citlallihg.com$p")
}
```

Comprobaciones en navegador:

- [ ] La portada muestra «Diseño con sentido.» en Bricolage y el cuerpo en Instrument Sans 16.
- [ ] `/robots.txt` permite el rastreo y apunta a `https://citlallihg.com/sitemap.xml`.
- [ ] El sitemap incluye `/es/sitemap.xml` y `/en/sitemap.xml` con `hreflang`.
- [ ] Las páginas llevan `index,follow` y canonical a `https://citlallihg.com`.
- [ ] Navegador en inglés entra a `/` y termina en `/en/`; navegador en español entra a `/en/` y termina en `/`.
- [ ] El selector de idioma conserva la preferencia.
- [ ] Un artículo con infografías abre el visor, navega con flechas, cierra con `Escape` y devuelve el foco.
- [ ] `/escritos/` filtra por tema y busca por texto; los chips tienen el texto centrado.
- [ ] Favicon y `apple-touch-icon` responden 200.
- [ ] El correo del pie es `hola@citlallihg.com`.

## Si algo sale mal

**Rollback inmediato en Cloudflare:**

1. Workers & Pages → `citlallihg` → Deployments.
2. Localiza el deployment de producción anterior, `4a8b4ca1` (sitio viejo).
3. «Rollback to this deployment».

**Rollback por repositorio:**

```powershell
gh pr create -R citlalli-hg/citlallihg-site --base main --head staging `
  --title "revert: volver al sitio anterior" ...
```

No hagas `git revert` directo sobre `main`: la protección exige PR y los checks.

## Después de publicar

- **Medium**: actualizar los enlaces canónicos de los artículos al sitio (`https://citlallihg.com/escritos/...`) y dejar el sitio como original. Solo tiene sentido después de que producción esté publicado.
- **Search Console**: verificar la propiedad de dominio `citlallihg.com` y enviar `https://citlallihg.com/sitemap.xml`.
- **Bing Webmaster Tools**: importar desde Search Console.
- **Umami**: añadir el `Website ID` en `hugo.toml` (`umamiId`) cuando exista la cuenta; el script solo se carga en producción.
- **Analítica**: revisar a los pocos días páginas vistas, referrers y clics a Behance y Medium.

## Reglas que no se rompen

- No hacer push directo a `main` ni a `staging`: todo entra por PR.
- No publicar producción sin `check` y `revisar` en verde.
- No usar `workflow_dispatch` para producción salvo emergencia.
- No imprimir ni pegar el `CLOUDFLARE_API_TOKEN` en ningún archivo ni mensaje.
- No tocar el correo personal ni datos de clientes.
