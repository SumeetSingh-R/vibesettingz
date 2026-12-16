-- Favourite food can now hold up to five cuisines instead of one.
-- They are kept in the same text column as one comma-separated value ('indian,thai'), so nothing that
-- reads the column has to change: a profile saved before this still holds a single cuisine, which is
-- also a valid list of one.
alter table public.meet_profiles drop constraint if exists meet_profiles_favourite_food_check;
alter table public.meet_profiles add constraint meet_profiles_favourite_food_check check (
  favourite_food is null
  or favourite_food ~ '^(indian|italian|japanese|chinese|thai|korean|mexican|middle_eastern|mediterranean|french|spanish|american|other)(,(indian|italian|japanese|chinese|thai|korean|mexican|middle_eastern|mediterranean|french|spanish|american|other)){0,4}$'
);
