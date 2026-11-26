import { TeachingAreaKind } from "../../src/generated/prisma/enums";

import type { InitialLearningSequence } from "./catalog-types";
import { bloc2TAagaCt3Sequence } from "./bloc2-taaga-ct3";
import { bloc2TAagaCt4Sequence } from "./bloc2-taaga-ct4";
import { bloc2TAagaCt34Sequence } from "./bloc2-taaga-ct34";
import { bloc2TAagaC211Sequence } from "./bloc2-taaga-c211";
import { bloc2TAagaC213Sequence } from "./bloc2-taaga-c213";
import { bloc2TAagaC214Sequence } from "./bloc2-taaga-c214";
import { bloc2TAagaC216Sequence } from "./bloc2-taaga-c216";
import { bloc2TAagaC221Sequence } from "./bloc2-taaga-c221";
import { bloc2TAagaC222Sequence } from "./bloc2-taaga-c222";
import { pse1AeroA8Sequence } from "./pse-1aero-a8";
import { pse1AeroC3Sequence } from "./pse-1aero-c3";
import { pse1AeroC4Sequence } from "./pse-1aero-c4";
import { pse1AeroC5Sequence } from "./pse-1aero-c5";
import { pse1AeroC6Sequence } from "./pse-1aero-c6";
import { pse1TciA8Sequence } from "./pse-1tci-a8";
import { pse1TciC3Sequence } from "./pse-1tci-c3";
import { pse1TciC4Sequence } from "./pse-1tci-c4";
import { pse1TciC5Sequence } from "./pse-1tci-c5";
import { pse1TciC6Sequence } from "./pse-1tci-c6";
import { pse2AeroA1Sequence } from "./pse-2aero-a1";
import { pse2AeroA2Sequence } from "./pse-2aero-a2";
import { pse2AeroA3Sequence } from "./pse-2aero-a3";
import { pse2AeroC1Sequence } from "./pse-2aero-c1";
import { pse2AeroC2Sequence } from "./pse-2aero-c2";
import { pse2CielA1Sequence } from "./pse-2ciel-a1";
import { pse2CielA2Sequence } from "./pse-2ciel-a2";
import { pse2CielA3Sequence } from "./pse-2ciel-a3";
import { pse2CielC1Sequence } from "./pse-2ciel-c1";
import { pse2CielC2Sequence } from "./pse-2ciel-c2";
import { pseTAeroA9Sequence } from "./pse-taero-a9";
import { pseTAeroB5Sequence } from "./pse-taero-b5";
import { pseTAeroC7Sequence } from "./pse-taero-c7";
import { pseTAeroC8Sequence } from "./pse-taero-c8";
import { pseTAeroC9Sequence } from "./pse-taero-c9";
import { pseTAeroC10Sequence } from "./pse-taero-c10";
import { pseTAeroC11Sequence } from "./pse-taero-c11";
import { pseTAeroC12Sequence } from "./pse-taero-c12";
import { pseTAagaC1Sequence } from "./pse-taaga-c1";
import { pseTAagaC4Sequence } from "./pse-taaga-c4";
import { pseTAagaC6Sequence } from "./pse-taaga-c6";
import { pseTAagaC7Sequence } from "./pse-taaga-c7";
import { pseTAagaA2Sequence } from "./pse-taaga-a2";
import { pseTAagaA7Sequence } from "./pse-taaga-a7";
import { pseTAagaD2Sequence } from "./pse-taaga-d2";
import { pseTAagaD1Sequence } from "./pse-taaga-d1";
import { pseTAagaD3Sequence } from "./pse-taaga-d3";
import { pseTAagaC5Sequence } from "./pse-taaga-c5";
import { pseTTciA9Sequence } from "./pse-ttci-a9";
import { pseTTciB5Sequence } from "./pse-ttci-b5";
import { pseTTciC7Sequence } from "./pse-ttci-c7";
import { pseTTciC8Sequence } from "./pse-ttci-c8";
import { pseTTciC9Sequence } from "./pse-ttci-c9";
import { pseTTciC10Sequence } from "./pse-ttci-c10";
import { pseTTciC11Sequence } from "./pse-ttci-c11";
import { pseTTciC12Sequence } from "./pse-ttci-c12";

/**
 * Où se placer dans le catalogue : les quatre noms doivent correspondre
 * EXACTEMENT à ceux visibles dans /admin. Le programme, le niveau et la classe
 * doivent déjà exister ; l'enseignement est créé s'il manque.
 */
export type ContentImport = {
  program: string;
  level: string;
  classroom: string;
  teachingArea: string;
  teachingAreaKind: TeachingAreaKind;
  sequence: InitialLearningSequence;
};

/**
 * Liste des séquences publiées sur le site en ligne.
 *
 * C'est le seul endroit à compléter pour mettre une nouvelle séquence en ligne :
 * un fichier de contenu dans ce dossier, puis une entrée ici. L'import
 * (`pnpm pse:import`) n'ajoute que ce qui manque et ne modifie jamais
 * l'existant — voir scripts/import-contenus.ts.
 */
export const contentImports: readonly ContentImport[] = [
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2AeroC1Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2AeroC2Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 CIEL",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2CielC1Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 CIEL",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2CielC2Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2AeroA1Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 CIEL",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2CielA1Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2AeroA2Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 CIEL",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2CielA2Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2AeroA3Sequence,
  },
  {
    program: "BAC PRO",
    level: "Seconde",
    classroom: "2 CIEL",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse2CielA3Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1AeroC3Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1AeroC5Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1AeroC6Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1AeroC4Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1TciC3Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1TciC5Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1TciC4Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1AeroA8Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1TciA8Sequence,
  },
  {
    program: "BAC PRO",
    level: "Première",
    classroom: "1 TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pse1TciC6Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC7Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC8Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC7Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC8Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC9Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC9Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC10Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC10Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC11Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC11Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroC12Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciC12Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroA9Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciA9Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T AERO",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAeroB5Sequence,
  },
  {
    program: "BAC PRO",
    level: "Terminale",
    classroom: "T TCI",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTTciB5Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaC1Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaC5Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaC4Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaC6Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaC7Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaA2Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaA7Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaD2Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaD1Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "PSE",
    teachingAreaKind: TeachingAreaKind.SUBJECT,
    sequence: pseTAagaD3Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaCt3Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaCt4Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaCt34Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC211Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC213Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC214Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC216Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC221Sequence,
  },
  {
    program: "CAP",
    level: "Terminale",
    classroom: "T AAGA",
    teachingArea: "Bloc 2",
    teachingAreaKind: TeachingAreaKind.BLOCK,
    sequence: bloc2TAagaC222Sequence,
  },
];
