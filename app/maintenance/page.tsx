'use client'

import { useState } from 'react'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const mockMaintenanceRecords = [
  { id: 1, vehicle: '기아 K5', type: '정기 점검', date: '2024-02-15', cost: 80000, status: '예정', shop: 'A 정비소', notes: '정기 점검' },
  { id: 2, vehicle: '현대 i30', type: '오일 교환', date: '2024-03-10', cost: 45000, status: '예정', shop: 'B 정비소', notes: '정기 오일 교환' },
  { id: 3, vehicle: '현대 쏘나타', type: '타이어 교체', date: '2024-01-20', cost: 350000, status: '완료', shop: 'C 정비소', notes: '앞뒤 타이어 교체' },
]

export default function MaintenancePage() {
  const [records, setRecords] = useState(mockMaintenanceRecords)
  const [showForm, setShowForm] = useState(false)
  const [selectedDate] = useState('')
  const [newRecord, setNewRecord] = useState({
    vehicle: '기아 K5',
    type: '정기 점검',
    cost: 0,
    shop: '',
    notes: '',
    dueDate: '',
  })

  const handleAddMaintenance = () => {
    if (newRecord.vehicle && newRecord.type && newRecord.dueDate) {
      setRecords([...records, {
        id: Math.max(...records.map(r => r.id), 0) + 1,
        vehicle: newRecord.vehicle,
        type: newRecord.type,
        date: newRecord.dueDate,
        cost: newRecord.cost,
        status: '예정',
        shop: newRecord.shop,
        notes: newRecord.notes,
      }])
      setNewRecord({ vehicle: '기아 K5', type: '정기 점검', cost: 0, shop: '', notes: '', dueDate: '' })
      setShowForm(false)
    }
  }

  const handleCompleteRecord = (id: number) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: '완료' } : r))
  }

  const handleSetReminder = (id: number) => {
    const record = records.find(r => r.id === id)
    if (record) {
      alert(`${record.vehicle} - ${record.type} (${record.date})에 대한 알림이 설정되었습니다.`)
    }
  }

  const upcomingRecords = records.filter(r => r.status === '예정').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const completedRecords = records.filter(r => r.status === '완료')

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">정비 관리</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700">
          {showForm ? '취소' : '정비 일정 추가'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold mb-4">정비 일정 등록</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={newRecord.vehicle}
              onChange={(e) => setNewRecord({ ...newRecord, vehicle: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>기아 K5</option>
              <option>현대 i30</option>
              <option>현대 쏘나타</option>
            </select>
            <input
              type="text"
              placeholder="정비 종류"
              value={newRecord.type}
              onChange={(e) => setNewRecord({ ...newRecord, type: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="date"
              value={newRecord.dueDate}
              onChange={(e) => setNewRecord({ ...newRecord, dueDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="예상 비용"
              value={newRecord.cost}
              onChange={(e) => setNewRecord({ ...newRecord, cost: parseInt(e.target.value) || 0 })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="정비소"
              value={newRecord.shop}
              onChange={(e) => setNewRecord({ ...newRecord, shop: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="메모"
              value={newRecord.notes}
              onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button onClick={handleAddMaintenance} className="w-full mt-4 bg-green-600 hover:bg-green-700">등록</Button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section>
          <h3 className="text-xl font-bold mb-4">예정된 정비 ({upcomingRecords.length})</h3>
          <div className="space-y-3">
            {upcomingRecords.length === 0 ? (
              <Card className="p-4 text-center text-gray-500">예정된 정비가 없습니다.</Card>
            ) : (
              upcomingRecords.map((record) => (
                <Card key={record.id} className="p-4 border-l-4 border-yellow-500 bg-yellow-50">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-lg">{record.vehicle}</h4>
                      <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full font-medium">예정</span>
                    </div>
                    <p className="text-sm text-gray-700"><strong>{record.type}</strong></p>
                    <p className="text-sm text-gray-600">예정일: {record.date}</p>
                    <p className="text-sm text-gray-600">정비소: {record.shop || '미지정'}</p>
                    <p className="text-sm text-gray-600">예상비용: {record.cost.toLocaleString()}원</p>
                    <p className="text-sm text-gray-600">메모: {record.notes || '없음'}</p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        onClick={() => handleSetReminder(record.id)}
                        className="flex-1 text-sm bg-blue-600 hover:bg-blue-700 text-white py-2"
                      >
                        알림 설정
                      </Button>
                      <Button
                        onClick={() => handleCompleteRecord(record.id)}
                        className="flex-1 text-sm bg-green-600 hover:bg-green-700 text-white py-2"
                      >
                        완료
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-4">완료된 정비 ({completedRecords.length})</h3>
          <div className="space-y-3">
            {completedRecords.length === 0 ? (
              <Card className="p-4 text-center text-gray-500">완료된 정비가 없습니다.</Card>
            ) : (
              completedRecords.map((record) => (
                <Card key={record.id} className="p-4 border-l-4 border-green-500 bg-green-50">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold">{record.vehicle}</h4>
                      <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-medium">완료</span>
                    </div>
                    <p className="text-sm text-gray-700"><strong>{record.type}</strong></p>
                    <p className="text-sm text-gray-600">완료일: {record.date}</p>
                    <p className="text-sm text-gray-600">정비소: {record.shop}</p>
                    <p className="text-sm text-gray-600 font-semibold">비용: {record.cost.toLocaleString()}원</p>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
