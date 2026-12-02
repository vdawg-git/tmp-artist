PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_artists` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`bio` text NOT NULL,
	`cities` text NOT NULL,
	`embedding` text NOT NULL,
	`genres` text NOT NULL,
	`image_path` text NOT NULL,
	`lineup` text NOT NULL,
	`moods` text NOT NULL,
	`summary` text NOT NULL,
	CONSTRAINT "cities_json_array" CHECK(json_valid("__new_artists"."cities") AND json_type("__new_artists"."cities") = 'array'),
	CONSTRAINT "embedding_json_array" CHECK(json_valid("__new_artists"."embedding") AND json_type("__new_artists"."embedding") = 'array'),
	CONSTRAINT "moods_json_array" CHECK(json_valid("__new_artists"."moods") AND json_type("__new_artists"."moods") = 'array'),
	CONSTRAINT "genres_json_array" CHECK(json_valid("__new_artists"."genres") AND json_type("__new_artists"."genres") = 'array'),
	CONSTRAINT "valid_lineup" CHECK("__new_artists"."lineup" IN ('Solo', 'Duo', 'Band'))
);
--> statement-breakpoint
INSERT INTO `__new_artists`("id", "name", "bio", "cities", "embedding", "genres", "image_path", "lineup", "moods", "summary") SELECT "id", "name", "bio", "cities", CASE WHEN "embedding" = '' THEN '[]' ELSE "embedding" END, "genres", "image_path", "lineup", "moods", "summary" FROM `artists`;--> statement-breakpoint
DROP TABLE `artists`;--> statement-breakpoint
ALTER TABLE `__new_artists` RENAME TO `artists`;--> statement-breakpoint
PRAGMA foreign_keys=ON;