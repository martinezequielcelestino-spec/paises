const paisesRepo = require("../data/paisesRepo");

class ServiceError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "ServiceError";
    this.statusCode = statusCode;
  }
}

function parseId(id) {
  if (!/^[1-9]\d*$/.test(String(id))) {
    throw new ServiceError("El ID debe ser un entero positivo.", 400);
  }

  const parsedId = Number(id);
  if (!Number.isSafeInteger(parsedId)) {
    throw new ServiceError("El ID debe ser un entero positivo válido.", 400);
  }
  return parsedId;
}

function parseDescription(description) {
  if (typeof description !== "string" || description.trim().length === 0) {
    throw new ServiceError("La descripción del país es obligatoria.", 400);
  }
  return description.trim();
}

async function listCountries() {
  return paisesRepo.findAll();
}

async function getCountry(id) {
  const country = await paisesRepo.findById(parseId(id));
  if (!country) {
    throw new ServiceError("No se encontró el país solicitado.", 404);
  }
  return country;
}

async function createCountry(description) {
  return paisesRepo.create(parseDescription(description));
}

async function updateCountry(id, description) {
  const parsedId = parseId(id);
  const parsedDescription = parseDescription(description);
  const updated = await paisesRepo.update(parsedId, parsedDescription);
  if (!updated) {
    throw new ServiceError("No se encontró el país solicitado.", 404);
  }
  return { pais_id: parsedId, pais_descripcion: parsedDescription };
}

async function deleteCountry(id) {
  const deleted = await paisesRepo.remove(parseId(id));
  if (!deleted) {
    throw new ServiceError("No se encontró el país solicitado.", 404);
  }
}

module.exports = {
  ServiceError,
  listCountries,
  getCountry,
  createCountry,
  updateCountry,
  deleteCountry
};
