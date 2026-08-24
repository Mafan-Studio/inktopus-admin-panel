import styled from '@emotion/styled'
import { useEffect, useState, useCallback } from 'react'
import { BiSearch, BiChevronLeft, BiChevronRight } from 'react-icons/bi'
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
  color: #1a1a2e;
  margin-bottom: 4px;
`

const Sub = styled.p`
  font-size: 0.9rem;
  color: #888;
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
  color: #1a1a2e;
  background: #fafafa;
  transition: all 0.2s;

  &:focus {
    border-color: #f28cb7;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(242, 140, 183, 0.1);
  }

  &::placeholder {
    color: #bbb;
  }
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`

const Th = styled.th`
  text-align: left;
  padding: 10px 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  border-bottom: 2px solid #f0f0f0;
`

const Td = styled.td`
  padding: 14px 12px;
  font-size: 0.9rem;
  color: #444;
  border-bottom: 1px solid #f8f8f8;
`

const Row = styled.tr`
  cursor: pointer;
  transition: background 0.1s;

  &:hover {
    background: rgba(242, 140, 183, 0.04);
  }
`

const PlanBadge = styled.span<{ pro?: boolean }>`
  display: inline-flex;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ pro }) => (pro ? 'rgba(242,140,183,0.12)' : '#f5f5f5')};
  color: ${({ pro }) => (pro ? '#e06fa0' : '#888')};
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

const EmptyState = styled.p`
  text-align: center;
  color: #aaa;
  font-size: 0.9rem;
  padding: 32px 0;
`

const PaginationRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
`

const PageInfo = styled.p`
  font-size: 0.85rem;
  color: #888;
`

const PageBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #888;
  background: #fff;
  border: 1.5px solid #e0e0e0;
  transition: all 0.15s;

  &:hover:not(:disabled) {
    border-color: #f28cb7;
    color: #f28cb7;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`

const PageBtnGroup = styled.div`
  display: flex;
  gap: 8px;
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

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null)

  const loadUsers = useCallback(async (currentPage: number, currentSearch: string) => {
    setLoading(true)
    const { data, error } = await supabase.rpc('admin_list_users', {
      p_limit: PAGE_SIZE,
      p_offset: currentPage * PAGE_SIZE,
      p_search: currentSearch.trim() || null,
    })
    if (!error && data) {
      setUsers(data as AdminUser[])
      setTotalCount(data[0]?.total_count ?? 0)
    }
    setLoading(false)
  }, [])

  // Debounce search - reset to page 0 on every new search term
  useEffect(() => {
    const timeout = setTimeout(() => {
      setPage(0)
      loadUsers(0, search)
    }, 300)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    loadUsers(page, search)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <Card>
      <Title>Users</Title>
      <Sub>Browse users, see their plan and usage, or edit a subscription.</Sub>

      <SearchWrapper>
        <SearchIcon>
          <BiSearch />
        </SearchIcon>
        <SearchInput
          type="text"
          placeholder="Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </SearchWrapper>

      {loading ? (
        <EmptyState>Loading...</EmptyState>
      ) : users.length === 0 ? (
        <EmptyState>No users found.</EmptyState>
      ) : (
        <>
          <Table>
            <thead>
              <tr>
                <Th>Email</Th>
                <Th>Joined</Th>
                <Th>Plan</Th>
                <Th>Status</Th>
                <Th>Fixes today</Th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <Row key={user.id} onClick={() => setSelectedUser(user)}>
                  <Td>{user.email}</Td>
                  <Td>{formatDate(user.created_at)}</Td>
                  <Td>
                    <PlanBadge pro={user.plan === 'pro'}>{user.plan}</PlanBadge>
                  </Td>
                  <Td>
                    <StatusBadge active={user.status === 'active'}>{user.status}</StatusBadge>
                  </Td>
                  <Td>{user.fixes_today}</Td>
                </Row>
              ))}
            </tbody>
          </Table>

          <PaginationRow>
            <PageInfo>
              Page {page + 1} of {totalPages} ({totalCount} users)
            </PageInfo>
            <PageBtnGroup>
              <PageBtn onClick={() => setPage((p) => p - 1)} disabled={page === 0}>
                <BiChevronLeft /> Prev
              </PageBtn>
              <PageBtn onClick={() => setPage((p) => p + 1)} disabled={page + 1 >= totalPages}>
                Next <BiChevronRight />
              </PageBtn>
            </PageBtnGroup>
          </PaginationRow>
        </>
      )}

      {selectedUser && (
        <EditSubscriptionModal
          userId={selectedUser.id}
          email={selectedUser.email}
          currentPlan={selectedUser.plan}
          currentStatus={selectedUser.status}
          onClose={() => setSelectedUser(null)}
          onSaved={() => loadUsers(page, search)}
        />
      )}
    </Card>
  )
}
