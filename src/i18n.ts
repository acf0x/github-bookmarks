import type { Settings } from "./domain";

export type Language = "en" | "es";

const en = {
  openBookmarks: "Open bookmarks",
  panelLabel: "Repository bookmarks",
  eyebrow: "YOUR WORKSPACE",
  title: "Bookmarks",
  pinSidebar: "Pin sidebar",
  unpinSidebar: "Unpin sidebar",
  moveSidebarLeft: "Move sidebar to left",
  moveSidebarRight: "Move sidebar to right",
  closeSidebar: "Close sidebar",
  searchPlaceholder: "Find a repository…",
  searchLabel: "Search bookmarks",
  savedRepositories: "SAVED REPOSITORIES",
  createFolder: "Create folder",
  addCurrent: "Add current repository",
  settingsAndData: "Settings and data",
  changeTheme: "Change theme",
  themeToLight: "Switch to light theme",
  themeToDark: "Switch to dark theme",
  resizeSidebar: "Resize bookmarks sidebar",
  pixels: "{n} pixels",

  settingsTitle: "SETTINGS & DATA",
  backToBookmarks: "Back to bookmarks",
  backup: "Backup",
  exportJson: "Export JSON",
  importJson: "Import JSON…",
  editAsJson: "Edit as JSON",
  jsonHint:
    'Edit the list directly. Only "url" is required; folders are referenced by name. A plain array of URLs also works.',
  jsonEditorLabel: "Bookmarks as JSON",
  applyReplace: "Apply (replace)",
  merge: "Merge",
  reset: "Reset",
  language: "Language",
  languageLabel: "Interface language",
  languageAuto: "Automatic (browser)",
  languageEn: "English",
  languageEs: "Español",
  githubEnterprise: "GitHub Enterprise",
  manageHosts: "Manage Enterprise hosts",
  exported: "Exported: {items}.",
  fileTooLarge: "That file is too large to import.",
  fileLoaded: "Loaded {name}. Review it, then press Apply or Merge.",
  confirmReplace: "Applying this JSON removes {items}. Continue?",
  merged: "Merged: {bookmarks}, {folders}.",
  applied: "Applied: {bookmarks}, {folders}.",
  imported: "Imported: {bookmarks}, {folders}.",
  confirmReplaceFile: "Replace your current list with the contents of {name}?",

  bookmarkOne: "bookmark",
  bookmarkOther: "bookmarks",
  folderOne: "folder",
  folderOther: "folders",
  repositoryOne: "saved repository",
  repositoryOther: "saved repositories",

  expand: "Expand {name}",
  collapse: "Collapse {name}",
  deleteFolder: "Delete folder {name}",
  renameFolder: "Rename folder {name}",
  styleFolder: "Icon and color of folder {name}",
  iconPickerTitle: "Folder icon and color",
  iconNone: "No icon",
  iconSearch: "Search icons…",
  iconSearchLabel: "Search folder icons",
  iconNoMatch: "No icons match.",
  colorLabel: "Color",
  colorNone: "No color",
  colorCustom: "Custom color",
  colorCustomLabel: "Custom color (hex)",
  colorInvalid: "Use a hex color such as #1f6feb.",
  colorSwatch: "Color {name}",
  done: "Done",
  groupfolders: "Folders",
  groupcloud: "Cloud & infra",
  groupsecurity: "Security",
  groupcode: "Code & tools",
  groupdata: "Data",
  groupwork: "Work",
  groupmisc: "Other",
  groupplatforms: "Platforms & cloud brands",
  grouplanguages: "Languages & frameworks",
  groupapps: "Dev tools & apps",
  errBadIcon: "Unknown folder icon",
  errBadColor: "Invalid color",
  promptRenameFolder: "Folder name",
  errFolderExists: "A folder with that name already exists",
  moveFolderUp: "Move folder {name} up",
  moveFolderDown: "Move folder {name} down",
  moveUp: "Move {name} up",
  moveDown: "Move {name} down",
  remove: "Remove {name}",
  rename: "Rename {name}",
  folderFor: "Folder for {name}",
  noFolder: "No folder",
  emptyNoMatch: "No repositories match your search.",
  emptyNone: "No bookmarks yet. Open a repository and save it here.",
  promptRename: "Bookmark name (leave empty to restore the original)",
  promptFolder: "New folder name",
  bookmarkMoved: "Bookmark moved",
  folderMoved: "Folder moved",
  bookmarkRemoved: "Bookmark removed",
  repositorySaved: "Repository saved",
  repositoryRemoved: "Repository removed",

  addFavorite: "Add favorite",
  favorited: "Favorited",
  addToFavorites: "Add to favorites",
  removeFromFavorites: "Remove from favorites",

  optionsTitle: "GitHub Bookmarks · Enterprise hosts",
  optionsHeading: "Enterprise hosts",
  optionsIntro:
    "Save repositories from your approved GitHub Enterprise Server domains. No token or extra sign-in is needed.",
  approvedDomains: "Approved domains",
  approvedHint:
    "GitHub.com is enabled by default. Each additional host needs its own browser permission.",
  hostnameLabel: "Enterprise hostname",
  hostnamePlaceholder: "github.company.example",
  addHost: "Add host",
  removeHost: "Remove",
  removeHostLabel: "Remove {host}",
  hostsList: "Approved Enterprise hosts",
  noHosts: "No Enterprise hosts added.",
  hostRemoved: "{host} removed",
  hostAdded: "{host} added. Reload any open pages on that host.",
  hostInvalid: "Enter a valid HTTPS hostname without a path or port.",
  accessDenied: "Browser access was not granted.",
  backupIntro:
    "Export your bookmarks and folders as a JSON file, or import one. Merging keeps your current list; replacing swaps it for the file.",
  importMerge: "Import & merge",
  importReplace: "Import & replace",
  optionsFooter:
    "After adding a host, reload any Enterprise pages already open. Your bookmarks stay on this device in browser-local extension storage.",

  errInvalidMessage: "Invalid message",
  errUnauthorized: "Unauthorized sender",
  errOrigin: "Repository origin mismatch",
  errHostSettings: "Host settings require the options page",
  errUnavailable: "Extension unavailable",
  errInvalidRepository: "Invalid repository URL",
  errHostname: "Enter a valid HTTPS hostname",
  errPermission: "Host permission was not granted",
  errInvalidHostname: "Invalid hostname",
  errUnexpected: "Unexpected error",

  importTooLarge: "The JSON is too large",
  importInvalidJson: "Invalid JSON: {detail}",
  importNeedBookmarks: 'Expected a "bookmarks" array',
  importFoldersArray: '"folders" must be an array of names',
  importTooManyBookmarks: "At most {max} bookmarks can be imported",
  importTooManyFolders: "At most {max} folders can be imported",
  importFolderName: "{where}: expected a folder name",
  importNameTooLong: "{where}: name is too long",
  importMissingUrl: '{where}: missing "url"',
  importBadUrl: "{where}: not a repository URL ({url})",
  importBadIcon: "{where}: unknown folder icon",
  importBadColor: "{where}: color must be a hex value such as #1f6feb",
} as const;

