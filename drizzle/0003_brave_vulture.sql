CREATE TABLE "site_stats" (
	"id" smallint PRIMARY KEY NOT NULL,
	"views" bigint DEFAULT 0 NOT NULL,
	CONSTRAINT "site_stats_singleton_check" CHECK ("site_stats"."id" = 1),
	CONSTRAINT "site_stats_views_nonnegative_check" CHECK ("site_stats"."views" >= 0)
);
