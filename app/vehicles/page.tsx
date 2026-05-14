'use client'

import { useState } from 'react'
import Card from '@/components/ui/card'
import Button from '@/components/ui/button'

const mockVehicles = [
  { id: 1, name: '현대 i30', type: '소형차', year: 2021, plate: '서울 12가 1234', mileage: 45230, fuel: 65, status: '정상', purchasePrice: 15000000 },
  { id: 2, name: '기아 K5', type: '중형차', year: 2022, plate: '서울 34나 5678', mileage: 78450, fuel: 30, status: '점검필요', purchasePrice: 28000000 },
  { id: 3, name: '현대 쏘나타', type: '중형차', year: 2020, plate: '경기 56다 9012', mileage: 23100, fuel: 80, status: '정상', purchasePrice: 26000000 },
]

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState(mockVehicles)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [newVehicle, setNewVehicle] = useState({ name: '', type: '', year: 2024, plate: '' })

  const handleAddVehicle = () => {
    if (newVehicle.name && newVehicle.type && newVehicle.plate) {
      setVehicles([...vehicles, {
        id: Math.max(...vehicles.map(v => v.id), 0) + 1,
        ...newVehicle,
        mileage: 0,
        fuel: 50,
        status: '정상',
        purchasePrice: 0,
      }])
      setNewVehicle({ name: '', type: '', year: 2024, plate: '' })
      setShowForm(false)
    }
  }

  const handleDeleteVehicle = (id: number) => {
    setVehicles(vehicles.filter(v => v.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const selected = vehicles.find(v => v.id === selectedId)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">차량 목록</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white">
          {showForm ? '취소' : '차량 추가'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold mb-4">새 차량 등록</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="차량명"
              value={newVehicle.name}
              onChange={(e) => setNewVehicle({ ...newVehicle, name: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="차종"
              value={newVehicle.type}
              onChange={(e) => setNewVehicle({ ...newVehicle, type: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="연식"
              value={newVehicle.year}
              onChange={(e) => setNewVehicle({ ...newVehicle, year: parseInt(e.target.value) })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="번호판"
              value={newVehicle.plate}
              onChange={(e) => setNewVehicle({ ...newVehicle, plate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button onClick={handleAddVehicle} className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white">등록</Button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="text-lg font-bold mb-4">차량 일람</h3>
          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <Card
                key={vehicle.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedId === vehicle.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedId(selectedId === vehicle.id ? null : vehicle.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{vehicle.name}</h4>
                    <p className="text-sm text-gray-600">{vehicle.type} | {vehicle.year}년 | {vehicle.plate}</p>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span className="text-gray-600">주행거리: <strong>{vehicle.mileage.toLocaleString()}km</strong></span>
                      <span className="text-gray-600">연료: <strong>{vehicle.fuel}%</strong></span>
                    </div>
                  </div>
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
              </Card>
            ))}
          </div>
        </div>

        {selected && (
          <div>
            <h3 className="text-lg font-bold mb-4">차량 상세정보</h3>
            <Card className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600">차량명</p>
                <p className="font-semibold text-lg">{selected.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">차종</p>
                <p className="font-semibold">{selected.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">연식</p>
                <p className="font-semibold">{selected.year}년</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">번호판</p>
                <p className="font-semibold">{selected.plate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">구매가격</p>
                <p className="font-semibold">{selected.purchasePrice.toLocaleString()}원</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">주행거리</p>
                <p className="font-semibold text-blue-600">{selected.mileage.toLocaleString()}km</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">연료량</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${selected.fuel}%` }}
                  />
                </div>
                <p className="font-semibold text-sm mt-1">{selected.fuel}%</p>
              </div>
              <div className="space-y-2 pt-4">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">정비 기록 보기</Button>
                <Button
                  onClick={() => handleDeleteVehicle(selected.id)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                >
                  차량 삭제
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
