import styled from '@emotion/styled'
import { useEffect, useState, useCallback } from 'react'
import { keyframes } from '@emotion/react'
import { IconLoader2, IconTrash, IconUserPlus } from '@tabler/icons-react'
import { Table } from 'tabulify'
import type { Column } from 'tabulify'
import { supabase } from '../lib/supabase'

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`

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
  margin-bottom: 28px;
`

const AddForm = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
`

const Input = styled.input`
  flex: 1;
  padding: 11px 14px;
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

const AddButton = styled.button<{ loading?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  background: linear-gradient(135deg, #7130c9, #5e24ad);
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
  border-radius: 10px;
  white-space: nowrap;
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  opacity: ${({ loading }) => (loading ? 0.7 : 1)};
  box-shadow: 0 4px 16px rgba(113, 48, 201, 0.35);
  transition: all 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }
`

const SpinIcon = styled.span`
  display: inline-flex;
  animation: ${spin} 0.8s linear infinite;
`

const ErrorMsg = styled.div`
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.2);
  color: #dc2626;
  font-size: 0.85rem;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 20px;
`

const RemoveBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #dc2626;
  background: rgba(239, 68, 68, 0.06);
  border: 1px solid rgba(239, 68, 68, 0.15);
  border-radius: 8px;
  transition: all 0.15s;

  &:hover:not(:disabled) {
    background: rgba(239, 68, 68, 0.12);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

interface Admin {
  id: string
  email: string
  username: string | null
  is_admin: boolean
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [email, setEmail] = useState('')
  const [adding, setAdding] = useState(false)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const loadAdmins = useCallback(async () => {
    setLoadingList(true)
    const { data, error } = await supabase.rpc('admin_list_admins')
    if (!error && data) setAdmins(data as Admin[])
    setLoadingList(false)
  }, [])

  useEffect(() => {
    loadAdmins()
  }, [loadAdmins])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setAdding(true)

    const { error: rpcError } = await supabase.rpc('admin_grant_admin', {
      p_email: email.trim(),
    })

    setAdding(false)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    setEmail('')
    loadAdmins()
  }

  const handleRemove = async (id: string) => {
    setError('')
    setRemovingId(id)

    const { error: rpcError } = await supabase.rpc('admin_revoke_admin', {
      p_user_id: id,
    })

    setRemovingId(null)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    loadAdmins()
  }

  const columns: Column<Admin>[] = [
    { title: 'Email', key: 'email' },
    { title: 'Username', key: 'username', render: (value) => (value as string) ?? '—' },
    {
      title: '',
      key: 'id',
      render: (value) => (
        <RemoveBtn onClick={() => handleRemove(value as string)} disabled={removingId === value}>
          <IconTrash size="1em" /> Remove
        </RemoveBtn>
      ),
    },
  ]

  return (
    <Card>
      <Title>Admins</Title>
      <Sub>Grant or remove admin access. Only existing accounts can be promoted.</Sub>

      {error && <ErrorMsg>{error}</ErrorMsg>}

      <AddForm onSubmit={handleAdd}>
        <Input
          type="email"
          placeholder="user@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <AddButton type="submit" disabled={adding} loading={adding}>
          {adding ? (
            <SpinIcon>
              <IconLoader2 size="1em" />
            </SpinIcon>
          ) : (
            <IconUserPlus size="1em" />
          )}
          Add admin
        </AddButton>
      </AddForm>

      <Table<Admin> columns={columns} dataSource={admins} dataIndex="id" loading={loadingList} />
    </Card>
  )
}
