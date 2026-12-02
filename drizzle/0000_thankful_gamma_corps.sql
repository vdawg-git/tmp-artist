CREATE TABLE `artists` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`genres` text NOT NULL,
	`city` text NOT NULL,
	`lineup` text NOT NULL,
	`summary` text NOT NULL,
	`bio` text NOT NULL,
	`image_path` text NOT NULL,
	CONSTRAINT "genres_json_array" CHECK(json_valid("artists"."genres") AND json_type("artists"."genres") = 'array'),
	CONSTRAINT "valid_lineup" CHECK("artists"."lineup" IN ('Solo', 'Duo', 'Band'))
);
