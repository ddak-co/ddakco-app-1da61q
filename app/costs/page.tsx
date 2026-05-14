'use client'

import { useState } from 'react'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const mockCosts = [
  { id: 1, vehicle: '기아 K5', type: '유지비', amount: 150000, date: '2024-02-10', notes: '정기 점검' },
  { id: 2, vehicle: '현대 i30', type: '연료', amount: 45000, date: '2024-02-08', notes: '휘발유' },
  { id: 3, vehicle: '현대 쏘나타', type: '유지비', amount: 200000, date: '2024-02-05', notes: '정기 정비' },
  { id: 4, vehicle: '기아 K5', type: '연료', amount: 55000, date: '2024-02-01', notes: '휘발유' },
  { id: 5, vehicle: '현대 i30', type: '보험료', amount: 350000, date: '2024-01-31', notes: '월 보험료' },
]

const vehicles = ['기아 K5', '현대 i30', '현대 쏘나타']
const costTypes = ['유지비', '연료', '보험료', '정비비', '기타']

export default function CostsPage() {
  const [costs, setCosts] = useState(mockCosts)
  const [showForm, setShowForm] = useState(false)
  const [filterVehicle, setFilterVehicle] = useState<string>('')
  const [filterType, setFilterType] = useState<string>('')
  const [newCost, setNewCost] = useState({ vehicle: '', type: '', amount: 0, notes: '', date: '' })

  const handleAddCost = () => {
    if (newCost.vehicle && newCost.type && newCost.amount && newCost.date) {
      setCosts([...costs, {
        id: Math.max(...costs.map(c => c.id), 0) + 1,
        vehicle: newCost.vehicle,
        type: newCost.type,
        amount: newCost.amount,
        date: newCost.date,
        notes: newCost.notes,
      }])
      setNewCost({ vehicle: '', type: '', amount: 0, notes: '', date: '' })
      setShowForm(false)
    }
  }

  const filteredCosts = costs.filter(cost =>
    (filterVehicle === '' || cost.vehicle === filterVehicle) &&
    (filterType === '' || cost.type === filterType)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const totalAmount = filteredCosts.reduce((sum, cost) => sum + cost.amount, 0)
  const vehicleCosts = vehicles.map(v => ({
    vehicle: v,
    total: costs.filter(c => c.vehicle === v).reduce((sum, c) => sum + c.amount, 0),
    count: costs.filter(c => c.vehicle === v).length,
  }))

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">비용 관리</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white">
          {showForm ? '취소' : '비용 추가'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold mb-4">비용 등록</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={newCost.vehicle}
              onChange={(e) => setNewCost({ ...newCost, vehicle: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">차량 선택</option>
              {vehicles.map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
            <select
              value={newCost.type}
              onChange={(e) => setNewCost({ ...newCost, type: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">비용 종류 선택</option>
              {costTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="금액"
              value={newCost.amount}
              onChange={(e) => setNewCost({ ...newCost, amount: parseInt(e.target.value) || 0 })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="date"
              value={newCost.date}
              onChange={(e) => setNewCost({ ...newCost, date: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="메모"
              value={newCost.notes}
              onChange={(e) => setNewCost({ ...newCost, notes: e.target.value })}
              className="px-3 py-2 col-span-1 md:col-span-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button onClick={handleAddCost} className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white">등록</Button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-bold mb-4">비용 내역</h3>
          
          <div className="mb-4 flex gap-2 flex-wrap">
            <select
              value={filterVehicle}
              onChange={(e) => setFilterVehicle(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">모든 차량</option>
              {vehicles.map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">모든 종류</option>
              {costTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {filteredCosts.length === 0 ? (
              <Card className="p-4 text-center text-gray-500">비용 기록이 없습니다.</Card>
            ) : (
              filteredCosts.map((cost) => (
                <Card key={cost.id} className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{cost.vehicle}</h4>
                      <p className="text-sm text-gray-600">{cost.type} | {cost.date}</p>
                      <p className="text-sm text-gray-600">메모: {cost.notes || '없음'}</p>
                    </div>
                    <p className="font-semibold text-blue-600">{cost.amount.toLocaleString()}원</p>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4">비용 요약</h3>
          <Card className="p-6 mb-6">
            <div className="text-center mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm text-gray-600 mb-2">총 비용</p>
              <p className="text-3xl font-bold text-blue-600">{totalAmount.toLocaleString()}원</p>
            </div>
          </Card>

          <h4 className="font-bold mb-3">차량별 비용</h4>
          <div className="space-y-2">
            {vehicleCosts.map((vc) => (
              <Card key={vc.vehicle} className="p-3">
                <p className="font-semibold text-sm">{vc.vehicle}</p>
                <div className="flex justify-between mt-2">
                  <span className="text-sm text-gray-600">{vc.count}건</span>
                  <span className="text-sm font-semibold text-green-600">{vc.total.toLocaleString()}원</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