export type Key = keyof typeof en;

const es: Record<Key, string> = {
  openBookmarks: "Abrir marcadores",
  panelLabel: "Marcadores de repositorios",
  eyebrow: "TU ESPACIO",
  title: "Marcadores",
  pinSidebar: "Fijar barra lateral",
  unpinSidebar: "Desfijar barra lateral",
  moveSidebarLeft: "Mover la barra lateral a la izquierda",
  moveSidebarRight: "Mover la barra lateral a la derecha",
  closeSidebar: "Cerrar barra lateral",
  searchPlaceholder: "Buscar un repositorio…",
  searchLabel: "Buscar marcadores",
  savedRepositories: "REPOSITORIOS GUARDADOS",
  createFolder: "Crear carpeta",
  addCurrent: "Añadir repositorio actual",
  settingsAndData: "Ajustes y datos",
  changeTheme: "Cambiar tema",
  themeToLight: "Cambiar a tema claro",
  themeToDark: "Cambiar a tema oscuro",
  resizeSidebar: "Cambiar el ancho de la barra de marcadores",
  pixels: "{n} píxeles",

  settingsTitle: "AJUSTES Y DATOS",
  backToBookmarks: "Volver a los marcadores",
  backup: "Copia de seguridad",
  exportJson: "Exportar JSON",
  importJson: "Importar JSON…",
  editAsJson: "Editar como JSON",
  jsonHint:
    'Edita la lista directamente. Solo "url" es obligatorio; las carpetas se referencian por nombre. También sirve un array simple de URLs.',
  jsonEditorLabel: "Marcadores en JSON",
  applyReplace: "Aplicar (reemplazar)",
  merge: "Combinar",
  reset: "Restablecer",
  language: "Idioma",
  languageLabel: "Idioma de la interfaz",
  languageAuto: "Automático (navegador)",
  languageEn: "English",
  languageEs: "Español",
  githubEnterprise: "GitHub Enterprise",
  manageHosts: "Gestionar hosts de Enterprise",
  exported: "Exportado: {items}.",
  fileTooLarge: "Ese archivo es demasiado grande para importarlo.",
  fileLoaded: "Se cargó {name}. Revísalo y pulsa Aplicar o Combinar.",
  confirmReplace: "Aplicar este JSON elimina {items}. ¿Continuar?",
  merged: "Combinado: {bookmarks}, {folders}.",
  applied: "Aplicado: {bookmarks}, {folders}.",
  imported: "Importado: {bookmarks}, {folders}.",
  confirmReplaceFile: "¿Reemplazar tu lista actual con el contenido de {name}?",

  bookmarkOne: "marcador",
  bookmarkOther: "marcadores",
  folderOne: "carpeta",
  folderOther: "carpetas",
  repositoryOne: "repositorio guardado",
  repositoryOther: "repositorios guardados",

  expand: "Expandir {name}",
  collapse: "Contraer {name}",
  deleteFolder: "Eliminar la carpeta {name}",
  renameFolder: "Renombrar la carpeta {name}",
  styleFolder: "Icono y color de la carpeta {name}",
  iconPickerTitle: "Icono y color de la carpeta",
  iconNone: "Sin icono",
  iconSearch: "Buscar iconos…",
  iconSearchLabel: "Buscar iconos de carpeta",
  iconNoMatch: "Ningún icono coincide.",
  colorLabel: "Color",
  colorNone: "Sin color",
  colorCustom: "Color personalizado",
  colorCustomLabel: "Color personalizado (hex)",
  colorInvalid: "Usa un color hexadecimal como #1f6feb.",
  colorSwatch: "Color {name}",
  done: "Listo",
  groupfolders: "Carpetas",
  groupcloud: "Nube e infraestructura",
  groupsecurity: "Seguridad",
  groupcode: "Código y herramientas",
  groupdata: "Datos",
  groupwork: "Trabajo",
  groupmisc: "Otros",
  groupplatforms: "Plataformas y nubes",
  grouplanguages: "Lenguajes y frameworks",
  groupapps: "Herramientas y apps",
  errBadIcon: "Icono de carpeta desconocido",
  errBadColor: "Color no válido",
  promptRenameFolder: "Nombre de la carpeta",
  errFolderExists: "Ya existe una carpeta con ese nombre",
  moveFolderUp: "Subir la carpeta {name}",
  moveFolderDown: "Bajar la carpeta {name}",
  moveUp: "Subir {name}",
  moveDown: "Bajar {name}",
  remove: "Quitar {name}",
  rename: "Renombrar {name}",
  folderFor: "Carpeta de {name}",
  noFolder: "Sin carpeta",
  emptyNoMatch: "Ningún repositorio coincide con tu búsqueda.",
  emptyNone: "Aún no hay marcadores. Abre un repositorio y guárdalo aquí.",
  promptRename: "Nombre del marcador (déjalo vacío para restaurar el original)",
  promptFolder: "Nombre de la nueva carpeta",
  bookmarkMoved: "Marcador movido",
  folderMoved: "Carpeta movida",
  bookmarkRemoved: "Marcador eliminado",
  repositorySaved: "Repositorio guardado",
  repositoryRemoved: "Repositorio eliminado",

  addFavorite: "Añadir favorito",
  favorited: "En favoritos",
  addToFavorites: "Añadir a favoritos",
  removeFromFavorites: "Quitar de favoritos",

  optionsTitle: "GitHub Bookmarks · Hosts de Enterprise",
  optionsHeading: "Hosts de Enterprise",
  optionsIntro:
    "Guarda repositorios de tus dominios aprobados de GitHub Enterprise Server. No hace falta token ni iniciar sesión de nuevo.",
  approvedDomains: "Dominios aprobados",
  approvedHint:
    "GitHub.com está activado por defecto. Cada host adicional necesita su propio permiso del navegador.",
  hostnameLabel: "Nombre de host de Enterprise",
  hostnamePlaceholder: "github.empresa.example",
  addHost: "Añadir host",
  removeHost: "Quitar",
  removeHostLabel: "Quitar {host}",
  hostsList: "Hosts de Enterprise aprobados",
  noHosts: "No se ha añadido ningún host de Enterprise.",
  hostRemoved: "{host} quitado",
  hostAdded: "{host} añadido. Recarga las páginas abiertas de ese host.",
  hostInvalid: "Introduce un nombre de host HTTPS válido, sin ruta ni puerto.",
  accessDenied: "No se concedió el acceso del navegador.",
  backupIntro:
    "Exporta tus marcadores y carpetas a un archivo JSON, o importa uno. Combinar conserva tu lista actual; reemplazar la sustituye por el archivo.",
  importMerge: "Importar y combinar",
  importReplace: "Importar y reemplazar",
  optionsFooter:
    "Tras añadir un host, recarga las páginas de Enterprise que ya estén abiertas. Tus marcadores se quedan en este dispositivo, en el almacenamiento local de la extensión.",

  errInvalidMessage: "Mensaje no válido",
  errUnauthorized: "Remitente no autorizado",
  errOrigin: "El origen no coincide con el del repositorio",
  errHostSettings: "Los ajustes de hosts requieren la página de opciones",
  errUnavailable: "Extensión no disponible",
  errInvalidRepository: "URL de repositorio no válida",
  errHostname: "Introduce un nombre de host HTTPS válido",
  errPermission: "No se concedió el permiso para el host",
  errInvalidHostname: "Nombre de host no válido",
  errUnexpected: "Error inesperado",

  importTooLarge: "El JSON es demasiado grande",
  importInvalidJson: "JSON no válido: {detail}",
  importNeedBookmarks: 'Se esperaba un array "bookmarks"',
  importFoldersArray: '"folders" debe ser un array de nombres',
  importTooManyBookmarks: "Se pueden importar como máximo {max} marcadores",
  importTooManyFolders: "Se pueden importar como máximo {max} carpetas",
  importFolderName: "{where}: se esperaba el nombre de una carpeta",
  importNameTooLong: "{where}: el nombre es demasiado largo",
  importMissingUrl: '{where}: falta "url"',
  importBadUrl: "{where}: no es una URL de repositorio ({url})",
  importBadIcon: "{where}: icono de carpeta desconocido",
  importBadColor:
    "{where}: el color debe ser un valor hexadecimal como #1f6feb",
};

