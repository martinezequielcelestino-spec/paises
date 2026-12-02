const express = require("express");
const paisesService = require("../business/paisesService");

const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await paisesService.listCountries());
});

router.get("/:id", async (req, res) => {
  res.json(await paisesService.getCountry(req.params.id));
});

router.post("/", async (req, res) => {
  const country = await paisesService.createCountry(req.body?.pais_descripcion);
  res.status(201).json(country);
});

router.put("/:id", async (req, res) => {
  const country = await paisesService.updateCountry(
    req.params.id,
    req.body?.pais_descripcion
  );
  res.json(country);
});

router.delete("/:id", async (req, res) => {
  await paisesService.deleteCountry(req.params.id);
  res.status(204).end();
});

module.exports = router;
