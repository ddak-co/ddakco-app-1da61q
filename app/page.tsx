'use client'

import { useState } from 'react'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const mockVehicles = [
  { id: 1, name: '현대 i30', mileage: 45230, fuel: 65, status: '정상' },
  { id: 2, name: '기아 K5', mileage: 78450, fuel: 30, status: '점검필요' },
  { id: 3, name: '현대 쏘나타', mileage: 23100, fuel: 80, status: '정상' },
]

const mockMaintenanceAlerts = [
  { id: 1, vehicle: '기아 K5', dueDate: '2024-02-15', type: '정기 점검' },
  { id: 2, vehicle: '현대 i30', dueDate: '2024-03-10', type: '오일 교환' },
]

export default function Dashboard() {
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null)
  const [driverName, setDriverName] = useState('')
  const [departure, setDeparture] = useState('')
  const [destination, setDestination] = useState('')
  const [selectedCostVehicle, setSelectedCostVehicle] = useState('')
  const [costType, setCostType] = useState('')
  const [amount, setAmount] = useState('')

  const handleSaveTrip = () => {
    if (driverName && departure && destination) {
      alert('주행 기록이 저장되었습니다.')
      setDriverName('')
      setDeparture('')
      setDestination('')
    }
  }

  const handleSaveCost = () => {
    if (selectedCostVehicle && costType && amount) {
      alert('비용이 기록되었습니다.')
      setSelectedCostVehicle('')
      setCostType('')
      setAmount('')
    }
  }

  const handleSetReminder = () => {
    alert('알림이 설정되었습니다.')
  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold mb-6">대시보드</h2>
        <p className="text-gray-600 mb-8">전체 차량 상태 요약 및 긴급 정비 알림</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">전체 차량</h3>
            <p className="text-3xl font-bold text-blue-600">{mockVehicles.length}</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">정상</h3>
            <p className="text-3xl font-bold text-green-600">2</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">점검필요</h3>
            <p className="text-3xl font-bold text-red-600">1</p>
          </Card>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-4">차량 목록 (탭해서 상세보기)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {mockVehicles.map((vehicle) => (
            <Card
              key={vehicle.id}
              className={`p-5 cursor-pointer transition-all ${
                selectedVehicle === vehicle.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedVehicle(selectedVehicle === vehicle.id ? null : vehicle.id)}
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-semibold">{vehicle.name}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    vehicle.status === '정상'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {vehicle.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600">주행거리: <span className="font-semibold">{vehicle.mileage.toLocaleString()}km</span></p>
                <p className="text-gray-600">연료량: <span className="font-semibold">{vehicle.fuel}%</span></p>
              </div>
              {selectedVehicle === vehicle.id && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  <p className="text-sm text-gray-700"><strong>상세정보:</strong></p>
                  <p className="text-sm text-gray-600">최근 점검: 2024-01-20</p>
                  <p className="text-sm text-gray-600">다음 정비: 45000km 주행시</p>
                  <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white">상세조회</Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold mb-4">긴급 정비 알림</h3>
        <div className="space-y-3">
          {mockMaintenanceAlerts.map((alert) => (
            <Card key={alert.id} className="p-4 border-l-4 border-red-500 bg-red-50">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-red-900">{alert.vehicle}</p>
                  <p className="text-sm text-red-700">{alert.type} - {alert.dueDate}</p>
                </div>
                <Button onClick={handleSetReminder} className="bg-red-600 hover:bg-red-700 text-white">알림 설정</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">주행 기록 입력</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="운전자 선택"
              value={driverName}
              onChange={(e) => setDriverName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="출발지"
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="도착지"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={handleSaveTrip} className="w-full bg-blue-600 hover:bg-blue-700 text-white">주행 기록 저장</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">비용 입력</h3>
          <div className="space-y-3">
            <select
              value={selectedCostVehicle}
              onChange={(e) => setSelectedCostVehicle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">차량 선택</option>
              {mockVehicles.map((v) => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="비용 종류 (유지비, 연비 등)"
              value={costType}
              onChange={(e) => setCostType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="금액"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button onClick={handleSaveCost} className="w-full bg-blue-600 hover:bg-blue-700 text-white">비용 기록</Button>
          </div>
        </Card>
      </section>
    </div>
  )
}
