import { Router } from 'express'
import { supabase } from '../supabase'

const router = Router()

router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { nombre }
    }
  })

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  res.status(201).json({ user: data.user })
})

export default router

router.post('/login', async (req, res) => {
  const { email, password } = req.body

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  res.status(200).json({ user: data.user, session: data.session })
})

router.post('/logout', async (req, res) => {
  const { error } = await supabase.auth.signOut()

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  res.status(200).json({ message: 'Sesión cerrada' })
})


// Obtener perfil
router.get('/profile', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  const userId = userData.user.id

  const { data: perfil, error: perfilError } = await supabase
    .from('Perfiles')
    .select('nombre, telefono')
    .eq('id', userId)
    .single()

  if (perfilError) return res.status(400).json({ error: perfilError.message })

  res.json({
    id: userId,
    email: userData.user.email,
    nombre: perfil.nombre,
    telefono: perfil.telefono,
  })
})

// Actualizar perfil
router.put('/profile', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  const { nombre, telefono } = req.body

  const { error, data } = await supabase
    .from('Perfiles')
    .update({ nombre, telefono })
    .eq('id', userData.user.id)
    .select()                                    // ← agrega .select() para ver qué devuelve

    console.log('resultado update:', data, error)  // ← agrega esto


  if (error) return res.status(400).json({ error: error.message })

  res.json({ nombre, telefono })
})

router.get('/cuenta', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  const { data: cuenta, error } = await supabase
    .from('Cuentas')
    .select('saldo')
    .eq('id', userData.user.id)
    .single()


  if (error) return res.status(400).json({ error: error.message })

  res.json({ saldo: cuenta.saldo })
})


// Obtener vehículos del usuario
router.get('/vehiculos', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  const { data: vehiculos, error } = await supabase
    .from('Vehiculos')
    .select('*')
    .eq('usuarioId', userData.user.id)

  if (error) return res.status(400).json({ error: error.message })

  res.json({ vehiculos })
})

router.post('/vehiculos', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  // Verificar límite de vehículos
  const { count, error: countError } = await supabase
    .from('Vehiculos')
    .select('*', { count: 'exact', head: true })
    .eq('usuarioId', userData.user.id)

  if (countError) return res.status(400).json({ error: countError.message })

  if (count !== null && count >= 2) {
    return res.status(400).json({ error: 'Has alcanzado el límite de 2 vehículos' })
  }

  const { placa, tipo, modelo } = req.body

  const { data, error } = await supabase
    .from('Vehiculos')
    .insert({ usuarioId: userData.user.id, placa, tipo, modelo })
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })

  res.status(201).json({ vehiculo: data })
})

// Actualizar vehículo
router.put('/vehiculos/:id', async (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ error: 'No autorizado' })

  const token = authHeader.replace('Bearer ', '')
  const { data: userData, error: userError } = await supabase.auth.getUser(token)
  if (userError) return res.status(401).json({ error: userError.message })

  const { placa, tipo, modelo } = req.body
  const { id } = req.params

  const { data, error } = await supabase
    .from('Vehiculos')
    .update({ placa, tipo, modelo })
    .eq('id', id)
    .eq('usuarioId', userData.user.id)
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })

  res.json({ vehiculo: data })
})