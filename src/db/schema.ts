import { pgEnum } from "drizzle-orm/pg-core";
import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  primaryKey,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

export const statutCommandeEnum = pgEnum("statut_commande_enum", [
  "accepte",
  "en_preparation",
  "en_cours_de_livraison",
  "livre",
  "en_attente_retour_materiel",
  "terminee",
]);

export const role = pgTable("role", {
  role_id: serial("role_id").primaryKey(),
  role: text("role_name").notNull(),
});

export const regime = pgTable("regime", {
  regime_id: serial("regime_id").primaryKey(),
  regime: text("regime").notNull(),
});

export const theme = pgTable("theme", {
  theme_id: serial("theme_id").primaryKey(),
  theme: text("theme").notNull(),
});

export const plats = pgTable("plats", {
  plat_id: serial("plats_id").primaryKey(),
  titre: text("titre").notNull(),
  type: text("type").notNull(),
});

export const allergene = pgTable("allergene", {
  allergene_id: serial("allergene_id").primaryKey(),
  allergene: text("allergene").notNull(),
});

export const platAllergene = pgTable(
  "plat_allergene",
  {
    plat_id: integer("plat_id")
      .notNull()
      .references(() => plats.plat_id),
    allergene_id: integer("allergene_id")
      .notNull()
      .references(() => allergene.allergene_id),
  },
  (table) => ({
    pk: primaryKey(table.plat_id, table.allergene_id),
  }),
);
export const utilisateurs = pgTable("utilisateurs", {
  utilisateurs_id: serial("utilisateurs_id").primaryKey(),
  role: integer("role_id")
    .notNull()
    .references(() => role.role_id),
  nom: text("nom").notNull(),
  prenom: text("prenom").notNull(),
  email: text("email").notNull(),
  password: text("password").notNull(),
  telephone: text("telephone").notNull(),
  adresse: text("adresse").notNull(),
  ville: text("ville").notNull(),
  pays: text("pays").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const menu = pgTable("menu", {
  menu_id: serial("menu_id").primaryKey(),
  titre: text("titre").notNull(),
  nb_personnes_min: integer("nb_personnes_min").notNull(),
  description: text("description"),
  prix: numeric("prix").notNull(),
  quantite_restante: integer("quantite_restante").notNull(),
  regime: integer("regime_id")
    .notNull()
    .references(() => regime.regime_id),
  theme: integer("theme_id")
    .notNull()
    .references(() => theme.theme_id),
});

export const menuPlat = pgTable(
  "menu_plat",
  {
    menu_id: integer("menu_id")
      .notNull()
      .references(() => menu.menu_id),
    plat_id: integer("plat_id")
      .notNull()
      .references(() => plats.plat_id),
  },
  (table) => ({
    pk: primaryKey(table.menu_id, table.plat_id),
  }),
);
export const commandes = pgTable("commandes", {
  commande_id: serial("commande_id").primaryKey(),
  menu_id: integer("menu_id")
    .notNull()
    .references(() => menu.menu_id),
  utilisateurs_id: integer("utilisateurs_id")
    .notNull()
    .references(() => utilisateurs.utilisateurs_id),
  nb_personnes_min: integer("nb_personnes_min").notNull(),
  totalPrix: numeric("totalPrix").notNull(),
  adresse: text("adresse").notNull(),
  date_prestation: timestamp("date_prestation").notNull(),
  date_livraison: timestamp("date_livraison").notNull(),
  statut: statutCommandeEnum("statut").default("accepte").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const historiqueStatut = pgTable("historique_statut", {
  historique_statut_id: serial("historique_statut_id").primaryKey(),
  commande_id: integer("commande_id")
    .notNull()
    .references(() => commandes.commande_id),
  statut: statutCommandeEnum("statut").notNull(),
  date_changement: timestamp("date_changement").defaultNow().notNull(),
});

export const avis = pgTable("avis", {
  avis_id: serial("avis_id").primaryKey(),
  commande_id: integer("commande_id").notNull(),
  commentaire: text("commentaire").notNull(),
  etoile: integer("etoile").notNull(),
  validation: boolean("validation").default(false).notNull(),
});
