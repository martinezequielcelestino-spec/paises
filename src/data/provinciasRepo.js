const pool = require("./db");

async function findAllByCountry(countryId) {
  const [rows] = await pool.execute(
    "SELECT pro_id, pais_id, pro_descripcion FROM provincias WHERE pais_id = ? ORDER BY pro_id",
    [countryId]
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT pro_id, pais_id, pro_descripcion FROM provincias WHERE pro_id = ?",
    [id]
  );
  return rows[0] || null;
}

async function create(countryId, description) {
  const [result] = await pool.execute(
    "INSERT INTO provincias (pais_id, pro_descripcion) VALUES (?, ?)",
    [countryId, description]
  );
  return {
    pro_id: result.insertId,
    pais_id: countryId,
    pro_descripcion: description
  };
}

async function update(id, description) {
  const [result] = await pool.execute(
    "UPDATE provincias SET pro_descripcion = ? WHERE pro_id = ?",
    [description, id]
  );

  if (result.affectedRows === 0) {
    return Boolean(await findById(id));
  }

  return true;
}

async function remove(id) {
  const [result] = await pool.execute(
    "DELETE FROM provincias WHERE pro_id = ?",
    [id]
  );
  return result.affectedRows > 0;
}

module.exports = { findAllByCountry, findById, create, update, remove };
