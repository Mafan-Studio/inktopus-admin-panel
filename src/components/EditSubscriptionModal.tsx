import styled from '@emotion/styled'
import { useEffect, useState } from 'react'
import { keyframes } from '@emotion/react'
import { IconX, IconLoader2 } from '@tabler/icons-react'
import { supabase } from '../lib/supabase'

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(23, 24, 43, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
`

const Panel = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 32px;
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
`

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 4px;
`

const Title = styled.h2`
  font-size: 1.2rem;
  font-weight: 800;
  color: #17182b;
`

const CloseBtn = styled.button`
  color: #aaa;
  font-size: 1.3rem;
  display: flex;

  &:hover {
    color: #6f7080;
  }
`

const Sub = styled.p`
  font-size: 0.85rem;
  color: #6f7080;
  margin-bottom: 24px;
  word-break: break-all;
`

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
`

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: #444;
`

const Select = styled.select`
  padding: 10px 12px;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #17182b;
  background: #f9f8fc;

  &:focus {
    border-color: #7130c9;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(113, 48, 201, 0.1);
  }
`

const DateInput = styled.input`
  padding: 10px 12px;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #17182b;
  background: #f9f8fc;

  &:focus {
    border-color: #7130c9;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(113, 48, 201, 0.1);
  }
`

const QuickGrantRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 8px;
  flex-wrap: wrap;
`

const QuickGrantBtn = styled.button`
  padding: 5px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6f7080;
  background: #f9f8fc;
  border: 1px solid #e8e8e8;
  border-radius: 20px;
  transition: all 0.15s;

  &:hover {
    border-color: #7130c9;
    color: #7130c9;
  }
`

const Hint = styled.p`
  font-size: 0.75rem;
  color: #aaa;
  margin-top: 4px;
`

const SaveButton = styled.button<{ loading?: boolean }>`
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #7130c9, #5e24ad);
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  opacity: ${({ loading }) => (loading ? 0.7 : 1)};
  box-shadow: 0 4px 16px rgba(113, 48, 201, 0.35);
  margin-top: 8px;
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
  margin-bottom: 16px;
`

const HistoryLabel = styled.p`
  font-size: 0.8rem;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin: 24px 0 12px;
`

const BarsWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 60px;
`

const Bar = styled.div<{ height: number; active?: boolean }>`
  flex: 1;
  height: ${({ height }) => Math.max(height, 2)}%;
  background: ${({ active }) => (active ? '#7130c9' : 'rgba(113, 48, 201, 0.25)')};
  border-radius: 2px 2px 0 0;
  min-width: 2px;
`

const HistorySummary = styled.p`
  font-size: 0.8rem;
  color: #aaa;
  margin-top: 8px;
  text-align: center;
`

interface UsageDay {
  date: string
  fix_count: number
}

interface EditSubscriptionModalProps {
  userId: string
  email: string
  currentPlan: string
  currentStatus: string
  currentPeriodEnd: string | null
  onClose: () => void
  onSaved: () => void
}

const toDateInputValue = (iso: string | null) => (iso ? iso.slice(0, 10) : '')

export default function EditSubscriptionModal({
  userId,
  email,
  currentPlan,
  currentStatus,
  currentPeriodEnd,
  onClose,
  onSaved,
}: EditSubscriptionModalProps) {
  const [plan, setPlan] = useState(currentPlan)
  const [status, setStatus] = useState(currentStatus)
  const [periodEnd, setPeriodEnd] = useState(toDateInputValue(currentPeriodEnd))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState<UsageDay[]>([])

  useEffect(() => {
    supabase
      .rpc('admin_get_user_usage_history', { p_user_id: userId, p_days: 30 })
      .then(({ data }) => setHistory((data as UsageDay[]) ?? []))
  }, [userId])

  const grantFor = (days: number) => {
    const date = new Date()
    date.setDate(date.getDate() + days)
    setPeriodEnd(date.toISOString().slice(0, 10))
    setPlan('pro')
    setStatus('active')
  }

  const handleSave = async () => {
    setError('')
    setSaving(true)

    const { error: rpcError } = await supabase.rpc('admin_set_subscription', {
      p_user_id: userId,
      p_plan: plan,
      p_status: status,
      p_period_end: periodEnd ? new Date(periodEnd).toISOString() : null,
    })

    setSaving(false)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    onSaved()
    onClose()
  }

  const maxCount = Math.max(...history.map((h) => h.fix_count), 1)
  const totalCount = history.reduce((sum, h) => sum + h.fix_count, 0)

  return (
    <Overlay onClick={onClose}>
      <Panel onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>Edit subscription</Title>
          <CloseBtn onClick={onClose}>
            <IconX size="1em" />
          </CloseBtn>
        </Header>
        <Sub>{email}</Sub>

        {error && <ErrorMsg>{error}</ErrorMsg>}

        <FieldWrapper>
          <Label htmlFor="plan">Plan</Label>
          <Select id="plan" value={plan} onChange={(e) => setPlan(e.target.value)}>
            <option value="free">Free</option>
            <option value="pro">Pro</option>
          </Select>
        </FieldWrapper>

        <FieldWrapper>
          <Label htmlFor="status">Status</Label>
          <Select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </Select>
        </FieldWrapper>

        <FieldWrapper>
          <Label htmlFor="periodEnd">Access until (optional)</Label>
          <DateInput
            id="periodEnd"
            type="date"
            value={periodEnd}
            onChange={(e) => setPeriodEnd(e.target.value)}
          />
          <Hint>Leave blank for no expiry. Auto-reverts to Free once this date passes.</Hint>
          <QuickGrantRow>
            <QuickGrantBtn type="button" onClick={() => grantFor(7)}>
              +1 week free
            </QuickGrantBtn>
            <QuickGrantBtn type="button" onClick={() => grantFor(30)}>
              +1 month free
            </QuickGrantBtn>
            <QuickGrantBtn type="button" onClick={() => grantFor(90)}>
              +3 months free
            </QuickGrantBtn>
            <QuickGrantBtn type="button" onClick={() => setPeriodEnd('')}>
              Clear
            </QuickGrantBtn>
          </QuickGrantRow>
        </FieldWrapper>

        <SaveButton onClick={handleSave} disabled={saving} loading={saving}>
          {saving && (
            <SpinIcon>
              <IconLoader2 size="1em" />
            </SpinIcon>
          )}
          Save
        </SaveButton>

        <HistoryLabel>Last 30 days</HistoryLabel>
        <BarsWrapper>
          {history.map((day) => (
            <Bar
              key={day.date}
              height={(day.fix_count / maxCount) * 100}
              active={day.fix_count > 0}
              title={`${day.date}: ${day.fix_count}`}
            />
          ))}
        </BarsWrapper>
        <HistorySummary>{totalCount} fixes in the last 30 days</HistorySummary>
      </Panel>
    </Overlay>
  )
}
