CREATE TABLE "allergene" (
	"allergene_id" serial PRIMARY KEY NOT NULL,
	"allergene" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "menu" (
	"menu_id" serial PRIMARY KEY NOT NULL,
	"titre" text NOT NULL,
	"nb_personnes_min" integer NOT NULL,
	"description" text,
	"prix" numeric NOT NULL,
	"quantite_restante" integer NOT NULL,
	"regime_id" integer NOT NULL,
	"theme_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "menu_plat" (
	"menu_id" integer NOT NULL,
	"plat_id" integer NOT NULL,
	CONSTRAINT "menu_plat_menu_id_plat_id_pk" PRIMARY KEY("menu_id","plat_id")
);
--> statement-breakpoint
CREATE TABLE "plat_allergene" (
	"plat_id" integer NOT NULL,
	"allergene_id" integer NOT NULL,
	CONSTRAINT "plat_allergene_plat_id_allergene_id_pk" PRIMARY KEY("plat_id","allergene_id")
);
--> statement-breakpoint
CREATE TABLE "plats" (
	"plats_id" serial PRIMARY KEY NOT NULL,
	"titre" text NOT NULL,
	"type" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "regime" (
	"regime_id" serial PRIMARY KEY NOT NULL,
	"regime" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "role" (
	"role_id" serial PRIMARY KEY NOT NULL,
	"role_name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "theme" (
	"theme_id" serial PRIMARY KEY NOT NULL,
	"theme" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "utilisateurs" (
	"id" serial PRIMARY KEY NOT NULL,
	"role_id" integer NOT NULL,
	"nom" text NOT NULL,
	"prenom" text NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"telephone" text NOT NULL,
	"adresse" text NOT NULL,
	"ville" text NOT NULL,
	"pays" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "menu" ADD CONSTRAINT "menu_regime_id_regime_regime_id_fk" FOREIGN KEY ("regime_id") REFERENCES "public"."regime"("regime_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "menu" ADD CONSTRAINT "menu_theme_id_theme_theme_id_fk" FOREIGN KEY ("theme_id") REFERENCES "public"."theme"("theme_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "utilisateurs" ADD CONSTRAINT "utilisateurs_role_id_role_role_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."role"("role_id") ON DELETE no action ON UPDATE no action;