export const dictionaries: Record<Language, Record<Key, string>> = { en, es };

export type Params = Record<string, string | number>;

export function t(lang: Language, key: Key, params: Params = {}): string {
  return dictionaries[lang][key].replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

export function resolveLanguage(
  setting: Settings["language"],
  browserLanguage = typeof navigator === "undefined"
    ? "en"
    : navigator.language,
): Language {
  if (setting === "en" || setting === "es") return setting;
  return browserLanguage.toLowerCase().startsWith("es") ? "es" : "en";
}

export type Noun = "bookmark" | "folder" | "repository";

export function count(lang: Language, noun: Noun, n: number): string {
  return `${n} ${t(lang, `${noun}${n === 1 ? "One" : "Other"}`)}`;
}

const knownErrors: Record<string, Key> = {
  "Invalid message": "errInvalidMessage",
  "Unauthorized sender": "errUnauthorized",
  "Repository origin mismatch": "errOrigin",
  "Host settings require the options page": "errHostSettings",
  "Extension unavailable": "errUnavailable",
  "Invalid repository URL": "errInvalidRepository",
  "Enter a valid HTTPS hostname": "errHostname",
  "Host permission was not granted": "errPermission",
  "Invalid hostname": "errInvalidHostname",
  "Unexpected error": "errUnexpected",
};

export class LocalizedError extends Error {
  constructor(
    readonly key: Key,
    readonly params: Params = {},
  ) {
    super(t("en", key, params));
    this.name = "LocalizedError";
  }
}

export function errorText(lang: Language, error: unknown): string {
  if (error instanceof LocalizedError) return t(lang, error.key, error.params);
  const message = error instanceof Error ? error.message : String(error);
  const key = knownErrors[message];
  return key ? t(lang, key) : message;
}
