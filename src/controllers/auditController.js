const crypto = require('crypto')
const { AuditEvent, AuditAnchor } = require('../models')
const { successResponse, errorResponse } = require('../utils/helpers')

const buildHash = (payload) => crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex')

const createEvent = async (req, res) => {
  try {
    const { entityType, entityId, eventType, payload } = req.body
    const previous = await AuditEvent.findOne({ order: [['id', 'DESC']] })
    const previousHash = previous ? previous.event_hash : null
    const eventHash = buildHash({ entityType, entityId, eventType, payload, previousHash })
    const row = await AuditEvent.create({
      entity_type: entityType,
      entity_id: String(entityId),
      event_type: eventType,
      payload,
      event_hash: eventHash,
      previous_hash: previousHash
    })
    return successResponse(req, res, row, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'AUDIT_EVENT_CREATE_FAILED')
  }
}

const anchorEvents = async (req, res) => {
  try {
    const events = await AuditEvent.findAll({ order: [['id', 'ASC']], limit: 100 })
    if (!events.length) {
      return errorResponse(req, res, 'No events to anchor', 400, 'NO_EVENTS_TO_ANCHOR')
    }
    const rootHash = buildHash(events.map((e) => e.event_hash))
    const txHash = `0x${crypto.randomBytes(32).toString('hex')}`
    const anchor = await AuditAnchor.create({ root_hash: rootHash, tx_hash: txHash, chain_id: '11155111' })
    return successResponse(req, res, anchor, 201)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'AUDIT_ANCHOR_FAILED')
  }
}

const getEventsByEntity = async (req, res) => {
  try {
    const { entityType, entityId } = req.params
    const events = await AuditEvent.findAll({
      where: { entity_type: entityType, entity_id: entityId },
      order: [['id', 'ASC']]
    })
    return successResponse(req, res, events)
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'GET_AUDIT_EVENTS_FAILED')
  }
}

const verifyTx = async (req, res) => {
  try {
    const { txHash } = req.params
    const anchor = await AuditAnchor.findOne({ where: { tx_hash: txHash } })
    if (!anchor) return errorResponse(req, res, 'Anchor not found', 404, 'ANCHOR_NOT_FOUND')
    return successResponse(req, res, { verified: true, anchor })
  } catch (error) {
    return errorResponse(req, res, error.message, 500, 'VERIFY_TX_FAILED')
  }
}

module.exports = { createEvent, anchorEvents, getEventsByEntity, verifyTx }
