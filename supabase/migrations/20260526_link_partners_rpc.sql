-- File: supabase/migrations/20260526_link_partners_rpc.sql
-- Created: 2026-05-26
-- RelationFlips™ - Atomic partner-linking RPC (Phase 5c)
--
-- Bidirectional link between two profiles by invite code. Validates all the
-- conflict cases (self-claim, already-claimed code, claimer already partnered,
-- code not found) and returns a structured jsonb envelope the API layer can
-- map to a typed ClaimResult.
--
-- Why an RPC instead of two updates from the JS client: atomicity. We can't
-- end up with a one-way link if the second update fails — the whole thing
-- is one transaction with FOR UPDATE row locks against the race where both
-- partners claim simultaneously.
--
-- Return shape:
--   { ok: true,  partner_id: <text> }
--   { ok: false, code: 'not_found' | 'self_claim' | 'already_claimed' | 'claimer_partnered' }

CREATE OR REPLACE FUNCTION public.link_partners(
  p_code TEXT,
  p_claimer TEXT
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_owner_id TEXT;
  v_owner_partner TEXT;
  v_claimer_partner TEXT;
BEGIN
  -- 1. Resolve invite code → owner profile (FOR UPDATE to lock the row)
  SELECT id, partner_user_id INTO v_owner_id, v_owner_partner
  FROM profiles
  WHERE partner_invite_code = p_code
  FOR UPDATE;

  IF v_owner_id IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'code', 'not_found');
  END IF;

  -- 2. Self-claim guard
  IF v_owner_id = p_claimer THEN
    RETURN jsonb_build_object('ok', false, 'code', 'self_claim');
  END IF;

  -- 3. Owner already linked to someone (code shouldn't have been live, but
  --    defensive check for race conditions).
  IF v_owner_partner IS NOT NULL THEN
    RETURN jsonb_build_object('ok', false, 'code', 'already_claimed');
  END IF;

  -- 4. Lock claimer row, check existing link
  SELECT partner_user_id INTO v_claimer_partner
  FROM profiles
  WHERE id = p_claimer
  FOR UPDATE;

  IF v_claimer_partner IS NOT NULL THEN
    RETURN jsonb_build_object('ok', false, 'code', 'claimer_partnered');
  END IF;

  -- 5. Atomic bidirectional link. Clear owner's invite code (one-shot use).
  UPDATE profiles
  SET partner_user_id = p_claimer,
      partner_invite_code = NULL,
      updated_at = NOW()
  WHERE id = v_owner_id;

  UPDATE profiles
  SET partner_user_id = v_owner_id,
      updated_at = NOW()
  WHERE id = p_claimer;

  RETURN jsonb_build_object('ok', true, 'partner_id', v_owner_id);
END;
$$;

-- Allow authenticated users to call the RPC. (No RLS enforced in MVP code,
-- but explicit grant is good hygiene.)
GRANT EXECUTE ON FUNCTION public.link_partners(TEXT, TEXT) TO authenticated;
