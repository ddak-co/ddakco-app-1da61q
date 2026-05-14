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

export default function CostsPage() {
  const [costs, setCosts] =