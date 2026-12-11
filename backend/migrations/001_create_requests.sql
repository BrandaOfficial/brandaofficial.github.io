CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS service_requests (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 reference_code VARCHAR(20) NOT NULL UNIQUE,
 full_name VARCHAR(120) NOT NULL,
 phone VARCHAR(32) NOT NULL,
 email VARCHAR(254),
 category VARCHAR(32) NOT NULL CHECK (category IN ('search','registration','classification','objection','renewal','other')),
 subject VARCHAR(180) NOT NULL,
 details TEXT NOT NULL,
 status VARCHAR(24) NOT NULL DEFAULT 'new' CHECK (status IN ('new','reviewing','waiting_for_customer','in_progress','completed','closed')),
 privacy_consent BOOLEAN NOT NULL DEFAULT FALSE CHECK (privacy_consent = TRUE),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_service_requests_created_at ON service_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_service_requests_status_created_at ON service_requests(status,created_at DESC);
