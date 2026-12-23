import mongoose from 'mongoose'
import Project from '../models/Project.js'

export async function getProjects(_req, res, next) {
  try {
    const projects = await Project.find().sort({ createdAt: 1 })
    res.json(projects)
  } catch (error) {
    next(error)
  }
}

export async function getProject(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid project ID.' })
    }
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found.' })
    return res.json(project)
  } catch (error) {
    return next(error)
  }
}
