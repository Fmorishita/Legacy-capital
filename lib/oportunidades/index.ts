import { casaSanCarlos } from "./casaSanCarlos";
import { loteValle } from "./loteValle";
import { terrenosVistaMar } from "./terrenosVistaMar";
import { terrenoChapultepec } from "./terrenoChapultepec";
import type { Opportunity } from "./types";

/**
 * Oportunidades fuera del portafolio, en el orden del índice (/oportunidades).
 * Para agregar una: copia un archivo de esta carpeta, cambia datos, textos y fotos, regístrala aquí,
 * crea sus dos rutas (app/(es)/oportunidades/… y app/(en)/en/opportunities/…) y su link corto en next.config.ts.
 */
export const OPORTUNIDADES: Opportunity[] = [terrenosVistaMar, loteValle, casaSanCarlos];

/** `terrenoChapultepec` queda fuera de la lista a propósito: solo se llega con su link directo. */
export { casaSanCarlos, loteValle, terrenoChapultepec, terrenosVistaMar };
