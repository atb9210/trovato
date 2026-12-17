CREATE TABLE `iscrizioni` (
	`endpoint` text PRIMARY KEY NOT NULL,
	`utente` text NOT NULL,
	`p256dh` text NOT NULL,
	`auth` text NOT NULL
);
