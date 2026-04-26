import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, service, date, time, address, message } = body

    if (!name || !email || !phone || !service || !date || !time || !address) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const { error } = await supabase
      .from('bookings')
      .insert([{ name, email, phone, service, date, time, address, message }])

    if (error) throw error

    return NextResponse.json({ success: true }, { status: 200 })

  } catch (err) {
    console.error('Booking error:', err)
    return NextResponse.json({ error: 'Failed to save booking' }, { status: 500 })
  }
}