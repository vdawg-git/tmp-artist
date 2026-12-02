CREATE TABLE `artists_new` (
  `id` text PRIMARY KEY NOT NULL,
  `name` text NOT NULL,
  `bio` text NOT NULL,
  `cities` text NOT NULL,
  `genres` text NOT NULL,
  `image_path` text NOT NULL,
  `lineup` text NOT NULL,
  `moods` text NOT NULL,
  `summary` text NOT NULL,
  `embedding` text NOT NULL,
  CONSTRAINT "cities_json_array" CHECK(json_valid(`cities`) AND json_type(`cities`) = 'array'),
  CONSTRAINT "moods_json_array" CHECK(json_valid(`moods`) AND json_type(`moods`) = 'array'),
  CONSTRAINT "genres_json_array" CHECK(json_valid(`genres`) AND json_type(`genres`) = 'array'),
  CONSTRAINT "valid_lineup" CHECK(`lineup` IN ('Solo', 'Duo', 'Band'))
);
--> statement-breakpoint
INSERT INTO `artists_new` (`id`, `name`, `bio`, `cities`, `genres`, `image_path`, `lineup`, `moods`, `summary`, `embedding`)
SELECT `id`, `name`, `bio`, json_array(`city`), `genres`, `image_path`, `lineup`, json_array('Nicht angegeben'), `summary`, '' FROM `artists`;
--> statement-breakpoint
DROP TABLE `artists`;
--> statement-breakpoint
ALTER TABLE `artists_new` RENAME TO `artists`;
