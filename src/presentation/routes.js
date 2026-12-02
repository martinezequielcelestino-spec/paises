const express = require("express");
const paisesService = require("../business/paisesService");
const provinciasService = require("../business/provinciasService");

const paisesRouter = express.Router();
const provinciasRouter = express.Router();

paisesRouter.get("/", async (req, res) => {
  res.json(await paisesService.listCountries());
});

paisesRouter.get("/:paisId/provincias", async (req, res) => {
  res.json(await provinciasService.listByCountry(req.params.paisId));
});

paisesRouter.post("/:paisId/provincias", async (req, res) => {
  const province = await provinciasService.createProvince(
    req.params.paisId,
    req.body?.pro_descripcion
  );
  res.status(201).json(province);
});

paisesRouter.get("/:id", async (req, res) => {
  res.json(await paisesService.getCountry(req.params.id));
});

paisesRouter.post("/", async (req, res) => {
  const country = await paisesService.createCountry(req.body?.pais_descripcion);
  res.status(201).json(country);
});

paisesRouter.put("/:id", async (req, res) => {
  const country = await paisesService.updateCountry(
    req.params.id,
    req.body?.pais_descripcion
  );
  res.json(country);
});

paisesRouter.delete("/:id", async (req, res) => {
  await paisesService.deleteCountry(req.params.id);
  res.status(204).end();
});

provinciasRouter.get("/:proId", async (req, res) => {
  res.json(await provinciasService.getProvince(req.params.proId));
});

provinciasRouter.put("/:proId", async (req, res) => {
  const province = await provinciasService.updateProvince(
    req.params.proId,
    req.body?.pro_descripcion
  );
  res.json(province);
});

provinciasRouter.delete("/:proId", async (req, res) => {
  await provinciasService.deleteProvince(req.params.proId);
  res.status(204).end();
});

module.exports = { paisesRouter, provinciasRouter };
