ALTER TABLE "blue-moon-services"
  ADD COLUMN IF NOT EXISTS currency VARCHAR(3);

ALTER TABLE "blue-moon-productos"
  ADD COLUMN IF NOT EXISTS currency VARCHAR(3);

UPDATE "blue-moon-services"
  SET currency = 'CUP'
  WHERE currency IS NULL;

UPDATE "blue-moon-productos"
  SET currency = 'CUP'
  WHERE currency IS NULL;

ALTER TABLE "blue-moon-services"
  ALTER COLUMN currency SET DEFAULT 'CUP';

ALTER TABLE "blue-moon-productos"
  ALTER COLUMN currency SET DEFAULT 'CUP';
