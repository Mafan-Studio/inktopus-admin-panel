import styled from '@emotion/styled'
import { useEffect, useState, useCallback } from 'react'
import { IconSearch } from '@tabler/icons-react'
import { Table } from 'tabulify'
import type { Column } from 'tabulify'
import { supabase } from '../lib/supabase'
import EditSubscriptionModal from '../components/EditSubscriptionModal'

const PAGE_SIZE = 20

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 32px;
  border: 1px solid #eee;
`

const Title = styled.h1`
  font-size: 1.4rem;
  font-weight: 800;
  color: #17182b;
  margin-bottom: 4px;
`

const Sub = styled.p`
  font-size: 0.9rem;
  color: #6f7080;
  margin-bottom: 24px;
`

const SearchWrapper = styled.div`
  position: relative;
  margin-bottom: 24px;
  max-width: 320px;
`

const SearchIcon = styled.div`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #bbb;
  font-size: 1.1rem;
  display: flex;
`

const SearchInput = styled.input`
  width: 100%;
  padding: 10px 14px 10px 40px;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #17182b;
  background: #f9f8fc;
  transition: all 0.2s;

  &:focus {
    border-color: #7130c9;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(113, 48, 201, 0.1);
  }

  &::placeholder {
    color: #bbb;
  }
`

const PlanBadge = styled.span<{ pro?: boolean }>`
  display: inline-flex;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ pro }) => (pro ? 'rgba(113, 48, 201, 0.12)' : '#f5f5f5')};
  color: ${({ pro }) => (pro ? '#5e24ad' : '#6f7080')};
`

const StatusBadge = styled.span<{ active?: boolean }>`
  display: inline-flex;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ active }) => (active ? 'rgba(34,197,94,0.1)' : '#f5f5f5')};
  color: ${({ active }) => (active ? '#16a34a' : '#aaa')};
`

interface AdminUser {
  id: string
  email: string
  created_at: string
  timezone: string
  plan: string
  status: string
  current_period_end: string | null
  fixes_today: number
  total_count: number
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

const isExpired = (periodEnd: string | null) => !!periodEnd && new Date(periodEnd) <= new Date()

const columns: Column<AdminUser>[] = [
  { title: 'Email', key: 'email' },
  {
    title: 'Joined',
    key: 'created_at',
    render: (value) => formatDate(value as string),
  },
  {
    title: 'Plan',
    key: 'plan',
    // Same rule as fix-text/website/extension: Pro only counts until current_period_end.
    render: (value, user) =>
      value === 'pro' && isExpired(user.current_period_end) ? (
        <PlanBadge title={`Ended ${formatDate(user.current_period_end as string)}`}>
          pro (ended)
        </PlanBadge>
      ) : (
        <PlanBadge pro={value === 'pro'}>{value}</PlanBadge>
      ),
  },
  {
    title: 'Status',
    key: 'status',
    render: (value) => <StatusBadge active={value === 'active'}>{value}</StatusBadge>,
  },
  { title: 'Fixes today', key: 'fixes_today' },
]

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)

  const loadUsers = useCallback(async (currentPage: number, currentSearch: string) => {
    setLoading(true)
    const { data, error } = await supabase.rpc('admin_list_users', {
      p_limit: PAGE_SIZE,
      p_offset: (currentPage - 1) * PAGE_SIZE,
      p_search: currentSearch.trim() || null,
    })
    if (!error && data) {
      setUsers(data as AdminUser[])
      setTotalCount(data[0]?.total_count ?? 0)
    }
    setLoading(false)
  }, [])

  // Debounce search - reset to page 1 on every new search term
  useEffect(() => {
    const timeout = setTimeout(() => {
      setPage(1)
      loadUsers(1, search)
    }, 300)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    loadUsers(page, search)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  return (
    <Card>
      <Title>Users</Title>
      <Sub>Browse users, see their plan and usage, or edit a subscription.</Sub>

      <SearchWrapper>
        <SearchIcon>
          <IconSearch size="1em" />
        </SearchIcon>
        <SearchInput
          type="text"
          placeholder="Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchWrapper>

      <Table<AdminUser>
        columns={columns}
        dataSource={users}
        dataIndex="id"
        loading={loading}
        pagination={{
          pageSize: PAGE_SIZE,
          total: totalCount,
          current: page,
          onChange: setPage,
        }}
        onRowClick={(id) => {
          const user = users.find((u) => u.id === id)
          if (user) setSelectedUser(user)
        }}
      />

      {selectedUser && (
        <EditSubscriptionModal
          userId={selectedUser.id}
          email={selectedUser.email}
          currentPlan={selectedUser.plan}
          currentStatus={selectedUser.status}
          currentPeriodEnd={selectedUser.current_period_end}
          onClose={() => setSelectedUser(null)}
          onSaved={() => loadUsers(page, search)}
        />
      )}
    </Card>
  )
}
