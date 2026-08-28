import { createClient } from '@/lib/supabase/server';
import { isPersona, type Persona } from '../_data/personas';
import { DashboardView } from './dashboard-view';

/**
 * Reads the signed-in member's profile on the server, then hands the view the
 * persona it should render. The proxy guarantees a user exists on this route.
 */
export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, persona')
    .eq('id', user?.id ?? '')
    .single();

  const persona: Persona = isPersona(profile?.persona) ? profile.persona : 'new';
  const fullName = profile?.full_name?.trim() || user?.email?.split('@')[0] || 'Member';

  return <DashboardView persona={persona} fullName={fullName} />;
}
