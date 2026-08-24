import styled from '@emotion/styled'
import { useEffect, useState } from 'react'
import { BiUser, BiCrown, BiBoltCircle, BiCalendarWeek } from 'react-icons/bi'
import { supabase } from '../lib/supabase'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const StatCard = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #eee;
  display: flex;
  align-items: center;
  gap: 14px;
`

const StatIconWrap = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(242, 140, 183, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: #f28cb7;
  flex-shrink: 0;
`

const StatContent = styled.div``

const StatLabel = styled.p`
  font-size: 0.75rem;
  font-weight: 600;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 2px;
`

const StatValue = styled.div`
  font-size: 1.3rem;
  font-weight: 800;
  color: #1a1a2e;
  letter-spacing: -0.3px;
`

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 32px;
  border: 1px solid #eee;
`

const ChartTitle = styled.h2`
  font-size: 1.1rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 4px;
`

const ChartSub = styled.p`
  font-size: 0.85rem;
  color: #888;
  margin-bottom: 24px;
`

const ChartWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 160px;
`

const Bar = styled.div<{ height: number }>`
  flex: 1;
  height: ${({ height }) => Math.max(height, 1.5)}%;
  background: linear-gradient(180deg, #f28cb7, #e06fa0);
  border-radius: 3px 3px 0 0;
  min-width: 2px;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.75;
  }
`

const ChartFooter = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 0.75rem;
  color: #bbb;
`

const EmptyState = styled.p`
  text-align: center;
  color: #aaa;
  font-size: 0.9rem;
  padding: 32px 0;
`

interface Stats {
  totalUsers: number
  activeProCount: number
  fixesToday: number
  fixesThisWeek: number
}

interface DailyUsage {
  date: string
  total_fixes: number
  active_users: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [proPrice, setProPrice] = useState(2.99)
  const [daily, setDaily] = useState<DailyUsage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      const { data } = await supabase.rpc('admin_get_stats')
      if (data) setStats(data as Stats)
    }

    const loadDaily = async () => {
      const { data } = await supabase.rpc('admin_get_daily_usage_stats', { p_days: 30 })
      if (data) setDaily(data as DailyUsage[])
    }

    const loadPrice = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/app-config`, {
          cache: 'no-store',
        })
        const data = await res.json()
        if (typeof data?.proMonthlyPriceUsd === 'number') setProPrice(data.proMonthlyPriceUsd)
      } catch {
        /* keep default */
      }
    }

    Promise.all([loadStats(), loadDaily(), loadPrice()]).finally(() => setLoading(false))
  }, [])

  const roughMrr = stats ? (stats.activeProCount * proPrice).toFixed(2) : '0.00'
  const maxFixes = Math.max(...daily.map((d) => d.total_fixes), 1)

  const formatShortDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  if (loading) {
    return <EmptyState>Loading...</EmptyState>
  }

  return (
    <>
      <Grid>
        <StatCard>
          <StatIconWrap>
            <BiUser />
          </StatIconWrap>
          <StatContent>
            <StatLabel>Total users</StatLabel>
            <StatValue>{stats?.totalUsers ?? 0}</StatValue>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIconWrap>
            <BiCrown />
          </StatIconWrap>
          <StatContent>
            <StatLabel>Active Pro</StatLabel>
            <StatValue>{stats?.activeProCount ?? 0}</StatValue>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIconWrap>
            <BiBoltCircle />
          </StatIconWrap>
          <StatContent>
            <StatLabel>Fixes today</StatLabel>
            <StatValue>{stats?.fixesToday ?? 0}</StatValue>
          </StatContent>
        </StatCard>

        <StatCard>
          <StatIconWrap>
            <BiCalendarWeek />
          </StatIconWrap>
          <StatContent>
            <StatLabel>Rough MRR</StatLabel>
            <StatValue>${roughMrr}</StatValue>
          </StatContent>
        </StatCard>
      </Grid>

      <Card>
        <ChartTitle>Daily usage</ChartTitle>
        <ChartSub>Total fixes per day across all users, last 30 days.</ChartSub>

        {daily.length === 0 ? (
          <EmptyState>No usage data yet.</EmptyState>
        ) : (
          <>
            <ChartWrapper>
              {daily.map((day) => (
                <Bar
                  key={day.date}
                  height={(day.total_fixes / maxFixes) * 100}
                  title={`${day.date}: ${day.total_fixes} fixes, ${day.active_users} active users`}
                />
              ))}
            </ChartWrapper>
            <ChartFooter>
              <span>{formatShortDate(daily[0].date)}</span>
              <span>{formatShortDate(daily[daily.length - 1].date)}</span>
            </ChartFooter>
          </>
        )}
      </Card>
    </>
  )
}
