const paisesRepo = require("../data/paisesRepo");
const provinciasRepo = require("../data/provinciasRepo");

class ServiceError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "ServiceError";
    this.statusCode = statusCode;
  }
}

function parseId(id, label) {
  if (!/^[1-9]\d*$/.test(String(id))) {
    throw new ServiceError(`${label} debe ser un entero positivo.`, 400);
  }

  const parsedId = Number(id);
  if (!Number.isSafeInteger(parsedId)) {
    throw new ServiceError(`${label} debe ser un entero positivo válido.`, 400);
  }
  return parsedId;
}

function parseDescription(description) {
  if (typeof description !== "string" || description.trim().length === 0) {
    throw new ServiceError("La descripción de la provincia es obligatoria.", 400);
  }
  return description.trim();
}

async function requireCountry(countryId) {
  const country = await paisesRepo.findById(countryId);
  if (!country) {
    throw new ServiceError("No se encontró el país solicitado.", 404);
  }
}

async function listByCountry(countryId) {
  const parsedCountryId = parseId(countryId, "El ID del país");
  await requireCountry(parsedCountryId);
  return provinciasRepo.findAllByCountry(parsedCountryId);
}

async function getProvince(id) {
  const province = await provinciasRepo.findById(parseId(id, "El ID de la provincia"));
  if (!province) {
    throw new ServiceError("No se encontró la provincia solicitada.", 404);
  }
  return province;
}

async function createProvince(countryId, description) {
  const parsedCountryId = parseId(countryId, "El ID del país");
  const parsedDescription = parseDescription(description);
  await requireCountry(parsedCountryId);
  return provinciasRepo.create(parsedCountryId, parsedDescription);
}

async function updateProvince(id, description) {
  const parsedId = parseId(id, "El ID de la provincia");
  const parsedDescription = parseDescription(description);
  const updated = await provinciasRepo.update(parsedId, parsedDescription);
  if (!updated) {
    throw new ServiceError("No se encontró la provincia solicitada.", 404);
  }
  return provinciasRepo.findById(parsedId);
}

async function deleteProvince(id) {
  const deleted = await provinciasRepo.remove(parseId(id, "El ID de la provincia"));
  if (!deleted) {
    throw new ServiceError("No se encontró la provincia solicitada.", 404);
  }
}

module.exports = {
  ServiceError,
  listByCountry,
  getProvince,
  createProvince,
  updateProvince,
  deleteProvince
};
