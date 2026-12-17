CREATE TABLE `annunci` (
	`ricerca_id` integer NOT NULL,
	`urn` text NOT NULL,
	`titolo` text NOT NULL,
	`prezzo` integer,
	`comune` text,
	`url` text NOT NULL,
	`data` text,
	PRIMARY KEY(`ricerca_id`, `urn`),
	FOREIGN KEY (`ricerca_id`) REFERENCES `ricerche`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `sessioni` (
	`id` text PRIMARY KEY NOT NULL,
	`quando` integer NOT NULL,
	`ricerche` integer NOT NULL,
	`costo_usd` real,
	`definitivo` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE `profili` (
	`utente` text PRIMARY KEY NOT NULL,
	`telegram_chat` text
);
--> statement-breakpoint
CREATE TABLE `ricerche` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`utente` text NOT NULL,
	`parola` text NOT NULL,
	`regione` text,
	`prezzo_max` integer,
	`frequenza` integer NOT NULL,
	`prossimo` integer DEFAULT 0 NOT NULL,
	`avviata` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE INDEX `ricerche_utente` ON `ricerche` (`utente`);--> statement-breakpoint
CREATE INDEX `ricerche_prossimo` ON `ricerche` (`prossimo`);