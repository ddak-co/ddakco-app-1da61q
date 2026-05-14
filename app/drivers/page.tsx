'use client'

import { useState } from 'react'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const mockDrivers = [
  { id: 1, name: '김철수', licenseNo: '11-12-345678-90', phone: '010-1234-5678', position: '운전자', assignedVehicle: '현대 i30', joinDate: '2022-03-15', drivingStats: { totalDistance: 45230, tripCount: 328, avgFuelEfficiency: 8.5 } },
  { id: 2, name: '이영희', licenseNo: '22-34-567890-12', phone: '010-9876-5432', position: '운전자', assignedVehicle: '기아 K5', joinDate: '2023-01-10', drivingStats: { totalDistance: 78450, tripCount: 512, avgFuelEfficiency: 7.8 } },
  { id: 3, name: '박민준', licenseNo: '33-56-789012-34', phone: '010-5555-6666', position: '관리자', assignedVehicle: '현대 쏘나타', joinDate: '2021-06-20', drivingStats: { totalDistance: 23100, tripCount: 156, avgFuelEfficiency: 9.2 } },
]

export default function DriversPage() {
  const [drivers, setDrivers] = useState(mockDrivers)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [newDriver, setNewDriver] = useState({ name: '', licenseNo: '', phone: '', position: '운전자', assignedVehicle: '' })

  const handleAddDriver = () => {
    if (newDriver.name && newDriver.licenseNo && newDriver.phone) {
      setDrivers([...drivers, {
        id: Math.max(...drivers.map(d => d.id), 0) + 1,
        ...newDriver,
        joinDate: new Date().toISOString().split('T')[0],
        drivingStats: { totalDistance: 0, tripCount: 0, avgFuelEfficiency: 0 },
      }])
      setNewDriver({ name: '', licenseNo: '', phone: '', position: '운전자', assignedVehicle: '' })
      setShowForm(false)
    }
  }

  const selected = drivers.find(d => d.id === selectedId)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">운전자 관리</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white">
          {showForm ? '취소' : '운전자 추가'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold mb-4">운전자 등록</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="이름"
              value={newDriver.name}
              onChange={(e) => setNewDriver({ ...newDriver, name: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="면허번호"
              value={newDriver.licenseNo}
              onChange={(e) => setNewDriver({ ...newDriver, licenseNo: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="연락처"
              value={newDriver.phone}
              onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={newDriver.position}
              onChange={(e) => setNewDriver({ ...newDriver, position: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>운전자</option>
              <option>관리자</option>
            </select>
            <input
              type="text"
              placeholder="할당 차량"
              value={newDriver.assignedVehicle}
              onChange={(e) => setNewDriver({ ...newDriver, assignedVehicle: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button onClick={handleAddDriver} className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white">등록</Button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-bold mb-4">운전자 일람</h3>
          <div className="space-y-3">
            {drivers.map((driver) => (
              <Card
                key={driver.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedId === driver.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedId(selectedId === driver.id ? null : driver.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{driver.name}</h4>
                    <p className="text-sm text-gray-600">면허번호: {driver.licenseNo}</p>
                    <p className="text-sm text-gray-600">연락처: {driver.phone}</p>
                    <p className="text-sm text-gray-600">직책: {driver.position}</p>
                    <p className="text-sm text-gray-600">할당차량: {driver.assignedVehicle}</p>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    {driver.position}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {selected && (
          <div>
            <h3 className="text-lg font-bold mb-4">운전자 통계</h3>
            <Card className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600">이름</p>
                <p className="font-semibold text-lg">{selected.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">면허번호</p>
                <p className="font-semibold">{selected.licenseNo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">연락처</p>
                <p className="font-semibold">{selected.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">할당 차량</p>
                <p className="font-semibold text-blue-600">{selected.assignedVehicle}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">가입일</p>
                <p className="font-semibold">{selected.joinDate}</p>
              </div>
              <hr className="my-4" />
              <div>
                <p className="text-sm text-gray-600 font-semibold mb-3">주행 통계</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">총 주행거리</span>
                    <span className="font-semibold">{selected.drivingStats.totalDistance.toLocaleString()}km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">주행 횟수</span>
                    <span className="font-semibold">{selected.drivingStats.tripCount}회</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">평균 연비</span>
                    <span className="font-semibold text-green-600">{selected.drivingStats.avgFuelEfficiency}km/L</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
