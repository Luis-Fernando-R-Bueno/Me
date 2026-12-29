// O endereco publicado, sem a barra no fim (ex.: https://me.vercel.app): base do link canonico de cada
// pagina. Vem do build (VITE_ENDERECO_DO_SITE, no vite.config.js): na Vercel, o dominio de producao;
// no computador, http://localhost:5191.
export const ENDERECO_DO_SITE: string = import.meta.env.VITE_ENDERECO_DO_SITE
