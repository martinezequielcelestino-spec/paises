const pool = require("./db");

async function findAll() {
  const [rows] = await pool.execute(
    "SELECT pais_id, pais_descripcion FROM paises ORDER BY pais_id"
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT pais_id, pais_descripcion FROM paises WHERE pais_id = ?",
    [id]
  );
  return rows[0] || null;
}

async function create(description) {
  const [result] = await pool.execute(
    "INSERT INTO paises (pais_descripcion) VALUES (?)",
    [description]
  );
  return {
    pais_id: result.insertId,
    pais_descripcion: description
  };
}

async function update(id, description) {
  const [result] = await pool.execute(
    "UPDATE paises SET pais_descripcion = ? WHERE pais_id = ?",
    [description, id]
  );

  if (result.affectedRows === 0) {
    return Boolean(await findById(id));
  }

  return true;
}

async function remove(id) {
  const [result] = await pool.execute(
    "DELETE FROM paises WHERE pais_id = ?",
    [id]
  );
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, update, remove };
