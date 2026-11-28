-- ============================================================================
-- 리트냥이 보스전 : Supabase 실시간 글로벌 랭킹 테이블 설정
-- ============================================================================
-- 사용법: Supabase 대시보드 -> SQL Editor -> New Query 에 붙여넣고 [Run] 실행!

-- 1. 랭킹 테이블 생성
CREATE TABLE IF NOT EXISTS public.leet_rankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  time_secs NUMERIC NOT NULL,
  time_str TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  parries INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. 인덱스 생성 (클리어 타임 오름차순 고속 정렬)
CREATE INDEX IF NOT EXISTS idx_leet_rankings_time ON public.leet_rankings (time_secs ASC);

-- 3. Row Level Security(RLS) 활성화
ALTER TABLE public.leet_rankings ENABLE ROW LEVEL SECURITY;

-- 4. 누구나 랭킹을 조회할 수 있도록 SELECT 허용
DROP POLICY IF EXISTS "Allow public read-access" ON public.leet_rankings;
CREATE POLICY "Allow public read-access" ON public.leet_rankings
  FOR SELECT USING (true);

-- 5. 게임을 클리어한 누구나 기록을 등록할 수 있도록 INSERT 허용
DROP POLICY IF EXISTS "Allow public insert-access" ON public.leet_rankings;
CREATE POLICY "Allow public insert-access" ON public.leet_rankings
  FOR INSERT WITH CHECK (true);

-- 6. 초기 명예의 전당 기본 시드 데이터 삽입
INSERT INTO public.leet_rankings (name, time_secs, time_str, difficulty, parries)
VALUES
  ('리트만점고양이', 74.28, '01:14.28', '불수능', 18),
  ('로스쿨수석냥', 89.54, '01:29.54', '불수능', 15),
  ('각성한수험생', 105.10, '01:45.10', '보통', 12),
  ('오답노트장인', 122.85, '02:02.85', '보통', 10),
  ('벼락치기마스터', 148.40, '02:28.40', '보통', 8)
ON CONFLICT DO NOTHING;
