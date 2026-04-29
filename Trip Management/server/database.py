from supabase import create_client, Client

SUPABASE_URL='https://cmvmbtwsbbqcavcnaukn.supabase.co'
SUPABASE_KEY='sb_publishable_D-3Mk44_HSgD0Ar3XJDKVA_4t_iK8to'

# איתחול התקשורת עם Supabase
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
