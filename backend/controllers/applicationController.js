import Application from '../models/Application.js';
import { STATUSES } from '../utils/constants.js';
import escapeRegex from '../utils/escapeRegex.js';

const FIELDS = [
  'companyName', 'jobRole', 'status', 'applicationDate', 'interviewDate',
  'location', 'recruiterEmail', 'jobLink', 'jobDescription', 'notes',
];

// Accept only known fields from the request body
const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((key) => key in body).map((key) => [key, body[key]]));

const sendNotFound = (res) => res.status(404).json({ message: 'Application not found' });

export async function getApplications(req, res) {
  const { search, status, sort } = req.query;
  const filter = {};

  if (status) {
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status filter' });
    }
    filter.status = status;
  }

  if (typeof search === 'string' && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ companyName: pattern }, { jobRole: pattern }];
  }

  const direction = sort === 'oldest' ? 1 : -1;
  const applications = await Application.find(filter)
    .sort({ applicationDate: direction, createdAt: direction });
  res.json(applications);
}

export async function getStats(req, res) {
  const [groups, recent] = await Promise.all([
    Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Application.find().sort({ applicationDate: -1, createdAt: -1 }).limit(5),
  ]);

  const byStatus = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  groups.forEach(({ _id, count }) => { byStatus[_id] = count; });
  const total = groups.reduce((sum, group) => sum + group.count, 0);

  res.json({ total, byStatus, recent });
}

export async function getApplication(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) return sendNotFound(res);
  res.json(application);
}

export async function createApplication(req, res) {
  const application = await Application.create(pickFields(req.body));
  res.status(201).json(application);
}

export async function updateApplication(req, res) {
  const application = await Application.findById(req.params.id);
  if (!application) return sendNotFound(res);

  application.set(pickFields(req.body));
  await application.save(); // runs schema validation
  res.json(application);
}

export async function deleteApplication(req, res) {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) return sendNotFound(res);
  res.json({ message: 'Application deleted successfully' });
}
