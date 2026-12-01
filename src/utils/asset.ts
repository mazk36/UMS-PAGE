/** Keep public assets working at both / and the GitHub Pages /ums/ base. */
export function asset(path:string){return `${import.meta.env?.BASE_URL ?? '/'}${path.replace(/^\/+/, '')}`;}
