-- ============================================================
-- Kindora – Initial Schema Migration
-- Run this in your Supabase SQL editor or via supabase db push
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── profiles ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT,
  email       TEXT NOT NULL,
  phone       TEXT,
  role        TEXT NOT NULL DEFAULT 'donor' CHECK (role IN ('donor', 'admin', 'super_admin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role  ON profiles(role);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ─── campaigns ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campaigns (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title             TEXT NOT NULL,
  slug              TEXT NOT NULL UNIQUE,
  description       TEXT NOT NULL DEFAULT '',
  short_description TEXT,
  featured_image    TEXT,
  fundraising_goal  NUMERIC(15,2) NOT NULL DEFAULT 0,
  amount_raised     NUMERIC(15,2) NOT NULL DEFAULT 0,
  supporter_count   INTEGER NOT NULL DEFAULT 0,
  status            TEXT NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft','active','completed','archived')),
  start_date        DATE,
  end_date          DATE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_campaigns_slug   ON campaigns(slug);

-- ─── donations ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_id          UUID REFERENCES profiles(id) ON DELETE SET NULL,
  campaign_id       UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  donor_name        TEXT NOT NULL,
  donor_email       TEXT NOT NULL,
  amount            NUMERIC(15,2) NOT NULL,
  currency          TEXT NOT NULL DEFAULT 'NGN',
  donation_type     TEXT NOT NULL CHECK (donation_type IN ('one_time','monthly')),
  payment_reference TEXT NOT NULL DEFAULT '',
  payment_status    TEXT NOT NULL DEFAULT 'pending'
                    CHECK (payment_status IN ('pending','success','failed','cancelled')),
  is_anonymous      BOOLEAN NOT NULL DEFAULT FALSE,
  wants_updates     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_donations_donor_id          ON donations(donor_id);
CREATE INDEX idx_donations_campaign_id       ON donations(campaign_id);
CREATE INDEX idx_donations_payment_reference ON donations(payment_reference);
CREATE INDEX idx_donations_payment_status    ON donations(payment_status);

-- ─── subscriptions ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subscriptions (
  id                          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donor_id                    UUID REFERENCES profiles(id) ON DELETE SET NULL,
  campaign_id                 UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  donor_name                  TEXT NOT NULL,
  donor_email                 TEXT NOT NULL,
  amount                      NUMERIC(15,2) NOT NULL,
  currency                    TEXT NOT NULL DEFAULT 'NGN',
  paystack_customer_code      TEXT,
  paystack_subscription_code  TEXT UNIQUE,
  plan_code                   TEXT,
  subscription_status         TEXT NOT NULL DEFAULT 'active'
                              CHECK (subscription_status IN ('active','cancelled','failed','paused')),
  next_payment_date           DATE,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_subscriptions_donor_id      ON subscriptions(donor_id);
CREATE INDEX idx_subscriptions_status        ON subscriptions(subscription_status);
CREATE INDEX idx_subscriptions_sub_code      ON subscriptions(paystack_subscription_code);

-- ─── payments ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS payments (
  id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  donation_id          UUID REFERENCES donations(id) ON DELETE SET NULL,
  subscription_id      UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  payment_reference    TEXT NOT NULL,
  amount               NUMERIC(15,2) NOT NULL,
  currency             TEXT NOT NULL DEFAULT 'NGN',
  payment_status       TEXT NOT NULL CHECK (payment_status IN ('pending','success','failed','cancelled')),
  gateway              TEXT NOT NULL DEFAULT 'paystack',
  gateway_transaction_id TEXT,
  paid_at              TIMESTAMPTZ,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_payments_reference_success
  ON payments(payment_reference) WHERE payment_status = 'success';
CREATE INDEX idx_payments_donation_id    ON payments(donation_id);
CREATE INDEX idx_payments_subscription_id ON payments(subscription_id);

-- ─── webhook_events ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS webhook_events (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id          TEXT NOT NULL,
  event_type        TEXT NOT NULL,
  processed_at      TIMESTAMPTZ,
  processing_status TEXT NOT NULL DEFAULT 'pending'
                    CHECK (processing_status IN ('pending','processed','failed')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX idx_webhook_events_id ON webhook_events(event_id);

-- ─── newsletter_subscribers ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email               TEXT NOT NULL UNIQUE,
  subscription_status TEXT NOT NULL DEFAULT 'active'
                      CHECK (subscription_status IN ('active','unsubscribed')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─── Helper function: increment campaign amount ───────────────────────────────
CREATE OR REPLACE FUNCTION increment_campaign_amount(campaign_id UUID, amount NUMERIC)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  UPDATE campaigns
  SET
    amount_raised   = amount_raised + amount,
    supporter_count = supporter_count + 1,
    updated_at      = now()
  WHERE id = campaign_id;
END;
$$;

-- ─── updated_at trigger ───────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER campaigns_updated_at BEFORE UPDATE ON campaigns
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER subscriptions_updated_at BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ─── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns         ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations         ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments          ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhook_events    ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- profiles: users can read/update their own
CREATE POLICY profiles_select_own ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY profiles_update_own ON profiles FOR UPDATE USING (auth.uid() = id);

-- profiles: admins can read all
CREATE POLICY profiles_admin_select ON profiles FOR SELECT
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin')));

-- campaigns: anyone can read active
CREATE POLICY campaigns_public_read ON campaigns FOR SELECT
  USING (status IN ('active','completed'));

-- campaigns: admins can do anything
CREATE POLICY campaigns_admin_all ON campaigns FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin')));

-- donations: users see their own
CREATE POLICY donations_own ON donations FOR SELECT USING (donor_id = auth.uid());

-- donations: service role (server actions) can insert/update — handled via service key
CREATE POLICY donations_admin ON donations FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin')));

-- subscriptions: users see their own
CREATE POLICY subscriptions_own ON subscriptions FOR SELECT USING (donor_id = auth.uid());

CREATE POLICY subscriptions_admin ON subscriptions FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin')));

-- payments: users see payments linked to their donations
CREATE POLICY payments_own ON payments FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM donations d WHERE d.id = payments.donation_id AND d.donor_id = auth.uid())
    OR
    EXISTS (SELECT 1 FROM subscriptions s WHERE s.id = payments.subscription_id AND s.donor_id = auth.uid())
  );

CREATE POLICY payments_admin ON payments FOR ALL
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin')));

-- newsletter: anyone can insert
CREATE POLICY newsletter_insert ON newsletter_subscribers FOR INSERT WITH CHECK (true);
