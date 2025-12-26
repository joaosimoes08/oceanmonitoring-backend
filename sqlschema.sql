-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.buoys (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  ref_latitude double precision NOT NULL,
  ref_longitude double precision NOT NULL,
  max_drift real NOT NULL DEFAULT 50,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  status character varying NOT NULL DEFAULT 'active'::character varying,
  Battery_Life integer NOT NULL DEFAULT 0,
  last_latitude double precision,
  last_longitude double precision,
  firmware_version text NOT NULL DEFAULT '1.0.0'::text,
  last_update timestamp with time zone,
  CONSTRAINT buoys_pkey PRIMARY KEY (id)
);
CREATE TABLE public.alert_rules (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL,
  target text NOT NULL,
  threshold_value text NOT NULL,
  threshold_unit text NOT NULL,
  category text NOT NULL,
  severity text NOT NULL CHECK (severity = ANY (ARRAY['info'::text, 'warning'::text, 'critical'::text])),
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT alert_rules_pkey PRIMARY KEY (id)
);
CREATE TABLE public.alerts (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  buoy_id uuid,
  severity text NOT NULL CHECK (severity = ANY (ARRAY['info'::text, 'warning'::text, 'critical'::text])),
  message text NOT NULL,
  source text NOT NULL,
  timestamp timestamp with time zone NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'active'::text CHECK (status = ANY (ARRAY['active'::text, 'ignored'::text, 'resolved'::text])),
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT alerts_pkey PRIMARY KEY (id),
  CONSTRAINT alerts_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);
CREATE TABLE public.energy_readings (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  buoy_id uuid NOT NULL,
  electromagnetic_power double precision,
  piezoelectric_power double precision,
  consumption double precision,
  recorded_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT energy_readings_pkey PRIMARY KEY (id),
  CONSTRAINT energy_readings_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);
CREATE TABLE public.firmware (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  buoy_id uuid,
  url text,
  sha256 text,
  version text,
  CONSTRAINT firmware_pkey PRIMARY KEY (id),
  CONSTRAINT firmware_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);
CREATE TABLE public.firmware_release_history (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  buoy_id uuid,
  version text,
  date timestamp with time zone,
  CONSTRAINT firmware_release_history_pkey PRIMARY KEY (id),
  CONSTRAINT firmware_release_history_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);
CREATE TABLE public.tides (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  buoy_id uuid NOT NULL,
  height double precision NOT NULL,
  type text CHECK (type = ANY (ARRAY['high'::text, 'low'::text, 'normal'::text])),
  timestamp timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT tides_pkey PRIMARY KEY (id),
  CONSTRAINT tides_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);
CREATE TABLE public.wave_data (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  buoy_id uuid NOT NULL,
  significant_wave_height double precision,
  wave_period double precision,
  measured_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT wave_data_pkey PRIMARY KEY (id),
  CONSTRAINT wave_data_buoy_id_fkey FOREIGN KEY (buoy_id) REFERENCES public.buoys(id)
);