# Estilo de Mi Encuentro para otras apps

Para que una app nueva se vea como Mi Encuentro. Acá hay solo estilos: ni datos, ni claves, ni código de la app.

## Qué usar
Cargar en este orden: la letra Archivo (ver `muestra.html`), `encuentro.css` y `complementos.css`. Lo propio de cada app va en un tercer archivo suyo.
- `encuentro.css` se genera desde Mi Encuentro. No se edita ni se copia por partes.
- `complementos.css` tiene lo de plata: importes, totales y tablas en el celular.
- `muestra.html` tiene todos los componentes armados, con datos inventados. Copiar el HTML de ahí.

## Reglas
1. **Colores:** siempre con su nombre (`var(--acc)`), nunca el número escrito a mano. Así los cambios llegan solos.
2. **Un dibujo por cosa:** si el componente existe, se usa. No se inventa otro parecido.
3. **Tema:** sigue el del teléfono (claro u oscuro). Para fijar uno: `<html data-tema="claro">`.
4. **Celular primero:** se prueba en 390 px y en 1280 px. Nada se corta ni obliga a mover la pantalla de costado.
5. **Textos:** castellano rioplatense, cortos y concretos. Los botones dicen la acción: «Guardar», «Anular movimiento».
6. **Un botón principal por pantalla.** El resto, secundarios.
7. **Accesible:** botones de 40 px o más, foco visible y nunca avisar algo solo con color.

| Color | Para qué |
|---|---|
| `--hdr` | Encabezado y barra lateral |
| `--acc` | Acción principal, elegido y links |
| `--soft`, `--surf` | Fondos suaves |
| `--ink`, `--mute`, `--line` | Texto, texto secundario y bordes |
| `--ok`, `--warn`, `--bad` | Bien, atención y error |

| Hace falta | Clase |
|---|---|
| Encabezado con título | `.top.top-titulo` |
| Menú (abajo en el celular, a la izquierda en la compu) | `.secciones`, con `body.con-nav` |
| Botón grande, secundario, peligroso | `.btn`, `.btn.sec`, `.btn.peligro` |
| Botón chico, principal | `.hbtn`, `.hbtn.p` |
| Elegir entre 2 a 4 opciones | `.seg` |
| Pestañas | `.pe-tabs` |
| Números de arriba | `.hkpis` con `.kpi` |
| Tabla | `.tabla-caja` con `.gcs-tabla` |
| Tarjeta y datos | `.card`, `.kv` |
| Campo de formulario | `.campo` |
| Estado | `.chip` con `.ok`, `.warn` o `.bad` |
| Aviso | `.aviso-tipo` |
| Ventana (sube desde abajo en el celular) | `.capa` con `.panel.centro.sube` |
| Cargando | `.sk` |

## Importes
- Clase `.importe`, a la derecha en las tablas, con separador de miles: `$ 85.500,00`.
- Los egresos llevan el signo menos. El rojo (`.importe.negativo`) queda para un saldo negativo, no para cada gasto.
- Un movimiento anulado no desaparece: se ve tachado (`.importe.anulado`) y no suma.
