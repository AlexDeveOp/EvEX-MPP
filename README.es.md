# EvEX-MPP

[English](README.md) | **Español**

Cliente XMPP (Jabber) de escritorio para Windows y Linux, pensado para comunidades y alianzas de EVE Online que se coordinan por Jabber. Es una alternativa moderna y muy personalizable a Pidgin: salas con autounión, pings de flota en tarjetas, avisos emergentes siempre visibles, hora EVE y temas. La interfaz está en español e inglés.

[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/16208/badge)](https://www.bestpractices.dev/projects/16208) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/AlexDeveOp/EvEX-MPP/badge)](https://scorecard.dev/viewer/?uri=github.com/AlexDeveOp/EvEX-MPP) [![CI](https://github.com/AlexDeveOp/EvEX-MPP/actions/workflows/ci.yml/badge.svg)](https://github.com/AlexDeveOp/EvEX-MPP/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE) ![Electron](https://img.shields.io/badge/Electron-45-47848f) ![XMPP](https://img.shields.io/badge/XMPP-%40xmpp%2Fclient-blue) ![Windows](https://img.shields.io/badge/Windows-10%2F11-0078d6) ![Linux](https://img.shields.io/badge/Linux-AppImage%20%7C%20.deb-fcc624) [![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-EvEX--MPP-0078d6)](https://apps.microsoft.com/detail/9P8R73JP3XTD)

## Descargar e instalar

### Microsoft Store (Windows 10/11)

<a href="https://apps.microsoft.com/detail/9P8R73JP3XTD?mode=direct"><img src="https://get.microsoft.com/images/es%20dark.svg" width="200" alt="Obtener de Microsoft"></a>

Es lo más sencillo en Windows: la versión de la Store va firmada por Microsoft, así que SmartScreen no avisa, y la Store la mantiene actualizada. Es la misma app; solo que nunca busca versiones nuevas en GitHub, y el inicio con Windows se gestiona en *Aplicaciones de inicio* de Windows.

### Instalador y portable

En [Releases](../../releases) hay dos ejecutables:

| Archivo | Para qué |
|---|---|
| `EvEX-MPP-Setup-<versión>.exe` | **Instalador.** Se instala solo para tu usuario, sin permisos de administrador. Deja elegir carpeta, crea accesos en el escritorio y en el menú Inicio, y se puede anclar a la barra de tareas. Se desinstala desde «Aplicaciones instaladas» y conserva tus datos. |
| `EvEX-MPP-<versión>-portable.exe` | **Portable.** No se instala. Guarda sus datos en `EvEX-MPP-datos`, junto al `.exe`, así que se puede llevar en un USB. |

Los ejecutables aún no están firmados, así que la primera vez avisará Windows SmartScreen. Antes de abrirlos puedes comprobar que son exactamente los que compiló GitHub a partir de este repositorio: lo explica [Cómo verificar la descarga](#cómo-verificar-la-descarga). En [CHANGELOG.md](CHANGELOG.md) están los cambios de cada versión.

### Linux

Para x64, desde la 0.7.0. Hay dos paquetes, compilados por GitHub Actions en Ubuntu:

| Archivo | Para qué |
|---|---|
| `EvEX-MPP-<versión>-x86_64.AppImage` | **AppImage.** No se instala: dale permiso de ejecución y ábrelo. Necesita FUSE 2: en Ubuntu 24.04 o posterior, `sudo apt install libfuse2t64`; en la 22.04, `sudo apt install libfuse2`. Sin él, ábrelo con `--appimage-extract-and-run`. |
| `evex-mpp_<versión>_amd64.deb` | **Paquete de Debian/Ubuntu.** Añade EvEX-MPP al menú de aplicaciones y el comando `evex-mpp`. Se desinstala con `sudo apt remove evex-mpp` y conserva tus datos de `~/.config/EvEX-MPP`. |

```bash
chmod +x EvEX-MPP-<versión>-x86_64.AppImage && ./EvEX-MPP-<versión>-x86_64.AppImage
# o bien
sudo apt install ./evex-mpp_<versión>_amd64.deb
```

Verifícalos antes, igual que los archivos de Windows (`sha256sum -c` y `gh attestation verify`; consulta [Cómo verificar la descarga](#cómo-verificar-la-descarga)). Tampoco están firmados: todavía no hay firma GPG ni repositorio de apt.

Qué necesita en Linux:

- **Un llavero** para guardar tus contraseñas cifradas: el de GNOME (`gnome-keyring`) o KWallet. GNOME y KDE ya traen uno; en otros escritorios, instálalo, o la contraseña no se podrá guardar cifrada. Con el **inicio de sesión automático**, el llavero sigue bloqueado porque no has escrito tu contraseña, así que la primera vez que EvEX-MPP lo necesita (nada más arrancar, si se inicia con el sistema) el escritorio te pide desbloquearlo: escribe la contraseña con la que entras en tu sesión. Es la forma en que el escritorio protege el llavero, no un fallo de EvEX-MPP, y no pasa si entras escribiendo tu contraseña.
- **Speech Dispatcher y una voz** para leer en voz alta los pings de flota: `sudo apt install speech-dispatcher espeak-ng`.
- **Avisos en Wayland:** un escritorio Wayland no deja que las apps coloquen sus ventanas ni las pongan por encima, así que allí EvEX-MPP muestra los avisos como notificaciones del sistema en vez de sus burbujas (en X11 las burbujas funcionan como en Windows). Si el escritorio no tiene servicio de notificaciones, vuelve a sus burbujas.
- **Icono de la bandeja:** GNOME solo lo muestra con la extensión *AppIndicator and KStatusNotifierItem Support* (Ubuntu ya la trae). KDE, Xfce y Cinnamon lo muestran sin más.

## Cómo verificar la descarga

*English: [How to verify your download](README.md#how-to-verify-your-download).*

Cada versión la compila GitHub Actions a partir de una etiqueta firmada de este repositorio ([release.yml](.github/workflows/release.yml)); nadie sube los ejecutables a mano. Cada versión incluye además `checksums.txt` y la atestación `EvEX-MPP-v<versión>.intoto.jsonl`. Descarga los ejecutables solo desde [Releases](../../releases) y usa cualquiera de estas comprobaciones (o las dos).

**1. Suma SHA-256.** Descarga `checksums.txt` de la misma versión, ponlo junto al `.exe` y ejecuta esto en PowerShell, en esa carpeta:

```powershell
$file = "EvEX-MPP-Setup-<versión>.exe"   # o EvEX-MPP-<versión>-portable.exe
$expected = ((Get-Content checksums.txt) -match [regex]::Escape($file) -split '\s+')[0]
if ((Get-FileHash $file -Algorithm SHA256).Hash -eq $expected) { "OK: la suma coincide" } else { "NO COINCIDE: no lo ejecutes" }
```

Si prefieres compararlo a ojo, `Get-FileHash <archivo> -Algorithm SHA256` muestra la suma, que debe ser igual a la línea de ese archivo en `checksums.txt`. En Linux (para el AppImage y el `.deb`), macOS o Git Bash, en la carpeta de las descargas: `sha256sum -c --ignore-missing checksums.txt`, que escribe `OK` para cada archivo que encuentra.

**2. Origen de la compilación (atestación de GitHub).** Con la [CLI de GitHub](https://cli.github.com/) instalada:

```powershell
gh attestation verify EvEX-MPP-Setup-<versión>.exe --repo AlexDeveOp/EvEX-MPP
```

Solo da el visto bueno si el archivo lo compiló un workflow de GitHub Actions de este repositorio, y además muestra la etiqueta y el commit de los que salió. Para exigir también que sea el workflow de las versiones, añade `--signer-workflow AlexDeveOp/EvEX-MPP/.github/workflows/release.yml`. Sin conexión a Internet, pásale el archivo de atestación de la versión: `--bundle EvEX-MPP-v<versión>.intoto.jsonl`. Un archivo modificado no pasa la comprobación. El mismo comando sirve en Linux y para todos los archivos de la versión, también el AppImage y el `.deb`.

**3. Windows SmartScreen.** La primera vez que abras el instalador o el portable, Windows puede mostrar *«Windows protegió su PC»*. Sale porque los ejecutables **aún no están firmados**: Windows no conoce al editor y los archivos todavía no tienen reputación de descargas. No significa que haya encontrado nada dañino. Si las comprobaciones anteriores salieron bien, pulsa **Más información** → **Ejecutar de todas formas**. Dejará de salir cuando las versiones estén firmadas; consulta la [política de firma de código](#política-de-firma-de-código-code-signing-policy). Linux no muestra ningún aviso parecido, pero sus paquetes tampoco están firmados, así que las comprobaciones anteriores sirven igual allí.

**4. VirusTotal.** Cada versión se analiza en [VirusTotal](https://www.virustotal.com/), y los informes se enlazan aquí y en las notas de la versión. Algunos antivirus a veces marcan por heurística los instaladores sin firmar; una suma y una atestación correctas indican que el archivo es el que compiló GitHub.

| Versión | Instalador | Portable |
|---|---|---|
| 0.12.2 | [0/66](https://www.virustotal.com/gui/file/dda39f95f9e7d588869b10265038e724e138df4ae003b6a53a549ad544fbb296) | [0/63](https://www.virustotal.com/gui/file/366580ac39ba4c904c04dab721e01a1f5e286228f3187c658f447993823c1bce) |
| 0.12.1 | [0/66](https://www.virustotal.com/gui/file/8e0bfb9989225ee8457186eef9dc4ccf59923d172d37faef44cb79bc0fe8affa) | [0/60](https://www.virustotal.com/gui/file/a85453df6d6f71946c34d54132cab72aa9b116d69aaf8604bdf704897ebb444d) |
| 0.12.0 | [0/66](https://www.virustotal.com/gui/file/a1a586f8cb75e253eb19da70124b33758d728912a8189c6aaf863a93d80cb927) | [0/64](https://www.virustotal.com/gui/file/00287474b0f4d57ff000829720ed6dce2ca2e820c5a5b456635128a12e8c6df5) |

McAfee a veces marca un portable nuevo y sin firmar con una detección genérica por reputación (`Ti!` seguido del principio del hash del archivo) hasta que lo conoce. Pasó con la 0.6.0, que se le notificó como falso positivo y añadió a su lista blanca el 4 de noviembre de 2026. Si algún antivirus marca una versión, notifícaselo a ese fabricante como falso positivo.

Para avisar de un fallo de seguridad, consulta [SECURITY.md](SECURITY.md) (en inglés).

## Primer uso

1. **Importar desde Pidgin** (recomendado). Copia la cuenta, el servidor de conexión (p. ej. `chat.ejemplo.com:5222`, con STARTTLS), las salas guardadas con su autounión, la contraseña (opcional) y todo el historial de Pidgin, sin duplicados.
2. O **Añadir cuenta**: dirección (`usuario@ejemplo.com`), contraseña y servidor. Si tu servidor se conecta por un nombre distinto del dominio, indícalo en «Servidor de conexión».

Para **cambiar de cuenta**, usa el menú de estado («Disponible ▾») o el icono de la bandeja → «Cambiar de cuenta…». La contraseña solo se guarda después de conectar con éxito.

Para **cambiar el idioma**, ve a Preferencias → Apariencia → Idioma. Las opciones son Automático (el de Windows), Español o English.

## Funciones

**Salas**
- ★ marca una sala como **favorita** y ⚡ hace que se **abra al conectar**. ⚡ implica ★, y quitar la ★ saca la sala de la lista (con «Deshacer»).
- Al conectar solo se entra en las salas con ⚡. Las salas abiertas que no son favoritas aparecen aparte, en «Abiertas ahora».
- Explorador de salas del servidor, con búsqueda, número de usuarios y detalles, y sugerencias de salas al escribir el nombre en «Unirse a una sala». Si quieres, también encuentra los demás servidores de salas del dominio (`muc.`, `chat.`…).
- Participantes agrupados por rol, apodo por sala, contraseña, invitaciones y moderación.
- La lista se sincroniza con los marcadores del servidor (XEP-0048). Si el servidor no permite guardarlos (algunos no lo permiten), la lista se guarda en tu PC y las salas que quites no vuelven.

**Pings de flota**
- Los mensajes de los remitentes de pings que configures (p. ej. un bot de broadcasts como `pingbot@ejemplo.com`) se muestran como **tarjetas**: FC, formup (con enlace a Dotlan), PAP, comms, doctrina, grupo y quién lo envió.
- Cada tarjeta lleva la hora local y la hora EVE.
- **La sirena de los pings nuevos late** el tiempo que elijas (de 5 minutos a 2 horas, contados desde que llega el ping) o hasta que abras la vista de pings y vuelvas a salir. También late la sirena de «Pings de flota» en la barra lateral, para verla desde cualquier conversación.
- **Lectura de los pings en voz alta** con las voces instaladas en Windows (sin conexión): voz, velocidad, tono, volumen, qué leer (resumen, título, el ping entero o una plantilla propia), solo algunos grupos y solo cuando no estás mirando la ventana.
- **SRP (reposición de naves), opcional:** marca con una bandera los pings de las flotas en las que perdiste una nave y velos juntos con el filtro «Marcados». En cada uno puedes guardar el enlace del killmail, una nota y el estado (pendiente de pedir, pedido, pagado, rechazado; se ve en la tarjeta como una burbuja amarilla, morada, verde o roja), ver cuánto queda si tu alianza pone un plazo y **copiarlo todo listo para pegar en el formulario de SRP**. Se activa en *Preferencias → Pings de flota → SRP*; las marcas se guardan solo en tu equipo.
- **Mini ventana para jugar:** una ventanita siempre encima, también sobre EVE en ventana sin bordes, con el último ping (solo el título y el grupo), la cuenta atrás del próximo formup y los pings, menciones y mensajes sin leer. No coge el foco ni parpadea, puede dejar pasar los clics al juego y recuerda su tamaño y su sitio en cada monitor. Se abre desde la bandeja, la vista de pings o *Preferencias → Pings de flota*.
- **Modo captura** (*Preferencias → Privacidad*, la bandeja, `Ctrl+Shift+H` o la pastilla roja «Captura» de la barra de título), para cuando compartes pantalla o retransmites. Las burbujas, las notificaciones del sistema, la mini ventana y la voz no dan detalles («Nuevo ping de flota», «Nuevo mensaje»), y en la ventana se difuminan los pings, los mensajes y los nombres de salas, contactos y cuenta; un clic destapa uno durante 10 s. El texto no se cambia nunca. Un atajo global opcional funciona aunque estés en el juego, también en GNOME/Wayland a través del portal del escritorio (la primera vez GNOME pide añadirlo); si no, asigna `evex-mpp --toggle-capture` a un atajo del escritorio.
- **Calendario de flotas:** las flotas anunciadas en los pings (hora del formup sacada de los campos o del texto, también «tomorrow at 17:15», días de la semana y «at downtime»), juntando los pings de una misma op, en una agenda *Próximas* y una vista *Mes* dentro de *Pings de flota*, con hora EVE y local y cuenta atrás. Las sugeridas se aceptan o se descartan, los avisos antes del formup valen para todas las activas y la mini ventana enseña las tres próximas. Todo se queda en tu PC; el enlace al calendario de la alianza solo se guarda y se copia, la app nunca lo abre.
- **Exportar flotas a un calendario (.ics)** para Outlook, Google Calendar o el calendario de Windows: una flota o todas las próximas, en un fichero que guardas donde quieras (no se envía a ningún sitio). Por defecto solo lleva «Fleet», el grupo y la hora; en *Preferencias → Pings de flota → Exportar calendario* se pueden añadir el título, el FC, el formup, la doctrina y la nota (con un aviso de privacidad), el enlace de la flota y un aviso.
- **Se recuperan los pings que llegaron con la app cerrada**: de los registros de Pidgin en el mismo PC y, si tu servidor guarda archivo de mensajes (XEP-0313), del servidor.
- **Modo FC (beta), para quien manda pings de flota** (*Preferencias → Modo FC*, desactivado de serie). Aparece un botón corto *Enviar ping* debajo de *Pings de flota* que abre una ventana con tres pestañas, en el orden que elijas: *Ping rápido* (tus pings guardados: eliges la hora del formup y lo envías), *Plantilla* (tipo de flota, formup en hora EVE y local, lugar, doctrina, comms y notas, con la vista previa de la tarjeta y del texto exacto) y *Pegar texto* (el ping de tu alianza, enviado tal cual, con sus caracteres invisibles de opsec). La barra *Para* elige los grupos de destino, aprendidos del pie de los pings que recibes o añadidos a mano. Puede enviar a una dirección por grupo (como el complemento Broadcast de Openfire), con una línea al principio del ping para un bot de pings o, si tu alianza manda los pings desde una web, copiar el texto exacto y abrir esa página. Confirmación opcional y resultado por grupo con la respuesta del bot: un ping solo sale como enviado si lo confirma el bot o te llega tu propia copia. La configuración (sin tu cuenta, tu firma ni tus pings guardados) se puede exportar a un fichero para otros FCs.
- Todo lo de los pings tiene su propia página de ajustes, a la que también se llega con el botón ⚙ de la vista «Pings de flota».

**Avisos**
- **Burbuja propia** que sube desde la barra de tareas (por defecto abajo a la izquierda) y queda **siempre encima**, también sobre EVE en ventana sin bordes. Los pings se quedan hasta que los cierras. Con varios monitores eliges dónde salen: en la pantalla principal (por defecto), donde esté el ratón, en la de la ventana de EvEX-MPP o en un monitor concreto.
- Opcionalmente, la notificación de Windows en lugar de la burbuja, o ambas.
- **«!» ámbar parpadeando en la bandeja** mientras haya pings sin leer, y parpadeo de la barra de tareas.
- **Sonido distinto para cada tipo de aviso**: privado, mención, sala, mensaje enviado, ping, conexión perdida y recuperada, contactos que se conectan o desconectan, solicitudes de contacto e invitaciones a salas. 13 sonidos incluidos o un archivo tuyo, cada uno con su volumen, elección de la salida de audio (p. ej. los auriculares), repetición opcional del ping hasta que mires la ventana e **Importar sonidos de Pidgin** (se copian de tu Pidgin instalado).
- **Avisos por sala y por chat**: *Todo*, *Solo menciones y palabras clave* o *Nada* (o el ajuste general), desde la campana de la cabecera, el menú ⋮ o el clic derecho en la barra lateral. Las salas en *Nada* muestran una campana tachada y no suman en los contadores.
- **No molestar**, a mano o **con horario** (p. ej. 01:00–08:00 los días que elijas), con la opción de dejar pasar las menciones. Se activa desde el menú de tu estado, la bandeja o el aviso de la barra de título. Los pings de flota pasan siempre.
- Todo funciona igual con la ventana **minimizada o escondida en la bandeja**.

**Mensajes**
- Hora local (gris) y **hora EVE/UTC** (ámbar) en cada mensaje; cualquiera de las dos se puede ocultar. Reloj EVE en la barra de título.
- Historial local con búsqueda y menciones con palabras clave.
- **Calendario de flotas**: añade flotas a mano (hora EVE, título, grupo y nota) o con clic derecho en un mensaje de sala o un ping → *Añadir al calendario*. Las horas de flota que salen en los mensajes de las salas aparecen como sugeridas que puedes añadir o descartar; nunca entran solas.
- **Bandeja de menciones**: una vista con los mensajes de las salas que te mencionan o coinciden con tus palabras clave, también los de antes de abrir la app, con filtro por sala y por texto. Con un clic vas a ese mensaje en su sala. Aparece en la barra lateral cuando hay menciones sin ver (o siempre, si lo prefieres); el botón **@** de la barra de título (con un puntito si hay sin ver) y Ctrl+K la abren en cualquier momento.
- Corregir el último mensaje con ↑, citas y `/me`.
- Los comandos de Pidgin para XMPP, con sugerencias al escribir `/`: `/me`, `/say`, `/nick`, `/topic`, `/join`, `/part`, `/msg`, `/query`, `/invite`, `/kick`, `/ban`, `/unban`, `/role`, `/affiliate`, `/config`, `/ping`, `/buzz`, `/status`, `/away`, `/back`, `/clear` y `/help`. Autocompletado de apodos (Tab) y de `:emoji:`.
- **Editar el tema de la sala** desde la cabecera: sale una etiqueta *editar* cuando el servidor te deja cambiarlo (los moderadores siempre; los participantes, solo si la sala dice que lo permite; si no, `/topic` permite intentarlo). Abre un cuadro con el tema actual para editarlo o pegar uno nuevo, con ✓ y ✕. Los propietarios abren la configuración de la sala desde el menú ⋮ o con `/config`, con las listas de propietarios, administradores, miembros y vetados. Con clic derecho en un participante se le hace moderador, miembro, administrador o propietario, hasta donde lleguen tus permisos.
- Recibos de entrega, «escribiendo…» y vistas previas de imágenes y YouTube.

**Personalización**
- **Tu avatar**: clic en tu círculo (o *Preferencias → Avatar*) para elegir una imagen, encuadrarla en un círculo arrastrando y con zoom, y publicarla. Como en Pidgin, se reduce a 96×96 y se comprime (menos de 8 KB, PNG o JPEG), porque XMPP la envía dentro de tu perfil; las animadas pueden seguir animadas como GIF de hasta 64 KB. Se publica en tu vCard (Pidgin y casi todos los clientes) y con XEP-0084 (clientes actuales), y *Quitar avatar* vuelve a tus iniciales. Los avatares de tus contactos también se leen de los dos sitios; manda el de XEP-0084 y los cambios se ven al momento.
- Interfaz en **español e inglés**, con selector de idioma.
- 13 temas (Caldari, Amarr, Gallente, Minmatar, AMOLED, Nord, Dracula…), editor de cada color, y exportar/importar temas.
- Cualquier fuente de Windows, escala y densidad.
- 4 estilos de mensaje: moderno, burbujas, IRC y Pidgin.
- **GIFs**: botón *GIF* junto al de emojis. *Mis GIFs* guarda los GIFs que quieras (clic derecho → *Guardar en Mis GIFs*) y funciona sin ningún servicio; búsqueda opcional en GIPHY o KLIPY con tu propia clave gratuita.
- **Fondos** para la ventana, la barra lateral y cada sala o chat: una imagen de tu PC, pegada (Ctrl+V), arrastrada desde el Explorador o el navegador, o descargada de una dirección de Internet, con encaje (llenar, entera, estirar, mosaico, original), zoom, posición (arrastrándola en la vista previa), brillo, saturación, intensidad y desenfoque; o un degradado o un color.
- Emojis animados de Google (Noto), Twemoji o los nativos, y emojis propios. Los animados más usados y todas las banderas vienen con la app y funcionan sin conexión (Windows no sabe dibujar las banderas).

**Escritorio**
- Bandeja del sistema (cerrar o minimizar a la bandeja).
- Ausente automático, inicio con Windows y corrector ortográfico (es/en).

**Atajos de teclado**

| Atajo | Acción |
|---|---|
| `Ctrl+K` | Ir a sala o contacto |
| `Ctrl+Tab` | Siguiente pestaña |
| `Ctrl+W` | Cerrar pestaña |
| `Ctrl+J` | Unirse a sala |
| `Ctrl+B` | Explorar salas |
| `Ctrl+F` | Buscar en el historial |
| `Ctrl+,` | Preferencias |
| `Alt+1…9` | Ir a la pestaña N |
| `↑` | Corregir el último mensaje |

## Datos y seguridad

- Todo se guarda en `%APPDATA%\EvEX-MPP` (en la versión portable, junto al `.exe`): configuración, historial en JSONL, avatares y archivos propios.
- Las contraseñas se cifran con DPAPI de Windows (`safeStorage`), así que en otro PC se vuelven a pedir.
- La interfaz corre aislada (`contextIsolation`, `sandbox`, CSP estricta) y solo habla con el proceso principal por canales concretos.
- El ejecutable lleva desactivados los *fuses* `RunAsNode`, `NODE_OPTIONS` y los argumentos de inspección.
- Sin telemetría ni analíticas; solo busca actualizaciones si lo activas. A qué se conecta la app, y cómo desactivar cada conexión, está en la [política de privacidad](PRIVACY.md#política-de-privacidad).

**Commits firmados.** Todos los commits y etiquetas de versión de este repositorio están firmados con la clave SSH de firma del autor, y GitHub los muestra como **Verified** (verificados). La cuenta tiene activado el *modo vigilante* de GitHub: cualquier commit atribuido al autor que **no** esté firmado aparecería como **Unverified** (no verificado). Así una suplantación se detecta a simple vista: cualquiera puede poner el nombre y el correo de otra persona en un commit, pero nadie más puede firmar con su clave. Si alguna vez ves aquí un commit del autor marcado como Unverified, desconfía y avisa (consulta [SECURITY.md](SECURITY.md)).

Pidgin guarda las contraseñas **en texto plano** en `%APPDATA%\.purple\accounts.xml`. Si dejas de usarlo, conviene borrarlas de ahí.

Si usas Pidgin a la vez, los pings se entregan al cliente con **mayor prioridad**. Súbela en Cuentas → Conexión avanzada.

## Política de firma de código (Code signing policy)

**Los ejecutables aún no están firmados.** Solicitamos la firma de código gratuita que [SignPath Foundation](https://signpath.org) ofrece a proyectos de código abierto. La solicitud se denegó porque el proyecto todavía es nuevo y aún no tiene suficiente tracción pública (estrellas, forks, contribuidores y menciones externas); no fue un juicio sobre el código. La volveremos a solicitar cuando la app tenga más tracción y, mientras tanto, la [versión de la Microsoft Store](#microsoft-store-windows-1011) va firmada por Microsoft. Para los ejecutables de Releases, verifica la descarga como se explica en [Cómo verificar la descarga](#cómo-verificar-la-descarga).

Lo que ya se cumple en todas las versiones:

- Los ejecutables solo los compila GitHub Actions en sus propios servidores, a partir de una etiqueta de versión firmada de este repositorio ([release.yml](.github/workflows/release.yml)), y se publican con sumas SHA-256 y una atestación del origen de la compilación.
- Todo cambio llega a `main` mediante un pull request que tiene que pasar la CI (tests, ESLint, traducciones y auditoría de dependencias, en Windows y Linux). Los commits de `main` tienen que ir firmados, y `main` no se puede sobrescribir ni borrar. Los cambios de personas que no mantienen el proyecto se revisan antes de aceptarlos.
- Quienes mantienen el proyecto usan verificación en dos pasos en GitHub.

Cuando las versiones vayan firmadas (y para una futura solicitud), se aplicarán además estas reglas:

- **Autores, revisores y aprobadores (committers, reviewers and approvers):** [AlexDeveOp](https://github.com/AlexDeveOp).
- Solo se envían a firmar los ejecutables compilados como se explica arriba, y cada firma se aprueba a mano.
- También se usa verificación en dos pasos en el servicio de firma.
- Esta sección indicará qué versiones van firmadas y por quién.

**Privacidad:** el programa no envía ningún dato al desarrollador. Solo se conecta a los servidores XMPP que configures y a las fuentes de emojis, vistas previas y diccionarios del corrector que se indican en la [política de privacidad](PRIVACY.md#política-de-privacidad). Todas se pueden desactivar.

## Desarrollo

```
npm install
npm start          # lanza la app (scripts/start.mjs quita ELECTRON_RUN_AS_NODE, que VS Code define)
npm run dev        # con DevTools
npm run dist       # instalador + portable en dist/
npm run assets     # regenera iconos (Lucide) y datos de emojis (emojibase)
npm run assets:emoji  # regenera los emojis animados incluidos (los descarga de Google, ~15 min)
npm run assets:flags  # regenera las banderas incluidas (las descarga de Google, ~1 min)
npm test           # tests unitarios, de propiedades (fast-check) y de integración XMPP (contra el servidor simulado)
npm run lint       # ESLint
npm run check      # comprueba la sintaxis de todos los ficheros JavaScript
npm run i18n       # comprueba que todos los textos tienen traducción
npm run probe      # comprueba TLS y SASL de un servidor sin autenticarse
npm run mock       # servidor XMPP simulado en 127.0.0.1:5299 para pruebas
```

Estructura:

```
src/main/        Electron: ventanas, bandeja, burbujas (popups.js), IPC, XMPP (xmpp-account.js),
                 historial (logs.js), importador de Pidgin, almacenamiento y contraseñas (store.js)
src/preload.cjs  Puente IPC con lista de canales permitidos
src/renderer/    Interfaz en JS y CSS sin compilación (módulos ES)
src/renderer/locales/  Traducciones (el texto original del código está en español)
scripts/         Arranque, generación de iconos y recursos, comprobación de traducciones, prueba de conexión
test/            Servidor XMPP simulado, driver de DevTools y captura de escritorio
test/unit/       Tests automáticos (node:test); la CI los ejecuta en Windows y Linux
```

Las contribuciones son bienvenidas: consulta [CONTRIBUTING.md](CONTRIBUTING.md) (en inglés; también se aceptan issues y PR en español).

### Traducciones

Los textos se escriben en español dentro del código con `t("…")`. Cada idioma tiene un fichero en `src/renderer/locales/` (por ejemplo `en.js`) que asocia cada texto español con su traducción. Para añadir un idioma, copia `en.js` con el código del idioma (`fr.js`, `de.js`…), traduce los valores y regístralo en `src/renderer/js/i18n.js`. `npm run i18n` lista los textos que faltan.

### Probar sin una cuenta real

1. Ejecuta `npm run mock`.
2. Lanza la app con un perfil aislado: `set EVEX_USERDATA=C:\temp\perfil-pruebas` y luego `npm start`.
3. Añade la cuenta `tester@test.local`, contraseña `test`, servidor `127.0.0.1`, puerto `5299`, seguridad «TLS si está disponible».
4. Añade `pingbot` a los remitentes de pings para que el ping simulado salga como tal.

**Modo demo:** `npm run demo` abre la app ya llena de datos de ejemplo genéricos (pings de flota con formups hoy, mañana y el sábado, una flota sugerida y otra añadida a mano, menciones sin ver, salas con distintos niveles de aviso, la mini ventana) para revisar toda la interfaz. Usa un perfil nuevo en la carpeta temporal del sistema (nunca toca el tuyo; solo se guardan los 3 últimos de la demo), arranca el servidor simulado en `127.0.0.1` y lo cierra al cerrar la app. `npm run demo -- --keep` reutiliza el último perfil de la demo; un ping nuevo llega al minuto de conectar.

Variables de diagnóstico:
- `EVEX_DEBUG=1` muestra por consola la consola de la interfaz, los sonidos y el estado de la bandeja.
- `EVEX_SHOT=ruta.png` guarda una captura al arrancar.
- Con `--remote-debugging-port=9333`, `node test/cdp.mjs 9333 pasos.json` automatiza la interfaz.

## Licencia

MIT. Iconos: Lucide (ISC). Datos de emojis: emojibase (MIT). Fuentes: Fontsource (OFL). Emojis animados: [Animated Noto Emoji](https://googlefonts.github.io/noto-emoji-animation/) © Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), redimensionados. Banderas: [Noto Emoji](https://github.com/googlefonts/noto-emoji) © Google (Apache 2.0), redimensionadas. Detalles en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
