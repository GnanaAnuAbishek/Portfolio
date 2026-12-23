import Contact from '../models/Contact.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function createContact(req, res, next) {
  try {
    const { name, email, message } = req.body || {}
    if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
      return res.status(400).json({ message: 'Name, email, and message are required.' })
    }
    const values = { name: name.trim(), email: email.trim().toLowerCase(), message: message.trim() }
    if (!values.name || !values.email || !values.message) {
      return res.status(400).json({ message: 'Name, email, and message cannot be empty.' })
    }
    if (values.name.length > 100 || values.email.length > 254 || values.message.length > 5000) {
      return res.status(400).json({ message: 'One or more fields exceed the allowed length.' })
    }
    if (!emailPattern.test(values.email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' })
    }
    await Contact.create(values)
    return res.status(201).json({ message: 'Thanks for reaching out. I’ll be in touch soon.' })
  } catch (error) {
    return next(error)
  }
}

export async function getContacts(req, res, next) {
  try {
    const configuredKey = process.env.ADMIN_API_KEY
    if (!configuredKey) return res.status(503).json({ message: 'Admin access is not configured.' })
    if (req.get('x-admin-key') !== configuredKey) {
      return res.status(401).json({ message: 'Unauthorized.' })
    }
    const contacts = await Contact.find().sort({ createdAt: -1 }).select('-__v')
    return res.json(contacts)
  } catch (error) {
    return next(error)
  }
}
